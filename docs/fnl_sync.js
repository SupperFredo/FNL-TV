// FNL-TV x Burra TV Shared Web, iOS & Tesla Engine v4.7.0 (I18N FR/PT/ES + Selective Multi-Device GitHub Sync v2 + Cross-Device Resume + CRUD + Voice)
const BURRA_I18N = {
  fr: {
    flag: "FR", name: "Français", speech: "fr-FR",
    all: "Tout", es: "ES", pt: "PT", fr: "FR", foot: "Sports", nhl: "NHL", fav: "Favoris", custom: "Perso", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Chaîne", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nom ou n° (1, Extremadura, RTP, Foot, NHL...)",
    ready: "FNL-TV × Burra TV — Prêt",
    theater: "Plein écran", showList: "Chaînes",
    save: "Enregistrer", close: "Fermer", del: "Masquer / Suppr.", autoMeta: "Auto Logo & Guide EPG",
    syncPull: "Synchroniser", syncPush: "Envoyer sur GitHub",
    editorAdd: "Ajouter une chaîne", editorEdit: "Modifier la chaîne",
    voiceListening: "Parle maintenant (ex: 'TV Galicia', 'Chaîne 3', 'RTP 1')..."
  },
  pt: {
    flag: "PT", name: "Português", speech: "pt-PT",
    all: "Tudo", es: "ES", pt: "PT", fr: "FR", sport: "Desporto", fav: "Favoris", custom: "Meus", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Canal", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nome ou n.º (1, RTP, SIC, TVG, Futebol...)",
    ready: "FNL-TV × Burra TV — Pronto",
    theater: "Ecrã inteiro", showList: "Canais",
    save: "Guardar", close: "Fechar", del: "Ocultar / Apagar", autoMeta: "Auto Logótipo & Guia EPG",
    syncPull: "Sincronizar", syncPush: "Enviar para GitHub",
    editorAdd: "Adicionar canal", editorEdit: "Editar canal",
    voiceListening: "Fala agora (ex: 'RTP 1', 'Canal 2', 'SIC')..."
  },
  es: {
    flag: "ES", name: "Español", speech: "es-ES",
    all: "Todo", es: "ES", pt: "PT", fr: "FR", sport: "Deportes", fav: "Favoris", custom: "Míos", replay: "Replay",
    frOk: "Sans VPN", withVpn: "+ VPN", addCh: "+ Canal", syncBtn: "Sync", voiceBtn: "Voix",
    search: "Nombre o n.º (1, Extremadura, TVG, Sur...)",
    ready: "FNL-TV × Burra TV — Listo",
    theater: "Pantalla completa", showList: "Canales",
    save: "Guardar", close: "Cerrar", del: "Ocultar / Borrar", autoMeta: "Auto Logo y Guía EPG",
    syncPull: "Sincronizar", syncPush: "Subir a GitHub",
    editorAdd: "Añadir canal", editorEdit: "Editar canal",
    voiceListening: "Habla ahora (ej: 'Extremadura', 'Canal 3')..."
  }
};

function _fnlDetectWebDeviceMeta() {
  const path = (location.pathname || "").toLowerCase();
  const ua = (navigator.userAgent || "").toLowerCase();
  if (path.includes("tesla") || ua.includes("tesla")) {
    return { type: "Tesla", defaultName: 'Tesla 15"' };
  }
  if (path.includes("ios") || /iphone|ipad|ipod/.test(ua)) {
    return { type: "iOS PWA", defaultName: /ipad/.test(ua) ? "iPad Safari" : "iPhone Safari" };
  }
  return { type: "Web", defaultName: "Navigateur Web" };
}

function _fnlFixRepoName(raw) {
  const r = String(raw || "FNL-TV").trim();
  if (!r || r.toLowerCase() === "fnl tv" || r.toLowerCase() === "burratv") return "FNL-TV";
  return r.replace(/\s+/g, "-");
}

