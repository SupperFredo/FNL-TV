/**
 * FNL-TV × Burra TV v2.1 — Moteur Web Pro Partagé (iOS · Pliable · Desktop · Tesla 15")
 * Proxy HLS Cloudflare + Traduction IA en direct avec TOUTES les API Gemini
 * (Auto Anti-429, 3.8 Flash, 3.5 Lite, 3.1 Lite, 3.6 Flash, 4 Hydrogen, 3 Flash, 2.5 Lite, 2.5 Flash)
 */
(function () {
  const PRESETS = [
    { id: "auto", label: "Auto Anti-429" },
    { id: "gemini-3.8-flash", label: "3.8 Flash" },
    { id: "gemini-3.5-flash-lite", label: "3.5 Lite" },
    { id: "gemini-3.1-flash-lite", label: "3.1 Lite" },
    { id: "gemini-3.6-flash", label: "3.6 Flash" },
    { id: "gemini-4-hydrogen", label: "4 Hydrogen" },
    { id: "gemini-3-flash-preview", label: "3 Flash" },
    { id: "gemini-2.5-flash-lite", label: "2.5 Lite" },
    { id: "gemini-2.5-flash", label: "2.5 Flash" }
  ];
  const DEFAULT_CASCADE = [
    "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.1-flash-lite",
    "gemini-3.6-flash", "gemini-4-hydrogen", "gemini-3-flash-preview",
    "gemini-2.5-flash-lite", "gemini-2.5-flash"
  ];
  const LANG_META = {
    fr: { name: "French", speech: "fr-FR" },
    pt: { name: "European Portuguese", speech: "pt-PT" },
    es: { name: "Spanish", speech: "es-ES" },
    en: { name: "English", speech: "en-US" }
  };
  const FONT_SIZES = { S: "0.78rem", M: "0.90rem", L: "1.06rem", XL: "1.24rem" };

  const state = {
    proxyUrl: (localStorage.getItem("fnl_hls_proxy_url") || "").trim(),
    forceProxy: localStorage.getItem("fnl_hls_force_proxy") === "1",
    geminiKey: (localStorage.getItem("fnl_web_gemini_key") || "").trim(),
    selectedModel: localStorage.getItem("fnl_web_gemini_model") || "auto",
    discoveredModels: JSON.parse(localStorage.getItem("fnl_web_gemini_discovered") || "[]"),
    anti429Enabled: localStorage.getItem("fnl_web_anti429") !== "0",
    targetLang: localStorage.getItem("fnl_web_ai_lang") || "fr",
    chunkSec: parseInt(localStorage.getItem("fnl_web_ai_chunk") || "5", 10) || 5,
    aiEnabled: false,
    ecoSubtitlesOnly: localStorage.getItem("fnl_web_ai_eco") !== "0",
    voiceEnabled: localStorage.getItem("fnl_web_ai_voice") === "1",
    duckVolume: parseFloat(localStorage.getItem("fnl_web_ai_duck") || "0.2"),
    fontSize: localStorage.getItem("fnl_web_ai_font") || "M",
    apiCalls: 0, cooldowns: {}, status: "Prêt", testNote: "", lastSubtitle: "",
    activeVideo: null, subtitleEl: null, audioCtx: null, sourceNode: null, processorNode: null,
    sourceMap: new WeakMap(), pcmChunks: [], pcmSamples: 0, inFlight: false, lastCueText: "", onStateChange: null
  };

  function emit() {
    if (typeof state.onStateChange === "function") { try { state.onStateChange({ ...state }); } catch {} }
    refreshModalUi();
  }
  function cleanProxyBase(raw) { return (raw || "").trim().replace(/\/+$/, "").replace(/\?url=$/i, ""); }
  function hasProxy() { return !!cleanProxyBase(state.proxyUrl); }
  function wrapUrl(url, force = false) {
    if (!url || !/^https?:\/\//i.test(url)) return url;
    const base = cleanProxyBase(state.proxyUrl);
    if (!base || url.startsWith(base) || url.includes("?url=http")) return url;
    if (!(force || state.forceProxy || state.aiEnabled || (location.protocol === "https:" && url.startsWith("http://")))) return url;
    return `${base}/?url=${encodeURIComponent(url)}`;
  }

  async function fetchWithTimeout(u, ms = 18000) {
    const ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    try {
      const r = await fetch(u, ctrl ? { signal: ctrl.signal } : undefined);
      return r;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchSmartText(url, opts = {}) {
    const timeoutMs = opts.timeoutMs || 20000;
    const base = cleanProxyBase(state.proxyUrl);
    const isHttpsPage = location.protocol === "https:";
    const isHttpTarget = /^http:\/\//i.test(url);
    const attempts = [];

    if (base) {
      attempts.push({ u: `${base}/?url=${encodeURIComponent(url)}`, via: "Cloudflare Worker" });
    }
    if (!isHttpsPage || !isHttpTarget) {
      attempts.push({ u: url, via: "Direct" });
    }
    if (isHttpTarget) {
      const httpsAlt = url.replace(/^http:\/\//i, "https://").replace(/:80\//, "/");
      if (httpsAlt !== url) attempts.push({ u: httpsAlt, via: "Direct HTTPS" });
    }
    attempts.push({ u: `https://corsproxy.io/?url=${encodeURIComponent(url)}`, via: "Relais CORS #1" });
    attempts.push({ u: `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`, via: "Relais CORS #2" });
    attempts.push({ u: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`, via: "Relais CORS #3" });

    let lastErr = "";
    for (const att of attempts) {
      try {
        const r = await fetchWithTimeout(att.u, timeoutMs);
        if (r && r.ok) {
          const text = await r.text();
          if (text && text.trim().length > 0 && !/^\s*<!doctype html/i.test(text) && !text.startsWith("Proxy error:")) {
            return { ok: true, text, via: att.via, status: r.status };
          }
          lastErr = `${att.via}: réponse vide/HTML (HTTP ${r.status})`;
        } else if (r) {
          lastErr = `${att.via}: HTTP ${r.status}`;
        }
      } catch (e) {
        lastErr = `${att.via}: ${e && e.name === "AbortError" ? "timeout" : (e && e.message) || "bloqué CORS/HTTP"}`;
      }
    }
    return {
      ok: false, text: "", via: "", status: 0,
      error: base
        ? `Serveur inaccessible via Worker (${lastErr}). Vérifie l'URL serveur/port ou mets à jour le Worker v5.3.`
        : `Serveur HTTP/CORS bloqué par le navigateur (${lastErr}). Configure ton Proxy Cloudflare Worker gratuit dans Sync !`
    };
  }

  function parseXtreamFromInput(serverRaw, userRaw, passRaw) {
    let srv = (serverRaw || "").trim();
    let user = (userRaw || "").trim();
    let pass = (passRaw || "").trim();
    if (!srv) return { server: "", user, pass };
    if (!/^https?:\/\//i.test(srv)) srv = "http://" + srv;
    try {
      const u = new URL(srv);
      if (u.searchParams.get("username") && !user) user = u.searchParams.get("username").trim();
      if (u.searchParams.get("password") && !pass) pass = u.searchParams.get("password").trim();
      srv = `${u.protocol}//${u.host}`;
    } catch (_) {
      srv = srv.replace(/\/+$/, "");
    }
    return { server: srv.replace(/\/+$/, ""), user, pass };
  }

  function saveConfig(patch) {
    if (!patch) return;
    if (patch.proxyUrl !== undefined) { state.proxyUrl = cleanProxyBase(patch.proxyUrl); localStorage.setItem("fnl_hls_proxy_url", state.proxyUrl); }
    if (patch.forceProxy !== undefined) { state.forceProxy = !!patch.forceProxy; localStorage.setItem("fnl_hls_force_proxy", state.forceProxy ? "1" : "0"); }
    if (patch.geminiKey !== undefined) { state.geminiKey = (patch.geminiKey || "").trim(); localStorage.setItem("fnl_web_gemini_key", state.geminiKey); }
    if (patch.selectedModel !== undefined) { state.selectedModel = (patch.selectedModel || "auto").trim() || "auto"; localStorage.setItem("fnl_web_gemini_model", state.selectedModel); }
    if (patch.anti429Enabled !== undefined) { state.anti429Enabled = !!patch.anti429Enabled; localStorage.setItem("fnl_web_anti429", state.anti429Enabled ? "1" : "0"); }
    if (patch.targetLang !== undefined && LANG_META[patch.targetLang]) { state.targetLang = patch.targetLang; localStorage.setItem("fnl_web_ai_lang", patch.targetLang); }
    if (patch.chunkSec !== undefined) { state.chunkSec = Math.max(2, Math.min(8, parseInt(patch.chunkSec, 10) || 5)); localStorage.setItem("fnl_web_ai_chunk", String(state.chunkSec)); }
    if (patch.ecoSubtitlesOnly !== undefined) { state.ecoSubtitlesOnly = !!patch.ecoSubtitlesOnly; localStorage.setItem("fnl_web_ai_eco", state.ecoSubtitlesOnly ? "1" : "0"); if (state.ecoSubtitlesOnly) { state.voiceEnabled = false; localStorage.setItem("fnl_web_ai_voice", "0"); } }
    if (patch.voiceEnabled !== undefined) { state.voiceEnabled = !!patch.voiceEnabled; localStorage.setItem("fnl_web_ai_voice", state.voiceEnabled ? "1" : "0"); if (state.voiceEnabled) { state.ecoSubtitlesOnly = false; localStorage.setItem("fnl_web_ai_eco", "0"); } }
    if (patch.duckVolume !== undefined) { state.duckVolume = Math.max(0, Math.min(0.6, parseFloat(patch.duckVolume) || 0)); localStorage.setItem("fnl_web_ai_duck", String(state.duckVolume)); }
    if (patch.fontSize !== undefined && FONT_SIZES[patch.fontSize]) { state.fontSize = patch.fontSize; localStorage.setItem("fnl_web_ai_font", patch.fontSize); if (state.subtitleEl) state.subtitleEl.style.fontSize = FONT_SIZES[state.fontSize]; }
    emit();
  }

  function buildCandidatePool() {
    const base = [];
    if (state.selectedModel && state.selectedModel !== "auto") base.push(state.selectedModel.replace(/^models\//, ""));
    for (const m of state.discoveredModels) { const c = String(m || "").replace(/^models\//, ""); if (c && !base.includes(c)) base.push(c); }
    for (const m of DEFAULT_CASCADE) { if (!base.includes(m)) base.push(m); }
    return state.anti429Enabled ? base : base.slice(0, 1);
  }

  async function scanModels() {
    if (!state.geminiKey) { state.testNote = "Entre d'abord ta clé API Gemini (AIza...)"; emit(); return []; }
    state.testNote = "Scan des modèles Gemini sur ta clé..."; emit();
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(state.geminiKey)}`);
      if (!r.ok) { state.testNote = `Échec scan (HTTP ${r.status})`; emit(); return []; }
      const data = await r.json();
      const found = (data.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map((m) => String(m.name || "").replace(/^models\//, ""))
        .filter((id) => /^gemini-/i.test(id) && !/embedding|aqa|tts|imagen/i.test(id))
        .slice(0, 16);
      state.discoveredModels = found;
      localStorage.setItem("fnl_web_gemini_discovered", JSON.stringify(found));
      state.testNote = found.length ? `${found.length} modèle(s) Gemini détecté(s)` : "Aucun modèle détecté";
      emit(); return found;
    } catch { state.testNote = "Erreur réseau scan API"; emit(); return []; }
  }

  async function testKey() {
    if (!state.geminiKey) { state.testNote = "Entre d'abord ta clé API Gemini"; emit(); return false; }
    state.testNote = "Test en cours..."; emit();
    const res = await callGemini([{ text: "Reply OK only." }]);
    state.testNote = res ? `Clé Gemini valide (${state.status})` : `Échec test : ${state.status}`;
    emit(); return !!res;
  }

  function encodeWav16kBase64(floatChunks, inputRate) {
    let totalLen = 0; for (const c of floatChunks) totalLen += c.length; if (!totalLen) return null;
    const merged = new Float32Array(totalLen); let offset = 0, sumSq = 0;
    for (const c of floatChunks) { merged.set(c, offset); for (let i = 0; i < c.length; i++) sumSq += c[i] * c[i]; offset += c.length; }
    if (Math.sqrt(sumSq / totalLen) < 0.004) return null;
    const targetRate = 16000, ratio = inputRate / targetRate, outLen = Math.max(1, Math.floor(totalLen / ratio));
    const buffer = new ArrayBuffer(44 + outLen * 2), view = new DataView(buffer);
    function w(pos, s) { for (let i = 0; i < s.length; i++) view.setUint8(pos + i, s.charCodeAt(i)); }
    w(0, "RIFF"); view.setUint32(4, 36 + outLen * 2, true); w(8, "WAVE"); w(12, "fmt "); view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, targetRate, true); view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true); view.setUint16(34, 16, true); w(36, "data"); view.setUint32(40, outLen * 2, true);
    let p = 44;
    for (let i = 0; i < outLen; i++) {
      const s = Math.max(-1, Math.min(1, merged[Math.min(totalLen - 1, Math.floor(i * ratio))]));
      view.setInt16(p, s < 0 ? s * 0x8000 : s * 0x7FFF, true); p += 2;
    }
    const bytes = new Uint8Array(buffer); let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  async function callGemini(parts) {
    if (!state.geminiKey) { state.status = "Clé API Gemini requise"; emit(); return ""; }
    const pool = buildCandidatePool(), now = Date.now();
    const tryList = pool.filter((m) => (state.cooldowns[m] || 0) <= now);
    for (const model of (tryList.length ? tryList : pool)) {
      try {
        state.apiCalls++; emit();
        const allK = state.geminiKey.split(/[\r\n,;\s]+/).map(x => x.trim()).filter(x => x.length >= 20);
        const activeK = allK.length ? allK[state.apiCalls % allK.length] : state.geminiKey;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(activeK)}`;
        const resp = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts }], generationConfig: { temperature: 0.2, maxOutputTokens: 120 } }) });
        if (resp.status === 429) { state.cooldowns[model] = Date.now() + 65_000; state.status = `Anti-429 : rotation ${model}...`; emit(); continue; }
        if (resp.status === 404 || resp.status === 400) { state.cooldowns[model] = Date.now() + 300_000; continue; }
        if (!resp.ok) { state.status = `Gemini HTTP ${resp.status}`; emit(); return ""; }
        const data = await resp.json();
        const text = (data?.candidates?.[0]?.content?.parts || []).map((x) => x.text || "").join(" ").trim();
        state.status = `IA Active · ${model.replace("gemini-", "")} (${state.apiCalls} req)`; emit(); return text;
      } catch { state.cooldowns[model] = Date.now() + 20_000; }
    }
    return "";
  }

  function showSubtitle(text) {
    state.lastSubtitle = text;
    if (state.subtitleEl) {
      state.subtitleEl.style.fontSize = FONT_SIZES[state.fontSize] || FONT_SIZES.M;
      state.subtitleEl.textContent = text;
      state.subtitleEl.style.display = text ? "block" : "none";
    }
    if (text && state.voiceEnabled && !state.ecoSubtitlesOnly && "speechSynthesis" in window) {
      const v = state.activeVideo, prevVol = v ? v.volume : 1;
      try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = (LANG_META[state.targetLang] || LANG_META.fr).speech; utt.rate = 1.08;
        utt.onstart = () => { if (v && !v.muted) v.volume = Math.min(prevVol, state.duckVolume); };
        utt.onend = utt.onerror = () => { if (v) v.volume = prevVol; };
        window.speechSynthesis.speak(utt);
      } catch { if (v) v.volume = prevVol; }
    }
  }

  async function processAudioChunk(chunks, sampleRate) {
    if (!state.aiEnabled || state.inFlight || !state.activeVideo || state.activeVideo.paused) return;
    const wavB64 = encodeWav16kBase64(chunks, sampleRate); if (!wavB64) return;
    state.inFlight = true;
    try {
      const targetName = (LANG_META[state.targetLang] || LANG_META.fr).name;
      const tr = await callGemini([
        { text: `Listen to this ${state.chunkSec}-second live TV audio clip. Translate spoken speech naturally into ${targetName}. Return ONLY the translated subtitle line (max 22 words). If silence/music, return empty.` },
        { inline_data: { mime_type: "audio/wav", data: wavB64 } }
      ]);
      const clean = tr.replace(/^["'\s]+|["'\s]+$/g, "");
      if (clean && !/^(silence|music|musique|aucune parole|none|empty|\.\.\.)$/i.test(clean)) showSubtitle(clean);
    } finally { state.inFlight = false; }
  }

  function attachTextTrackFallback(videoEl) {
    if (!videoEl || !videoEl.textTracks) return;
    const hook = (track) => {
      if (track._fnlHooked) return; track._fnlHooked = true; track.mode = "hidden";
      track.oncuechange = async () => {
        if (!state.aiEnabled || state.inFlight) return;
        const cue = track.activeCues && track.activeCues[0];
        const raw = (cue && cue.text ? cue.text : "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        if (!raw || raw === state.lastCueText || raw.length < 3) return;
        state.lastCueText = raw; state.inFlight = true;
        try {
          const targetName = (LANG_META[state.targetLang] || LANG_META.fr).name;
          const tr = await callGemini([{ text: `Translate this TV caption concisely into ${targetName}. Return ONLY translation:\n${raw}` }]);
          if (tr) showSubtitle(tr);
        } finally { state.inFlight = false; }
      };
    };
    for (let i = 0; i < videoEl.textTracks.length; i++) hook(videoEl.textTracks[i]);
    videoEl.textTracks.onaddtrack = (e) => { if (e.track) hook(e.track); };
  }

  function startAudioCapture(videoEl) {
    if (!videoEl) return;
    attachTextTrackFallback(videoEl);
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { state.status = "Mode CC actif"; emit(); return; }
      if (!state.audioCtx) state.audioCtx = new AC();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
      let srcNode = state.sourceMap.get(videoEl);
      if (!srcNode) { srcNode = state.audioCtx.createMediaElementSource(videoEl); state.sourceMap.set(videoEl, srcNode); }
      if (state.processorNode) { try { state.processorNode.disconnect(); } catch {} }
      const proc = state.audioCtx.createScriptProcessor(4096, 1, 1);
      const sampleRate = state.audioCtx.sampleRate || 48000;
      state.pcmChunks = []; state.pcmSamples = 0;
      proc.onaudioprocess = (ev) => {
        if (!state.aiEnabled || !state.activeVideo || state.activeVideo.paused) return;
        const inp = ev.inputBuffer.getChannelData(0), cp = new Float32Array(inp.length); cp.set(inp);
        state.pcmChunks.push(cp); state.pcmSamples += cp.length;
        if (state.pcmSamples >= sampleRate * state.chunkSec) {
          const batch = state.pcmChunks; state.pcmChunks = []; state.pcmSamples = 0;
          processAudioChunk(batch, sampleRate);
        }
      };
      srcNode.connect(state.audioCtx.destination); srcNode.connect(proc); proc.connect(state.audioCtx.destination);
      state.sourceNode = srcNode; state.processorNode = proc;
      state.status = hasProxy() ? `IA Active · ${state.selectedModel}` : `IA Active (Proxy Cloudflare conseillé pour CORS)`; emit();
    } catch { state.status = "Mode Trad CC (ajoute le Proxy Cloudflare pour l'audio)"; emit(); }
  }

  function stopAi() {
    state.aiEnabled = false; state.pcmChunks = []; state.pcmSamples = 0;
    try { window.speechSynthesis?.cancel(); } catch {}
    showSubtitle(""); state.status = "Traduction IA désactivée"; emit();
  }
  function toggleAi(videoEl, subtitleEl) {
    if (videoEl) state.activeVideo = videoEl;
    if (subtitleEl) state.subtitleEl = subtitleEl;
    if (state.aiEnabled) { stopAi(); return false; }
    if (!state.geminiKey) { state.status = "Ajoute ta clé API Gemini gratuite"; emit(); return false; }
    state.aiEnabled = true; startAudioCapture(state.activeVideo); return true;
  }
  async function copyWorkerCode() {
    try { const r = await fetch("./cloudflare_hls_proxy.js"); if (!r.ok) return false; await navigator.clipboard.writeText(await r.text()); return true; } catch { return false; }
  }

  function ensureAiModal() {
    let bg = document.getElementById("fnlWebAiModalBg");
    if (bg) return bg;
    bg = document.createElement("div"); bg.id = "fnlWebAiModalBg";
    bg.style.cssText = "position:fixed;inset:0;z-index:260;background:rgba(0,0,0,0.82);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:12px;";
    bg.onclick = (e) => { if (e.target === bg) bg.style.display = "none"; };
    bg.innerHTML = `
      <div style="width:100%;max-width:540px;max-height:88vh;overflow-y:auto;background:#111119;border-radius:18px;padding:16px;color:#F6F6FB;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div><div style="font-weight:900;font-size:1rem;">Traduction IA · Toutes les API Gemini</div><div id="fnlAiMStatus" style="font-size:0.74rem;color:#10E882;margin-top:2px;">Prêt</div></div>
          <button id="fnlAiMClose" style="background:#1F1F30;color:#fff;border:none;border-radius:9px;padding:7px 12px;font-weight:800;cursor:pointer;">Fermer</button>
        </div>
        <button id="fnlAiMToggleBtn" style="width:100%;background:#E50914;color:#fff;border:none;border-radius:11px;padding:11px;font-weight:900;font-size:0.86rem;cursor:pointer;">Activer la Traduction IA sur la vidéo</button>
        <div style="background:#191926;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:0.76rem;font-weight:800;color:#B4B4C8;">Clé API Gemini (aistudio.google.com/apikey)</div>
          <input id="fnlAiMKey" type="password" placeholder="AIza..." style="width:100%;background:#09090F;color:#fff;border:none;border-radius:9px;padding:9px 11px;font-size:0.84rem;outline:none;" />
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="fnlAiMSaveKey" style="flex:1;background:#1E3A5F;color:#fff;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:0.76rem;cursor:pointer;">Sauver</button>
            <button id="fnlAiMTestKey" style="flex:1;background:#0E7A45;color:#fff;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:0.76rem;cursor:pointer;">Tester</button>
            <button id="fnlAiMScanModels" style="flex:1;background:#4C1D95;color:#fff;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:0.76rem;cursor:pointer;">Scanner API</button>
          </div>
          <div id="fnlAiMNote" style="font-size:0.73rem;color:#FFB820;"></div>
        </div>
        <div style="background:#191926;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:0.76rem;font-weight:800;color:#B4B4C8;">Modèle Gemini (Auto Anti-429 ou choix manuel)</div>
          <div id="fnlAiMPresets" style="display:flex;gap:5px;flex-wrap:wrap;"></div>
          <div id="fnlAiMDiscoveredWrap" style="display:none;flex-direction:column;gap:5px;"><div style="font-size:0.72rem;font-weight:800;color:#10E882;">Modèles détectés sur ta clé :</div><div id="fnlAiMDiscovered" style="display:flex;gap:5px;flex-wrap:wrap;"></div></div>
          <input id="fnlAiMCustomModel" placeholder="ID modèle personnalisé (ex: gemini-3.8-flash)" style="width:100%;background:#09090F;color:#fff;border:none;border-radius:9px;padding:8px 10px;font-size:0.8rem;outline:none;" />
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <label style="display:flex;align-items:center;gap:7px;font-size:0.78rem;cursor:pointer;"><input id="fnlAiMAnti429" type="checkbox" /> Rotation Anti-429 multi-modèles</label>
            <button id="fnlAiMReset429" style="background:#26263A;color:#B4B4C8;border:none;border-radius:8px;padding:5px 9px;font-size:0.72rem;font-weight:700;cursor:pointer;">Reset 429</button>
          </div>
        </div>
        <div style="background:#191926;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div style="flex:1;min-width:130px;"><div style="font-size:0.72rem;color:#9A9AB2;margin-bottom:4px;">Traduire vers</div><select id="fnlAiMLang" style="width:100%;background:#09090F;color:#fff;border:none;border-radius:8px;padding:8px;font-size:0.8rem;"><option value="fr">Français</option><option value="pt">Português</option><option value="es">Español</option><option value="en">English</option></select></div>
            <div style="flex:1;min-width:130px;"><div style="font-size:0.72rem;color:#9A9AB2;margin-bottom:4px;">Cadence Audio</div><div id="fnlAiMCadence" style="display:flex;gap:4px;"></div></div>
          </div>
          <label style="display:flex;align-items:center;gap:7px;font-size:0.78rem;cursor:pointer;"><input id="fnlAiMEco" type="checkbox" /> Mode Éco API (Sous-titres seuls sans voix)</label>
          <label style="display:flex;align-items:center;gap:7px;font-size:0.78rem;cursor:pointer;"><input id="fnlAiMVoice" type="checkbox" /> Doublage Vocal Web gratuit (speechSynthesis + Ducking)</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
            <div style="display:flex;gap:4px;align-items:center;"><span style="font-size:0.72rem;color:#9A9AB2;">Son TV :</span><div id="fnlAiMDuck" style="display:flex;gap:4px;"></div></div>
            <div style="display:flex;gap:4px;align-items:center;"><span style="font-size:0.72rem;color:#9A9AB2;">Taille :</span><div id="fnlAiMFont" style="display:flex;gap:4px;"></div></div>
          </div>
        </div>
        <div style="background:#191926;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:7px;">
          <div style="font-size:0.76rem;font-weight:800;color:#B4B4C8;">Proxy HLS Cloudflare (débloque CORS &amp; Web Audio IA)</div>
          <input id="fnlAiMProxy" placeholder="https://fnltv-proxy.ton-compte.workers.dev" style="width:100%;background:#09090F;color:#fff;border:none;border-radius:9px;padding:8px 10px;font-size:0.8rem;outline:none;" />
          <div style="display:flex;gap:6px;">
            <button id="fnlAiMSaveProxy" style="flex:1;background:#0E7A45;color:#fff;border:none;border-radius:9px;padding:7px;font-weight:800;font-size:0.76rem;cursor:pointer;">Sauver Proxy</button>
            <button id="fnlAiMCopyWorker" style="flex:1;background:#26263A;color:#fff;border:none;border-radius:9px;padding:7px;font-weight:800;font-size:0.76rem;cursor:pointer;">Copier code Worker</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(bg);
    document.getElementById("fnlAiMClose").onclick = () => { bg.style.display = "none"; };
    document.getElementById("fnlAiMToggleBtn").onclick = () => {
      saveConfig({ geminiKey: document.getElementById("fnlAiMKey").value.trim(), selectedModel: document.getElementById("fnlAiMCustomModel").value.trim() || state.selectedModel });
      toggleAi(state.activeVideo, state.subtitleEl);
    };
    document.getElementById("fnlAiMSaveKey").onclick = () => { saveConfig({ geminiKey: document.getElementById("fnlAiMKey").value, selectedModel: document.getElementById("fnlAiMCustomModel").value || state.selectedModel }); state.testNote = "Clé & modèle enregistrés"; emit(); };
    document.getElementById("fnlAiMTestKey").onclick = () => { saveConfig({ geminiKey: document.getElementById("fnlAiMKey").value, selectedModel: document.getElementById("fnlAiMCustomModel").value || state.selectedModel }); testKey(); };
    document.getElementById("fnlAiMScanModels").onclick = () => { saveConfig({ geminiKey: document.getElementById("fnlAiMKey").value }); scanModels(); };
    document.getElementById("fnlAiMAnti429").onchange = (e) => saveConfig({ anti429Enabled: e.target.checked });
    document.getElementById("fnlAiMReset429").onclick = () => { state.cooldowns = {}; state.testNote = "Pauses Anti-429 réinitialisées"; emit(); };
    document.getElementById("fnlAiMLang").onchange = (e) => saveConfig({ targetLang: e.target.value });
    document.getElementById("fnlAiMEco").onchange = (e) => saveConfig({ ecoSubtitlesOnly: e.target.checked });
    document.getElementById("fnlAiMVoice").onchange = (e) => saveConfig({ voiceEnabled: e.target.checked });
    document.getElementById("fnlAiMSaveProxy").onclick = () => { saveConfig({ proxyUrl: document.getElementById("fnlAiMProxy").value, forceProxy: true }); state.testNote = "Proxy Cloudflare enregistré"; emit(); };
    document.getElementById("fnlAiMCopyWorker").onclick = async () => { state.testNote = (await copyWorkerCode()) ? "Code Worker copié !" : "Ouvre docs/cloudflare_hls_proxy.js"; emit(); };
    return bg;
  }

  function refreshModalUi() {
    const bg = document.getElementById("fnlWebAiModalBg"); if (!bg) return;
    const stEl = document.getElementById("fnlAiMStatus"); if (stEl) stEl.textContent = state.status;
    const noteEl = document.getElementById("fnlAiMNote"); if (noteEl) noteEl.textContent = state.testNote;
    const tBtn = document.getElementById("fnlAiMToggleBtn");
    if (tBtn) { tBtn.textContent = state.aiEnabled ? `Couper la Traduction IA (${state.apiCalls} req)` : "Activer la Traduction IA sur la vidéo"; tBtn.style.background = state.aiEnabled ? "#0E7A45" : "#E50914"; }
    const kEl = document.getElementById("fnlAiMKey"); if (kEl && document.activeElement !== kEl) kEl.value = state.geminiKey;
    const cmEl = document.getElementById("fnlAiMCustomModel"); if (cmEl && document.activeElement !== cmEl) cmEl.value = state.selectedModel;
    const pEl = document.getElementById("fnlAiMProxy"); if (pEl && document.activeElement !== pEl) pEl.value = state.proxyUrl;
    document.getElementById("fnlAiMAnti429").checked = state.anti429Enabled;
    document.getElementById("fnlAiMLang").value = state.targetLang;
    document.getElementById("fnlAiMEco").checked = state.ecoSubtitlesOnly;
    document.getElementById("fnlAiMVoice").checked = state.voiceEnabled;
    const ps = (act) => `background:${act ? "#E50914" : "#26263A"};color:#fff;border:none;border-radius:8px;padding:5px 8px;font-size:0.72rem;font-weight:800;cursor:pointer;`;
    const pr = document.getElementById("fnlAiMPresets");
    pr.innerHTML = PRESETS.map((p) => `<button data-mid="${p.id}" style="${ps(state.selectedModel === p.id)}">${p.label}</button>`).join("");
    pr.querySelectorAll("button").forEach((b) => { b.onclick = () => saveConfig({ selectedModel: b.dataset.mid }); });
    const dw = document.getElementById("fnlAiMDiscoveredWrap"), db = document.getElementById("fnlAiMDiscovered");
    dw.style.display = state.discoveredModels.length ? "flex" : "none";
    db.innerHTML = state.discoveredModels.map((id) => `<button data-mid="${id}" style="${ps(state.selectedModel === id)}">${id.replace(/^gemini-/, "")}</button>`).join("");
    db.querySelectorAll("button").forEach((b) => { b.onclick = () => saveConfig({ selectedModel: b.dataset.mid }); });
    const cb = document.getElementById("fnlAiMCadence");
    cb.innerHTML = [2, 3, 5, 8].map((s) => `<button data-sec="${s}" style="${ps(state.chunkSec === s)}">${s}s</button>`).join("");
    cb.querySelectorAll("button").forEach((b) => { b.onclick = () => saveConfig({ chunkSec: parseInt(b.dataset.sec, 10) }); });
    const dk = document.getElementById("fnlAiMDuck");
    dk.innerHTML = [[0, "0%"], [0.2, "20%"], [0.45, "45%"]].map(([v, l]) => `<button data-v="${v}" style="${ps(Math.abs(state.duckVolume - v) < 0.05)}">${l}</button>`).join("");
    dk.querySelectorAll("button").forEach((b) => { b.onclick = () => saveConfig({ duckVolume: parseFloat(b.dataset.v) }); });
    const fb = document.getElementById("fnlAiMFont");
    fb.innerHTML = ["S", "M", "L", "XL"].map((sz) => `<button data-sz="${sz}" style="${ps(state.fontSize === sz)}">${sz}</button>`).join("");
    fb.querySelectorAll("button").forEach((b) => { b.onclick = () => saveConfig({ fontSize: b.dataset.sz }); });
  }

  function openAiModal(videoEl, subtitleEl) {
    if (videoEl) state.activeVideo = videoEl;
    if (subtitleEl) state.subtitleEl = subtitleEl;
    const bg = ensureAiModal(); refreshModalUi(); bg.style.display = "flex";
  }

  window.FnlWebPro = { PRESETS, state, wrapUrl, hasProxy, fetchSmartText, parseXtreamFromInput, saveConfig, scanModels, testKey, toggleAi, stopAi, openAiModal, copyWorkerCode, onChange(fn) { state.onStateChange = fn; emit(); } };
})();
