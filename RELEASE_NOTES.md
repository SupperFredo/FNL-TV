## FNL TV v{{VERSION}} — Correctif Crash Android TV « Replays TV » (vStream) · Zapping Direct TV Turbo (HLS Chunkless · Pool HTTP/2 Chaud · Bascule DRM Instantanée)

### Nouveautés v{{VERSION}}
- **Correctif crash Android TV sur `Replays TV` dans vStream (`KodiPluginEngine.kt`, `CineSeriesScreen.kt`, `BurraViewModel.kt`) :**
  - Remplacement des regex récursives `<nav>...</nav>` et `<footer>...</footer>` (cause de `StackOverflowError` sur Android 11 32 bits) par un parseur itératif `O(n)` ultra-léger (`stripHtmlTagBlocksFast`).
  - Mode basse mémoire automatique sur TV ≤ 1,5 Go RAM (ex. Hisense 907 Mo) : scan séquentiel protégé (`catch Throwable`), HTML plafonné à 260 Ko, cache HTML réduit de 24 à 6 pages, suppression des 18 appels Cinemeta parallèles inutiles sur `Replays TV` et déduplication stricte des clés de grille (`distinctBy { it.id }`).
- **Zapping Direct TV Turbo (`TripleEnginePlayer.kt`, `LibVlcRtspPlayer.kt`) :**
  - **Préparation HLS *chunkless*** (`HlsMediaSource.Factory().setAllowChunklessPreparation(true)`) : démarre les directs `.m3u8` sans pré-télécharger tout le premier segment `.ts` (**1,5 à 3 s** gagnées par chaîne).
  - **Pool HTTP/2 + TLS partagé (`LIVE_SHARED_CONNECTION_POOL`)** + buffer premier affichage réduit à **150 ms** + timeouts réseau **3 s / 5 s**.
  - **Bascule DRM/DASH instantanée (< 1 s) :** détecte immédiatement les flux chiffrés où toutes les pistes sont `sup=false` (ex. `DASH #1` sur certaines chaînes) au lieu de bloquer 20 s avant de passer à la source suivante.
  - **Freebox RTSP accéléré :** cache ramené à **600 / 500 ms** et bascule UDP → TCP réduite de **6,5 s à 3 s**.
- **Cumul complet v6.0.9 :** Plugins Sites Web perso isolés (`Mes Sites`), mot de passe &amp; empreinte digitale optionnels, compatibilité Web/iOS/Tesla, mini-étiquettes `Déjà vu ✓` / `En cours`, FNL-TV Wi-Fi et transcodage audio AAC optionnel Chromecast.
