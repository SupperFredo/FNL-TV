// FNL-TV × Burra TV Shared Web & Tesla Engine (I18N FR/PT/ES + GitHub Sync + CRUD + Voice)
const BURRA_I18N = {
  fr: {
    flag: "🇫🇷", name: "Français", speech: "fr-FR",
    all: "Tout", es: "ES", pt: "PT", fr: "FR", foot: "Sports", nhl: "NHL", fav: "Favoris", custom: "Perso", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Chaîne", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nom ou n° (1, Extremadura, RTP, Foot, NHL...)",
    ready: "FNL-TV × Burra TV — Prêt",
    theater: "Plein écran", showList: "Chaînes",
    save: "Enregistrer", close: "Fermer", del: "Masquer / Suppr.", autoMeta: "Auto Logo & Guide EPG",
    syncPull: "Synchroniser", syncPush: "Envoyer sur GitHub",
    editorAdd: "Ajouter une chaîne", editorEdit: "Modifier la chaîne",
    voiceListening: "🎙️ Parle maintenant (ex: 'TV Galicia', 'Chaîne 3', 'RTP 1')..."
  },
  pt: {
    flag: "🇵🇹", name: "Português", speech: "pt-PT",
    all: "Tudo", es: "ES", pt: "PT", fr: "FR", sport: "Desporto", fav: "Favoris", custom: "Meus", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Canal", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nome ou n.º (1, RTP, SIC, TVG, Futebol...)",
    ready: "FNL-TV × Burra TV — Pronto",
    theater: "Ecrã inteiro", showList: "Canais",
    save: "Guardar", close: "Fechar", del: "Ocultar / Apagar", autoMeta: "✨ Auto Logótipo & Guia EPG",
    syncPull: "⬇️ Sincronizar", syncPush: "⬆️ Enviar para GitHub",
    editorAdd: "Adicionar canal", editorEdit: "Editar canal",
    voiceListening: "🎙️ Fala agora (ex: 'RTP 1', 'Canal 2', 'SIC')..."
  },
  es: {
    flag: "🇪🇸", name: "Español", speech: "es-ES",
    all: "Todo", es: "ES", pt: "PT", fr: "FR", sport: "Deportes", fav: "Favoris", custom: "Míos", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Canal", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nombre o n.º (1, Extremadura, TVG, Sur...)",
    ready: "FNL-TV × Burra TV — Listo",
    theater: "Pantalla completa", showList: "Canales",
    save: "Guardar", close: "Cerrar", del: "Ocultar / Borrar", autoMeta: "✨ Auto Logo y Guía EPG",
    syncPull: "⬇️ Sincronizar", syncPush: "⬆️ Subir a GitHub",
    editorAdd: "Añadir canal", editorEdit: "Editar canal",
    voiceListening: "🎙️ Habla ahora (ej: 'Extremadura', 'Canal 3')..."
  }
};

