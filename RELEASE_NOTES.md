## FNL TV v{{VERSION}} — Vrai Moteur BurraTube v7.0.2 Intégral (4-Tiers + Cobalt TV + `t=0ms` + Écran Éteint) · Fix OQEE/Free TV (Zéro Page Play Store + Télécommande TV) · Pont Natif IPTV TF1/M6

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Vrai Moteur BurraTube v7.0.2 (Extracteur 4-Tiers + Cobalt TV + Early Codec Guard `t=0ms` + SponsorBlock + Arrière-plan)** | Oui | Oui |
| **Fix OQEE / Free TV (Mode PC auto + Spoof `DOCUMENT_START_SCRIPT` + Souris D-Pad &amp; touches Play/Pause/Avance télécommande TV)** | Oui | Oui |
| **Freebox 522 chaînes LibVLC + Pont Auto IPTV sur TF1/M6/W9/TMC/TFX/6ter/Gulli/Sport TV** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **Vrai Moteur BurraTube v7.0.2 porté depuis `BurraTube.zip` (`YouTubeNativeStreamExtractor.kt`, `YouTubeAdFreeEngine.kt`, `YouTubeTvScreen.kt`, `TripleEnginePlayer.kt`)** :
  - **Extracteur 4-Tiers** : **Tier 0** (manifestes HLS/DASH capturés en temps réel de la session WebView) → **Tier 1** (`m.youtube.com` + cookies + EU `SOCS`) → **Tier 2** (`www.youtube.com` + cookies + `SOCS`) → **Tier 3** (InnerTube v7.0.2 : **`IOS 20.10.4`**, **`ANDROID_VR 1.65.10`**, **`TVHTML5_SIMPLY_EMBEDDED_PLAYER 2.0`**, `ANDROID`, `WEB_EMBED`) avec **User-Agent exact transmis à ExoPlayer** et **secours auto HLS → DASH**.
  - **Vrai User-Agent Android TV `Cobalt/26 Starboard/17`** + bascule auto en UA Mobile propre sur `accounts.google.com`.
  - **Vrai `buildEarlyCodecGuardScript` à `t = 0 ms` (`DOCUMENT_START_SCRIPT`)** : bouclier PiP &amp; **lecture écran éteint**, déblocage 1080p/4K Android TV sans déformer l'écran, garde codecs anti-écran-noir SDR 8-bit (`Sans AV1` / `H.264 Strict` / `30 FPS Max` réglables dans YouTube) et réponses JSON `"{}"` dans le filtre AdBlock.
- **Fix OQEE / Free TV + Télécommande TV + Pont Natif TF1/M6 (`TvCursorWebBrowser.kt`, `TripleEnginePlayer.kt`, `BroadcasterAccountsManager.kt`, `GlobalIptvUniverseEngine.kt`)** :
  - **Fin du mur « Télécharger Free TV sur Play Store »** : `oqee.tv` et `tv.free.fr` basculent automatiquement en **Mode PC (Desktop Chrome)** même sur mobile avec spoof `DOCUMENT_START_SCRIPT` (`platform = Win32`, `maxTouchPoints = 0`, `userAgentData.mobile = false`), + compte **OQEE / Free TV** disponible dans **Réglages → Comptes Diffuseurs**.
  - **Compatible télécommande Android TV** : souris virtuelle D-Pad activée par défaut (`Flèches` = déplacer + scroll auto aux bords, `OK` = cliquer, `Menu` = basculer curseur/focus), + nouvelles touches **Play/Pause**, **Rembobiner (-15 s)**, **Avance rapide (+15 s)** et contrôles D-Pad en plein écran sur le lecteur HTML5 OQEE.
  - **Pont automatique 100 % Natif étendu** : **TF1, M6, W9, TMC, TFX, 6ter, Gulli, CSTAR, Chérie 25, TF1 Séries Films et LCI** basculent automatiquement en **Source #1 `IPTV ★`** (ExoPlayer natif) dès qu'un compte Xtream/M3U est connecté.