function _fnlEscHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const BurraStore = {
  _lastChId: "",
  _lastChName: "",

  getLang() { return localStorage.getItem("burra_lang") || "fr"; },
  setLang(l) { localStorage.setItem("burra_lang", l); },
  t() { return BURRA_I18N[this.getLang()] || BURRA_I18N.fr; },

  setLastChannel(id, name) {
    this._lastChId = String(id || "");
    this._lastChName = String(name || "");
  },

  getOrCreateDeviceId() {
    let id = (localStorage.getItem("burra_sync_device_id") || "").trim();
    if (!id) {
      const rnd = Math.random().toString(36).slice(2, 12);
      id = "web_" + rnd;
      localStorage.setItem("burra_sync_device_id", id);
    }
    return id;
  },

  getSyncCfg() {
    const meta = _fnlDetectWebDeviceMeta();
    const fallbackPat = (localStorage.getItem("fnl_ios_gh_pat") || "").trim();
    const token = (localStorage.getItem("burra_gh_token") || fallbackPat || "").trim();
    const rawLinked = (localStorage.getItem("burra_sync_linked_devices") || "").trim();
    const linkedDeviceIds = rawLinked ? rawLinked.split(",").map(s => s.trim()).filter(Boolean) : [];
    const savedMode = (localStorage.getItem("burra_sync_scope_mode") || "SELECTED").trim().toUpperCase();
    const syncScopeMode = ["SELECTED", "PROFILE", "ALL", "LOCAL"].includes(savedMode) ? savedMode : "SELECTED";
    return {
      owner: (localStorage.getItem("burra_gh_owner") || "SupperFredo").trim() || "SupperFredo",
      repo: _fnlFixRepoName(localStorage.getItem("burra_gh_repo") || "FNL-TV"),
      branch: (localStorage.getItem("burra_gh_branch") || "main").trim() || "main",
      token,
      deviceId: this.getOrCreateDeviceId(),
      deviceName: (localStorage.getItem("burra_sync_device_name") || meta.defaultName).trim() || meta.defaultName,
      profileName: (localStorage.getItem("burra_sync_profile_name") || "Principal").trim() || "Principal",
      deviceType: meta.type,
      syncScopeMode,
      linkedDeviceIds,
      syncWatchProgress: localStorage.getItem("burra_sync_watch_progress") !== "false",
      syncChannelsData: localStorage.getItem("burra_sync_channels_data") !== "false"
    };
  },

  saveSyncCfg(cfg) {
    const prev = this.getSyncCfg();
    const merged = { ...prev, ...(cfg || {}) };
    const cleanToken = (merged.token || "").trim();
    const cleanMode = ["SELECTED", "PROFILE", "ALL", "LOCAL"].includes(String(merged.syncScopeMode || "").toUpperCase())
      ? String(merged.syncScopeMode).toUpperCase()
      : "SELECTED";
    const linkedArr = Array.isArray(merged.linkedDeviceIds)
      ? [...new Set(merged.linkedDeviceIds.map(s => String(s || "").trim()).filter(Boolean))]
      : prev.linkedDeviceIds;

    localStorage.setItem("burra_gh_owner", (merged.owner || "SupperFredo").trim() || "SupperFredo");
    localStorage.setItem("burra_gh_repo", _fnlFixRepoName(merged.repo || "FNL-TV"));
    localStorage.setItem("burra_gh_branch", (merged.branch || "main").trim() || "main");
    localStorage.setItem("burra_gh_token", cleanToken);
    if (cleanToken) localStorage.setItem("fnl_ios_gh_pat", cleanToken);
    localStorage.setItem("burra_sync_device_name", (merged.deviceName || prev.deviceName).trim() || prev.deviceName);
    localStorage.setItem("burra_sync_profile_name", (merged.profileName || "Principal").trim() || "Principal");
    localStorage.setItem("burra_sync_scope_mode", cleanMode);
    localStorage.setItem("burra_sync_linked_devices", linkedArr.join(","));
    localStorage.setItem("burra_sync_watch_progress", merged.syncWatchProgress !== false ? "true" : "false");
    localStorage.setItem("burra_sync_channels_data", merged.syncChannelsData !== false ? "true" : "false");
  },

  getLocalSync() {
    try {
      const raw = localStorage.getItem("burra_user_sync");
      if (raw) {
        const p = JSON.parse(raw);
        return {
          version: p.version || 2,
          updated_at: p.updated_at || "",
          custom_channels: Array.isArray(p.custom_channels) ? p.custom_channels : [],
          channel_overrides: p.channel_overrides || {},
          custom_order: Array.isArray(p.custom_order) ? p.custom_order : [],
          favorites: Array.isArray(p.favorites) ? p.favorites : ["extremadura_tv", "tv_galicia", "andalucia_tv"],
          hidden_ids: Array.isArray(p.hidden_ids) ? p.hidden_ids : [],
          preferred_sources: p.preferred_sources || {},
          watch_progress: Array.isArray(p.watch_progress) ? p.watch_progress : [],
          vstream_favorites: Array.isArray(p.vstream_favorites) ? p.vstream_favorites : [],
          cine_watchlist: Array.isArray(p.cine_watchlist) ? p.cine_watchlist : [],
          iptv_favorites: Array.isArray(p.iptv_favorites) ? p.iptv_favorites : [],
          devices: (p.devices && typeof p.devices === "object") ? p.devices : {}
        };
      }
    } catch (_) {}
    return {
      version: 2, updated_at: "", custom_channels: [], channel_overrides: {}, custom_order: [],
      favorites: ["extremadura_tv", "tv_galicia", "andalucia_tv"], hidden_ids: [],
      preferred_sources: {}, watch_progress: [], vstream_favorites: [], cine_watchlist: [], iptv_favorites: [], devices: {}
    };
  },

  loadLocalSync() { return this.getLocalSync(); },

  saveLocalSync(data) {
    if (!data || typeof data !== "object") return;
    data.version = 2;
    data.updated_at = new Date().toISOString();
    if (!data.devices || typeof data.devices !== "object") data.devices = {};
    localStorage.setItem("burra_user_sync", JSON.stringify(data));
  },

  _mergeWatchProgressArrays(listA, listB) {
    const byKey = new Map();
    [...(listA || []), ...(listB || [])].forEach(wp => {
      if (!wp || (!wp.id && !wp.stream_url)) return;
      const k = wp.id || wp.stream_url;
      const prev = byKey.get(k);
      if (!prev || (wp.updated_at || 0) >= (prev.updated_at || 0)) {
        byKey.set(k, wp);
      }
    });
    return Array.from(byKey.values()).sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0)).slice(0, 50);
  },

  mergeLocalAndRemoteSync(localData, remoteData) {
    const cfg = this.getSyncCfg();
    const local = { ...this.getLocalSync(), ...(localData || {}) };
    const remote = remoteData || {};
    const combinedDevices = { ...(local.devices || {}), ...(remote.devices || {}) };

    if (cfg.syncScopeMode === "LOCAL") {
      return { ...local, version: 2, devices: combinedDevices };
    }

    const linkedSet = new Set(cfg.linkedDeviceIds || []);
    const allRemoteDevs = Object.values(combinedDevices).filter(d => d && d.device_id && d.device_id !== cfg.deviceId);
    const allowedProfiles = allRemoteDevs.filter(d => {
      if (cfg.syncScopeMode === "SELECTED") return linkedSet.has(d.device_id);
      if (cfg.syncScopeMode === "PROFILE") return String(d.profile_name || "").toLowerCase() === cfg.profileName.toLowerCase();
      if (cfg.syncScopeMode === "ALL") return true;
      return false;
    }).sort((a, b) => String(b.last_seen_at || "").localeCompare(String(a.last_seen_at || "")));

    const uniq = (arr) => [...new Set((arr || []).filter(Boolean))];
    const dedupBy = (arr, keyFn) => {
      const seen = new Set();
      const out = [];
      (arr || []).forEach(it => {
        if (!it) return;
        const k = keyFn(it);
        if (k && !seen.has(k)) { seen.add(k); out.push(it); }
      });
      return out;
    };

    if (cfg.syncScopeMode === "SELECTED" || cfg.syncScopeMode === "PROFILE") {
      if (!allowedProfiles.length) {
        return { ...local, version: 2, devices: combinedDevices };
      }
      const mergedFavs = cfg.syncChannelsData
        ? uniq([...(local.favorites || []), ...allowedProfiles.flatMap(p => p.favorites || [])])
        : (local.favorites || []);
      const newestOrderProf = allowedProfiles.find(p => p.custom_order && p.custom_order.length);
      const mergedOrder = cfg.syncChannelsData
        ? ((newestOrderProf && (!(local.custom_order && local.custom_order.length) || String(newestOrderProf.last_seen_at || "") > String(local.updated_at || "")))
            ? newestOrderProf.custom_order
            : ((local.custom_order && local.custom_order.length) ? local.custom_order : ((newestOrderProf && newestOrderProf.custom_order) || [])))
        : (local.custom_order || []);
      const mergedHidden = cfg.syncChannelsData
        ? uniq([...(local.hidden_ids || []), ...allowedProfiles.flatMap(p => p.hidden_ids || [])])
        : (local.hidden_ids || []);
      const mergedCustom = cfg.syncChannelsData
        ? dedupBy([...(local.custom_channels || []), ...allowedProfiles.flatMap(p => p.custom_channels || [])], c => c.id)
        : (local.custom_channels || []);
      const mergedOverrides = cfg.syncChannelsData
        ? Object.assign({}, ...allowedProfiles.slice().reverse().map(p => p.channel_overrides || {}), local.channel_overrides || {})
        : (local.channel_overrides || {});
      const mergedPref = cfg.syncChannelsData
        ? Object.assign({}, ...allowedProfiles.slice().reverse().map(p => p.preferred_sources || {}), local.preferred_sources || {})
        : (local.preferred_sources || {});
      const taggedWp = allowedProfiles.flatMap(p => (p.watch_progress || []).map(wp => (
        wp.device_name ? wp : { ...wp, device_id: p.device_id, device_name: p.device_name }
      )));
      const mergedWp = cfg.syncWatchProgress
        ? this._mergeWatchProgressArrays(local.watch_progress || [], taggedWp)
        : (local.watch_progress || []);
      const mergedVsFavs = cfg.syncChannelsData
        ? dedupBy([...(local.vstream_favorites || []), ...allowedProfiles.flatMap(p => p.vstream_favorites || [])], x => x.page_url).slice(0, 200)
        : (local.vstream_favorites || []);
      const mergedIptvFavs = cfg.syncChannelsData
        ? dedupBy([...(local.iptv_favorites || []), ...allowedProfiles.flatMap(p => p.iptv_favorites || [])], x => x.id).slice(0, 250)
        : (local.iptv_favorites || []);
      const mergedCineWl = cfg.syncChannelsData
        ? uniq([...(local.cine_watchlist || []), ...allowedProfiles.flatMap(p => p.cine_watchlist || []), ...mergedIptvFavs.map(x => x.id)]).slice(0, 300)
        : (local.cine_watchlist || []);

      return {
        version: 2,
        updated_at: [local.updated_at || "", remote.updated_at || ""].sort().pop() || new Date().toISOString(),
        custom_channels: mergedCustom,
        channel_overrides: mergedOverrides,
        custom_order: mergedOrder,
        favorites: mergedFavs,
        hidden_ids: mergedHidden,
        preferred_sources: mergedPref,
        watch_progress: mergedWp,
        vstream_favorites: mergedVsFavs,
        cine_watchlist: mergedCineWl,
        iptv_favorites: mergedIptvFavs,
        devices: combinedDevices
      };
    }

    // Mode ALL (global retrocompatible + all registered devices)
    const localNewer = Boolean(local.updated_at && (!remote.updated_at || local.updated_at > remote.updated_at));
    const mergedFavs = cfg.syncChannelsData
      ? uniq(localNewer
        ? [...(local.favorites || []), ...(remote.favorites || []), ...allowedProfiles.flatMap(p => p.favorites || [])]
        : [...(remote.favorites || []), ...(local.favorites || []), ...allowedProfiles.flatMap(p => p.favorites || [])])
      : (local.favorites || []);
    const mergedOrder = cfg.syncChannelsData
      ? ((localNewer && (local.custom_order || []).length) ? local.custom_order : ((remote.custom_order || []).length ? remote.custom_order : (local.custom_order || [])))
      : (local.custom_order || []);
    const mergedHidden = cfg.syncChannelsData ? uniq([...(local.hidden_ids || []), ...(remote.hidden_ids || [])]) : (local.hidden_ids || []);
    const mergedCustom = cfg.syncChannelsData
      ? dedupBy([
          ...(localNewer ? [...(local.custom_channels || []), ...(remote.custom_channels || [])] : [...(remote.custom_channels || []), ...(local.custom_channels || [])]),
          ...allowedProfiles.flatMap(p => p.custom_channels || [])
        ], c => c.id)
      : (local.custom_channels || []);
    const mergedOverrides = cfg.syncChannelsData
      ? (localNewer ? { ...(remote.channel_overrides || {}), ...(local.channel_overrides || {}) } : { ...(local.channel_overrides || {}), ...(remote.channel_overrides || {}) })
      : (local.channel_overrides || {});
    const mergedPref = cfg.syncChannelsData
      ? (localNewer ? { ...(remote.preferred_sources || {}), ...(local.preferred_sources || {}) } : { ...(local.preferred_sources || {}), ...(remote.preferred_sources || {}) })
      : (local.preferred_sources || {});
    const allDevWp = allowedProfiles.flatMap(p => (p.watch_progress || []).map(wp => (
      wp.device_name ? wp : { ...wp, device_id: p.device_id, device_name: p.device_name }
    )));
    const mergedWp = cfg.syncWatchProgress
      ? this._mergeWatchProgressArrays([...(local.watch_progress || []), ...(remote.watch_progress || [])], allDevWp)
      : (local.watch_progress || []);
    const mergedVsFavs = cfg.syncChannelsData
      ? dedupBy([...(local.vstream_favorites || []), ...(remote.vstream_favorites || []), ...allowedProfiles.flatMap(p => p.vstream_favorites || [])], x => x.page_url).slice(0, 200)
      : (local.vstream_favorites || []);
    const mergedIptvFavs = cfg.syncChannelsData
      ? dedupBy([...(local.iptv_favorites || []), ...(remote.iptv_favorites || []), ...allowedProfiles.flatMap(p => p.iptv_favorites || [])], x => x.id).slice(0, 250)
      : (local.iptv_favorites || []);
    const mergedCineWl = cfg.syncChannelsData
      ? uniq([...(local.cine_watchlist || []), ...(remote.cine_watchlist || []), ...allowedProfiles.flatMap(p => p.cine_watchlist || []), ...mergedIptvFavs.map(x => x.id)]).slice(0, 300)
      : (local.cine_watchlist || []);

    return {
      version: 2,
      updated_at: [local.updated_at || "", remote.updated_at || ""].sort().pop() || new Date().toISOString(),
      custom_channels: mergedCustom,
      channel_overrides: mergedOverrides,
      custom_order: mergedOrder,
      favorites: mergedFavs,
      hidden_ids: mergedHidden,
      preferred_sources: mergedPref,
      watch_progress: mergedWp,
      vstream_favorites: mergedVsFavs,
      cine_watchlist: mergedCineWl,
      iptv_favorites: mergedIptvFavs,
      devices: combinedDevices
    };
  },

  async pullSyncFromGitHub() {
    const cfg = this.getSyncCfg();
    const local = this.getLocalSync();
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
        const merged = this.mergeLocalAndRemoteSync(local, parsed);
        this.saveLocalSync(merged);
        return merged;
      }
    } catch (e) { console.warn("Sync pull:", e); }
    return local;
  },

  async pushSyncToGitHub(data) {
    const cfg = this.getSyncCfg();
    const baseData = { ...this.getLocalSync(), ...(data || {}) };
    const stamp = new Date().toISOString();

    const myProfile = {
      device_id: cfg.deviceId,
      device_name: cfg.deviceName,
      profile_name: cfg.profileName,
      device_type: cfg.deviceType,
      last_seen_at: stamp,
      custom_channels: cfg.syncChannelsData ? (baseData.custom_channels || []) : [],
      channel_overrides: cfg.syncChannelsData ? (baseData.channel_overrides || {}) : {},
      custom_order: cfg.syncChannelsData ? (baseData.custom_order || []) : [],
      favorites: cfg.syncChannelsData ? (baseData.favorites || []) : [],
      hidden_ids: cfg.syncChannelsData ? (baseData.hidden_ids || []) : [],
      preferred_sources: cfg.syncChannelsData ? (baseData.preferred_sources || {}) : {},
      watch_progress: cfg.syncWatchProgress ? (baseData.watch_progress || []).slice(0, 50) : [],
      vstream_favorites: cfg.syncChannelsData ? (baseData.vstream_favorites || []).slice(0, 200) : [],
      cine_watchlist: cfg.syncChannelsData ? (baseData.cine_watchlist || []).slice(0, 300) : [],
      iptv_favorites: cfg.syncChannelsData ? (baseData.iptv_favorites || []).slice(0, 250) : [],
      last_channel_id: this._lastChId || "",
      last_channel_name: this._lastChName || ""
    };

    const localWithDev = {
      ...baseData,
      version: 2,
      updated_at: stamp,
      devices: { ...(baseData.devices || {}), [cfg.deviceId]: myProfile }
    };
    this.saveLocalSync(localWithDev);

    if (!cfg.token) return { ok: false, msg: "Sauvegardé en local (ajoute ton Token GitHub PAT dans Sync pour partager vers tes autres appareils)" };
    if (cfg.syncScopeMode === "LOCAL") return { ok: false, msg: "Mode Local actif : données conservées uniquement sur cet appareil." };

    try {
      const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/docs/data/user_sync.json`;
      let sha = null;
      let remoteExisting = null;
      const g = await fetch(`${apiUrl}?ref=${cfg.branch}`, {
        headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json" }
      });
      if (g.ok) {
        const obj = await g.json();
        sha = obj.sha || null;
        try {
          if (obj.content) {
            const dec = decodeURIComponent(escape(atob(obj.content.replace(/\n/g, ""))));
            remoteExisting = JSON.parse(dec);
          }
        } catch (_) {}
      }

      const mergedDevices = { ...((remoteExisting && remoteExisting.devices) || {}), [cfg.deviceId]: myProfile };
      const toUpload = (cfg.syncScopeMode === "ALL" || !remoteExisting)
        ? { ...localWithDev, devices: mergedDevices }
        : { ...remoteExisting, version: 2, updated_at: stamp, devices: mergedDevices };

      const contentB64 = btoa(unescape(encodeURIComponent(JSON.stringify(toUpload, null, 2))));
      const body = {
        message: `sync: ${cfg.deviceName} (${cfg.profileName}) — ${Object.keys(mergedDevices).length} appareils`,
        content: contentB64,
        branch: cfg.branch
      };
      if (sha) body.sha = sha;
      const p = await fetch(apiUrl, {
        method: "PUT",
        headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!p.ok) return { ok: false, msg: `Erreur GitHub HTTP ${p.status}` };
      localWithDev.devices = mergedDevices;
      this.saveLocalSync(localWithDev);
      return { ok: true, msg: `Synchronisé : ${cfg.deviceName} (${Object.keys(mergedDevices).length} appareils sur ${cfg.owner}/${cfg.repo})` };
    } catch (e) {
      return { ok: false, msg: String(e) };
    }
  },

  pushToGitHub(data) { return this.pushSyncToGitHub(data); },

  toggleLinkedDevice(targetDeviceId) {
    const cfg = this.getSyncCfg();
    if (!targetDeviceId || targetDeviceId === cfg.deviceId) return this.getLocalSync();
    const set = new Set(cfg.linkedDeviceIds || []);
    if (set.has(targetDeviceId)) set.delete(targetDeviceId); else set.add(targetDeviceId);
    this.saveSyncCfg({
      ...cfg,
      syncScopeMode: cfg.syncScopeMode === "LOCAL" ? "SELECTED" : cfg.syncScopeMode,
      linkedDeviceIds: Array.from(set)
    });
    const cur = this.getLocalSync();
    const merged = this.mergeLocalAndRemoteSync(cur, cur);
    this.saveLocalSync(merged);
    return merged;
  },

  async copyFromRemoteDevice(sourceDeviceId) {
    const cur = this.getLocalSync();
    const src = (cur.devices || {})[sourceDeviceId];
    if (!src) return { ok: false, msg: "Appareil introuvable" };
    const uniq = (a) => [...new Set((a || []).filter(Boolean))];
    const next = {
      ...cur,
      favorites: (src.favorites && src.favorites.length) ? uniq([...(src.favorites || []), ...(cur.favorites || [])]) : cur.favorites,
      custom_order: (src.custom_order && src.custom_order.length) ? src.custom_order : cur.custom_order,
      custom_channels: [...(src.custom_channels || []), ...(cur.custom_channels || [])].filter((c, i, arr) => c && arr.findIndex(x => x && x.id === c.id) === i),
      channel_overrides: { ...(cur.channel_overrides || {}), ...(src.channel_overrides || {}) },
      preferred_sources: { ...(cur.preferred_sources || {}), ...(src.preferred_sources || {}) },
      vstream_favorites: [...(src.vstream_favorites || []), ...(cur.vstream_favorites || [])].filter((c, i, arr) => c && arr.findIndex(x => x && x.page_url === c.page_url) === i).slice(0, 200),
      iptv_favorites: [...(src.iptv_favorites || []), ...(cur.iptv_favorites || [])].filter((c, i, arr) => c && arr.findIndex(x => x && x.id === c.id) === i).slice(0, 250),
      cine_watchlist: uniq([...(src.cine_watchlist || []), ...(cur.cine_watchlist || [])]).slice(0, 300),
      watch_progress: this._mergeWatchProgressArrays(cur.watch_progress || [], (src.watch_progress || []).map(wp => (wp.device_name ? wp : { ...wp, device_id: src.device_id, device_name: src.device_name })))
    };
    this.saveLocalSync(next);
    if (this.getSyncCfg().token) {
      await this.pushSyncToGitHub(next).catch(() => {});
    }
    return { ok: true, data: next, msg: `Données importées depuis « ${src.device_name || sourceDeviceId} » !` };
  },

  renderMultiDeviceSyncWidget(containerId, opts) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const cfg = this.getSyncCfg();
    const syncData = this.getLocalSync();
    const devices = Object.values(syncData.devices || {})
      .filter(d => d && d.device_id && d.device_id !== cfg.deviceId)
      .sort((a, b) => String(b.last_seen_at || "").localeCompare(String(a.last_seen_at || "")));
    const linkedSet = new Set(cfg.linkedDeviceIds || []);
    const pfx = containerId;
    const onChanged = (opts && typeof opts.onChanged === "function") ? opts.onChanged : () => {};
    const onToast = (opts && typeof opts.onToast === "function")
      ? opts.onToast
      : ((m) => { if (typeof window.showToast === "function") window.showToast(m); else if (typeof window.toast === "function") window.toast(m); });

    const modeDesc = {
      SELECTED: "Synchronise uniquement avec les appareils liés ci-dessous (autres utilisateurs isolés).",
      PROFILE: `Synchronise automatiquement uniquement avec le profil « ${cfg.profileName} ».`,
      ALL: "Partage global avec tous les appareils connectés au dépôt.",
      LOCAL: "100 % local sur cet appareil ; aucune écriture cloud."
    }[cfg.syncScopeMode] || "";

    const btnStyle = (active, activeBg) => `padding:6px 9px;border-radius:8px;font-weight:800;font-size:0.75rem;cursor:pointer;border:1px solid ${active ? activeBg : "rgba(255,255,255,0.14)"};background:${active ? activeBg : "#191B29"};color:#fff;`;

    box.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;background:rgba(15,17,28,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong style="font-size:0.86rem;color:#fff;">Sync Multi-Appareils &amp; Profils (Illimité)</strong>
          <span style="font-size:0.7rem;color:#4ADE80;font-weight:800;">Ici : ${_fnlEscHtml(cfg.deviceName)} (${_fnlEscHtml(cfg.deviceType)})</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <div>
            <label style="font-size:0.7rem;color:#9898AE;display:block;margin-bottom:2px;">Nom de cet appareil</label>
            <input id="${pfx}_devName" value="${_fnlEscHtml(cfg.deviceName)}" placeholder="ex: Tesla 15, iPhone Fred..." style="width:100%;background:#08080D;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:7px 9px;border-radius:8px;font-size:0.8rem;" />
          </div>
          <div>
            <label style="font-size:0.7rem;color:#9898AE;display:block;margin-bottom:2px;">Profil / Utilisateur</label>
            <input id="${pfx}_profName" value="${_fnlEscHtml(cfg.profileName)}" placeholder="ex: Fred, Parents..." style="width:100%;background:#08080D;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:7px 9px;border-radius:8px;font-size:0.8rem;" />
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
          <button type="button" data-md-mode="SELECTED" style="${btnStyle(cfg.syncScopeMode === "SELECTED", "#0E7A45")}">Choisis</button>
          <button type="button" data-md-mode="PROFILE" style="${btnStyle(cfg.syncScopeMode === "PROFILE", "#1E4E8C")}">Profil</button>
          <button type="button" data-md-mode="ALL" style="${btnStyle(cfg.syncScopeMode === "ALL", "#E50914")}">Tous</button>
          <button type="button" data-md-mode="LOCAL" style="${btnStyle(cfg.syncScopeMode === "LOCAL", "#6D28D9")}">Local</button>
        </div>
        <div style="font-size:0.72rem;color:#9898AE;line-height:1.35;">${_fnlEscHtml(modeDesc)}</div>
        ${cfg.syncScopeMode !== "LOCAL" ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <button type="button" id="${pfx}_togWp" style="${btnStyle(cfg.syncWatchProgress, "#0E7A45")}">Films/Séries/Replays ${cfg.syncWatchProgress ? "ON" : "OFF"}</button>
            <button type="button" id="${pfx}_togCh" style="${btnStyle(cfg.syncChannelsData, "#1E4E8C")}">Chaînes &amp; Favs ${cfg.syncChannelsData ? "ON" : "OFF"}</button>
          </div>
        ` : ""}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <input id="${pfx}_owner" value="${_fnlEscHtml(cfg.owner)}" placeholder="Owner (SupperFredo)" style="width:100%;background:#08080D;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:7px 9px;border-radius:8px;font-size:0.78rem;" />
          <input id="${pfx}_repo" value="${_fnlEscHtml(cfg.repo)}" placeholder="Repo (FNL-TV)" style="width:100%;background:#08080D;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:7px 9px;border-radius:8px;font-size:0.78rem;" />
        </div>
        <input id="${pfx}_token" type="password" value="${_fnlEscHtml(cfg.token)}" placeholder="Token GitHub PAT (ghp_... / github_pat_...)" style="width:100%;background:#08080D;border:1px solid rgba(255,255,255,0.15);color:#fff;padding:7px 9px;border-radius:8px;font-size:0.8rem;" />
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="${pfx}_saveBtn" style="${btnStyle(true, "#E50914")}flex:1;">Enregistrer appareil</button>
          <button type="button" id="${pfx}_pullBtn" style="${btnStyle(true, "#1F3B2E")}flex:1;">Recevoir / Scanner</button>
          <button type="button" id="${pfx}_pushBtn" style="${btnStyle(true, "#1E3254")}flex:1;">Envoyer</button>
        </div>
        <div style="background:#0B0C14;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;">
          <div style="font-size:0.76rem;font-weight:900;color:#fff;">Appareils détectés (${devices.length + 1})</div>
          ${devices.length === 0
            ? `<div style="font-size:0.72rem;color:#9898AE;line-height:1.35;">Aucun autre appareil encore détecté. Enregistre ton nom puis clique <strong>Envoyer</strong> sur chaque appareil (Android, TV, Tesla, iPhone), puis <strong>Recevoir / Scanner</strong> ici.</div>`
            : devices.map(d => {
                const isL = linkedSet.has(d.device_id);
                const wpCnt = Array.isArray(d.watch_progress) ? d.watch_progress.length : 0;
                const favCnt = Array.isArray(d.favorites) ? d.favorites.length : 0;
                return `
                  <div style="display:flex;align-items:center;gap:6px;background:${isL ? "#14271F" : "#151724"};border:1px solid ${isL ? "#16A34A" : "rgba(255,255,255,0.08)"};border-radius:9px;padding:7px 8px;">
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:0.8rem;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_fnlEscHtml(d.device_name || d.device_id)} (${_fnlEscHtml(d.device_type || "Appareil")})</div>
                      <div style="font-size:0.7rem;color:#9898AE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Profil : ${_fnlEscHtml(d.profile_name || "Principal")} · ${wpCnt} en cours · ${favCnt} fav</div>
                      ${d.last_channel_name ? `<div style="font-size:0.69rem;color:#F59E0B;">Dernier Direct : ${_fnlEscHtml(d.last_channel_name)}</div>` : ""}
                    </div>
                    <button type="button" data-md-link="${_fnlEscHtml(d.device_id)}" style="${btnStyle(isL, "#0E7A45")}">${isL ? "Lié" : "Lier"}</button>
                    <button type="button" data-md-copy="${_fnlEscHtml(d.device_id)}" style="${btnStyle(false, "#1E4E8C")}">Copier</button>
                  </div>`;
              }).join("")}
        </div>
      </div>
    `;

    const collectAndSave = () => {
      this.saveSyncCfg({
        owner: document.getElementById(`${pfx}_owner`)?.value || cfg.owner,
        repo: document.getElementById(`${pfx}_repo`)?.value || cfg.repo,
        token: document.getElementById(`${pfx}_token`)?.value || "",
        deviceName: document.getElementById(`${pfx}_devName`)?.value || cfg.deviceName,
        profileName: document.getElementById(`${pfx}_profName`)?.value || cfg.profileName
      });
    };

    box.querySelectorAll("[data-md-mode]").forEach(btn => {
      btn.onclick = () => {
        collectAndSave();
        this.saveSyncCfg({ syncScopeMode: btn.getAttribute("data-md-mode") });
        const cur = this.getLocalSync();
        const merged = this.mergeLocalAndRemoteSync(cur, cur);
        this.saveLocalSync(merged);
        this.renderMultiDeviceSyncWidget(containerId, opts);
        onChanged(merged);
      };
    });

    const togWp = document.getElementById(`${pfx}_togWp`);
    if (togWp) togWp.onclick = () => {
      collectAndSave();
      this.saveSyncCfg({ syncWatchProgress: !this.getSyncCfg().syncWatchProgress });
      this.renderMultiDeviceSyncWidget(containerId, opts);
      onChanged(this.getLocalSync());
    };
    const togCh = document.getElementById(`${pfx}_togCh`);
    if (togCh) togCh.onclick = () => {
      collectAndSave();
      this.saveSyncCfg({ syncChannelsData: !this.getSyncCfg().syncChannelsData });
      this.renderMultiDeviceSyncWidget(containerId, opts);
      onChanged(this.getLocalSync());
    };

    const saveBtn = document.getElementById(`${pfx}_saveBtn`);
    if (saveBtn) saveBtn.onclick = () => {
      collectAndSave();
      const c2 = this.getSyncCfg();
      onToast(`Appareil enregistré : ${c2.deviceName} (${c2.profileName})`);
      this.renderMultiDeviceSyncWidget(containerId, opts);
      onChanged(this.getLocalSync());
    };

    const pullBtn = document.getElementById(`${pfx}_pullBtn`);
    if (pullBtn) pullBtn.onclick = async () => {
      collectAndSave();
      onToast("Synchronisation multi-appareils...");
      const merged = await this.pullSyncFromGitHub();
      this.renderMultiDeviceSyncWidget(containerId, opts);
      onChanged(merged);
      onToast(`Synchronisé : ${Object.keys(merged.devices || {}).length} appareil(s), ${(merged.watch_progress || []).length} en cours`);
    };

    const pushBtn = document.getElementById(`${pfx}_pushBtn`);
    if (pushBtn) pushBtn.onclick = async () => {
      collectAndSave();
      const res = await this.pushSyncToGitHub(this.getLocalSync());
      this.renderMultiDeviceSyncWidget(containerId, opts);
      onChanged(this.getLocalSync());
      onToast(res.msg);
    };

    box.querySelectorAll("[data-md-link]").forEach(btn => {
      btn.onclick = () => {
        collectAndSave();
        const id = btn.getAttribute("data-md-link");
        const merged = this.toggleLinkedDevice(id);
        this.renderMultiDeviceSyncWidget(containerId, opts);
        onChanged(merged);
        onToast("Liaison appareil mise à jour");
      };
    });

    box.querySelectorAll("[data-md-copy]").forEach(btn => {
      btn.onclick = async () => {
        collectAndSave();
        const id = btn.getAttribute("data-md-copy");
        const res = await this.copyFromRemoteDevice(id);
        this.renderMultiDeviceSyncWidget(containerId, opts);
        if (res.data) onChanged(res.data);
        onToast(res.msg);
      };
    });
  },

  mergeCatalog(baseCatalog, syncData) {
    const hidden = new Set(syncData.hidden_ids || []);
    const overrides = syncData.channel_overrides || {};
    const customList = syncData.custom_channels || [];
    const H = this.ChannelHierarchy;

    const base = (baseCatalog.channels || []).filter(c => !hidden.has(c.id)).map(c => {
      const ov = overrides[c.id];
      const merged = !ov ? { ...c } : {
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
      if (H && H.resolveOfficialDirectWebUrl) {
        merged.web_player = H.resolveOfficialDirectWebUrl(merged.name, merged.web_player || "");
      }
      return merged;
    });
    const baseIds = new Set(base.map(c => c.id));
    const extras = customList.filter(c => !baseIds.has(c.id) && !hidden.has(c.id));
    let combined = [...extras, ...base];

    const favs = syncData.favorites || [];
    const order = syncData.custom_order || [];
    if (H && H.sortChannelsStrict) {
      combined = H.sortChannelsStrict(combined, favs, order);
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

/* FNL-TV v4.7.0 — Cross-Device Resume (watch_progress + device_name) + Auto-Dismiss What's New */
(function () {
  const FNL_WEB_VER = "5.9.2";
  window.FnlCrossDevice = {
    getProgressList() {
      try {
        const s = (typeof BurraStore !== "undefined" && BurraStore.getLocalSync) ? BurraStore.getLocalSync() : {};
        return Array.isArray(s.watch_progress) ? s.watch_progress : [];
      } catch (_) { return []; }
    },
    getResumeSec(url, title) {
      const hit = this.getProgressList().find(x => x.stream_url === url || (title && x.title && x.title.toLowerCase() === title.toLowerCase()));
      return hit ? Math.floor((hit.position_ms || 0) / 1000) : 0;
    },
    saveProgress(item, pushCloud = false) {
      if (!item || !item.stream_url || !item.duration_ms || item.duration_ms < 30000) return;
      try {
        const cfg = (typeof BurraStore !== "undefined" && BurraStore.getSyncCfg) ? BurraStore.getSyncCfg() : { deviceId: "", deviceName: "Web" };
        const s = (typeof BurraStore !== "undefined" && BurraStore.getLocalSync) ? BurraStore.getLocalSync() : { watch_progress: [] };
        const done = item.position_ms >= item.duration_ms * 0.94;
        const list = (Array.isArray(s.watch_progress) ? s.watch_progress : []).filter(x => x.stream_url !== item.stream_url && x.title !== item.title);
        if (!done && item.position_ms >= 10000) {
          list.unshift({
            id: item.id || ("wp_" + Date.now()),
            title: item.title || "Vidéo",
            type: item.type || "movie",
            stream_url: item.stream_url,
            poster: item.poster || "",
            source_name: item.source_name || "FNL TV Web",
            season: item.season || 0,
            episode: item.episode || 0,
            position_ms: Math.floor(item.position_ms),
            duration_ms: Math.floor(item.duration_ms),
            updated_at: Date.now(),
            device_id: cfg.deviceId || "",
            device_name: cfg.deviceName || "Web"
          });
        }
        s.watch_progress = list.slice(0, 50);
        if (typeof BurraStore !== "undefined" && BurraStore.saveLocalSync) {
          BurraStore.saveLocalSync(s);
          if (pushCloud && cfg.token && cfg.syncScopeMode !== "LOCAL" && cfg.syncWatchProgress !== false) {
            BurraStore.pushSyncToGitHub(s).catch(() => {});
          }
        }
      } catch (_) {}
    },
    showWhatsNewOnce() {
      if (localStorage.getItem("fnl_web_seen_ver") === FNL_WEB_VER) return;
      let sec = 10;
      const bg = document.createElement("div");
      bg.style.cssText = "position:fixed;inset:0;z-index:290;background:rgba(5,5,10,0.78);display:flex;align-items:center;justify-content:center;padding:16px;";
      bg.innerHTML = `<div style="max-width:440px;width:100%;background:#111119;border:2px solid #fff;border-radius:16px;padding:16px;color:#fff;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.98rem;">Nouveautés FNL TV v${FNL_WEB_VER}</strong><span id="fnlWnSec" style="background:#E50914;border-radius:6px;padding:2px 7px;font-size:0.75rem;font-weight:800;">${sec}s</span></div>
        <div style="font-size:0.8rem;color:#D8D8E6;line-height:1.45;">• Sync Multi-Appareils &amp; Profils Sélective (choisis exactement quels appareils lier sur Tesla, iPhone, Web, Android &amp; TV)<br>• Reprise Films, Séries &amp; Replays avec nom de l'appareil d'origine<br>• Onglet Freebox Replay complet (55 services) sur Android &amp; TV</div>
        <button id="fnlWnOk" style="background:#E50914;color:#fff;border:none;border-radius:10px;padding:9px;font-weight:900;cursor:pointer;">OK · Compris</button>
      </div>`;
      const close = () => { localStorage.setItem("fnl_web_seen_ver", FNL_WEB_VER); bg.remove(); };
      bg.onclick = (e) => { if (e.target === bg) close(); };
      document.body.appendChild(bg);
      const okBtn = document.getElementById("fnlWnOk"); if (okBtn) okBtn.onclick = close;
      const iv = setInterval(() => { sec--; const sp = document.getElementById("fnlWnSec"); if (sp) sp.textContent = sec + "s"; if (sec <= 0) { clearInterval(iv); close(); } }, 1000);
    }
  };
  window.addEventListener("DOMContentLoaded", () => { setTimeout(() => { try { window.FnlCrossDevice.showWhatsNewOnce(); } catch (_) {} }, 1200); });
})();


/* ============================================================================
 * FNL TV v5.8.0 — Hiérarchie Stricte des Chaînes (Web / iOS / Tesla)
 *   Tier 0 = Nationales uniquement (TOUT EN HAUT)
 *   Tier 1 = Thématiques non régionales
 *   Tier 2 = Régionales FR / ES / PT / Monde (EN BAS)
 *   Tier 3 = Flux des Plages & Webcams (TOUT EN BAS)
 * ============================================================================ */
(function () {
  if (typeof window === "undefined" || !window.BurraStore) return;

  const QUALITY_NOISE_RE = /\b(uhd|4k|fhd|hd|sd|hevc|h265|h264|raw|vip|backup|direct|live|tnt|national|nationale|fr|es|pt|int|internacional|sat|tv)\b/g;
  const BEACH_TOKENS = [
    "plage", "playa", "praia", "beach", "webcam", "web cam", "live cam", "livecam",
    "camera", "surfcam", "surf cam", "viewsurf", "earthcam", "feratel", "skylinewebcam",
    "meteo cam", "ski cam", "neige cam", "port cam", "marina cam", "bord de mer",
    "promenade des anglais", "costa cam", "litoral cam", "puerto cam", "bay cam",
    "beach cam", "harbor cam", "ocean cam", "sea cam", "(cam)", "[cam]"
  ];
  const BEACH_WORD_RE = /\b(cam|cams|plages|playas|praias|beaches|webcams)\b/;
  const REGIONAL_FR_TOKENS = [
    "bfm lyon", "bfm marseille", "bfm paris", "bfm lille", "bfm grand lille",
    "bfm littoral", "bfm grand littoral", "bfm alsace", "bfm dici", "bfm nice",
    "bfm toulon", "bfm var", "bfm normandie", "bfm cote d azur", "bfm cote dazur",
    "tv mulhouse", "moselle tv", "mirabelle tv", "alsace 20", "alsace20", "viavosges",
    "vosges tv", "canal 32", "weo", "tebeo", "tebesud", "tvr ", "tvr35", "tv7 bordeaux",
    "telenantes", "tl7", "la chaine normande", "tv tours", "8 mont-blanc", "8 mont blanc",
    "tv8 mont-blanc", "tv8 mont blanc", "telegrenoble", "azur tv", "viaoccitanie",
    "vialmtv", "viamatele", "viagrandparis", "via93", "idf1", "bip tv", "tvpi",
    "lmtv", "matele", "maritima", "telesambre", "viastella", "corse viastella",
    "la 1ere", "guadeloupe 1ere", "martinique 1ere", "reunion 1ere", "guyane 1ere",
    "mayotte 1ere", "polynesie 1ere", "nouvelle-caledonie", "saint-pierre", "wallis",
    "outre-mer", "outremer", "france 3 noa", "canal local", "tv locale"
  ];
  const FR_REGION_WORDS = [
    "lorraine", "alsace", "champagne", "ardenne", "bretagne", "aquitaine", "corse",
    "auvergne", "rhone", "alpes", "paca", "provence", "cote d azur", "occitanie",
    "normandie", "nord", "pas-de-calais", "picardie", "hauts-de-france", "hauts de france",
    "centre-val", "pays de la loire", "poitou", "charentes", "limousin", "bourgogne",
    "franche-comte", "franche comte", "midi-pyrenees", "midi pyrenees", "languedoc",
    "roussillon", "paris ile-de-france", "ile-de-france", "ile de france", "noa",
    "euskadi", "pays basque", "savoie", "vosges", "moselle", "mulhouse", "strasbourg",
    "metz", "nancy", "lyon", "marseille", "bordeaux", "toulouse", "nantes", "rennes",
    "lille", "nice", "toulon", "grenoble", "dijon", "rouen", "caen", "orleans",
    "tours", "poitiers", "limoges", "clermont", "besancon", "reims", "amiens",
    "montpellier", "perpignan", "ajaccio", "bastia"
  ];
  const REGIONAL_ES_TOKENS = [
    "extremadura", "canal extremadura", "tv galicia", "tvg", "andalucia tv",
    "canal sur", "telemadrid", "laotra", "la otra", "aragon tv", "tv3", "3/24", "324",
    "3cat", "esport3", "sx3", "super3", "etb", "a punt", "apunt", "cmm",
    "castilla-la mancha", "castilla la mancha", "rtpa", "tpa ", "tv canarias",
    "television canaria", "ib3", "7rm", "la 7 murcia", "la 7 cyl", "cyltv",
    "la 8 ", "navarra tv", "popular tv", "beteve", "8tv", "8 cadiz", "onda cadiz",
    "levante tv", "canal malaga", "101tv", "huelva", "sevilla", "cordoba", "granada",
    "almeria", "jaen", "jerez", "murcia", "valencia", "alicante", "castellon",
    "asturias", "cantabria", "rioja", "baleares", "mallorca", "menorca", "ibiza",
    "tenerife", "mirame", "lancelot", "galicia", "cataluna", "catalunya", "pais vasco",
    "euskadi", "andalucia", "aragon", "canarias", "comarcal", "municipal", "autonomica",
    "autonomicas", "teletoledo", "televigo", "teleelx", "telebilbao", "canal 4 "
  ];
  const REGIONAL_PT_TOKENS = [
    "rtp acores", "rtp madeira", "porto canal", "beira baixa", "alentejo",
    "algarve", "minho", "acores", "madeira", "regiao", "canal local"
  ];
  const NATIONAL_TOKENS = [
    "tf1", "france 2", "france2", "france 4", "france4", "france 5", "france5",
    "canal+", "canal plus", "m6", "arte", "c8", "w9", "tmc", "tfx", "nrj 12", "nrj12",
    "lcp", "public senat", "bfm tv", "bfmtv", "bfm business", "cnews", "cstar", "gulli",
    "tf1 series", "lequipe", "l equipe", "la chaine l equipe", "6ter", "rmc story",
    "rmc decouverte", "cherie 25", "cherie25", "lci", "franceinfo", "france info",
    "france 24", "france24", "euronews", "tv5monde", "tv5 monde", "bein sports",
    "bein sport", "rmc sport", "dazn", "eurosport", "infosport", "paris premiere",
    "teva", "rtl9", "ab1", "t18", "novo19", "ocs", "cine+", "paramount", "tcm",
    "la 1", "la1", "la 2", "la2", "antena 3", "antena3", "cuatro", "telecinco",
    "lasexta", "la sexta", "canal 24 horas", "24 horas", "tve 24h", "teledeporte",
    "tdp", "clan", "neox", "nova", "mega", "atreseries", "fdf", "energy", "divinity",
    "bemad", "boing", "dmax", "dkiss", "trece", "ten ", "gol play", "real madrid tv",
    "movistar", "laliga tv", "vamos", "rtve",
    "rtp 1", "rtp1", "rtp 2", "rtp2", "rtp 3", "rtp3", "rtp internacional",
    "rtp memoria", "rtp africa", "sic", "sic noticias", "sic mulher", "sic radical",
    "tvi", "cnn portugal", "cmtv", "now", "sport tv", "sporttv", "eleven", "canal 11",
    "btv", "benfica tv", "sporting tv", "a bola tv",
    "nhl", "nba tv", "nfl", "sky sports", "tnt sports", "bbc one", "bbc two", "itv1",
    "itv 1", "rai 1", "rai 2", "rai 3", "ard", "zdf", "rts 1", "rts 2", "rtbf",
    "rtl club", "rte 2", "uefa", "fifa+", "red bull tv", "tva sports", "rds",
    "sport en france", "prosieben"
  ];

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/['’]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanTitle(s) {
    return norm(String(s || "").replace(/\([^)]*\)/g, "").replace(/\[[^\]]*\]/g, "").replace(/^\s*(?:\|[^|]{1,12}\|\s*)+/, ""));
  }

  function isKnownNational(nameN) {
    if (nameN === "france 3" || nameN === "france3" || nameN === "france 3 hd" || nameN === "france 3 fhd" || nameN === "france 3 national") return true;
    return NATIONAL_TOKENS.some(tok => {
      const t = tok.trim();
      return nameN === t || nameN.startsWith(t + " ") || nameN.startsWith(t + "-") || nameN.includes(" " + t + " ") || nameN.endsWith(" " + t);
    });
  }

  function isBeachOrWebcam(ch) {
    const blob = norm(`${ch.name || ""} ${ch.category || ""} ${ch.region || ""}`);
    if (BEACH_TOKENS.some(t => blob.includes(t))) return true;
    if (BEACH_WORD_RE.test(blob) && !blob.includes("cameroun") && !blob.includes("cameroon")) return true;
    return false;
  }

  function isRegionalOrLocal(ch) {
    const nameN = cleanTitle(ch.name || "");
    const catN = norm(ch.category || "");
    const regN = norm(ch.region || "");
    if (nameN.includes("real madrid")) return false;

    if (nameN.startsWith("france 3") || nameN.startsWith("france3") || nameN.startsWith("fr3")) {
      const rest = nameN.replace(/^(france 3|france3|fr3)/, "").replace(QUALITY_NOISE_RE, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
      return rest.length > 0;
    }
    if (nameN.startsWith("bfm ")) {
      const rest = nameN.slice(4).trim();
      if (!(rest.startsWith("tv") || rest.startsWith("business") || rest === "hd" || rest === "fhd" || rest === "4k")) return true;
    }
    if (REGIONAL_FR_TOKENS.some(t => nameN.includes(t))) return true;
    if (REGIONAL_ES_TOKENS.some(t => nameN.includes(t))) return true;
    if (REGIONAL_PT_TOKENS.some(t => nameN.includes(t))) return true;
    if (catN.includes("regional") || catN.includes("autonom") || catN.includes("local") || catN.includes("proximit")) return true;
    if (regN && (REGIONAL_ES_TOKENS.some(t => regN.includes(t)) || REGIONAL_PT_TOKENS.some(t => regN.includes(t)) || FR_REGION_WORDS.some(t => regN.includes(t)))) {
      if (!isKnownNational(nameN)) return true;
    }
    if (!isKnownNational(nameN) && FR_REGION_WORDS.some(w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(nameN))) {
      return true;
    }
    return false;
  }

  function placementTier(ch) {
    if (isBeachOrWebcam(ch)) return 3;
    if (isRegionalOrLocal(ch)) return 2;
    if (isKnownNational(cleanTitle(ch.name || ""))) return 0;
    return 1;
  }

  function isDirectTvNonIptv(ch) {
    const c = String(ch.country || "").toUpperCase();
    const tag = String(ch.source_tag || ch.sourceTag || "").toUpperCase();
    const isAd = !!(ch.is_adult || ch.isAdult || c === "ADULT");
    const isIptv = tag === "XTREAM" || tag === "M3U" || tag.startsWith("M3U:");
    const isFast = c === "FAST" || tag === "FAST";
    return !isAd && !isIptv && !isFast;
  }

  function countryBucket(ch) {
    const c = String(ch.country || "").toUpperCase();
    if (c === "FR" || c === "FREEBOX") return 1;
    if (c === "PT") return 2;
    if (c === "ES") return 3;
    if (c === "SPORT" || c === "FOOT" || c === "NHL") return 4;
    if (c === "FAST") return 5;
    return 6;
  }

  function nationalOrderWithinCountry(ch) {
    const id = String(ch.id || "").toLowerCase();
    const n = cleanTitle(ch.name || "");
    const c = String(ch.country || "").toUpperCase();
    const r = Number(ch.rank || 999);
    if (c === "FR" || c === "FREEBOX") {
      if (id === "tf1_fr" || n === "tf1" || (n.startsWith("tf1 ") && !n.includes("series"))) return 1;
      if (id === "france_2" || n === "france 2" || n.startsWith("france 2 ")) return 2;
      if (id === "france_3" || n === "france 3" || n === "france 3 hd" || n === "france 3 national") return 3;
      if (n === "canal+" || n === "canal plus" || (n.startsWith("canal+ ") && !n.includes("foot") && !n.includes("sport"))) return 4;
      if (id === "france_5" || n === "france 5" || n.startsWith("france 5 ")) return 5;
      if (id === "m6_fr" || n === "m6" || (n.startsWith("m6 ") && !n.includes("music"))) return 6;
      if (id === "arte_fr" || n.startsWith("arte")) return 7;
      if (id === "w9_fr" || n === "w9" || n.startsWith("w9 ")) return 9;
      if (id === "tmc_fr" || n === "tmc" || n.startsWith("tmc ")) return 10;
      if (id === "tfx_fr" || n === "tfx" || n.startsWith("tfx ")) return 11;
      if (id === "lcp_fr" || n.startsWith("lcp") || n.startsWith("public senat")) return 13;
      if (id === "france_4" || n === "france 4" || n.startsWith("france 4 ")) return 14;
      if (id === "bfmtv_fr" || n === "bfm tv" || n === "bfmtv") return 15;
      if (id === "cnews_fr" || n.startsWith("cnews")) return 16;
      if (id === "cstar_fr" || n.startsWith("cstar")) return 17;
      if (id === "gulli_fr" || n.startsWith("gulli")) return 18;
      if (id === "tf1_series_fr" || n.includes("tf1 series")) return 20;
      if (id === "foot_lequipe" || id === "lequipe_fr" || n.includes("lequipe") || n.includes("l equipe")) return 21;
      if (id === "6ter_fr" || n.startsWith("6ter")) return 22;
      if (id === "rmc_story_fr" || n.includes("rmc story")) return 23;
      if (id === "rmc_decouverte_fr" || n.includes("rmc decouverte")) return 24;
      if (id === "cherie25_fr" || n.includes("cherie 25") || n.includes("cherie25")) return 25;
      if (id === "lci_fr" || n === "lci" || n.startsWith("lci ")) return 26;
      if (id === "franceinfo_fr" || n.includes("franceinfo") || n.includes("france info")) return 27;
      if (id === "france24_fr" || n.includes("france 24") || n.includes("france24")) return 28;
      return 100 + r;
    }
    if (c === "ES") {
      if (id === "la1_rtve_es" || n === "la 1" || n.startsWith("la 1 ")) return 1;
      if (n === "la 2" || n.startsWith("la 2 ")) return 2;
      if (n.startsWith("antena 3")) return 3;
      if (n === "cuatro" || n.startsWith("cuatro ")) return 4;
      if (n.startsWith("telecinco")) return 5;
      if (n.startsWith("lasexta") || n.startsWith("la sexta")) return 6;
      if (id === "tve_24h" || n.includes("24 horas")) return 7;
      if (id === "sport_teledeporte_es" || n.startsWith("teledeporte") || n === "tdp") return 8;
      if (id === "foot_gol_play_es" || n.startsWith("gol play")) return 9;
      if (id === "foot_rmtv_es" || n.includes("real madrid")) return 10;
      return 100 + r;
    }
    if (c === "PT") {
      if (id === "rtp_1" || n === "rtp 1" || n === "rtp1") return 1;
      if (id === "rtp_2" || n === "rtp 2" || n === "rtp2") return 2;
      if (id === "sic_pt" || n === "sic") return 3;
      if (id === "tvi_pt" || n === "tvi") return 4;
      if (id === "rtp_3" || n === "rtp 3" || n === "rtp3") return 5;
      if (id === "sic_noticias" || n.includes("sic noticias")) return 6;
      if (id === "cnn_portugal" || n.includes("cnn portugal")) return 7;
      if (id === "rtp_internacional" || n.includes("rtp internacional")) return 8;
      if (n.startsWith("cmtv")) return 9;
      return 100 + r;
    }
    return r;
  }

  function resolveOfficialDirectWebUrl(channelName, currentWebUrl) {
    const n = cleanTitle(channelName || "");
    const cur = String(currentWebUrl || "").trim();
    if (n === "tf1" || (n.startsWith("tf1 ") && !n.includes("series"))) return "https://www.tf1.fr/tf1/direct";
    if (n === "tmc" || n.startsWith("tmc ")) return "https://www.tf1.fr/tmc/direct";
    if (n === "tfx" || n.startsWith("tfx ")) return "https://www.tf1.fr/tfx/direct";
    if (n.includes("tf1 series")) return "https://www.tf1.fr/tf1-series-films/direct";
    if (n === "lci" || n.startsWith("lci ")) return "https://www.tf1.fr/lci/direct";
    if (n === "m6" || (n.startsWith("m6 ") && !n.includes("music"))) return "https://www.m6plus.fr/m6/direct";
    if (n === "w9" || n.startsWith("w9 ")) return "https://www.m6plus.fr/w9/direct";
    if (n === "6ter" || n.startsWith("6ter ")) return "https://www.m6plus.fr/6ter/direct";
    if (n === "gulli" || n.startsWith("gulli ")) return "https://www.m6plus.fr/gulli/direct";
    if (n === "france 2" || n.startsWith("france 2 ")) return "https://www.france.tv/france-2/direct.html";
    if (n === "france 3" || n === "france 3 hd" || n === "france 3 national") return "https://www.france.tv/france-3/direct.html";
    if (n === "france 4" || n.startsWith("france 4 ")) return "https://www.france.tv/france-4/direct.html";
    if (n === "france 5" || n.startsWith("france 5 ")) return "https://www.france.tv/france-5/direct.html";
    if (n.includes("franceinfo") || n.includes("france info")) return "https://www.france.tv/franceinfo/direct.html";
    if (n.startsWith("arte")) return "https://www.arte.tv/fr/direct/";
    return cur;
  }

  function sortChannelsStrict(list, favList, customOrderList) {
    const arr = Array.isArray(list) ? [...list] : [];
    const byId = new Map(arr.map(c => [c.id, c]));
    const defaultSorted = [...arr].sort((a, b) =>
      placementTier(a) - placementTier(b) ||
      countryBucket(a) - countryBucket(b) ||
      nationalOrderWithinCountry(a) - nationalOrderWithinCountry(b) ||
      String(a.name || "").localeCompare(String(b.name || ""), "fr")
    );
    const out = [];
    const seen = new Set();
    const favArr = Array.isArray(favList) ? favList : Array.from(favList || []);
    const ordArr = Array.isArray(customOrderList) ? customOrderList : [];
    for (const id of favArr) {
      const ch = byId.get(id);
      if (ch && placementTier(ch) <= 1 && !seen.has(id)) { out.push(ch); seen.add(id); }
    }
    for (const id of ordArr) {
      const ch = byId.get(id);
      if (ch && placementTier(ch) <= 1 && !seen.has(id)) { out.push(ch); seen.add(id); }
    }
    for (const ch of defaultSorted) {
      if (placementTier(ch) <= 1 && !seen.has(ch.id)) { out.push(ch); seen.add(ch.id); }
    }
    for (const ch of defaultSorted) {
      if (!seen.has(ch.id)) { out.push(ch); seen.add(ch.id); }
    }
    return out;
  }

  window.BurraStore.ChannelHierarchy = {
    isBeachOrWebcam,
    isRegionalOrLocal,
    placementTier,
    isDirectTvNonIptv,
    nationalOrderWithinCountry,
    resolveOfficialDirectWebUrl,
    sortChannelsStrict
  };

  /* ==========================================================================
   * FNL TV v5.8.0 — Sélecteur Sortie Audio HP / Bluetooth / Auto / Manuel / AirPlay
   *   - Chrome / Edge / Desktop / Android Web / Tesla Chromium : `setSinkId()` + `selectAudioOutput()`
   *   - Safari iPhone / iPad : Sélecteur natif AirPlay / Bluetooth (`webkitShowPlaybackTargetPicker()`)
   * ========================================================================== */
  const LS_AUDIO_SINK = "fnltv_web_audio_sink_v1";
  const AudioOutput = {
    getSaved() {
      try { return JSON.parse(localStorage.getItem(LS_AUDIO_SINK) || '{"mode":"auto","sinkId":"","label":"Auto (Système)"}'); }
      catch (_) { return { mode: "auto", sinkId: "", label: "Auto (Système)" }; }
    },
    save(cfg) {
      try { localStorage.setItem(LS_AUDIO_SINK, JSON.stringify(cfg)); } catch (_) {}
    },
    getVideoElements() {
      return Array.from(document.querySelectorAll("video"));
    },
    async applyToVideos(sinkId) {
      const vids = this.getVideoElements();
      let applied = 0;
      for (const v of vids) {
        if (typeof v.setSinkId === "function") {
          try {
            await v.setSinkId(sinkId || "");
            applied++;
          } catch (_) {}
        }
      }
      return applied;
    },
    async applySavedToAll() {
      const cfg = this.getSaved();
      if (cfg.mode === "manual" && cfg.sinkId) {
        await this.applyToVideos(cfg.sinkId);
      }
    },
    async listOutputDevices() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
      try {
        const all = await navigator.mediaDevices.enumerateDevices();
        return all.filter(d => d.kind === "audiooutput");
      } catch (_) { return []; }
    },
    ensureModalDom() {
      if (document.getElementById("fnlWebAudioModal")) return;
      const st = document.createElement("style");
      st.textContent = `
        #fnlWebAudioModal{position:fixed;inset:0;z-index:9998;background:rgba(4,4,8,0.82);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#F5F5FA;}
        #fnlWebAudioModal.open{display:flex;}
        .fwa-card{width:100%;max-width:440px;background:#12131E;border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px;max-height:84vh;overflow:auto;}
        .fwa-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}
        .fwa-title{font-weight:900;font-size:1rem;color:#fff;}
        .fwa-badge{background:#E50914;color:#fff;font-size:0.7rem;font-weight:800;padding:3px 8px;border-radius:999px;}
        .fwa-row{display:flex;gap:8px;flex-wrap:wrap;}
        .fwa-btn{flex:1;min-width:110px;border:1px solid rgba(255,255,255,0.14);background:#1C1E2E;color:#fff;border-radius:10px;padding:9px 10px;font-weight:800;font-size:0.78rem;cursor:pointer;text-align:center;}
        .fwa-btn.active{background:#E50914;border-color:#FF3846;}
        .fwa-btn.green{background:#0E7A45;border-color:#16A34A;}
        .fwa-btn.blue{background:#1D4ED8;border-color:#3B82F6;}
        .fwa-dev{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#0C0D16;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:9px 11px;cursor:pointer;font-size:0.8rem;font-weight:700;color:#fff;text-align:left;}
        .fwa-dev.active{border-color:#E50914;background:#26121A;}
        .fwa-note{font-size:0.72rem;color:#9898AE;line-height:1.4;}
      `;
      document.head.appendChild(st);
      const wrap = document.createElement("div");
      wrap.id = "fnlWebAudioModal";
      wrap.innerHTML = `
        <div class="fwa-card">
          <div class="fwa-head">
            <div class="fwa-title">Sortie Audio (HP / Bluetooth)</div>
            <span class="fwa-badge" id="fwaActiveBadge">Auto</span>
          </div>
          <div class="fwa-note" id="fwaDesc">Choisis si le son sort en Automatique ou sur un périphérique précis (Haut-parleur, Bluetooth, Casque, HDMI).</div>
          <div class="fwa-row">
            <button class="fwa-btn" id="fwaAutoBtn">Auto (Système)</button>
            <button class="fwa-btn blue" id="fwaPickBtn">Choisir HP / BT</button>
          </div>
          <div class="fwa-row" id="fwaAirPlayRow" style="display:none;">
            <button class="fwa-btn green" id="fwaAirPlayBtn">Sélecteur AirPlay / Bluetooth iOS</button>
          </div>
          <div style="font-weight:800;font-size:0.78rem;margin-top:2px;">Sorties détectées :</div>
          <div id="fwaDevList" style="display:flex;flex-direction:column;gap:6px;"></div>
          <div class="fwa-row" style="margin-top:4px;">
            <button class="fwa-btn" id="fwaCloseBtn">Fermer</button>
          </div>
        </div>
      `;
      wrap.addEventListener("click", (e) => { if (e.target === wrap) wrap.classList.remove("open"); });
      document.body.appendChild(wrap);
      document.getElementById("fwaCloseBtn").onclick = () => wrap.classList.remove("open");
    },
    async openModal(onToast) {
      this.ensureModalDom();
      const modal = document.getElementById("fnlWebAudioModal");
      const badge = document.getElementById("fwaActiveBadge");
      const listEl = document.getElementById("fwaDevList");
      const autoBtn = document.getElementById("fwaAutoBtn");
      const pickBtn = document.getElementById("fwaPickBtn");
      const apRow = document.getElementById("fwaAirPlayRow");
      const apBtn = document.getElementById("fwaAirPlayBtn");
      const desc = document.getElementById("fwaDesc");
      const notify = (m) => { if (typeof onToast === "function") onToast(m); };

      const vids = this.getVideoElements();
      const canSink = vids.some(v => typeof v.setSinkId === "function");
      const canAirPlay = vids.some(v => typeof v.webkitShowPlaybackTargetPicker === "function");
      const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);

      apRow.style.display = (canAirPlay || isIos) ? "flex" : "none";
      pickBtn.style.display = (canSink && navigator.mediaDevices && typeof navigator.mediaDevices.selectAudioOutput === "function") ? "block" : (canSink ? "block" : "none");

      const refreshList = async () => {
        const saved = this.getSaved();
        badge.textContent = (saved.label || "Auto").slice(0, 18);
        autoBtn.classList.toggle("active", saved.mode === "auto");

        const devs = await this.listOutputDevices();
        listEl.innerHTML = "";
        if (!canSink) {
          if (isIos || canAirPlay) {
            desc.textContent = "Sur iPhone / iPad Safari, utilise le sélecteur natif AirPlay / Bluetooth ci-dessous (ou le Centre de contrôle iOS) pour basculer entre Haut-parleur et Bluetooth.";
          } else {
            desc.textContent = "Ce navigateur ne permet pas la sélection manuelle de sortie audio. Utilise les réglages audio du système / véhicule.";
          }
          listEl.innerHTML = `<div class="fwa-note">API Web Audio Output (setSinkId) gérée par le système sur cet appareil.</div>`;
          return;
        }
        if (!devs.length) {
          listEl.innerHTML = `<div class="fwa-note">Clique sur « Choisir HP / BT » pour autoriser le navigateur à lister tes haut-parleurs et casques Bluetooth.</div>`;
          return;
        }
        devs.forEach((d, i) => {
          const lbl = d.label || (d.deviceId === "default" ? "Sortie par défaut" : `Sortie audio #${i + 1}`);
          const active = saved.mode === "manual" && saved.sinkId === d.deviceId;
          const b = document.createElement("button");
          b.className = "fwa-dev" + (active ? " active" : "");
          b.innerHTML = `<span>${lbl}</span><span style="font-size:0.68rem;color:${active ? "#FF6A75" : "#86EFAC"}">${active ? "ACTIF" : "Choisir"}</span>`;
          b.onclick = async () => {
            await this.applyToVideos(d.deviceId);
            this.save({ mode: "manual", sinkId: d.deviceId, label: lbl });
            notify(`Sortie audio : ${lbl}`);
            refreshList();
          };
          listEl.appendChild(b);
        });
      };

      autoBtn.onclick = async () => {
        await this.applyToVideos("");
        this.save({ mode: "auto", sinkId: "", label: "Auto (Système)" });
        notify("Sortie audio : Auto (Système)");
        refreshList();
      };

      pickBtn.onclick = async () => {
        try {
          if (navigator.mediaDevices && typeof navigator.mediaDevices.selectAudioOutput === "function") {
            const picked = await navigator.mediaDevices.selectAudioOutput();
            if (picked && picked.deviceId) {
              const lbl = picked.label || "Sortie sélectionnée";
              await this.applyToVideos(picked.deviceId);
              this.save({ mode: "manual", sinkId: picked.deviceId, label: lbl });
              notify(`Sortie audio : ${lbl}`);
              refreshList();
              return;
            }
          }
          if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            const strm = await navigator.mediaDevices.getUserMedia({ audio: true });
            strm.getTracks().forEach(t => t.stop());
            await refreshList();
            notify("Périphériques audio détectés");
          }
        } catch (_) {
          notify("Sélection annulée ou non autorisée par le navigateur");
        }
      };

      apBtn.onclick = () => {
        const targetV = vids.find(v => typeof v.webkitShowPlaybackTargetPicker === "function");
        if (targetV) {
          try { targetV.webkitShowPlaybackTargetPicker(); } catch (_) {}
        } else {
          notify("Ouvre le Centre de contrôle iOS > icône Audio pour choisir HP ou Bluetooth");
        }
      };

      modal.classList.add("open");
      await refreshList();
    }
  };

  window.BurraStore.AudioOutput = AudioOutput;
  // Ré-applique automatiquement la sortie choisie sur tout <video> qui démarre
  document.addEventListener("play", () => { AudioOutput.applySavedToAll(); }, true);
})();


/* ============================================================================
 * FNL TV v5.9.1 — Moteur Web/iOS/Tesla « Résumés Sport » (48h en 1er · Foot/NHL/F1/NBA/MMA)
 *   + Cache Communautaire 14 jours anti-disparition (StreamTest)
 *   + 100 % protégé try/catch (zéro crash QuotaExceededError / réseau, zéro freeze UI)
 * ============================================================================ */
(function () {
  if (typeof window === "undefined" || !window.BurraStore) return;

  const LS_SPORT_HL = "fnltv_web_sport_hl_v1";
  const LS_COMM_14D = "fnltv_web_streamtest_14d_v1";

  function normTxt(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function parsePubMillis(raw) {
    if (typeof raw === "number" && raw > 1e11) return raw;
    const s = String(raw || "").trim();
    if (!s) return 0;
    const parsed = Date.parse(s.includes("T") ? s : s.replace(" ", "T") + (s.length <= 16 ? ":00Z" : ""));
    if (!isNaN(parsed) && parsed > 1e11) return parsed;
    const n = normTxt(s);
    const now = Date.now();
    const numM = n.match(/(\d+)/);
    const num = numM ? parseInt(numM[1], 10) : 1;
    if (n.includes("instant") || n.includes("min")) return now - num * 60000;
    if (n.includes("hier")) return now - 26 * 3600000;
    if (n.includes("h") || n.includes("heure") || n.includes("hour")) return now - num * 3600000;
    if (n.includes("j") || n.includes("jour") || n.includes("day")) return now - num * 86400000;
    if (n.includes("semaine") || n.includes("week")) return now - num * 7 * 86400000;
    return 0;
  }

  function formatRelFr(ms) {
    if (!ms || ms <= 0) return "Récent";
    const diffH = Math.max(0, Math.floor((Date.now() - ms) / 3600000));
    if (diffH < 1) return "À l'instant";
    if (diffH < 24) return `Il y a ${diffH}h`;
    if (diffH < 48) return "Hier";
    return `Il y a ${Math.floor(diffH / 24)}j`;
  }

  function classifyWebSport(v) {
    const title = String(v.title || "");
    const cat = String(v.category || "").toUpperCase();
    const src = String(v.source_name || v.sourceName || "");
    const n = normTxt(`${title} ${src}`);
    if (/(ea fc|fifa 2|efootball|nba 2k|nhl 25|nhl 26|f1 24|f1 25|ufc 5|pronostic|#shorts|gameplay|career mode)/.test(n)) return null;
    if (/(top 14|rugby|pro d2|roland garros|wimbledon|tour de france|cyclisme|handball|volley|golf|betclic elite|pro a|pro b|euroleague|roanne|elan chalon)/.test(n)) return null;

    if (cat === "NHL" || /\b(nhl|stanley cup|hockey)\b/.test(n) || /(canadiens|maple leafs|bruins|oilers|avalanche|rangers|penguins|panthers|lightning|canucks|golden knights)/.test(n)) {
      return { sport: "NHL", label: "NHL", color: "#0284C7" };
    }
    if (cat === "F1" || /\b(f1|formule 1|formula 1|grand prix)\b/.test(n) || /(verstappen|hamilton|leclerc|norris|piastri|ferrari f1)/.test(n)) {
      return { sport: "F1", label: "Formule 1", color: "#DC2626" };
    }
    if (cat === "NBA" || /\bnba\b/.test(n) || /(wembanyama|lakers|celtics|warriors|nuggets|knicks|spurs|bucks|cavaliers|thunder|mavericks)/.test(n)) {
      return { sport: "NBA", label: "NBA", color: "#D97706" };
    }
    if (cat === "MMA" || cat === "COMBAT" || /\b(ufc|mma|pfl|bellator|ares fc|ksw|octagon)\b/.test(n) || /(baki|doumbe|saint denis|ciryl gane|imavov|ngannou|makhachev|topuria|pereira)/.test(n)) {
      return { sport: "MMA", label: "MMA · UFC", color: "#7C3AED" };
    }
    if (cat === "FOOT" || cat === "SPORT_HIGHLIGHT" || cat === "FOOT_HIGHLIGHT" || /(ligue des champions|champions league|europa league|premier league|ligue 1|equipe de france|tous les buts|resume|highlights)/.test(n)) {
      const lbl = n.includes("ligue des champions") || n.includes("champions league") ? "Ligue des Champions"
        : n.includes("europa") ? "Europa League"
        : n.includes("premier league") || n.includes("boxing day") ? "Premier League"
        : n.includes("equipe de france") || n.includes("coupe du monde") || n.includes("euro 20") ? "Mondial · Euro"
        : "Football";
      return { sport: "FOOT", label: lbl, color: "#0E7A45" };
    }
    return null;
  }

  const SportsHighlights = {
    _mem: [],
    _lastMs: 0,
    _loading: false,

    getCached() {
      if (this._mem.length) return this._mem;
      try {
        const raw = JSON.parse(localStorage.getItem(LS_SPORT_HL) || "null");
        if (raw && Array.isArray(raw.items)) {
          this._lastMs = raw.updatedAt || 0;
          this._mem = this._pruneAndSort(raw.items);
        }
      } catch (_) {}
      return this._mem;
    },

    _save(items) {
      try {
        localStorage.setItem(LS_SPORT_HL, JSON.stringify({
          updatedAt: this._lastMs,
          items: items.slice(0, 140)
        }));
      } catch (_) {}
    },

    _pruneAndSort(items) {
      const cutoff = Date.now() - 30 * 86400000;
      const seen = new Set();
      const out = [];
      for (const it of (items || [])) {
        const vid = String(it.videoId || it.video_id || "");
        if (!vid || seen.has(vid)) continue;
        const pubMs = parsePubMillis(it.publishedMillis || it.published_at || it.publishedAt);
        if (pubMs && pubMs < cutoff) continue;
        seen.add(vid);
        out.push({
          id: it.id || ("sh_" + vid),
          videoId: vid,
          streamUrl: it.streamUrl || it.stream_url || "",
          title: String(it.title || "Résumé Sport"),
          sport: it.sport || "FOOT",
          competitionLabel: it.competitionLabel || it.sport || "Sport",
          badgeColor: it.badgeColor || "#0E7A45",
          sourceName: String(it.sourceName || it.source_name || "Sport"),
          thumbnail: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
          publishedMillis: pubMs || (Date.now() - 36 * 3600000),
          publishedDisplay: formatRelFr(pubMs || (Date.now() - 36 * 3600000)),
          embedUrl: `https://www.youtube.com/embed/${vid}?autoplay=1&mute=0&playsinline=1`,
          watchUrl: `https://www.youtube.com/watch?v=${vid}`
        });
      }
      out.sort((a, b) => b.publishedMillis - a.publishedMillis);
      return out.slice(0, 180);
    },

    _normalizeRawList(rawVideos) {
      const res = [];
      for (const v of (rawVideos || [])) {
        const cls = classifyWebSport(v);
        if (!cls) continue;
        const vid = String(v.video_id || v.videoId || "");
        if (vid.length !== 11 && !(v.stream_url && v.stream_url.startsWith("http"))) continue;
        const pubMs = parsePubMillis(v.published_at || v.publishedAt || v.publishedMillis);
        res.push({
          id: v.id || ("sh_" + vid),
          videoId: vid,
          streamUrl: v.stream_url || v.streamUrl || "",
          title: v.title || "",
          sport: cls.sport,
          competitionLabel: cls.label,
          badgeColor: cls.color,
          sourceName: v.source_name || v.sourceName || cls.label,
          thumbnail: v.thumbnail || (vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : ""),
          publishedMillis: pubMs || (Date.now() - 36 * 3600000)
        });
      }
      return res;
    },

    async load(catalogReplayVideos, force) {
      const cached = this.getCached();
      const freshEnough = !force && cached.length > 0 && (Date.now() - this._lastMs) < 20 * 60000;
      if (freshEnough) return cached;
      if (this._loading) return cached;
      this._loading = true;
      try {
        const collected = [...this._normalizeRawList(catalogReplayVideos || [])];
        // 1. Charger docs/data/replays_feed.json généré par GitHub Actions (rapide & zéro CORS !)
        try {
          const r = await fetch("./data/replays_feed.json?t=" + Date.now());
          if (r.ok) {
            const d = await r.json();
            collected.push(...this._normalizeRawList(d.videos || []));
          }
        } catch (_) {}

        // 2. Si le Proxy Cloudflare est configuré, récupérer aussi les flux Atom YouTube 48h en direct (max 3 en parallèle, zéro freeze)
        if (window.FnlWebPro && typeof FnlWebPro.hasProxy === "function" && FnlWebPro.hasProxy()) {
          const ytFeeds = [
            { cid: "UC_2p0g-6g-V2xL7s0T9n7gA", name: "Canal+ Sport FR", hint: "FOOT" },
            { cid: "UCqFMzb-4AUf6WAIbl132QKA", name: "NHL Officiel", hint: "NHL" },
            { cid: "UCB_qr75-ydFVKSF9Dmo6izg", name: "Formula 1", hint: "F1" },
            { cid: "UCWJ2lWNubArHWmf3FIHbfcQ", name: "NBA Officiel", hint: "NBA" },
            { cid: "UCvgfXK4nTYKudb0rFR6noLA", name: "UFC Officiel", hint: "MMA" }
          ];
          for (let i = 0; i < ytFeeds.length; i += 3) {
            const batch = ytFeeds.slice(i, i + 3);
            const parts = await Promise.all(batch.map(async (fd) => {
              try {
                const res = await FnlWebPro.fetchSmartText(`https://www.youtube.com/feeds/videos.xml?channel_id=${fd.cid}`, { timeoutMs: 9000 });
                if (!res || !res.ok || !res.text) return [];
                const doc = new DOMParser().parseFromString(res.text, "text/xml");
                const entries = Array.from(doc.querySelectorAll("entry")).slice(0, 8);
                return entries.map(e => {
                  const vid = (e.querySelector("videoId") || e.getElementsByTagName("yt:videoId")[0])?.textContent?.trim() || "";
                  const title = e.querySelector("title")?.textContent?.trim() || "";
                  const pub = e.querySelector("published")?.textContent?.trim() || "";
                  return { video_id: vid, title, category: fd.hint, source_name: fd.name, published_at: pub };
                }).filter(x => x.video_id.length === 11);
              } catch (_) { return []; }
            }));
            parts.forEach(arr => collected.push(...this._normalizeRawList(arr)));
          }
        }

        const merged = this._pruneAndSort([...collected, ...cached]);
        this._mem = merged;
        this._lastMs = Date.now();
        this._save(merged);
        return merged;
      } finally {
        this._loading = false;
      }
    },

    filterItems(items, sportCode, maxAgeDays, query) {
      const now = Date.now();
      const q = normTxt(query || "");
      const days = Number(maxAgeDays) || 2; // 48h par défaut !
      const cutoff = now - days * 86400000;

      const matchQueryAndSport = (it) => {
        if (sportCode && sportCode !== "ALL" && it.sport !== sportCode) return false;
        if (q && !normTxt(`${it.title} ${it.sourceName} ${it.competitionLabel} ${it.sport}`).includes(q)) return false;
        return true;
      };

      const basePeriod = (items || []).filter(it => it.publishedMillis >= cutoff);
      const sportCounts = {};
      for (const it of basePeriod) {
        sportCounts[it.sport] = (sportCounts[it.sport] || 0) + 1;
      }
      const list = basePeriod.filter(matchQueryAndSport);

      const tabAll = (items || []).filter(matchQueryAndSport);
      const ageCounts = {
        2: tabAll.filter(it => it.publishedMillis >= now - 2 * 86400000).length,
        7: tabAll.filter(it => it.publishedMillis >= now - 7 * 86400000).length,
        14: tabAll.filter(it => it.publishedMillis >= now - 14 * 86400000).length,
        30: tabAll.length
      };
      return { list, sportCounts, ageCounts };
    }
  };

  const CommunityCache14d = {
    loadAndMerge(freshChannels) {
      const now = Date.now();
      const cutoff = now - 14 * 86400000;
      let oldEntries = [];
      try {
        const saved = JSON.parse(localStorage.getItem(LS_COMM_14D) || "null");
        if (saved && Array.isArray(saved.entries)) oldEntries = saved.entries;
      } catch (_) {}
      const map = new Map();
      for (const ch of (freshChannels || [])) {
        const key = ch.url || ch.id;
        if (!key) continue;
        map.set(key, { ch, lastSeen: now });
      }
      for (const e of oldEntries) {
        const key = e && e.ch && (e.ch.url || e.ch.id);
        if (!key || map.has(key)) continue;
        if ((e.lastSeen || 0) >= cutoff && map.size < 160) {
          map.set(key, e);
        }
      }
      const mergedEntries = Array.from(map.values()).sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0)).slice(0, 160);
      try {
        localStorage.setItem(LS_COMM_14D, JSON.stringify({ entries: mergedEntries }));
      } catch (_) {}
      return mergedEntries.map(e => e.ch);
    }
  };

  window.BurraStore.SportsHighlights = SportsHighlights;
  window.BurraStore.CommunityCache14d = CommunityCache14d;
})();
