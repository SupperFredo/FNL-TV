/* FNL TV Web & iOS Pro Hub v4.0.0 — Xtream Codes (Live · Films VOD · Séries), Filtres Pro, Catch-Up TV Natif (Zéro page web), Matchs Sports Monde & Sync Cloud */
(function () {
  "use strict";

  const LS_XTREAM = "fnl_tesla_xtream_v1";
  const LS_VOD_RESUME = "fnl_tesla_vod_resume_v1";
  const LS_PRO_FAVS = "fnl_web_vod_favs_v1";

  const CATCHUP_LIVES = [
    { id: "wcu_arte_fr", name: "ARTE Français · Direct HD", country: "FR", cat: "Culture · Cinéma · Docs", url: "https://artesimulcast.akamaized.net/hls/live/2031003/artelive_fr/master_v720.m3u8" },
    { id: "wcu_f24_fr", name: "France 24 Français · Direct", country: "FR", cat: "Info Internationale 24/7", url: "https://live.france24.com/hls/live/2037179-b/F24_FR_HI_HLS/master_5000.m3u8" },
    { id: "wcu_euro_fr", name: "Euronews Français · Direct", country: "FR", cat: "Actualités Europe", url: "https://euronews-euronews-french-1-fr.samsung.wurl.tv/playlist.m3u8" },
    { id: "wcu_lcp", name: "LCP Assemblée Nationale", country: "FR", cat: "TNT 13 · Débats & Docs", url: "https://lcp.akamaized.net/hls/live/2033790/lcp/master.m3u8" },
    { id: "wcu_ps", name: "Public Sénat · Direct", country: "FR", cat: "TNT 13 · Politique & Docs", url: "https://publicsenat.akamaized.net/hls/live/2033791/publicsenat/master.m3u8" },
    { id: "wcu_sport_fr", name: "Sport en France · Direct HD", country: "FR", cat: "Sports CNOSF", url: "https://sp1564435593.guided.ss-omtrdc.net/hls/sportenfrance.m3u8" },
    { id: "wcu_bfm_biz", name: "BFM Business · Direct", country: "FR", cat: "Économie & Marchés", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_BUSINESS/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_bfm_paris", name: "BFM Paris Île-de-France", country: "FR", cat: "Info Régionale", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_PARIS/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_bfm_lyon", name: "BFM Lyon · Direct", country: "FR", cat: "Info Régionale Lyon", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_LYON/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_bfm_lille", name: "BFM Grand Lille · Direct", country: "FR", cat: "Info Régionale Nord", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_GRANDLILLE/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_bfm_mars", name: "BFM Marseille Provence", country: "FR", cat: "Info Régionale Provence", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_MARSEILLE/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_bfm_alsace", name: "BFM Alsace · Grand Est", country: "FR", cat: "Info Régionale Grand Est", url: "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_ALSACE/index.m3u8?start=LIVE&end=END" },
    { id: "wcu_kto", name: "KTO TV · Direct", country: "FR", cat: "Documentaires & Culture", url: "https://live-kto.akamaized.net/hls/live/2033284/KTO/master.m3u8" },
    { id: "wcu_afr_fr", name: "Africanews Français · Direct", country: "FR", cat: "Actualités Afrique 24/7", url: "https://cdn-euronews.akamaized.net/live/eds/africanews-fr/25050/index.m3u8" },
    { id: "wcu_bx1", name: "BX1 Bruxelles · Direct", country: "BE", cat: "TV Bruxelloise", url: "https://59959724487e3.streamlock.net/stream/live/playlist.m3u8" },
    { id: "wcu_leman", name: "Léman Bleu Genève · Direct", country: "CH", cat: "Suisse Romande", url: "https://lemanbleu-live.hls.adaptive.level3.net/live/lemanbleu/master.m3u8" },
    { id: "wcu_artv", name: "ARTV Parlamento · Portugal", country: "PT", cat: "Portugal Direct", url: "https://playout172.livextend.cloud/liveiframe/_definst_/liveartvabr/playlist.m3u8" },
    { id: "wcu_kuriakos", name: "Kuriakos TV · Portugal HD", country: "PT", cat: "Portugal Direct HD", url: "https://w2.manasat.com/ktv/smil:ktv.smil/playlist.m3u8" },
    { id: "wcu_tv3", name: "TV3 · 3Cat Catalunya Direct", country: "ES", cat: "Généraliste HD", url: "https://directes-tv-int.3catdirectes.cat/live-origin/tv3-hls/master.m3u8" },
    { id: "wcu_324", name: "3/24 · 3Cat Info Direct", country: "ES", cat: "Actualités 24/7", url: "https://directes-tv-int.3catdirectes.cat/live-origin/tv324-hls/master.m3u8" },
    { id: "wcu_esport3", name: "Esport3 · 3Cat Sport Direct", country: "ES", cat: "Sports Catalunya", url: "https://directes-tv-int.3catdirectes.cat/live-origin/esport3-hls/master.m3u8" },
    { id: "wcu_zdf", name: "ZDF · Direct HD (Allemagne)", country: "EU", cat: "Sports & Docs DE", url: "https://zdf-hls-15.akamaized.net/hls/live/2016498/de/high/master.m3u8" },
    { id: "wcu_zdfneo", name: "ZDFneo · Direct HD", country: "EU", cat: "Séries & Docs DE", url: "https://zdf-hls-16.akamaized.net/hls/live/2016499/de/high/master.m3u8" },
    { id: "wcu_zdfinfo", name: "ZDFinfo · Direct HD", country: "EU", cat: "Docs Histoire & Science", url: "https://zdf-hls-17.akamaized.net/hls/live/2016500/de/high/master.m3u8" },
    { id: "wcu_ard", name: "ARD Das Erste · Direct HD", country: "EU", cat: "Sports & Info DE", url: "https://mcdn.daserste.de/daserste/de/master.m3u8" },
    { id: "wcu_3sat", name: "3sat · Direct HD", country: "EU", cat: "Culture DACH", url: "https://zdf-hls-18.akamaized.net/hls/live/2016501/dach/high/master.m3u8" },
    { id: "wcu_phoenix", name: "Phoenix · Direct HD", country: "EU", cat: "Docs & Débats DE", url: "https://zdf-hls-19.akamaized.net/hls/live/2016502/de/high/master.m3u8" },
    { id: "wcu_arte_de", name: "ARTE Deutsch · Direct HD", country: "EU", cat: "Culture & Cinéma DE", url: "https://artesimulcast.akamaized.net/hls/live/2030993/artelive_de/master_v720.m3u8" },
    { id: "wcu_f24_en", name: "France 24 English · Direct", country: "INT", cat: "World News EN", url: "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_5000.m3u8" },
    { id: "wcu_f24_es", name: "France 24 Español · Direct", country: "INT", cat: "Noticias Mundo ES", url: "https://live.france24.com/hls/live/2037220-b/F24_ES_HI_HLS/master_5000.m3u8" },
    { id: "wcu_dw", name: "DW News · Direct HD", country: "INT", cat: "World News", url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8" },
    { id: "wcu_nhk", name: "NHK World Japan · Direct HD", country: "INT", cat: "Docs & Info Japon", url: "https://nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8" },
    { id: "wcu_aje", name: "Al Jazeera English · Direct", country: "INT", cat: "World News & Docs", url: "https://live-hls-web-aje.getaj.net/AJE/index.m3u8" },
    { id: "wcu_redbull", name: "Red Bull TV · Direct HD", country: "INT", cat: "Sports Extrêmes · F1 · Rallye", url: "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8" }
  ];

  const st = {
    tab: "VOD", // IPTV_LIVE | VOD | SERIES | CATCHUP | MATCHES | SYNC
    xtLive: [],
    xtVod: [],
    xtSeries: [],
    xtLiveCats: [],
    xtVodCats: [],
    xtSeriesCats: [],
    liveCat: "ALL",
    vodCat: "ALL",
    serCat: "ALL",
    yearFilter: "ALL",
    minRating: 0,
    sortMode: "DEFAULT",
    query: "",
    cuCountry: "ALL",
    cuNativeReplays: [],
    publicM3uDirects: [],
    cuLoadedProxyState: null,
    matches: [],
    directCatalog: [],
    activeSeries: null,
    seriesData: null,
    seriesSeason: null,
    activeVod: null,
    hlsObj: null,
    loadingMsg: ""
  };

  function safeYear(title, rawField) {
    const r = String(rawField || "").match(/(19\d{2}|20\d{2})/);
    if (r) { const y = parseInt(r[1], 10); if (y >= 1920 && y <= 2027) return String(y); }
    const m = [...String(title || "").matchAll(/[(\[](19\d{2}|20\d{2})[)\]]/g)].map(x => parseInt(x[1], 10)).filter(y => y >= 1920 && y <= 2027);
    return m.length ? String(m[m.length - 1]) : "";
  }

  function cleanRat(raw) {
    const n = parseFloat(String(raw || "").replace(",", "."));
    return (!isNaN(n) && n > 0.05 && n <= 10) ? n.toFixed(1) : "";
  }

  function ratNum(raw) {
    const n = parseFloat(String(raw || "").replace(",", "."));
    return (!isNaN(n) && n > 0.05 && n <= 10) ? n : 0;
  }

  function matchYr(yStr, code) {
    if (code === "ALL") return true;
    const y = parseInt(String(yStr || "").slice(0, 4), 10) || 0;
    if (!y) return false;
    if (code === "2026") return y === 2026;
    if (code === "2025") return y === 2025;
    if (code === "2024") return y === 2024;
    if (code === "2020_2023") return y >= 2020 && y <= 2023;
    if (code === "OLD") return y < 2020;
    return true;
  }

  function getProxyUrl(url, force) {
    if (!url) return "";
    if (window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy()) {
      if (force || url.startsWith("http://")) return FnlWebPro.wrapUrl(url, true);
    }
    return url;
  }

  async function fetchSmart(url, timeoutMs = 22000) {
    if (window.FnlWebPro && typeof FnlWebPro.fetchSmartText === "function") {
      const res = await FnlWebPro.fetchSmartText(url, { timeoutMs });
      if (res.ok) return res.text;
      throw new Error(res.error || "CORS/HTTP bloqué — configure ton Proxy Cloudflare dans Sync");
    }
    const r = await fetch(url);
    if (r.ok) return await r.text();
    throw new Error("HTTP " + r.status);
  }

  function notify(msg) {
    if (typeof window.toast === "function") window.toast(msg);
    else if (typeof window.showToast === "function") window.showToast(msg);
    else {
      const b = document.getElementById("fnlProStatus");
      if (b) b.textContent = msg;
    }
  }

  function loadXtCfg() {
    try { return JSON.parse(localStorage.getItem(LS_XTREAM) || "null"); } catch (_) { return null; }
  }
  function loadResumeMap() {
    let localMap = {};
    try { localMap = JSON.parse(localStorage.getItem(LS_VOD_RESUME) || "{}"); } catch (_) {}
    const merged = { ...localMap };
    if (window.FnlCrossDevice && typeof FnlCrossDevice.getProgressList === "function") {
      FnlCrossDevice.getProgressList().forEach(wp => {
        if (!wp || !wp.stream_url) return;
        const k = wp.id || wp.stream_url;
        const item = {
          key: k,
          title: wp.title || "Vidéo",
          url: wp.stream_url,
          poster: wp.poster || "",
          posSec: Math.floor((wp.position_ms || 0) / 1000),
          durSec: Math.floor((wp.duration_ms || 0) / 1000),
          updatedAt: wp.updated_at || 0,
          deviceName: wp.device_name || ""
        };
        if (!merged[k] || (item.updatedAt || 0) >= (merged[k].updatedAt || 0)) {
          merged[k] = item;
        }
      });
    }
    return merged;
  }
  function saveResume(key, title, url, poster, posSec, durSec, pushCloud) {
    if (!key || !durSec || durSec < 60) return;
    let map = {};
    try { map = JSON.parse(localStorage.getItem(LS_VOD_RESUME) || "{}"); } catch (_) {}
    const devName = (window.BurraStore && BurraStore.getSyncCfg) ? BurraStore.getSyncCfg().deviceName : "";
    if (posSec < 15 || posSec > durSec * 0.94) delete map[key];
    else map[key] = { key, title, url, poster, posSec: Math.floor(posSec), durSec: Math.floor(durSec), updatedAt: Date.now(), deviceName: devName };
    localStorage.setItem(LS_VOD_RESUME, JSON.stringify(map));
    if (window.FnlCrossDevice && typeof FnlCrossDevice.saveProgress === "function") {
      FnlCrossDevice.saveProgress({
        id: key, title, type: String(key).startsWith("xtep_") ? "series" : String(key).startsWith("wcu_") ? "replay" : "movie",
        stream_url: url, poster, source_name: "FNL TV Pro",
        position_ms: Math.floor(posSec * 1000), duration_ms: Math.floor(durSec * 1000)
      }, Boolean(pushCloud));
    }
  }
  function loadFavSet() {
    const s = new Set();
    try { JSON.parse(localStorage.getItem(LS_PRO_FAVS) || "[]").forEach(id => s.add(id)); } catch (_) {}
    if (window.BurraStore && typeof BurraStore.getLocalSync === "function") {
      const sy = BurraStore.getLocalSync();
      (sy.cine_watchlist || []).forEach(id => s.add(id));
      (sy.iptv_favorites || []).forEach(f => { if (f && f.id) s.add(f.id); });
    }
    return s;
  }
  function toggleFavId(id) {
    const s = loadFavSet();
    const added = !s.has(id);
    if (added) s.add(id); else s.delete(id);
    localStorage.setItem(LS_PRO_FAVS, JSON.stringify(Array.from(s)));
    if (window.BurraStore && typeof BurraStore.getLocalSync === "function") {
      const sy = BurraStore.getLocalSync();
      const vodObj = (st.xtVod || []).find(x => x.id === id);
      const serObj = (st.xtSeries || []).find(x => x.id === id);
      sy.cine_watchlist = added
        ? [...new Set([id, ...(sy.cine_watchlist || [])])].slice(0, 300)
        : (sy.cine_watchlist || []).filter(x => x !== id);
      if (added && (vodObj || serObj)) {
        const ref = vodObj || serObj;
        const favItem = {
          id, title: ref.title || "IPTV", type: vodObj ? "movie" : "series",
          poster_url: ref.poster || "", year: ref.year || "", rating: String(ref.rating || ""),
          stream_url: (vodObj && vodObj.url) || "", category: ref.category || "IPTV",
          source_name: "IPTV Web", added_at: Date.now()
        };
        sy.iptv_favorites = [favItem, ...(sy.iptv_favorites || []).filter(x => x && x.id !== id)].slice(0, 250);
      } else if (!added) {
        sy.iptv_favorites = (sy.iptv_favorites || []).filter(x => x && x.id !== id);
      }
      BurraStore.saveLocalSync(sy);
      if (BurraStore.getSyncCfg().token) BurraStore.pushSyncToGitHub(sy).catch(() => {});
    }
    notify(added ? "Ajouté aux favoris IPTV (synchronisé)" : "Retiré des favoris IPTV");
    renderBody();
  }

  function getHostVideoEl() {
    return document.getElementById("videoA") || document.getElementById("hlsVideo") || document.getElementById("vidA");
  }

  function playOnHostPlayer(title, rawUrl, subLabel, resumeKey, poster, forceProxy) {
    const v = getHostVideoEl();
    if (!v) return;
    const finalUrl = getProxyUrl(rawUrl, Boolean(forceProxy));
    const isFile = (/\.(mp4|mkv|webm|mov)(\/|\?|$)/i.test(rawUrl) || rawUrl.includes("/get_file/")) && !rawUrl.includes(".m3u8");
    const prevSec = resumeKey ? ((loadResumeMap()[resumeKey] || {}).posSec || 0) : 0;

    st.activeVod = resumeKey ? { key: resumeKey, title, url: rawUrl, poster: poster || "" } : null;

    // Make host player visible on iOS/Web
    const pSec = document.getElementById("playerSection");
    if (pSec) pSec.style.display = "block";
    const ytF = document.getElementById("ytFrame") || document.getElementById("ytA");
    if (ytF) { ytF.src = "about:blank"; ytF.style.display = "none"; }
    const webFbA = document.getElementById("webFbA");
    if (webFbA) webFbA.style.display = "none";
    v.style.display = "block";

    const nt = document.getElementById("nowTitle") || document.getElementById("playerTitle");
    if (nt) nt.textContent = title;
    const ns = document.getElementById("nowSub") || document.getElementById("playerSub");
    if (ns) ns.textContent = subLabel || "FNL TV Pro";

    if (st.hlsObj) { try { st.hlsObj.destroy(); } catch (_) {} st.hlsObj = null; }
    v.pause();

    const retryProxy = () => {
      if (!forceProxy && window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy()) {
        playOnHostPlayer(title, rawUrl, subLabel + " (Proxy)", resumeKey, poster, true);
      } else {
        notify("Flux bloqué CORS/HTTP — configure le Proxy Cloudflare dans Sync");
      }
    };

    if (isFile) {
      v.src = finalUrl;
      v.onloadedmetadata = () => { if (prevSec > 15 && v.duration > prevSec + 20) v.currentTime = prevSec; };
      v.onerror = retryProxy;
      v.play().catch(() => {});
    } else if (v.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari iOS native HLS (AirPlay + PiP natif!)
      v.src = finalUrl;
      v.onloadedmetadata = () => { if (prevSec > 15 && v.duration > prevSec + 20) v.currentTime = prevSec; };
      v.onerror = retryProxy;
      v.play().catch(() => {});
    } else if (window.Hls && Hls.isSupported()) {
      st.hlsObj = new Hls({ lowLatencyMode: true });
      st.hlsObj.loadSource(finalUrl);
      st.hlsObj.attachMedia(v);
      st.hlsObj.on(Hls.Events.MANIFEST_PARSED, () => {
        if (prevSec > 15) v.currentTime = prevSec;
        v.play().catch(() => {});
      });
      st.hlsObj.on(Hls.Events.ERROR, (_, d) => { if (d.fatal) retryProxy(); });
    } else {
      v.src = finalUrl;
      v.play().catch(() => {});
    }

    closeHub();
    notify("Lecture : " + title);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  setInterval(() => {
    const v = getHostVideoEl();
    if (st.activeVod && v && !v.paused && v.duration > 60) {
      saveResume(st.activeVod.key, st.activeVod.title, st.activeVod.url, st.activeVod.poster, v.currentTime, v.duration);
    }
  }, 8000);

  async function loadXtream(cfg, showToastMsg) {
    if (!cfg || !cfg.server || !cfg.user || !cfg.pass) return;
    const srv = String(cfg.server).trim().replace(/\/+$/, "");
    st.loadingMsg = "1/4 · Authentification Xtream sur " + srv + "...";
    renderBody();
    try {
      const base = `${srv}/player_api.php?username=${encodeURIComponent(cfg.user)}&password=${encodeURIComponent(cfg.pass)}`;
      let streamSrv = srv;

      const authTxt = await fetchSmart(base, 14000);
      try {
        const authObj = JSON.parse(authTxt);
        if (authObj && authObj.user_info && String(authObj.user_info.auth) === "0") {
          throw new Error("Identifiant ou mot de passe Xtream refusé");
        }
        if (authObj && authObj.user_info && String(authObj.user_info.status || "").toLowerCase() === "expired") {
          throw new Error("Abonnement Xtream expiré");
        }
        const si = authObj && authObj.server_info;
        if (si && si.url && si.https_port && srv.startsWith("http://") && !(window.FnlWebPro && FnlWebPro.hasProxy())) {
          const hp = String(si.https_port).trim();
          if (hp && hp !== "0") streamSrv = hp === "443" ? `https://${si.url}` : `https://${si.url}:${hp}`;
        }
      } catch (pe) {
        if (pe && pe.message && (pe.message.includes("refusé") || pe.message.includes("expiré"))) throw pe;
      }

      const mkMap = (txt) => {
        const m = {};
        try {
          const arr = JSON.parse(txt);
          if (Array.isArray(arr)) arr.forEach(x => { if (x && x.category_id && x.category_name) m[x.category_id] = x.category_name; });
        } catch (_) {}
        return m;
      };

      st.loadingMsg = "2/4 · Chargement des chaînes Live IPTV...";
      renderBody();
      const lcM = mkMap(await fetchSmart(`${base}&action=get_live_categories`, 16000).catch(() => "[]"));
      st.xtLive = [];
      try {
        const arr = JSON.parse(await fetchSmart(`${base}&action=get_live_streams`, 28000));
        if (Array.isArray(arr)) {
          arr.slice(0, 7500).forEach(x => {
            if (!x || !x.stream_id || !x.name) return;
            st.xtLive.push({
              id: `xtl_${x.stream_id}`, name: x.name, logo: x.stream_icon || "",
              category: lcM[x.category_id] || cfg.name || "IPTV",
              url: `${streamSrv}/live/${cfg.user}/${cfg.pass}/${x.stream_id}.m3u8`
            });
          });
        }
      } catch (_) {}

      if (!st.xtLive.length) {
        st.loadingMsg = "2/4 · Secours playlist M3U Xtream (get.php)...";
        renderBody();
        try {
          const m3uTxt = await fetchSmart(`${srv}/get.php?username=${encodeURIComponent(cfg.user)}&password=${encodeURIComponent(cfg.pass)}&type=m3u_plus&output=m3u8`, 28000);
          let pName = "", pLogo = "", pGrp = "";
          for (const raw of m3uTxt.split(/\r?\n/)) {
            const ln = raw.trim();
            if (ln.startsWith("#EXTINF")) {
              pLogo = (ln.match(/tvg-logo="([^"]*)"/i) || [])[1] || "";
              pGrp = (ln.match(/group-title="([^"]*)"/i) || [])[1] || cfg.name || "IPTV";
              pName = ln.split(",").slice(1).join(",").trim();
            } else if (/^https?:\/\//i.test(ln) && pName && st.xtLive.length < 7500) {
              const cu = ln.split("|")[0].trim();
              st.xtLive.push({ id: "xtm_" + st.xtLive.length, name: pName, logo: pLogo, category: pGrp, url: cu });
              pName = "";
            }
          }
        } catch (_) {}
      }

      if (!st.xtLive.length) {
        const hasP = Boolean(window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy());
        st.loadingMsg = hasP
          ? "0 chaîne renvoyée par le serveur Xtream (vérifie tes identifiants ou déploie le Worker v5.3)."
          : "0 chaîne chargée (CORS/HTTP bloqué). Configure ton Proxy Cloudflare Worker gratuit dans Sync !";
        renderBody();
        if (showToastMsg) notify(st.loadingMsg);
        return;
      }

      st.loadingMsg = `Direct prêt (${st.xtLive.length} chaînes) · Chargement Films & Séries...`;
      if (showToastMsg) { notify(`${st.xtLive.length} chaînes IPTV chargées !`); st.tab = "IPTV_LIVE"; }
      renderTabs(); renderBody();

      const vcM = mkMap(await fetchSmart(`${base}&action=get_vod_categories`, 16000).catch(() => "[]"));
      st.xtVod = [];
      try {
        const arr = JSON.parse(await fetchSmart(`${base}&action=get_vod_streams`, 30000));
        if (Array.isArray(arr)) {
          arr.slice(0, 6000).forEach(x => {
            if (!x || !x.stream_id || !x.name) return;
            const ext = (x.container_extension || "mp4").trim();
            st.xtVod.push({
              id: `xtv_${x.stream_id}`, title: x.name, poster: x.stream_icon || "",
              rating: x.rating || "", ext, year: safeYear(x.name, x.releasedate || x.year || ""),
              category: vcM[x.category_id] || "Films",
              url: `${streamSrv}/movie/${cfg.user}/${cfg.pass}/${x.stream_id}.${ext}`
            });
          });
        }
      } catch (_) {}

      const scM = mkMap(await fetchSmart(`${base}&action=get_series_categories`, 16000).catch(() => "[]"));
      st.xtSeries = [];
      try {
        const arr = JSON.parse(await fetchSmart(`${base}&action=get_series`, 28000));
        if (Array.isArray(arr)) {
          arr.slice(0, 4000).forEach(x => {
            if (!x || !x.series_id || !x.name) return;
            st.xtSeries.push({
              id: `xts_${x.series_id}`, seriesId: x.series_id, title: x.name,
              poster: x.cover || "", rating: x.rating || "", plot: x.plot || "",
              year: safeYear(x.name, x.releaseDate || ""),
              category: scM[x.category_id] || "Séries", cfg: { ...cfg, server: streamSrv }
            });
          });
        }
      } catch (_) {}

      st.loadingMsg = "";
      if (showToastMsg) notify(`Xtream prêt : ${st.xtLive.length} chaînes · ${st.xtVod.length} films · ${st.xtSeries.length} séries`);
      renderTabs(); renderBody();
    } catch (e) {
      st.loadingMsg = "Erreur Xtream : " + (e.message || "CORS/HTTP");
      if (showToastMsg) notify(st.loadingMsg);
      renderBody();
    }
  }

  async function openSeriesDetail(ser) {
    const cfg = loadXtCfg();
    if (!cfg) return;
    st.activeSeries = ser;
    st.seriesData = null;
    st.seriesSeason = null;
    renderBody();
    try {
      const srv = cfg.server.replace(/\/+$/, "");
      const raw = await fetchSmart(`${srv}/player_api.php?username=${encodeURIComponent(cfg.user)}&password=${encodeURIComponent(cfg.pass)}&action=get_series_info&series_id=${ser.seriesId}`);
      const parsed = JSON.parse(raw);
      st.seriesData = parsed.episodes || {};
      const keys = Object.keys(st.seriesData).sort((a, b) => Number(a) - Number(b));
      st.seriesSeason = keys[0] || null;
      renderBody();
    } catch (e) {
      st.seriesData = {};
      notify("Impossible de charger les épisodes (" + (e.message || "CORS") + ")");
      renderBody();
    }
  }

  async function loadCatchUpNativeReplays() {
    const hasProxy = Boolean(window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy());
    if (st.cuNativeReplays.length && st.cuLoadedProxyState === hasProxy) return;
    st.cuLoadedProxyState = hasProxy;
    const out = [];

    // 1. Play RTS (API publique SRG SSR JSON — 100 % compatible navigateur sans proxy)
    try {
      const rtsRaw = await fetchSmart("https://il.srgssr.ch/integrationlayer/2.0/rts/mediaList/video/latestEpisodes.json?pageSize=20");
      const arr = (JSON.parse(rtsRaw).mediaList || []);
      arr.forEach(o => {
        if (!o.id || !o.title) return;
        out.push({
          id: "wcu_rts_" + o.id, country: "CH", source: "Play RTS Natif",
          name: (o.show && o.show.title && !o.title.includes(o.show.title)) ? `${o.show.title} — ${o.title}` : o.title,
          poster: o.imageUrl || "", desc: (o.description || "").slice(0, 120),
          resolveType: "SRG", resolveArg: o.id
        });
      });
    } catch (_) {}

    // 2. 3Cat TV3 Catalunya (API CCMA JSON — compatible navigateur)
    try {
      const cRaw = await fetchSmart("https://api.ccma.cat/videos?version=2.0&items_pagina=18&ordre=-data_emissio");
      const items = (JSON.parse(cRaw)?.resposta?.items?.item) || [];
      items.forEach(o => {
        if (!o.id || !o.titol) return;
        out.push({
          id: "wcu_3cat_" + o.id, country: "ES", source: "3Cat TV3 Natif",
          name: (o.programa && !o.titol.includes(o.programa)) ? `${o.programa} — ${o.titol}` : o.titol,
          poster: (o.imatges && o.imatges.imatge && o.imatges.imatge[0] && o.imatges.imatge[0].text) || "",
          desc: (o.entradeta || "").slice(0, 120),
          resolveType: "CCMA", resolveArg: o.id
        });
      });
    } catch (_) {}

    // 3. Si le Proxy Cloudflare Worker est configuré : débloquer aussi ARTE.tv FR HD, france.tv et RTVE Play !
    if (hasProxy) {
      try {
        const arteRaw = await fetchSmart("https://www.arte.tv/api/rproxy/emac/v4/fr/web/pages/HOME");
        const zones = (JSON.parse(arteRaw)?.value?.zones) || [];
        const seenA = new Set();
        zones.forEach(z => {
          ((z.content && z.content.data) || []).forEach(o => {
            if (seenA.size >= 16 || !o.programId || !o.title || (o.kind && o.kind.isCollection) || seenA.has(o.programId)) return;
            if (o.duration && o.duration > 0 && o.duration < 240) return;
            seenA.add(o.programId);
            out.push({
              id: "wcu_arte_" + o.programId, country: "FR", source: "ARTE.tv FR HD",
              name: o.subtitle && o.subtitle.length < 40 ? `${o.title} — ${o.subtitle}` : o.title,
              poster: ((o.mainImage && o.mainImage.url) || "").replace("__SIZE__", "400x225"),
              desc: (o.shortDescription || "").slice(0, 120),
              resolveType: "ARTE", resolveArg: o.programId
            });
          });
        });
      } catch (_) {}

      try {
        const rtveRaw = await fetchSmart("https://www.rtve.es/api/videos.json?size=16");
        const rItems = (JSON.parse(rtveRaw)?.page?.items) || [];
        rItems.forEach(o => {
          if (!o.id || (!o.longTitle && !o.shortTitle)) return;
          out.push({
            id: "wcu_rtve_" + o.id, country: "ES", source: "RTVE Play Natif",
            name: o.longTitle || o.shortTitle,
            poster: o.thumbnail || "", desc: String(o.description || "").replace(/<[^>]+>/g, " ").slice(0, 120),
            resolveType: "RTVE", resolveArg: String(o.id)
          });
        });
      } catch (_) {}
    }

    st.cuNativeReplays = out;
    renderBody();
  }

  async function loadPublicM3uDirectsWeb() {
    if (st.publicM3uDirects.length) return;
    const sources = [
      ["https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_france.m3u8", "FR"],
      ["https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_belgium.m3u8", "BE"],
      ["https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_switzerland.m3u8", "CH"],
      ["https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_portugal.m3u8", "PT"],
      ["https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_spain.m3u8", "ES"]
    ];
    const built = [];
    const seen = new Set(CATCHUP_LIVES.map(x => x.url));
    for (const [u, cc] of sources) {
      try {
        const txt = await fetchSmart(u);
        let pName = "";
        let countCc = 0;
        for (const raw of txt.split(/\r?\n/)) {
          const ln = raw.trim();
          if (ln.startsWith("#EXTINF")) pName = ln.split(",").slice(1).join(",").trim();
          else if (ln.startsWith("https://") && ln.includes(".m3u8") && pName && countCc < 14) {
            const cleanU = ln.split("|")[0].trim();
            if (!seen.has(cleanU)) {
              seen.add(cleanU);
              built.push({ id: "wpub_" + built.length, name: pName, country: cc, cat: "Direct Public M3U · " + cc, url: cleanU });
              countCc++;
            }
            pName = "";
          }
        }
      } catch (_) {}
    }
    st.publicM3uDirects = built;
    renderBody();
  }

  async function playNativeCatchUpReplay(item) {
    notify("Résolution flux natif " + item.source + "...");
    try {
      let mediaUrl = "";
      if (item.resolveType === "SRG") {
        const raw = await fetchSmart(`https://il.srgssr.ch/integrationlayer/2.0/rts/mediaComposition/video/${item.resolveArg}.json?onlyChapters=false&vector=portalplay`);
        const m = raw.replace(/\\\//g, "/").match(/https?:\/\/[^"'\s\\]+\.m3u8[^"'\s\\]*/);
        if (m) mediaUrl = m[0];
      } else if (item.resolveType === "CCMA") {
        const raw = await fetchSmart(`https://dinamics.ccma.cat/pvideo/media.jsp?media=video&version=0s&idint=${item.resolveArg}`);
        const clean = raw.replace(/\\\//g, "/");
        const m = clean.match(/https?:\/\/[^"'\s\\]+\.m3u8[^"'\s\\]*/) || clean.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/);
        if (m) mediaUrl = m[0];
      } else if (item.resolveType === "ARTE") {
        const raw = await fetchSmart(`https://api.arte.tv/api/player/v2/config/fr/${item.resolveArg}`);
        const m = raw.replace(/\\\//g, "/").match(/https?:\/\/[^"'\s\\]+\.m3u8[^"'\s\\]*/);
        if (m) mediaUrl = m[0];
      } else if (item.resolveType === "RTVE") {
        const raw = await fetchSmart(`https://api-ztnr.rtve.es/api/videos/${item.resolveArg}/videos.json`);
        const clean = raw.replace(/\\\//g, "/");
        const m = clean.match(/https?:\/\/[^"'\s\\]+\.m3u8[^"'\s\\]*/) || clean.match(/https?:\/\/[^"'\s\\]+\.mp4[^"'\s\\]*/);
        if (m) mediaUrl = m[0];
      }
      if (mediaUrl) {
        playOnHostPlayer(item.name, mediaUrl, item.source + " · HLS Natif", item.id, item.poster, false);
      } else {
        notify("Flux natif indisponible pour cette émission");
      }
    } catch (e) {
      notify("Erreur résolution flux : " + (e.message || "CORS"));
    }
  }

  async function loadSportsMatches() {
    try {
      if (!st.directCatalog.length) {
        try {
          const rc = await fetch("./data/fnltv_catalog.json");
          if (rc.ok) {
            const dc = await rc.json();
            st.directCatalog = (dc.channels || []).filter(c => !c.is_adult && ((c.streams && c.streams.length) || c.web_player));
          }
        } catch (_) {}
      }
      const r = await fetch("./data/sports_schedule.json?t=" + Date.now());
      if (r.ok) {
        const d = await r.json();
        st.matches = d.matches || [];
        renderBody();
      }
    } catch (_) {}
  }

  function injectStylesAndDom() {
    if (document.getElementById("fnlProHubModal")) return;
    const style = document.createElement("style");
    style.textContent = `
      #fnlProHubModal{position:fixed;inset:0;z-index:9990;background:rgba(4,4,8,0.92);display:none;flex-direction:column;backdrop-filter:blur(10px);color:#F5F5FA;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}
      #fnlProHubModal.open{display:flex;}
      .fph-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;background:#0C0D14;border-bottom:1px solid rgba(255,255,255,0.09);flex-shrink:0;}
      .fph-tabs{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:#090A10;border-bottom:1px solid rgba(255,255,255,0.08);flex-shrink:0;scrollbar-width:none;}
      .fph-tabs::-webkit-scrollbar{display:none;}
      .fph-pill{background:#161824;border:1px solid rgba(255,255,255,0.1);color:#B4B4C8;padding:7px 12px;border-radius:999px;font-weight:800;font-size:0.78rem;cursor:pointer;white-space:nowrap;flex:0 0 auto;}
      .fph-pill.active{background:#E50914;border-color:#E50914;color:#fff;}
      .fph-pill.green{background:rgba(22,163,74,0.22);border-color:#16A34A;color:#86EFAC;}
      .fph-pill.purple{background:#5B21B6;border-color:#7C3AED;color:#fff;}
      .fph-body{flex:1;overflow-y:auto;padding:12px 14px 40px;display:flex;flex-direction:column;gap:10px;}
      .fph-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:10px;}
      .fph-card{background:#131520;border:1px solid rgba(255,255,255,0.09);border-radius:12px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;}
      .fph-card:hover{border-color:#E50914;}
      .fph-poster{width:100%;aspect-ratio:2/3;background:#1D2030;position:relative;overflow:hidden;}
      .fph-poster img{width:100%;height:100%;object-fit:cover;display:block;}
      .fph-b{position:absolute;top:6px;left:6px;background:rgba(5,5,8,0.84);color:#fff;font-size:0.65rem;font-weight:900;padding:2px 6px;border-radius:5px;}
      .fph-r{position:absolute;top:6px;right:6px;background:rgba(5,5,8,0.84);color:#F59E0B;font-size:0.66rem;font-weight:900;padding:2px 6px;border-radius:5px;}
      .fph-row{display:flex;align-items:center;gap:10px;background:#131520;border:1px solid rgba(255,255,255,0.09);border-radius:12px;padding:10px 12px;cursor:pointer;}
      .fph-row:hover{border-color:#E50914;}
      .fph-in{background:#08080D;border:1px solid rgba(255,255,255,0.14);color:#fff;padding:9px 12px;border-radius:10px;font-size:0.86rem;width:100%;}
      .fph-btn{background:#1B1D2C;border:1px solid rgba(255,255,255,0.12);color:#fff;padding:8px 12px;border-radius:10px;font-weight:800;font-size:0.8rem;cursor:pointer;}
      .fph-btn.red{background:#E50914;border-color:#E50914;}
      .fph-btn.green{background:#14532D;border-color:#16A34A;}
    `;
    document.head.appendChild(style);

    const modal = document.createElement("div");
    modal.id = "fnlProHubModal";
    modal.innerHTML = `
      <div class="fph-top">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <img src="./icon.svg" style="width:28px;height:28px;border-radius:7px;" alt="FNL" />
          <div>
            <div style="font-weight:900;font-size:0.96rem;">FNL TV Pro Hub <span style="color:#E50914;">v5.3</span></div>
            <div id="fnlProStatus" style="font-size:0.7rem;color:#9898AE;">Xtream VOD & Séries · Catch-Up Natif · Matchs · Sync Cloud</div>
          </div>
        </div>
        <button class="fph-btn red" onclick="FnlProHub.close()">Fermer</button>
      </div>
      <div class="fph-tabs" id="fphMainTabs"></div>
      <div style="padding:8px 14px 0;display:flex;gap:8px;align-items:center;">
        <input id="fphSearch" class="fph-in" type="search" placeholder="Rechercher film, série, chaîne, année, match..." />
      </div>
      <div class="fph-body" id="fphBody"></div>
    `;
    document.body.appendChild(modal);

    document.getElementById("fphSearch").oninput = (e) => {
      st.query = e.target.value || "";
      renderBody();
    };
  }


  // =========================================================================
  // PLUGINS SITES WEB PERSONNALISÉS (PWA Web · iPhone/iPad · Tesla 15")
  // 100 % ISOLÉS de vStream et IPTV · Mot de passe optionnel · Lecture directe
  // =========================================================================
  const LS_CW_PLUGINS = "fnltv_web_custom_sites_v1";
  const cwState = {
    activeId: "",
    unlockedIds: new Set(),
    activeCatUrl: "",
    activeCatName: "",
    videos: [],
    nextPageUrl: "",
    page: 1,
    loading: false,
    status: "",
    showCreator: false,
    showAddCat: false,
    showSec: false
  };

  function cwEsc(s) {
    return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }
  function cwLoadPlugins() {
    try { const arr = JSON.parse(localStorage.getItem(LS_CW_PLUGINS) || "[]"); return Array.isArray(arr) ? arr : []; }
    catch (_) { return []; }
  }
  function cwSavePlugins(list) {
    try { localStorage.setItem(LS_CW_PLUGINS, JSON.stringify(list)); } catch (_) {}
  }
  function cwActivePlugin() {
    const list = cwLoadPlugins();
    return list.find(p => p.id === cwState.activeId) || list[0] || null;
  }
  function cwIsLocked(pl) {
    return Boolean(pl && pl.passwordHash && !cwState.unlockedIds.has(pl.id));
  }
  async function cwHashPassword(plain) {
    const clean = String(plain || "").trim();
    if (!clean) return "";
    const txt = "fnltv_cw_v1:" + clean;
    try {
      if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt));
        return "sha256:" + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (_) {}
    let h = 2166136261;
    for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); }
    return "fnv1a:" + (h >>> 0).toString(16);
  }
  function cwResolveUrl(base, href) {
    try {
      const clean = String(href || "").trim().replace(/&amp;/g, "&");
      if (!clean || /^(?:javascript:|mailto:|data:|#)/i.test(clean)) return "";
      if (clean.startsWith("//")) return "https:" + clean;
      return new URL(clean, base).href;
    } catch (_) { return ""; }
  }
  function cwHostOf(u) {
    try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ""); } catch (_) { return ""; }
  }
  async function cwFetchHtmlWeb(targetUrl) {
    const urls = [];
    if (window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy()) {
      urls.push(FnlWebPro.wrapUrl(targetUrl, true));
    }
    urls.push("https://corsproxy.io/?" + encodeURIComponent(targetUrl));
    urls.push("https://api.allorigins.win/raw?url=" + encodeURIComponent(targetUrl));
    urls.push(targetUrl);
    for (const u of urls) {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 11000);
        const r = await fetch(u, { signal: ctrl.signal });
        clearTimeout(tid);
        if (r.ok) {
          const txt = await r.text();
          if (txt && txt.length > 1500 && !/just a moment|checking your browser/i.test(txt.slice(0, 3000))) {
            return txt;
          }
        }
      } catch (_) {}
    }
    return null;
  }
  function cwParseCatsFromHtml(html, baseUrl, customCats) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const host = cwHostOf(baseUrl);
    const out = [{ id: "home_" + Date.now(), name: "Accueil / Récents", url: baseUrl.replace(/\/+$/, "") + "/", isCustom: false }];
    const seenU = new Set([baseUrl.replace(/\/+$/, "").toLowerCase()]);
    const seenN = new Set(["accueil / récents"]);
    const skipNames = new Set(["accueil", "home", "menu", "login", "sign in", "sign up", "register", "connexion", "contact", "dmca", "privacy", "terms", "next", "prev", "search"]);
    const add = (name, url, isCustom) => {
      const n = String(name || "").replace(/\s+/g, " ").trim();
      const key = String(url || "").replace(/\/+$/, "").toLowerCase();
      if (!url || n.length < 2 || n.length > 32) return;
      if (!isCustom && skipNames.has(n.toLowerCase())) return;
      if (seenU.has(key) || seenN.has(n.toLowerCase())) return;
      seenU.add(key); seenN.add(n.toLowerCase());
      out.push({ id: "c_" + out.length + "_" + Math.abs(key.length * 31), name: n, url, isCustom: Boolean(isCustom) });
    };
    (customCats || []).forEach(c => add(c.name, c.url, true));
    const catHint = /\/(category|categorie|categories|cat|genre|tag|channel|top|popular|best|rated|viewed|new|latest|videos|movies|films|series|hd|4k)/i;
    const links = Array.from(doc.querySelectorAll("nav a[href], header a[href], ul a[href], a[href]"));
    for (const a of links) {
      if (out.length >= 24) break;
      const full = cwResolveUrl(baseUrl + "/", a.getAttribute("href"));
      if (!full || (host && cwHostOf(full) !== host)) continue;
      if (/login|register|privacy|terms|dmca|contact|cookie|account/i.test(full)) continue;
      const inNav = Boolean(a.closest("nav, header"));
      if (!inNav && !catHint.test(full)) continue;
      const lbl = (a.textContent || a.getAttribute("title") || "").replace(/\s+/g, " ").trim();
      add(lbl, full, false);
    }
    return out;
  }
  function cwParseVideosFromHtml(html, pageUrl, plugin) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const host = cwHostOf(plugin.baseUrl);
    const catSet = new Set((plugin.categories || []).map(c => c.url.replace(/\/+$/, "").toLowerCase()));
    catSet.add(plugin.baseUrl.replace(/\/+$/, "").toLowerCase());
    const out = [];
    const seen = new Set();
    const cards = Array.from(doc.querySelectorAll("article, [class*='video'], [class*='thumb'], [class*='item'], [class*='card'], [class*='movie'], li"));
    const scanNodes = cards.length >= 4 ? cards : Array.from(doc.querySelectorAll("a[href]"));
    for (const node of scanNodes) {
      if (out.length >= 60) break;
      const a = node.tagName === "A" ? node : node.querySelector("a[href]");
      if (!a) continue;
      const full = cwResolveUrl(pageUrl, a.getAttribute("href"));
      if (!full || (host && cwHostOf(full) !== host)) continue;
      const key = full.replace(/\/+$/, "").toLowerCase();
      if (catSet.has(key) || seen.has(full)) continue;
      if (/login|register|privacy|terms|dmca|contact|cookie|account|\/tag\/|\/category\//i.test(full)) continue;
      const img = node.querySelector("img");
      const rawImg = img ? (img.getAttribute("data-src") || img.getAttribute("data-original") || img.getAttribute("data-lazy-src") || img.getAttribute("data-thumb") || img.getAttribute("src") || "") : "";
      const poster = rawImg && !/data:image\/(svg|gif)|blank\.|spacer\.|logo|avatar|favicon/i.test(rawImg) ? cwResolveUrl(pageUrl, rawImg) : "";
      if (!poster) continue;
      const title = (a.getAttribute("title") || (img && img.getAttribute("alt")) || (node.querySelector("h1,h2,h3,h4,.title") && node.querySelector("h1,h2,h3,h4,.title").textContent) || a.textContent || "").replace(/\s+/g, " ").trim();
      if (title.length < 2) continue;
      const txtAll = (node.textContent || "");
      const durM = txtAll.match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);
      const qualM = txtAll.match(/\b(4K|2160p|1080p|720p|FHD|HD|VF)\b/i);
      seen.add(full);
      out.push({ id: "cwv_" + out.length, title: title.slice(0, 110), pageUrl: full, poster, duration: durM ? durM[1] : "", badge: qualM ? qualM[1].toUpperCase() : "" });
    }
    let nextUrl = "";
    const nextEl = doc.querySelector("link[rel='next'], a[rel='next'], a.next, a[class*='next']");
    if (nextEl) {
      const cand = cwResolveUrl(pageUrl, nextEl.getAttribute("href"));
      if (cand && cand !== pageUrl && (!host || cwHostOf(cand) === host)) nextUrl = cand;
    }
    return { videos: out, nextUrl };
  }
  function cwExtractDirectMediaWeb(html, pageUrl) {
    const norm = String(html || "")
      .replace(/\\\//g, "/")
      .replace(/\\u002f/gi, "/")
      .replace(/\\u0026/gi, "&")
      .replace(/&amp;/g, "&");
    const cands = new Set();
    const add = (raw) => {
      const u = cwResolveUrl(pageUrl, String(raw || "").replace(/[,;)'"\\]+$/, ""));
      if (/^https?:\/\//i.test(u) && !/preview|trailer|thumb|sprite|teaser|sample|blank\.mp4|\/ads\/|doubleclick|\.jpg|\.png|\.webp|\.js|\.css/i.test(u)) {
        cands.add(u);
      }
    };
    const varRe = /(?:setVideoUrlHigh|setVideoUrlLow|setVideoUrlHLS|setVideoHLS|hlsManifestUrl|hlsUrl|mp4Url|videoUrl|video_url|video_alt_url\d?|stream_url|contentUrl|file|src)\s*(?:\(|[:=])\s*["'](https?:\/\/[^"'\s<>\\]+|\/\/[^"'\s<>\\]+|\/get_file\/[^"'\s<>\\]+)["']/gi;
    let m;
    while ((m = varRe.exec(norm)) !== null) {
      if (/\.(m3u8|mp4|mpd|webm)(\/|\?|$)|\/get_file\/|\/hls\//i.test(m[1])) add(m[1]);
    }
    const dirRe = /https?:\/\/[^"'\s<>\\]+(?:\.(?:m3u8|mp4|mpd|webm)(?:\/|\?[^"'\s<>\\]*)?|\/get_file\/[^"'\s<>\\]+)/gi;
    while ((m = dirRe.exec(norm)) !== null) add(m[0]);
    const list = Array.from(cands);
    if (!list.length) return "";
    list.sort((a, b) => {
      const sc = u => (/\.m3u8/i.test(u) ? 45 : 0) + (/1080|high|hd|master/i.test(u) ? 25 : 0) + (/720/i.test(u) ? 15 : 0) - (/360|240|low/i.test(u) ? 20 : 0);
      return sc(b) - sc(a);
    });
    return list[0];
  }
  async function cwOpenCategoryWeb(pluginId, catUrl, catName) {
    const pl = cwLoadPlugins().find(p => p.id === pluginId);
    if (!pl) return;
    cwState.activeId = pl.id;
    if (cwIsLocked(pl)) { cwState.videos = []; cwState.status = ""; renderBody(); return; }
    const targetUrl = catUrl || (pl.categories[0] && pl.categories[0].url) || (pl.baseUrl + "/");
    const targetName = catName || (pl.categories[0] && pl.categories[0].name) || "Accueil / Récents";
    cwState.activeCatUrl = targetUrl;
    cwState.activeCatName = targetName;
    cwState.loading = true;
    cwState.page = 1;
    cwState.nextPageUrl = "";
    cwState.status = `Chargement de ${pl.name} · ${targetName}...`;
    renderBody();
    const html = await cwFetchHtmlWeb(targetUrl);
    cwState.loading = false;
    if (!html) {
      cwState.videos = [];
      cwState.status = "Site bloqué par CORS/anti-bot — configure ton Proxy Cloudflare (onglet Sync · Proxy) pour débloquer 100 % des sites !";
      renderBody();
      return;
    }
    const { videos, nextUrl } = cwParseVideosFromHtml(html, targetUrl, pl);
    cwState.videos = videos;
    cwState.nextPageUrl = nextUrl;
    cwState.status = videos.length ? `${videos.length} vidéos · ${pl.name} (${targetName})` : "Aucune vidéo détectée sur cette catégorie.";
    renderBody();
  }
  function renderCustomWebTab(body) {
    const plugins = cwLoadPlugins();
    const active = cwActivePlugin();
    const locked = cwIsLocked(active);
    let html = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button class="fph-btn red" onclick="FnlProHub.cwToggleCreator()">+ Créer un site</button>
        ${plugins.map(pl => {
          const isAct = active && pl.id === active.id;
          const isLk = cwIsLocked(pl);
          return `<button class="fph-pill ${isAct ? "active" : ""}" style="${isAct ? "background:#0E7A45;border-color:#16A34A;" : ""}" onclick="FnlProHub.cwSelectPlugin('${pl.id}')">${pl.passwordHash ? (isLk ? "🔒 " : "🔓 ") : ""}${cwEsc(pl.name)}</button>`;
        }).join("")}
      </div>
    `;

    if (cwState.showCreator) {
      html += `
        <div style="background:#131520;border:1px solid #16A34A;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-weight:900;font-size:0.9rem;">Créer un plugin Site Web perso (100 % isolé de vStream · Web/iOS/Tesla)</div>
          <input id="fphCwName" class="fph-in" placeholder="Nom du site (ex: Mon Site Vidéo)" />
          <input id="fphCwUrl" class="fph-in" placeholder="URL du site (ex: https://monsite.com)" />
          <label style="display:flex;align-items:center;gap:8px;font-size:0.78rem;cursor:pointer;">
            <input id="fphCwUsePass" type="checkbox" onchange="document.getElementById('fphCwPassRow').style.display=this.checked?'block':'none'" />
            <span>Protéger ce plugin par mot de passe (optionnel)</span>
          </label>
          <div id="fphCwPassRow" style="display:none;">
            <input id="fphCwPass" class="fph-in" type="password" placeholder="Mot de passe du plugin" />
          </div>
          <div style="display:flex;gap:8px;">
            <button class="fph-btn red" style="flex:1;" onclick="FnlProHub.cwCreatePlugin()">Analyser & Créer</button>
            <button class="fph-btn" onclick="FnlProHub.cwToggleCreator()">Annuler</button>
          </div>
        </div>
      `;
    }

    if (!plugins.length) {
      html += `<div style="padding:22px;text-align:center;background:#131520;border:1px solid rgba(255,255,255,0.08);border-radius:14px;color:#9898AE;font-size:0.82rem;">Ajoute un site vidéo perso via <b>+ Créer un site</b> : catégories automatiques, mot de passe optionnel, lecture directe dans le lecteur Web/iOS/Tesla (jamais dans vStream).</div>`;
      body.innerHTML = html;
      return;
    }

    if (active && locked) {
      html += `
        <div style="background:#151218;border:1.5px solid #F59E0B;border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:10px;max-width:420px;margin:10px auto;">
          <div style="font-weight:900;font-size:0.95rem;color:#FDE68A;">🔒 Plugin « ${cwEsc(active.name)} » verrouillé</div>
          <input id="fphCwUnlockPass" class="fph-in" type="password" placeholder="Entre le mot de passe du plugin" onkeydown="if(event.key==='Enter')FnlProHub.cwUnlockActive()" />
          <button class="fph-btn red" onclick="FnlProHub.cwUnlockActive()">Déverrouiller</button>
        </div>
      `;
      body.innerHTML = html;
      return;
    }

    if (active) {
      html += `
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;">
          ${(active.categories || []).map(c => {
            const sel = c.url.replace(/\/+$/, "").toLowerCase() === (cwState.activeCatUrl || "").replace(/\/+$/, "").toLowerCase();
            return `<button class="fph-pill ${sel ? "active" : ""}" style="${sel ? "background:#1E4E8C;border-color:#3B82F6;" : ""}" onclick="FnlProHub.cwOpenCat('${active.id}','${cwEsc(c.url).replace(/'/g, "\\'")}','${cwEsc(c.name).replace(/'/g, "\\'")}')">${cwEsc(c.name)}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button class="fph-btn" onclick="FnlProHub.cwToggleAddCat()">+ Catégorie</button>
          <button class="fph-btn" onclick="FnlProHub.cwRescanActive()">Ré-analyser</button>
          <button class="fph-btn" onclick="FnlProHub.cwToggleSec()">${active.passwordHash ? "🔒 Mot de passe ✓" : "Mot de passe"}</button>
          ${active.passwordHash ? `<button class="fph-btn" style="background:#422006;border:1px solid #F59E0B;" onclick="FnlProHub.cwLockActive()">Verrouiller</button>` : ""}
          <button class="fph-btn" style="background:#3A1A22;" onclick="FnlProHub.cwDeleteActive()">Supprimer</button>
        </div>
        <div style="display:flex;gap:6px;">
          <input id="fphCwSearch" class="fph-in" style="flex:1;" placeholder="Rechercher sur ${cwEsc(active.name)}..." onkeydown="if(event.key==='Enter')FnlProHub.cwSearchActive()" />
          <button class="fph-btn red" onclick="FnlProHub.cwSearchActive()">Chercher</button>
        </div>
      `;

      if (cwState.showAddCat) {
        html += `
          <div style="background:#131520;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:10px;display:flex;gap:6px;flex-wrap:wrap;">
            <input id="fphCwCatName" class="fph-in" style="flex:1;min-width:120px;" placeholder="Nom catégorie" />
            <input id="fphCwCatUrl" class="fph-in" style="flex:2;min-width:180px;" placeholder="${cwEsc(active.baseUrl)}/categorie/..." value="${cwEsc(active.baseUrl)}/" />
            <button class="fph-btn" style="background:#0E7A45;" onclick="FnlProHub.cwAddCatNow()">Ajouter</button>
          </div>
        `;
      }
      if (cwState.showSec) {
        html += `
          <div style="background:#131520;border:1px solid #F59E0B;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-weight:800;font-size:0.82rem;">Sécurité · ${cwEsc(active.name)}</div>
            <input id="fphCwNewPass" class="fph-in" type="password" placeholder="Nouveau mot de passe (vide pour retirer)" />
            <div style="display:flex;gap:8px;">
              <button class="fph-btn" style="background:#0E7A45;flex:1;" onclick="FnlProHub.cwSaveSec(true)">Activer / Changer</button>
              <button class="fph-btn" onclick="FnlProHub.cwSaveSec(false)">Retirer mot de passe</button>
            </div>
          </div>
        `;
      }
      if (cwState.status) {
        html += `<div style="font-size:0.75rem;color:#F59E0B;font-weight:800;">${cwEsc(cwState.status)}</div>`;
      }
      if (cwState.loading) {
        html += `<div style="padding:20px;text-align:center;color:#fff;font-weight:800;">Chargement...</div>`;
      } else if (cwState.videos.length) {
        html += `<div class="fph-grid">${cwState.videos.map((v, idx) => `
          <div class="fph-card" onclick="FnlProHub.cwPlayVideoIdx(${idx})">
            <div class="fph-poster" style="aspect-ratio:1.45/1;">
              <img src="${cwEsc(v.poster)}" loading="lazy" alt="" onerror="this.style.display='none'" />
              ${v.badge ? `<span class="fph-b">${cwEsc(v.badge)}</span>` : ""}
              ${v.duration ? `<span class="fph-r" style="color:#fff;">${cwEsc(v.duration)}</span>` : ""}
            </div>
            <div style="padding:7px 8px;">
              <div style="font-weight:800;font-size:0.76rem;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${cwEsc(v.title)}</div>
            </div>
          </div>
        `).join("")}</div>`;
        if (cwState.nextPageUrl) {
          html += `<button class="fph-btn" style="width:100%;margin-top:6px;" onclick="FnlProHub.cwNextPage()">+ Charger la page ${cwState.page + 1}</button>`;
        }
      }
    }
    body.innerHTML = html;
  }

  function renderTabs() {
    const bar = document.getElementById("fphMainTabs");
    if (!bar) return;
    const tabs = [
      ["VOD", `Films IPTV (${st.xtVod.length})`],
      ["SERIES", `Séries IPTV (${st.xtSeries.length})`],
      ["IPTV_LIVE", `Direct IPTV (${st.xtLive.length})`],
      ["CATCHUP", "Catch-Up TV Natif"],
      ["MATCHES", `Matchs Sports (${st.matches.length})`],
      ["CUSTOM_WEB", `Mes Sites (${cwLoadPlugins().length})`],
      ["SYNC", "Xtream · Sync · Proxy"]
    ];
    bar.innerHTML = tabs.map(([id, lbl]) =>
      `<button class="fph-pill ${st.tab === id ? "active" : ""}" onclick="FnlProHub.setTab('${id}')">${lbl}</button>`
    ).join("");
  }

  function renderBody() {
    renderTabs();
    const body = document.getElementById("fphBody");
    if (!body) return;
    const q = st.query.trim().toLowerCase();

    if (st.loadingMsg) {
      body.innerHTML = `<div style="padding:24px;text-align:center;color:#F59E0B;font-weight:800;">${st.loadingMsg}</div>`;
      return;
    }

    // --- 0. PLUGINS SITES WEB PERSO (100 % ISOLÉS) ---
    if (st.tab === "CUSTOM_WEB") {
      renderCustomWebTab(body);
      return;
    }

    // --- 1. XTREAM + SYNC CLOUD + PROXY CLOUDFLARE ---
    if (st.tab === "SYNC") {
      const cfg = loadXtCfg() || {};
      const pat = (window.BurraStore && BurraStore.getSyncCfg().token) || "";
      const pUrl = (window.FnlWebPro && FnlWebPro.state.proxyUrl) || "";
      body.innerHTML = `
        <div style="background:#131520;border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-weight:900;font-size:0.95rem;">Connexion Xtream Codes (Direct + Films VOD + Séries)</div>
          <input id="fphXtName" class="fph-in" placeholder="Nom du serveur" value="${cfg.name || ""}" />
          <input id="fphXtSrv" class="fph-in" placeholder="http://serveur.com:8080" value="${cfg.server || ""}" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input id="fphXtUser" class="fph-in" placeholder="Identifiant" value="${cfg.user || ""}" />
            <input id="fphXtPass" class="fph-in" type="text" autocomplete="off" spellcheck="false" placeholder="Mot de passe (en clair)" value="${cfg.pass || ""}" />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="fph-btn red" style="flex:1;" onclick="FnlProHub.connectXtream()">Connecter & Charger Xtream</button>
            <button class="fph-btn" onclick="FnlProHub.disconnectXtream()">Déconnecter</button>
          </div>
        </div>

        <div style="background:#131520;border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-weight:900;font-size:0.95rem;">Proxy HLS Cloudflare (Débloque HTTP &amp; CORS)</div>
          <input id="fphProxyIn" class="fph-in" placeholder="https://fnltv-proxy.ton-compte.workers.dev (débloque HTTP/CORS)" value="${pUrl}" />
          <button class="fph-btn green" onclick="FnlProHub.saveProxyOnly()">Enregistrer Proxy Cloudflare</button>
        </div>

        <div id="fphMultiSyncBox"></div>
      `;
      if (window.BurraStore && typeof BurraStore.renderMultiDeviceSyncWidget === "function") {
        BurraStore.renderMultiDeviceSyncWidget("fphMultiSyncBox", {
          onToast: notify,
          onChanged: () => { if (typeof window.refreshAll === "function") window.refreshAll(); }
        });
      }
      return;
    }

    // --- 2. CATCH-UP TV WEB-COMPATIBLE (DIRECTS HLS OUVERTS + M3U PUBLICS + API SANS DRM) ---
    if (st.tab === "CATCHUP") {
      loadCatchUpNativeReplays();
      const hasP = Boolean(window.FnlWebPro && FnlWebPro.hasProxy && FnlWebPro.hasProxy());
      const countries = [["ALL", "Tous"], ["FR", "France"], ["BE", "Belgique"], ["CH", "Suisse"], ["PT", "Portugal"], ["ES", "Espagne"], ["EU", "Europe"], ["INT", "Monde"]];
      const allLives = [...CATCHUP_LIVES, ...st.publicM3uDirects];
      const lives = allLives.filter(c =>
        (st.cuCountry === "ALL" || c.country === st.cuCountry) &&
        (!q || c.name.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q))
      );
      const reps = st.cuNativeReplays.filter(r =>
        (st.cuCountry === "ALL" || r.country === st.cuCountry) &&
        (!q || r.name.toLowerCase().includes(q) || r.source.toLowerCase().includes(q))
      );
      body.innerHTML = `
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;">
          ${countries.map(([c, l]) => `<button class="fph-pill ${st.cuCountry === c ? "active" : ""}" onclick="FnlProHub.setCuCountry('${c}')">${l}</button>`).join("")}
        </div>
        <div style="background:#131520;border:1px solid rgba(255,255,255,0.09);border-radius:10px;padding:9px 11px;font-size:0.75rem;color:#B4B4C8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${hasP ? "Proxy Cloudflare actif : Directs HLS + Play RTS + 3Cat + ARTE HD + RTVE débloqués." : "Mode direct navigateur : Directs HLS ouverts + Play RTS + 3Cat (ajoute un Proxy Cloudflare dans Sync pour débloquer ARTE HD & RTVE)."}</span>
          <button class="fph-pill green" onclick="FnlProHub.loadPublicDirects()">${st.publicM3uDirects.length ? "M3U Publics (" + st.publicM3uDirects.length + ")" : "+ Charger Directs Publics M3U"}</button>
        </div>
        <div style="font-weight:900;font-size:0.84rem;color:#86EFAC;">DIRECTS CATCH-UP TV HLS OUVERTS (${lives.length})</div>
        ${lives.map((c, ci) => `
          <div class="fph-row" onclick="FnlProHub.playCuLiveIdx(${ci})">
            <span class="fph-pill green" style="padding:3px 8px;font-size:0.7rem;">${c.country}</span>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div>
              <div style="font-size:0.74rem;color:#9898AE;">${c.cat} · Lecture HLS directe</div>
            </div>
            <span style="color:#E50914;font-weight:900;font-size:0.82rem;">Lire</span>
          </div>
        `).join("")}
        ${reps.length ? `<div style="font-weight:900;font-size:0.84rem;color:#F59E0B;margin-top:8px;">ÉMISSIONS REPLAY NATIVES API (${reps.length} · Play RTS & 3Cat)</div>` + reps.map((r, i) => `
          <div class="fph-row" onclick="FnlProHub.playCatchUpReplay(${i})">
            ${r.poster ? `<img src="${r.poster}" style="width:74px;height:44px;object-fit:cover;border-radius:7px;flex-shrink:0;" onerror="this.style.display='none'" />` : `<span class="fph-pill">${r.country}</span>`}
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:0.85rem;">${r.name}</div>
              <div style="font-size:0.73rem;color:#9898AE;">${r.source}${r.desc ? " · " + r.desc : ""}</div>
            </div>
            <span style="color:#F59E0B;font-weight:900;font-size:0.8rem;">HD</span>
          </div>
        `).join("") : ""}
      `;
      st._renderedCuLives = lives;
      st._renderedCuReplays = reps;
      return;
    }

    // --- 3. MATCHS SPORTS (CHAÎNES FR + ÉTRANGÈRES + IPTV — JUSQU'À 16 LIENS !) ---
    if (st.tab === "MATCHES") {
      if (!st.matches.length) loadSportsMatches();
      const list = st.matches.filter(m => !q || `${m.home || m.homeTeam || ""} ${m.away || m.awayTeam || ""} ${m.league || m.leagueName || ""}`.toLowerCase().includes(q));
      if (!list.length) {
        body.innerHTML = `<div style="padding:24px;text-align:center;color:#9898AE;">Aucun match chargé pour le moment. <button class="fph-btn" onclick="FnlProHub.reloadMatches()">Actualiser</button></div>`;
        return;
      }
      body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:7px;">` + list.slice(0, 72).map((m, idx) => {
        const home = m.homeTeam || m.home || "Match";
        const away = m.awayTeam || m.away || "";
        const league = m.leagueName || m.league || "Sport";
        const broadcasters = (m.broadcastNames || (m.channel ? [m.channel] : []));
        const bToks = broadcasters.map(b => String(b).toLowerCase().split("/")[0].trim()).filter(b => b.length >= 3);
        const directHits = st.directCatalog.filter(ch => {
          const ln = String(ch.name || "").toLowerCase();
          return bToks.some(b => ln.includes(b));
        }).slice(0, 8);
        const iptvHits = st.xtLive.filter(ch => {
          const ln = ch.name.toLowerCase();
          return bToks.some(b => ln.includes(b));
        }).slice(0, 10);
        const cleanCh = (n) => String(n || "").replace(/^\|[A-Za-z0-9\s-]+\|\s*/, "").replace(/\b(UHD|4K|FHD|HD|HEVC|H265|RAW|VIP)\b/gi, "").replace(/\s+/g, " ").trim().slice(0, 18);
        const directBtns = directHits.map(ch => {
          const u = (ch.streams && ch.streams[0] && ch.streams[0].url) ? ch.streams[0].url : (ch.web_player || "");
          if (!u) return "";
          return `<button class="fph-pill green" style="padding:2px 6px;font-size:0.65rem;border-radius:6px;" onclick="FnlProHub.playDirectUrl('${String(ch.name).replace(/'/g, "\\'")}', '${u.replace(/'/g, "\\'")}', 'Direct Match · ${league}')">▶ ${cleanCh(ch.name)}</button>`;
        }).filter(Boolean);
        const iptvBtns = iptvHits.map(ch =>
          `<button class="fph-pill" style="padding:2px 6px;font-size:0.65rem;border-radius:6px;background:#312E81;border-color:#818CF8;color:#fff;" onclick="FnlProHub.playDirectUrl('${ch.name.replace(/'/g, "\\'")}', '${ch.url}', 'IPTV Match · ${league}')">▶ IPTV ${cleanCh(ch.name)}</button>`
        );
        const allBtns = [...directBtns, ...iptvBtns];
        return `
          <div style="background:#131520;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;font-size:0.66rem;font-weight:900;">
              <span style="color:#86EFAC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${league}</span>
              <span style="color:#F59E0B;white-space:nowrap;margin-left:6px;">${m.time || m.statusText || ""}</span>
            </div>
            <div style="font-weight:900;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${home}${away ? " vs " + away : ""}</div>
            ${broadcasters.length ? `<div style="font-size:0.66rem;color:#9898AE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${broadcasters.join(" · ")}</div>` : ""}
            ${allBtns.length ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:1px;">` + allBtns.join("") + `</div>` : ""}
          </div>
        `;
      }).join("") + `</div>`;
      return;
    }

    // --- 4. DIRECT IPTV XTREAM ---
    if (st.tab === "IPTV_LIVE") {
      if (!st.xtLive.length) {
        body.innerHTML = `<div style="padding:28px;text-align:center;color:#9898AE;display:flex;flex-direction:column;gap:10px;align-items:center;"><div>Connecte ton compte Xtream Codes pour regarder tes chaînes IPTV en direct ici.</div><button class="fph-btn red" onclick="FnlProHub.setTab('SYNC')">Configurer Xtream Codes</button></div>`;
        return;
      }
      const quickCats = ["ALL", "FR", "PT", "ES", "SPORT", ...st.xtLiveCats.slice(0, 20)];
      const filtered = st.xtLive.filter(c => {
        const cOk = st.liveCat === "ALL" ? true :
          st.liveCat === "FR" ? /fr|france/i.test(c.name + " " + c.category) :
          st.liveCat === "PT" ? /pt|portugal/i.test(c.name + " " + c.category) :
          st.liveCat === "ES" ? /es|spain|esp/i.test(c.name + " " + c.category) :
          st.liveCat === "SPORT" ? /sport|bein|canal\+|dazn|rmc|foot/i.test(c.name + " " + c.category) :
          c.category === st.liveCat;
        return cOk && (!q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
      }).slice(0, 120);

      body.innerHTML = `
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;">
          ${quickCats.map(c => `<button class="fph-pill ${st.liveCat === c ? "active" : ""}" onclick="FnlProHub.setLiveCat('${c.replace(/'/g, "\\'")}')">${c === "ALL" ? "Toutes" : c}</button>`).join("")}
        </div>
        ${filtered.map((c, ci) => `
          <div class="fph-row" onclick="FnlProHub.playLiveIdx(${ci})">
            ${c.logo ? `<img src="${c.logo}" style="width:36px;height:36px;object-fit:contain;background:#fff;border-radius:7px;padding:2px;" onerror="this.style.display='none'" />` : ""}
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div>
              <div style="font-size:0.73rem;color:#9898AE;">${c.category}</div>
            </div>
            <span style="color:#E50914;font-weight:900;font-size:0.8rem;">Direct</span>
          </div>
        `).join("")}
      `;
      st._renderedLive = filtered;
      return;
    }

    // --- 5. SÉRIES IPTV (SAISONS & ÉPISODES) ---
    if (st.tab === "SERIES") {
      if (!st.xtSeries.length) {
        body.innerHTML = `<div style="padding:28px;text-align:center;color:#9898AE;display:flex;flex-direction:column;gap:10px;align-items:center;"><div>Connecte ton compte Xtream Codes pour parcourir toutes tes Séries IPTV (Saisons & Épisodes).</div><button class="fph-btn red" onclick="FnlProHub.setTab('SYNC')">Configurer Xtream Codes</button></div>`;
        return;
      }
      if (st.activeSeries) {
        const ser = st.activeSeries;
        const cfg = loadXtCfg();
        const srv = (cfg && cfg.server || "").replace(/\/+$/, "");
        const seasons = st.seriesData ? Object.keys(st.seriesData).sort((a, b) => Number(a) - Number(b)) : [];
        const eps = (st.seriesData && st.seriesSeason && st.seriesData[st.seriesSeason]) || [];
        body.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="fph-btn" onclick="FnlProHub.closeSeries()">← Séries</button>
            <div style="font-weight:900;font-size:0.96rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ser.title}</div>
          </div>
          ${ser.plot ? `<div style="font-size:0.78rem;color:#B4B4C8;line-height:1.4;">${ser.plot}</div>` : ""}
          <div style="display:flex;gap:6px;overflow-x:auto;">
            ${seasons.map(sn => `<button class="fph-pill ${st.seriesSeason === sn ? "active" : ""}" onclick="FnlProHub.setSeriesSeason('${sn}')">Saison ${sn}</button>`).join("")}
          </div>
          ${!st.seriesData ? `<div style="padding:20px;text-align:center;color:#F59E0B;">Chargement des saisons & épisodes...</div>` :
            eps.map((ep, ei) => {
              const epNum = String(ep.episode_num || "").padStart(2, "0");
              return `
                <div class="fph-row" onclick="FnlProHub.playEpIdx(${ei})">
                  <span class="fph-pill active" style="padding:3px 8px;font-size:0.72rem;">E${epNum}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="font-weight:800;font-size:0.86rem;">${ep.title || ("Épisode " + epNum)}</div>
                    ${ep.info && ep.info.plot ? `<div style="font-size:0.73rem;color:#9898AE;margin-top:2px;">${ep.info.plot.slice(0, 140)}</div>` : ""}
                  </div>
                  <span style="color:#E50914;font-weight:900;">Lire</span>
                </div>`;
            }).join("")}
        `;
        st._renderedEps = eps;
        return;
      }

      const list = st.xtSeries.filter(s =>
        (st.serCat === "ALL" || s.category === st.serCat) &&
        matchYr(s.year, st.yearFilter) &&
        (!q || s.title.toLowerCase().includes(q) || s.year.includes(q))
      ).slice(0, 100);

      body.innerHTML = `
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;">
          <button class="fph-pill ${st.serCat === "ALL" ? "active" : ""}" onclick="FnlProHub.setSerCat('ALL')">Toutes (${st.xtSeries.length})</button>
          ${st.xtSeriesCats.slice(0, 22).map(c => `<button class="fph-pill ${st.serCat === c ? "active" : ""}" onclick="FnlProHub.setSerCat('${c.replace(/'/g, "\\'")}')">${c}</button>`).join("")}
        </div>
        <div class="fph-grid">
          ${list.map((s, idx) => {
            const rat = cleanRat(s.rating);
            return `
              <div class="fph-card" onclick="FnlProHub.openSeries(${idx})">
                <div class="fph-poster">
                  ${s.poster ? `<img src="${s.poster}" loading="lazy" alt="" onerror="this.style.display='none'" />` : ""}
                  <span class="fph-b">SÉRIE</span>
                  ${rat ? `<span class="fph-r">★ ${rat}</span>` : ""}
                </div>
                <div style="padding:7px 8px;">
                  <div style="font-weight:800;font-size:0.78rem;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${s.title}</div>
                  <div style="font-size:0.68rem;color:#9898AE;margin-top:2px;">${[s.year, s.category].filter(Boolean).join(" · ")}</div>
                </div>
              </div>`;
          }).join("")}
        </div>
      `;
      st._renderedSeries = list;
      return;
    }

    // --- 6. FILMS VOD IPTV + FILTRES PRO (ANNÉE, NOTE, TRI, SURPRENDS-MOI, REPRISE) ---
    if (!st.xtVod.length) {
      body.innerHTML = `<div style="padding:28px;text-align:center;color:#9898AE;display:flex;flex-direction:column;gap:10px;align-items:center;"><div>Connecte ton compte Xtream Codes pour accéder à tous tes Films IPTV (avec Filtres Pro Année/Note/Tri et Reprise).</div><button class="fph-btn red" onclick="FnlProHub.setTab('SYNC')">Configurer Xtream Codes</button></div>`;
      return;
    }

    const resumes = Object.values(loadResumeMap()).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 8);
    const favSet = loadFavSet();
    let list = st.xtVod.filter(m =>
      (st.vodCat === "ALL" || (st.vodCat === "__FAV__" ? favSet.has(m.id) : m.category === st.vodCat)) &&
      matchYr(m.year, st.yearFilter) &&
      (st.minRating <= 0 || ratNum(m.rating) >= st.minRating) &&
      (!q || m.title.toLowerCase().includes(q) || m.year.includes(q) || m.category.toLowerCase().includes(q))
    );
    if (st.sortMode === "YEAR_DESC") list = [...list].sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
    else if (st.sortMode === "RATING_DESC") list = [...list].sort((a, b) => ratNum(b.rating) - ratNum(a.rating));
    else if (st.sortMode === "AZ") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    const shown = list.slice(0, 100);
    st._renderedVod = shown;
    st._renderedResumes = resumes;

    body.innerHTML = `
      ${resumes.length ? `<div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;">` + resumes.map((r, ri) =>
        `<div class="fph-row" style="min-width:210px;padding:7px 10px;" onclick="FnlProHub.playResumeIdx(${ri})">
          ${r.poster ? `<img src="${r.poster}" style="width:30px;height:44px;object-fit:cover;border-radius:5px;" onerror="this.style.display='none'" />` : ""}
          <div style="flex:1;min-width:0;"><div style="font-weight:800;font-size:0.78rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.title}</div><div style="font-size:0.7rem;color:#86EFAC;">Reprendre ${Math.floor(r.posSec / 60)} min${r.deviceName ? " · " + r.deviceName.slice(0, 14) : ""}</div></div>
        </div>`
      ).join("") + `</div>` : ""}

      <div style="display:flex;gap:6px;overflow-x:auto;">
        ${[["ALL", "Année : Toutes"], ["2026", "2026"], ["2025", "2025"], ["2024", "2024"], ["2020_2023", "2020-23"], ["OLD", "< 2020"]].map(([c, l]) =>
          `<button class="fph-pill ${st.yearFilter === c ? "active" : ""}" onclick="FnlProHub.setYear('${c}')">${l}</button>`
        ).join("")}
      </div>
      <div style="display:flex;gap:6px;overflow-x:auto;">
        ${[[0, "Note : Toutes"], [6, "★ 6+"], [7, "★ 7+"], [8, "★ 8+"]].map(([v, l]) =>
          `<button class="fph-pill ${st.minRating === v ? "active" : ""}" onclick="FnlProHub.setMinRat(${v})">${l}</button>`
        ).join("")}
        ${[["DEFAULT", "Défaut"], ["YEAR_DESC", "Année ↓"], ["RATING_DESC", "Note ↓"], ["AZ", "A→Z"]].map(([c, l]) =>
          `<button class="fph-pill ${st.sortMode === c ? "green" : ""}" onclick="FnlProHub.setSort('${c}')">${l}</button>`
        ).join("")}
        <button class="fph-pill purple" onclick="FnlProHub.surpriseMe()">Surprends-moi</button>
      </div>
      <div style="display:flex;gap:6px;overflow-x:auto;">
        <button class="fph-pill ${st.vodCat === "ALL" ? "active" : ""}" onclick="FnlProHub.setVodCat('ALL')">Tous (${list.length})</button>
        <button class="fph-pill ${st.vodCat === "__FAV__" ? "active" : ""}" onclick="FnlProHub.setVodCat('__FAV__')">★ Favoris (${favSet.size})</button>
        ${st.xtVodCats.slice(0, 20).map(c => `<button class="fph-pill ${st.vodCat === c ? "active" : ""}" onclick="FnlProHub.setVodCat('${c.replace(/'/g, "\\'")}')">${c}</button>`).join("")}
      </div>
      <div class="fph-grid">
        ${shown.map((m, mi) => {
          const rat = cleanRat(m.rating);
          const isF = favSet.has(m.id);
          return `
            <div class="fph-card" onclick="FnlProHub.playVodIdx(${mi})">
              <div class="fph-poster">
                ${m.poster ? `<img src="${m.poster}" loading="lazy" alt="" onerror="this.style.display='none'" />` : ""}
                <span class="fph-b">${m.ext.toUpperCase()}</span>
                ${rat ? `<span class="fph-r">★ ${rat}</span>` : ""}
                <button style="position:absolute;bottom:6px;right:6px;background:${isF ? "#E50914" : "rgba(5,5,8,0.8)"};color:#fff;border:0;border-radius:6px;width:24px;height:24px;font-weight:900;cursor:pointer;" onclick="event.stopPropagation(); FnlProHub.toggleFav('${m.id}')">${isF ? "★" : "+"}</button>
              </div>
              <div style="padding:7px 8px;">
                <div style="font-weight:800;font-size:0.78rem;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${m.title}</div>
                <div style="font-size:0.68rem;color:#9898AE;margin-top:2px;">${[m.year, m.category].filter(Boolean).join(" · ")}</div>
              </div>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  function openHub(initialTab) {
    injectStylesAndDom();
    if (initialTab) st.tab = initialTab;
    document.getElementById("fnlProHubModal").classList.add("open");
    renderBody();
    const cfg = loadXtCfg();
    if (cfg && !st.xtVod.length && !st.xtLive.length) loadXtream(cfg, false);
    if (!st.matches.length) loadSportsMatches();
  }

  function closeHub() {
    const m = document.getElementById("fnlProHubModal");
    if (m) m.classList.remove("open");
  }

  window.FnlProHub = {
    open: openHub,
    close: closeHub,
    setTab(t) { st.tab = t; st.activeSeries = null; renderBody(); },
    setLiveCat(c) { st.liveCat = c; renderBody(); },
    setVodCat(c) { st.vodCat = c; renderBody(); },
    setSerCat(c) { st.serCat = c; renderBody(); },
    setYear(y) { st.yearFilter = y; renderBody(); },
    setMinRat(r) { st.minRating = r; renderBody(); },
    setSort(s) { st.sortMode = s; renderBody(); },
    setCuCountry(c) { st.cuCountry = c; renderBody(); },
    toggleFav: toggleFavId,
    reloadMatches: loadSportsMatches,
    loadPublicDirects: loadPublicM3uDirectsWeb,
    surpriseMe() {
      const pool = st._renderedVod || [];
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      playOnHostPlayer(pick.title, pick.url, [pick.year, pick.category].filter(Boolean).join(" · "), pick.id, pick.poster, false);
    },
    openSeries(idx) {
      const s = (st._renderedSeries || [])[idx];
      if (s) openSeriesDetail(s);
    },
    closeSeries() { st.activeSeries = null; renderBody(); },
    setSeriesSeason(sn) { st.seriesSeason = sn; renderBody(); },
    playDirectUrl(title, url, sub) { playOnHostPlayer(title, url, sub, null, "", false); },
    playVod(title, url, sub, key, poster) { playOnHostPlayer(title, url, sub, key, poster, false); },
    playCuLiveIdx(idx) {
      const c = (st._renderedCuLives || [])[idx];
      if (c) playOnHostPlayer(c.name, c.url, "Catch-Up Direct · " + c.country, null, "", false);
    },
    playLiveIdx(idx) {
      const c = (st._renderedLive || [])[idx];
      if (c) playOnHostPlayer(c.name, c.url, "IPTV · " + (c.category || "Direct"), null, c.logo || "", false);
    },
    playVodIdx(idx) {
      const m = (st._renderedVod || [])[idx];
      if (m) playOnHostPlayer(m.title, m.url, [m.year, m.category].filter(Boolean).join(" · "), m.id, m.poster || "", false);
    },
    playResumeIdx(idx) {
      const r = (st._renderedResumes || [])[idx];
      if (r) playOnHostPlayer(r.title, r.url, "Reprise", r.key, r.poster || "", false);
    },
    playEpIdx(idx) {
      const ep = (st._renderedEps || [])[idx];
      const ser = st.activeSeries;
      const cfg = loadXtCfg();
      if (!ep || !ser || !cfg) return;
      const srv = cfg.server.replace(/\/+$/, "");
      const ext = ep.container_extension || "mp4";
      const epUrl = `${srv}/series/${cfg.user}/${cfg.pass}/${ep.id}.${ext}`;
      const epNum = String(ep.episode_num || "").padStart(2, "0");
      const lbl = `${ser.title} · S${String(st.seriesSeason).padStart(2, "0")}E${epNum}`;
      playOnHostPlayer(lbl, epUrl, "Saison " + st.seriesSeason, "xtep_" + ep.id, ser.poster || "", false);
    },
    playCatchUpReplay(idx) {
      const r = (st._renderedCuReplays || [])[idx];
      if (r) playNativeCatchUpReplay(r);
    },
    async connectXtream() {
      const name = (document.getElementById("fphXtName")?.value || "").trim() || "Mon IPTV";
      const parsedIn = (window.FnlWebPro && FnlWebPro.parseXtreamFromInput)
        ? FnlWebPro.parseXtreamFromInput(
            document.getElementById("fphXtSrv")?.value || "",
            document.getElementById("fphXtUser")?.value || "",
            document.getElementById("fphXtPass")?.value || ""
          )
        : {
            server: (document.getElementById("fphXtSrv")?.value || "").trim().replace(/\/+$/, ""),
            user: (document.getElementById("fphXtUser")?.value || "").trim(),
            pass: (document.getElementById("fphXtPass")?.value || "").trim()
          };
      if (!parsedIn.server || !parsedIn.user || !parsedIn.pass) return notify("Remplis Serveur, Identifiant et Mot de passe (ou colle ton lien get.php)");
      const cfg = { name, server: parsedIn.server, user: parsedIn.user, pass: parsedIn.pass };
      localStorage.setItem(LS_XTREAM, JSON.stringify(cfg));
      await loadXtream(cfg, true);
    },
    disconnectXtream() {
      localStorage.removeItem(LS_XTREAM);
      st.xtLive = []; st.xtVod = []; st.xtSeries = [];
      notify("Compte Xtream déconnecté");
      renderBody();
    },
    saveProxyOnly() {
      const pUrl = (document.getElementById("fphProxyIn")?.value || "").trim();
      if (window.FnlWebPro) FnlWebPro.saveConfig({ proxyUrl: pUrl });
      notify("Proxy Cloudflare enregistré !");
    },
    saveSyncAndProxy() {
      const pUrl = (document.getElementById("fphProxyIn")?.value || "").trim();
      const pat = (document.getElementById("fphPatIn")?.value || "").trim();
      if (window.FnlWebPro) FnlWebPro.saveConfig({ proxyUrl: pUrl });
      if (window.BurraStore && pat) {
        const sc = BurraStore.getSyncCfg(); sc.token = pat; BurraStore.saveSyncCfg(sc);
      }
      notify("Proxy Cloudflare & Token enregistrés !");
    },
    cwToggleCreator() { cwState.showCreator = !cwState.showCreator; renderBody(); },
    cwToggleAddCat() { cwState.showAddCat = !cwState.showAddCat; renderBody(); },
    cwToggleSec() { cwState.showSec = !cwState.showSec; renderBody(); },
    async cwCreatePlugin() {
      const rawName = (document.getElementById("fphCwName")?.value || "").trim();
      let rawUrl = (document.getElementById("fphCwUrl")?.value || "").trim();
      if (!rawUrl) return notify("Entre une URL de site");
      if (!/^https?:\/\//i.test(rawUrl)) rawUrl = "https://" + rawUrl;
      rawUrl = rawUrl.replace(/\/+$/, "");
      const usePass = Boolean(document.getElementById("fphCwUsePass")?.checked);
      const passPlain = (document.getElementById("fphCwPass")?.value || "").trim();
      if (usePass && !passPlain) return notify("Saisis un mot de passe");
      const name = rawName || cwHostOf(rawUrl).split(".")[0] || "Mon Site";
      const passHash = usePass ? await cwHashPassword(passPlain) : "";
      cwState.loading = true;
      cwState.status = `Analyse de ${name}...`;
      cwState.showCreator = false;
      renderBody();
      const html = await cwFetchHtmlWeb(rawUrl + "/");
      const id = "cw_" + Date.now();
      const cats = html ? cwParseCatsFromHtml(html, rawUrl, []) : [{ id: "home_" + id, name: "Accueil / Récents", url: rawUrl + "/", isCustom: false }];
      const plugin = { id, name, baseUrl: rawUrl, categories: cats, passwordHash: passHash };
      const list = [...cwLoadPlugins(), plugin];
      cwSavePlugins(list);
      cwState.activeId = id;
      cwState.unlockedIds.add(id);
      cwState.loading = false;
      if (html) {
        const { videos, nextUrl } = cwParseVideosFromHtml(html, rawUrl + "/", plugin);
        cwState.videos = videos;
        cwState.nextPageUrl = nextUrl;
        cwState.activeCatUrl = cats[0].url;
        cwState.activeCatName = cats[0].name;
        cwState.status = `Plugin « ${name} » prêt : ${cats.length} catégories · ${videos.length} vidéos !`;
      } else {
        cwState.videos = [];
        cwState.status = `Plugin « ${name} » créé (configure ton Proxy Cloudflare dans Sync si bloqué CORS).`;
      }
      renderBody();
    },
    cwSelectPlugin(id) {
      const pl = cwLoadPlugins().find(p => p.id === id);
      if (!pl) return;
      cwState.activeId = id;
      cwState.showAddCat = false;
      cwState.showSec = false;
      if (cwIsLocked(pl)) { cwState.videos = []; renderBody(); }
      else cwOpenCategoryWeb(id);
    },
    cwOpenCat(pid, url, name) { cwOpenCategoryWeb(pid, url, name); },
    async cwUnlockActive() {
      const pl = cwActivePlugin();
      if (!pl) return;
      const inp = (document.getElementById("fphCwUnlockPass")?.value || "").trim();
      const h = await cwHashPassword(inp);
      if (h && h === pl.passwordHash) {
        cwState.unlockedIds.add(pl.id);
        notify("Plugin déverrouillé !");
        cwOpenCategoryWeb(pl.id);
      } else {
        notify("Mot de passe incorrect");
      }
    },
    cwLockActive() {
      const pl = cwActivePlugin();
      if (!pl) return;
      cwState.unlockedIds.delete(pl.id);
      cwState.videos = [];
      cwState.status = "";
      renderBody();
    },
    async cwSaveSec(enable) {
      const pl = cwActivePlugin();
      if (!pl) return;
      const np = (document.getElementById("fphCwNewPass")?.value || "").trim();
      if (enable && !np && !pl.passwordHash) return notify("Saisis un mot de passe");
      const nextHash = enable ? (np ? await cwHashPassword(np) : pl.passwordHash) : "";
      const list = cwLoadPlugins().map(p => p.id === pl.id ? { ...p, passwordHash: nextHash } : p);
      cwSavePlugins(list);
      cwState.showSec = false;
      notify(enable ? "Mot de passe enregistré !" : "Mot de passe retiré");
      renderBody();
    },
    cwAddCatNow() {
      const pl = cwActivePlugin();
      if (!pl) return;
      const n = (document.getElementById("fphCwCatName")?.value || "").trim();
      const rawU = (document.getElementById("fphCwCatUrl")?.value || "").trim();
      const full = cwResolveUrl(pl.baseUrl + "/", rawU);
      if (!full) return notify("URL catégorie invalide");
      const label = n || full.replace(/\/+$/, "").split("/").pop() || "Catégorie";
      const list = cwLoadPlugins().map(p => p.id === pl.id ? { ...p, categories: [...(p.categories || []), { id: "mc_" + Date.now(), name: label, url: full, isCustom: true }] } : p);
      cwSavePlugins(list);
      cwState.showAddCat = false;
      notify("Catégorie ajoutée !");
      renderBody();
    },
    async cwRescanActive() {
      const pl = cwActivePlugin();
      if (!pl) return;
      cwState.loading = true;
      cwState.status = `Ré-analyse de ${pl.name}...`;
      renderBody();
      const html = await cwFetchHtmlWeb(pl.baseUrl + "/");
      cwState.loading = false;
      if (html) {
        const cats = cwParseCatsFromHtml(html, pl.baseUrl, (pl.categories || []).filter(c => c.isCustom));
        const list = cwLoadPlugins().map(p => p.id === pl.id ? { ...p, categories: cats } : p);
        cwSavePlugins(list);
        const { videos, nextUrl } = cwParseVideosFromHtml(html, pl.baseUrl + "/", { ...pl, categories: cats });
        cwState.videos = videos; cwState.nextPageUrl = nextUrl;
        cwState.status = `${cats.length} catégories · ${videos.length} vidéos`;
      } else {
        cwState.status = "Impossible de ré-analyser (vérifie le Proxy Cloudflare)";
      }
      renderBody();
    },
    cwSearchActive() {
      const pl = cwActivePlugin();
      if (!pl) return;
      const q = (document.getElementById("fphCwSearch")?.value || "").trim();
      if (!q) return cwOpenCategoryWeb(pl.id);
      cwOpenCategoryWeb(pl.id, pl.baseUrl + "/?s=" + encodeURIComponent(q), "Recherche : " + q);
    },
    async cwNextPage() {
      const pl = cwActivePlugin();
      if (!pl || !cwState.nextPageUrl) return;
      const html = await cwFetchHtmlWeb(cwState.nextPageUrl);
      if (!html) return notify("Page suivante inaccessible");
      const { videos, nextUrl } = cwParseVideosFromHtml(html, cwState.nextPageUrl, pl);
      const seen = new Set(cwState.videos.map(v => v.pageUrl));
      const fresh = videos.filter(v => !seen.has(v.pageUrl));
      cwState.videos = [...cwState.videos, ...fresh];
      cwState.nextPageUrl = fresh.length && nextUrl !== cwState.nextPageUrl ? nextUrl : "";
      cwState.page += 1;
      renderBody();
    },
    cwDeleteActive() {
      const pl = cwActivePlugin();
      if (!pl) return;
      const rem = cwLoadPlugins().filter(p => p.id !== pl.id);
      cwSavePlugins(rem);
      cwState.unlockedIds.delete(pl.id);
      cwState.activeId = rem[0] ? rem[0].id : "";
      cwState.videos = [];
      cwState.status = "Plugin supprimé";
      renderBody();
    },
    async cwPlayVideoIdx(idx) {
      const vid = cwState.videos[idx];
      const pl = cwActivePlugin();
      if (!vid || !pl) return;
      notify("Extraction du flux vidéo direct...");
      const html = await cwFetchHtmlWeb(vid.pageUrl);
      let direct = html ? cwExtractDirectMediaWeb(html, vid.pageUrl) : "";
      if (!direct && html) {
        const ifrM = html.match(/<iframe[^>]+(?:src|data-src)=["'](https?:\/\/[^"']+)["']/i);
        if (ifrM && ifrM[1]) {
          const iHtml = await cwFetchHtmlWeb(ifrM[1]);
          if (iHtml) direct = cwExtractDirectMediaWeb(iHtml, ifrM[1]);
        }
      }
      if (direct) {
        playOnHostPlayer(vid.title, direct, pl.name + " · Direct", "cw_" + vid.id, vid.poster, false);
      } else {
        notify("Flux protégé anti-bot — configure ton Proxy Cloudflare (Sync) ou utilise FNL TV Android pour le Sniffer DoH !");
      }
    },
    async pullCloudSync() {
      if (!window.BurraStore) return notify("Module Sync non chargé");
      try {
        await BurraStore.pullSyncFromGitHub();
        notify("Favoris & ordre synchronisés depuis GitHub !");
        if (typeof window.refreshAll === "function") window.refreshAll();
      } catch (e) {
        notify("Erreur Sync : " + (e.message || ""));
      }
    }
  };
})();
