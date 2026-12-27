/**
 * FNL-TV × Burra TV — Moteur Web Pro Partagé :
 * 1. Proxy HLS Cloudflare Worker (débloque CORS / HTTP Mixed-Content sur iPhone, iPad, Chrome & Tesla)
 * 2. Traduction IA en direct (Web Audio API WAV 16 kHz 5s + Gemini Anti-429 + Sous-titres Éco + Doublage speechSynthesis + Ducking)
 * 3. Secours automatique sur pistes CC natives (<video>.textTracks)
 */
(function () {
  const MODELS = [
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite"
  ];
  const LANG_META = {
    fr: { name: "French", speech: "fr-FR", label: "Français" },
    pt: { name: "European Portuguese", speech: "pt-PT", label: "Português" },
    es: { name: "Spanish", speech: "es-ES", label: "Español" },
    en: { name: "English", speech: "en-US", label: "English" }
  };

  const state = {
    proxyUrl: (localStorage.getItem("fnl_hls_proxy_url") || "").trim(),
    forceProxy: localStorage.getItem("fnl_hls_force_proxy") === "1",
    geminiKey: (localStorage.getItem("fnl_web_gemini_key") || "").trim(),
    targetLang: localStorage.getItem("fnl_web_ai_lang") || "fr",
    aiEnabled: false,
    ecoSubtitlesOnly: localStorage.getItem("fnl_web_ai_eco") !== "0", // ON par défaut (Éco API)
    voiceEnabled: localStorage.getItem("fnl_web_ai_voice") === "1",
    apiCalls: 0,
    cooldowns: {},
    status: "Prêt",
    lastSubtitle: "",
    activeVideo: null,
    subtitleEl: null,
    audioCtx: null,
    sourceNode: null,
    processorNode: null,
    sourceMap: new WeakMap(),
    pcmChunks: [],
    pcmSamples: 0,
    inFlight: false,
    lastCueText: "",
    onStateChange: null
  };

  function emit() {
    if (typeof state.onStateChange === "function") {
      try { state.onStateChange({ ...state }); } catch {}
    }
  }

  function cleanProxyBase(raw) {
    return (raw || "").trim().replace(/\/+$/, "").replace(/\?url=$/i, "");
  }

  function wrapUrl(url, force = false) {
    if (!url || !/^https?:\/\//i.test(url)) return url;
    const base = cleanProxyBase(state.proxyUrl);
    if (!base) return url;
    if (url.startsWith(base)) return url;
    const needsProxy = force || state.forceProxy || state.aiEnabled || (location.protocol === "https:" && url.startsWith("http://"));
    if (!needsProxy) return url;
    return `${base}/?url=${encodeURIComponent(url)}`;
  }

  function hasProxy() {
    return !!cleanProxyBase(state.proxyUrl);
  }

  function saveConfig({ proxyUrl, forceProxy, geminiKey, targetLang, ecoSubtitlesOnly, voiceEnabled }) {
    if (proxyUrl !== undefined) {
      state.proxyUrl = cleanProxyBase(proxyUrl);
      localStorage.setItem("fnl_hls_proxy_url", state.proxyUrl);
    }
    if (forceProxy !== undefined) {
      state.forceProxy = !!forceProxy;
      localStorage.setItem("fnl_hls_force_proxy", state.forceProxy ? "1" : "0");
    }
    if (geminiKey !== undefined) {
      state.geminiKey = (geminiKey || "").trim();
      localStorage.setItem("fnl_web_gemini_key", state.geminiKey);
    }
    if (targetLang !== undefined && LANG_META[targetLang]) {
      state.targetLang = targetLang;
      localStorage.setItem("fnl_web_ai_lang", targetLang);
    }
    if (ecoSubtitlesOnly !== undefined) {
      state.ecoSubtitlesOnly = !!ecoSubtitlesOnly;
      localStorage.setItem("fnl_web_ai_eco", state.ecoSubtitlesOnly ? "1" : "0");
      if (state.ecoSubtitlesOnly) {
        state.voiceEnabled = false;
        localStorage.setItem("fnl_web_ai_voice", "0");
      }
    }
    if (voiceEnabled !== undefined) {
      state.voiceEnabled = !!voiceEnabled;
      localStorage.setItem("fnl_web_ai_voice", state.voiceEnabled ? "1" : "0");
      if (state.voiceEnabled) {
        state.ecoSubtitlesOnly = false;
        localStorage.setItem("fnl_web_ai_eco", "0");
      }
    }
    emit();
  }

  // Downsample Float32 PCM to 16 kHz Mono 16-bit WAV Base64
  function encodeWav16kBase64(floatChunks, inputRate) {
    let totalLen = 0;
    for (const c of floatChunks) totalLen += c.length;
    if (!totalLen) return null;

    const merged = new Float32Array(totalLen);
    let offset = 0;
    let sumSq = 0;
    for (const c of floatChunks) {
      merged.set(c, offset);
      for (let i = 0; i < c.length; i++) sumSq += c[i] * c[i];
      offset += c.length;
    }
    const rms = Math.sqrt(sumSq / totalLen);
    if (rms < 0.004) return null; // Silence -> 0 appel API !

    const targetRate = 16000;
    const ratio = inputRate / targetRate;
    const outLen = Math.max(1, Math.floor(totalLen / ratio));
    const buffer = new ArrayBuffer(44 + outLen * 2);
    const view = new DataView(buffer);

    function writeStr(pos, s) { for (let i = 0; i < s.length; i++) view.setUint8(pos + i, s.charCodeAt(i)); }
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + outLen * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, outLen * 2, true);

    let p = 44;
    for (let i = 0; i < outLen; i++) {
      const s = Math.max(-1, Math.min(1, merged[Math.min(totalLen - 1, Math.floor(i * ratio))]));
      view.setInt16(p, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      p += 2;
    }

    const bytes = new Uint8Array(buffer);
    let bin = "";
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    return btoa(bin);
  }

  function pickAvailableModel() {
    const now = Date.now();
    for (const m of MODELS) {
      if ((state.cooldowns[m] || 0) <= now) return m;
    }
    return MODELS[0];
  }

  async function callGemini(parts) {
    if (!state.geminiKey) {
      state.status = "Clé API Gemini requise dans Réglages";
      emit();
      return "";
    }
    for (let attempt = 0; attempt < MODELS.length; attempt++) {
      const model = pickAvailableModel();
      try {
        state.apiCalls++;
        emit();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(state.geminiKey)}`;
        const resp = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 120 }
          })
        });
        if (resp.status === 429) {
          state.cooldowns[model] = Date.now() + 65_000;
          state.status = `Anti-429 : rotation depuis ${model}...`;
          emit();
          continue;
        }
        if (!resp.ok) {
          state.status = `Gemini HTTP ${resp.status}`;
          emit();
          return "";
        }
        const data = await resp.json();
        const text = (data?.candidates?.[0]?.content?.parts || []).map((x) => x.text || "").join(" ").trim();
        state.status = `IA Active · ${model.replace("gemini-", "")} (${state.apiCalls} req)`;
        emit();
        return text;
      } catch {
        state.cooldowns[model] = Date.now() + 20_000;
      }
    }
    return "";
  }

  function showSubtitle(text) {
    state.lastSubtitle = text;
    if (state.subtitleEl) {
      if (text) {
        state.subtitleEl.textContent = text;
        state.subtitleEl.style.display = "block";
      } else {
        state.subtitleEl.style.display = "none";
      }
    }
    if (text && state.voiceEnabled && !state.ecoSubtitlesOnly && "speechSynthesis" in window) {
      speakWithDucking(text);
    }
  }

  function speakWithDucking(text) {
    const v = state.activeVideo;
    const prevVol = v ? v.volume : 1;
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = (LANG_META[state.targetLang] || LANG_META.fr).speech;
      utt.rate = 1.08;
      utt.onstart = () => { if (v && !v.muted) v.volume = Math.min(prevVol, 0.18); };
      utt.onend = () => { if (v) v.volume = prevVol; };
      utt.onerror = () => { if (v) v.volume = prevVol; };
      window.speechSynthesis.speak(utt);
    } catch {
      if (v) v.volume = prevVol;
    }
  }

  async function processAudioChunk(chunks, sampleRate) {
    if (!state.aiEnabled || state.inFlight) return;
    const v = state.activeVideo;
    if (!v || v.paused || v.ended) return;

    const wavB64 = encodeWav16kBase64(chunks, sampleRate);
    if (!wavB64) return;
    state.inFlight = true;
    try {
      const targetName = (LANG_META[state.targetLang] || LANG_META.fr).name;
      const prompt = `Listen to this 5-second live TV audio clip. Translate any spoken speech naturally into ${targetName}. Return ONLY the translated subtitle line (max 22 words). If there is only music, noise, or silence, reply with an empty string.`;
      const translated = await callGemini([
        { text: prompt },
        { inline_data: { mime_type: "audio/wav", data: wavB64 } }
      ]);
      const clean = translated.replace(/^["'\s]+|["'\s]+$/g, "");
      if (clean && !/^(silence|music|musique|aucune parole|none|empty|\.\.\.)$/i.test(clean)) {
        showSubtitle(clean);
      }
    } finally {
      state.inFlight = false;
    }
  }

  function attachTextTrackFallback(videoEl) {
    if (!videoEl || !videoEl.textTracks) return;
    const hookTrack = (track) => {
      if (track._fnlHooked) return;
      track._fnlHooked = true;
      track.mode = "hidden";
      track.oncuechange = async () => {
        if (!state.aiEnabled || state.inFlight) return;
        const cue = track.activeCues && track.activeCues[0];
        const raw = (cue && cue.text ? cue.text : "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        if (!raw || raw === state.lastCueText || raw.length < 3) return;
        state.lastCueText = raw;
        state.inFlight = true;
        try {
          const targetName = (LANG_META[state.targetLang] || LANG_META.fr).name;
          const translated = await callGemini([{ text: `Translate this TV caption concisely into ${targetName}. Return ONLY the translation:\n${raw}` }]);
          if (translated) showSubtitle(translated);
        } finally {
          state.inFlight = false;
        }
      };
    };
    for (let i = 0; i < videoEl.textTracks.length; i++) hookTrack(videoEl.textTracks[i]);
    videoEl.textTracks.onaddtrack = (e) => { if (e.track) hookTrack(e.track); };
  }

  function startAudioCapture(videoEl) {
    if (!videoEl) return;
    attachTextTrackFallback(videoEl);
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { state.status = "Trad CC active (Web Audio indisponible)"; emit(); return; }
      if (!state.audioCtx) state.audioCtx = new AC();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});

      let srcNode = state.sourceMap.get(videoEl);
      if (!srcNode) {
        srcNode = state.audioCtx.createMediaElementSource(videoEl);
        state.sourceMap.set(videoEl, srcNode);
      }
      if (state.processorNode) {
        try { state.processorNode.disconnect(); } catch {}
      }
      const proc = state.audioCtx.createScriptProcessor(4096, 1, 1);
      const sampleRate = state.audioCtx.sampleRate || 48000;
      const chunkTargetSamples = sampleRate * 5; // 5 secondes par bloc
      state.pcmChunks = [];
      state.pcmSamples = 0;

      proc.onaudioprocess = (ev) => {
        if (!state.aiEnabled || !state.activeVideo || state.activeVideo.paused) return;
        const input = ev.inputBuffer.getChannelData(0);
        const copy = new Float32Array(input.length);
        copy.set(input);
        state.pcmChunks.push(copy);
        state.pcmSamples += copy.length;
        if (state.pcmSamples >= chunkTargetSamples) {
          const batch = state.pcmChunks;
          state.pcmChunks = [];
          state.pcmSamples = 0;
          processAudioChunk(batch, sampleRate);
        }
      };

      srcNode.connect(state.audioCtx.destination);
      srcNode.connect(proc);
      proc.connect(state.audioCtx.destination);
      state.sourceNode = srcNode;
      state.processorNode = proc;
      state.status = hasProxy()
        ? `IA en direct (${state.ecoSubtitlesOnly ? "Éco Sous-titres" : "Voix + ST"})`
        : "IA active (ajoute un Proxy Cloudflare si le flux bloque CORS)";
      emit();
    } catch {
      state.status = "Mode Trad CC (ajoute le Proxy Cloudflare pour l'audio direct)";
      emit();
    }
  }

  function stopAi() {
    state.aiEnabled = false;
    state.pcmChunks = [];
    state.pcmSamples = 0;
    try { window.speechSynthesis?.cancel(); } catch {}
    showSubtitle("");
    state.status = "Traduction IA désactivée";
    emit();
  }

  function toggleAi(videoEl, subtitleEl) {
    state.activeVideo = videoEl;
    state.subtitleEl = subtitleEl;
    if (state.aiEnabled) {
      stopAi();
      return false;
    }
    if (!state.geminiKey) {
      state.status = "Ajoute ta clé API Gemini gratuite dans Réglages";
      emit();
      return false;
    }
    state.aiEnabled = true;
    startAudioCapture(videoEl);
    return true;
  }

  async function copyWorkerCode() {
    try {
      const r = await fetch("./cloudflare_hls_proxy.js");
      if (!r.ok) return false;
      const txt = await r.text();
      await navigator.clipboard.writeText(txt);
      return true;
    } catch { return false; }
  }

  window.FnlWebPro = {
    state,
    wrapUrl,
    hasProxy,
    saveConfig,
    toggleAi,
    stopAi,
    copyWorkerCode,
    onChange(fn) { state.onStateChange = fn; emit(); }
  };
})();