const BurraStore = {
  getLang() { return localStorage.getItem("burra_lang") || "fr"; },
  setLang(l) { localStorage.setItem("burra_lang", l); },
  t() { return BURRA_I18N[this.getLang()] || BURRA_I18N.fr; },

  getSyncCfg() {
    return {
      owner: localStorage.getItem("burra_gh_owner") || "SupperFredo",
      repo: localStorage.getItem("burra_gh_repo") || "FNL TV",
      branch: localStorage.getItem("burra_gh_branch") || "main",
      token: localStorage.getItem("burra_gh_token") || ""
    };
  },
  saveSyncCfg(cfg) {
    localStorage.setItem("burra_gh_owner", (cfg.owner || "SupperFredo").trim());
    localStorage.setItem("burra_gh_repo", (cfg.repo || "FNL TV").trim());
    localStorage.setItem("burra_gh_branch", (cfg.branch || "main").trim());
    localStorage.setItem("burra_gh_token", (cfg.token || "").trim());
  },

  getLocalSync() {
    try {
      const raw = localStorage.getItem("burra_user_sync");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { version: 1, updated_at: "", custom_channels: [], channel_overrides: {}, custom_order: [], favorites: ["extremadura_tv", "tv_galicia", "andalucia_tv"], hidden_ids: [] };
  },
  saveLocalSync(data) {
    data.updated_at = new Date().toISOString();
    localStorage.setItem("burra_user_sync", JSON.stringify(data));
  },

  async pullSyncFromGitHub() {
    const cfg = this.getSyncCfg();
    try {
      let jsonStr = null;
      if (cfg.token) {
        const res = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/docs/data/user_sync.json?ref=${cfg.branch}`, {
          headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json" }
        });
        if (res.ok) {
          const obj = await res.json();
          jsonStr = decodeURIComponent(escape(atob((obj.content || "").replace(/\n/g, ""))));
        }
      }
      if (!jsonStr) {
        const res = await fetch(`https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch}/docs/data/user_sync.json?t=${Date.now()}`);
        if (res.ok) jsonStr = await res.text();
      }
      if (jsonStr) {
        const parsed = JSON.parse(jsonStr);
        this.saveLocalSync(parsed);
        return parsed;
      }
    } catch (e) { console.warn("Sync pull:", e); }
    return this.getLocalSync();
  },

  async pushSyncToGitHub(data) {
    this.saveLocalSync(data);
    const cfg = this.getSyncCfg();
    if (!cfg.token) return { ok: false, msg: "Sauvegardé en local (ajoute ton Token GitHub dans ☁️ Sync pour TV/Mobile/Tesla)" };
    try {
      const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/docs/data/user_sync.json`;
      let sha = null;
      const g = await fetch(`${apiUrl}?ref=${cfg.branch}`, {
        headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json" }
      });
      if (g.ok) sha = (await g.json()).sha;
      const contentB64 = btoa(unescape(encodeURIComponent(JSON.stringify(data, null, 2))));
      const body = { message: `sync: FNL TV Web/Tesla (${(data.custom_channels || []).length} custom)`, content: contentB64, branch: cfg.branch };
      if (sha) body.sha = sha;
      const p = await fetch(apiUrl, {
        method: "PUT",
        headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!p.ok) return { ok: false, msg: `Erreur GitHub HTTP ${p.status}` };
      return { ok: true, msg: `☁️ Synchronisé sur ${cfg.owner}/${cfg.repo} !` };
    } catch (e) {
      return { ok: false, msg: String(e) };
    }
  },

  mergeCatalog(baseCatalog, syncData) {
    const hidden = new Set(syncData.hidden_ids || []);
    const overrides = syncData.channel_overrides || {};
    const customList = syncData.custom_channels || [];

    const base = (baseCatalog.channels || []).filter(c => !hidden.has(c.id)).map(c => {
      const ov = overrides[c.id];
      if (!ov) return c;
      return {
        ...c,
        name: ov.name || c.name,
        country: ov.country || c.country,
        region: ov.region || c.region,
        logo: ov.logo !== undefined ? ov.logo : c.logo,
        epg_id: ov.epg_id !== undefined ? ov.epg_id : c.epg_id,
        web_player: ov.web_player !== undefined ? ov.web_player : c.web_player,
        replay_url: ov.replay_url !== undefined ? ov.replay_url : c.replay_url,
        required_vpn: ov.required_vpn !== undefined ? ov.required_vpn : c.required_vpn,
        works_in_france: ov.works_in_france !== undefined ? ov.works_in_france : c.works_in_france,
        streams: (ov.streams && ov.streams.length) ? ov.streams : c.streams
      };
    });
    const baseIds = new Set(base.map(c => c.id));
    const extras = customList.filter(c => !baseIds.has(c.id) && !hidden.has(c.id));
    let combined = [...extras, ...base];

    const order = syncData.custom_order || [];
    if (order.length) {
      const map = new Map(combined.map(c => [c.id, c]));
      const ordered = [];
      const seen = new Set();
      order.forEach(id => { if (map.has(id) && !seen.has(id)) { ordered.push(map.get(id)); seen.add(id); } });
      combined.forEach(c => { if (!seen.has(c.id)) ordered.push(c); });
      combined = ordered;
    }
    return combined.map((c, idx) => ({ ...c, _num: idx + 1 }));
  },

  autoSuggestMeta(name, country, url, channels) {
    const norm = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const nq = norm(name);
    let logo = "", epg = "";
    if (nq) {
      const m = channels.find(c => norm(c.name) === nq) || channels.find(c => norm(c.name).includes(nq));
      if (m) { logo = m.logo || ""; epg = m.epg_id || ""; }
    }
    if (!logo && url && url.startsWith("http")) {
      try { logo = `https://www.google.com/s2/favicons?sz=128&domain=${new URL(url).hostname}`; } catch (_) {}
    }
    if (!epg && nq) {
      const pascal = name.split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join("");
      const tld = ({ PT: "pt", FR: "fr", UK: "uk", CH: "ch", BE: "be" }[country] || "es");
      epg = `${pascal}.${tld}`;
    }
    return { logo, epg };
  },

  startVoice(onCommand, onToast) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { onToast("Reconnaissance vocale non supportée sur ce navigateur"); return; }
    const rec = new SR();
    rec.lang = this.t().speech;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    onToast(this.t().voiceListening);
    rec.onresult = (ev) => {
      const spoken = ev.results[0][0].transcript || "";
      onCommand(spoken);
    };
    rec.onerror = () => onToast("Micro non autorisé ou indisponible");
    rec.start();
  }
};


/* FNL-TV v2.3 — Cross-Device Netflix Resume (watch_progress) + Auto-Dismiss What's New */
(function () {
  const FNL_WEB_VER = "2.4.0";
  window.FnlCrossDevice = {
    getProgressList() {
      try {
        const s = (typeof BurraStore !== "undefined" && BurraStore.loadLocalSync) ? BurraStore.loadLocalSync() : JSON.parse(localStorage.getItem("fnl_user_sync_v1") || "{}");
        return Array.isArray(s.watch_progress) ? s.watch_progress : [];
      } catch { return []; }
    },
    getResumeSec(url, title) {
      const hit = this.getProgressList().find(x => x.stream_url === url || (title && x.title && x.title.toLowerCase() === title.toLowerCase()));
      return hit ? Math.floor((hit.position_ms || 0) / 1000) : 0;
    },
    saveProgress(item, pushCloud = false) {
      if (!item || !item.stream_url || !item.duration_ms || item.duration_ms < 30000) return;
      try {
        const s = (typeof BurraStore !== "undefined" && BurraStore.loadLocalSync) ? BurraStore.loadLocalSync() : {};
        const done = item.position_ms >= item.duration_ms * 0.94;
        const list = (Array.isArray(s.watch_progress) ? s.watch_progress : []).filter(x => x.stream_url !== item.stream_url && x.title !== item.title);
        if (!done && item.position_ms >= 10000) {
          list.unshift({ id: item.id || ("wp_" + Date.now()), title: item.title || "Vidéo", type: item.type || "movie", stream_url: item.stream_url, poster: item.poster || "", source_name: item.source_name || "FNL TV Web", season: item.season || 0, episode: item.episode || 0, position_ms: Math.floor(item.position_ms), duration_ms: Math.floor(item.duration_ms), updated_at: Date.now() });
        }
        s.watch_progress = list.slice(0, 40);
        if (typeof BurraStore !== "undefined" && BurraStore.saveLocalSync) {
          BurraStore.saveLocalSync(s);
          if (pushCloud && BurraStore.pushToGitHub) BurraStore.pushToGitHub(s).catch(() => {});
        }
      } catch {}
    },
    showWhatsNewOnce() {
      if (localStorage.getItem("fnl_web_seen_ver") === FNL_WEB_VER) return;
      let sec = 10;
      const bg = document.createElement("div");
      bg.style.cssText = "position:fixed;inset:0;z-index:290;background:rgba(5,5,10,0.78);display:flex;align-items:center;justify-content:center;padding:16px;";
      bg.innerHTML = `<div style="max-width:440px;width:100%;background:#111119;border:2px solid #fff;border-radius:16px;padding:16px;color:#fff;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.98rem;">Nouveautés FNL TV v${FNL_WEB_VER}</strong><span id="fnlWnSec" style="background:#E50914;border-radius:6px;padding:2px 7px;font-size:0.75rem;font-weight:800;">${sec}s</span></div>
        <div style="font-size:0.8rem;color:#D8D8E6;line-height:1.45;">• Reprise multi-appareils synchronisée (TV ↔ Mobile ↔ Web ↔ Tesla)<br>• Rotation Multi-Clés API Gemini (1 par ligne ou séparées par virgule)<br>• Effacement auto de la recherche au clic sur Tout / Pays</div>
        <button id="fnlWnOk" style="background:#E50914;color:#fff;border:none;border-radius:10px;padding:9px;font-weight:900;cursor:pointer;">OK · Compris</button>
      </div>`;
      const close = () => { localStorage.setItem("fnl_web_seen_ver", FNL_WEB_VER); bg.remove(); };
      bg.onclick = (e) => { if (e.target === bg) close(); };
      document.body.appendChild(bg);
      const okBtn = document.getElementById("fnlWnOk"); if (okBtn) okBtn.onclick = close;
      const iv = setInterval(() => { sec--; const sp = document.getElementById("fnlWnSec"); if (sp) sp.textContent = sec + "s"; if (sec <= 0) { clearInterval(iv); close(); } }, 1000);
    }
  };
  window.addEventListener("DOMContentLoaded", () => { setTimeout(() => { try { window.FnlCrossDevice.showWhatsNewOnce(); } catch {} }, 1200); });
})();
