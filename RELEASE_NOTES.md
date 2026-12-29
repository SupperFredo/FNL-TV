## FNL TV v{{VERSION}} — Fix 100 % Vidéos Bloquées (Canal+, beIN, Premier League via BurraTube Direct + `MergingMediaSource`) · Résumés Sport (Foot · NHL · F1 · NBA · MMA) · Actualisation Auto &amp; Cache Individuels · Fix Chromecast · Branding BurraTube

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Fix vidéos bloquées (« désactivé sur d'autres sites Web ») : Extracteur `adaptiveFormats` + `MergingMediaSource` + `BurraTubeDirectWatchPlayer` sans `/embed/`** | Oui | Oui |
| **Onglet « Résumés Sport » complet : Foot (LDC/UEL/PL/Mondial/L1) + NHL + F1 + NBA + MMA (récents, auto-MàJ &amp; bouton Actualiser)** | Oui | Oui |
| **Actualisation Auto &amp; Cache individuels dans Réglages (IPTV, vStream, Ciné, Sport, Direct : Manuel / 30m / 1h / 3h / 6h / 12h / 24h)** | Oui | Oui |
| **Fix icône Chromecast coupée lors d'une MàJ + Onglet &amp; lecteur renommés en BurraTube** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **Fix 100 % des vidéos bloquées (Canal+ Sport FR, beIN SPORTS France, Premier League, Ligue 1, NHL, F1, NBA, MMA) :**
  - **Extracteur BurraTube mis à niveau (`YouTubeNativeStreamExtractor.kt`, `TripleEnginePlayer.kt`) :** requêtes sur `www.youtube.com/youtubei/v1/player` avec `visitorData`, `X-Goog-Visitor-Id` et cookies, extraction des flux **`adaptiveFormats` (H.264 1080p + M4A)** lus nativement via **`MergingMediaSource`** dans `ProVodExoPlayer`.
  - **Fin définitive des écrans « Le propriétaire a désactivé la lecture sur d'autres sites Web » (`BurraTubeDirectWatchPlayer`) :** en cas de vidéo protégée non extractible, FNL TV n'ouvre plus `/embed/` (`YouTubePlayerView`), mais charge directement la vraie page **`m.youtube.com/watch?v=...`** (mobile) ou **`youtube.com/tv#/watch?v=...`** (Android TV avec UA `Cobalt/26`) protégée par `DOCUMENT_START_SCRIPT`, AdBlock JSON et SponsorBlock.
- **Nouvel onglet « Résumés Sport » (`FootHighlightsEngine.kt`, `FootHighlightsScreen.kt`) :**
  - Remplace *Résumés Foot* par **Résumés Sport** avec onglets dédiés **`Tous` · `Foot` · `NHL` · `F1` · `NBA` · `MMA`** (et sous-filtres LDC / Europa / Premier League / Mondial-Euro / Ligue 1 sous Foot, en filtrant strictement le basket Betclic Élite hors du Foot).
  - Toujours triés du plus récent au plus ancien (`48h / 7j / 14j / 30j`), actualisation automatique selon ton réglage et bouton **`Actualiser`** toujours accessible.
- **Actualisation Auto &amp; Cache individuels (Mobile &amp; Android TV) (`RefreshScheduleManager.kt`, `GlobalIptvUniverseEngine.kt`, `CineSeriesEngine.kt`, `KodiPluginEngine.kt`) :**
  - Horloge réelle sur disque (fonctionne même si l'app était fermée) pour **IPTV (Xtream &amp; M3U)**, **vStream**, **Ciné &amp; Addons**, **Résumés Sport** et **Direct/Guide/Replays** (`Manuel`, `30 min`, `1h`, `3h`, `6h`, `12h`, `24h`) + interrupteur **Garder le cache disque (0 lag)** + cache disque persistant IPTV poussé automatiquement dans **Ciné** + correction du bouton Actualiser Ciné (`force = true`).
- **Fix icône Chromecast + Branding `BurraTube` unifié (`BurraApp.kt`, `BurraStrings.kt`, `YouTubeTvScreen.kt`, `TvManualDialog.kt`) :**
  - `ChromecastRouteButton` épinglé hors de la barre défilante (jamais coupé par la pilule rouge de MàJ).
  - Onglet principal, en-tête, recherche, réglages, manuel TV et commandes vocales renommés en **`BurraTube`** avec barre d'onglets mobile ajustée sans troncature.
