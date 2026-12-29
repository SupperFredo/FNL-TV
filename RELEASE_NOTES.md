## FNL TV v{{VERSION}} — Fix IPTV Tesla / iOS / Web (Mot de passe en clair + Xtream Séquentiel + Worker v5.3) · Replays &amp; Résumés Foot 60 FPS « Façon BurraTube » sur Android TV

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Résumés Foot &amp; Replays « Façon BurraTube » (ExoPlayer Matériel 60 FPS + Grilles TV zéro lag `RGB_565`)** | Oui | Oui |
| **Fix IPTV Tesla, iOS &amp; Web (Xtream séquentiel, secours `get.php`, mot de passe en clair, Worker v5.3)** | Oui | Oui |
| **LibVLC Natif Freebox 522 chaînes + Logos HD + Catch-Up/Freebox Replay 100 % Natif + Sync Multi-Appareils** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **IPTV Tesla, iOS &amp; Web réparé (`docs/tesla.html`, `docs/fnl_pro_web.js`, `docs/fnl_ai_web.js`, `docs/ios.html`, `docs/cloudflare_hls_proxy.js`)** :
  - **Mot de passe affiché en clair** dans le formulaire IPTV sur Tesla (`#xtPass`) et Web/iOS (`#fphXtPass`).
  - **Chargement Xtream séquentiel en 4 étapes** : authentification + détection `https_port` → Direct TV en premier (fini les 6 appels simultanés / 429 / OOM) → Films VOD → Séries en arrière-plan, avec **secours automatique `get.php?type=m3u_plus&output=m3u8`** et collage direct d'un lien `get.php`.
  - **Cloudflare Worker Proxy v5.3** : `User-Agent: VLC/3.0.20` pour Xtream/IPTV, transmission de l'en-tête `Range` pour avancer dans la VOD, et réécriture limitée aux vrais manifests HLS `#EXT-X-` (ne corrompt plus les playlists M3U).
  - **Relais CORS multi-secours** dans `FnlWebPro.fetchSmartText`, branché aussi sur les playlists M3U de **`docs/ios.html`**.
- **Replays &amp; Résumés Foot 60 FPS « Façon BurraTube » sur Android TV (`YouTubeNativeStreamExtractor.kt`, `BurraViewModel.kt`, `TripleEnginePlayer.kt`, `BurraApp.kt`, `FootHighlightsScreen.kt`)** :
  - **Extraction native InnerTube (`IOS` / `ANDROID_VR` / `ANDROID`)** : extrait en ~350 ms le flux direct **HLS `.m3u8` / MP4 H.264 sans pub** pour lecture matérielle 60 FPS dans **`ProVodExoPlayer`** (zéro WebView, bascule auto transparente si indisponible).
  - **Secours WebView optimisé toutes Android TV** : blocage AV1/VP9 (force H.264 matériel) sur toutes les versions d'Android TV, `LAYER_TYPE_HARDWARE` et contrôle anti-pub 4× plus léger.
  - **Grilles Replay zéro lag** : suppression de `animateFloatAsState` / `.scale()` / `.focusable()` redondants et remplacement de `SubcomposeAsyncImage` par `AsyncImage` downsamplé `280×158` en `RGB_565` sur Android TV.
