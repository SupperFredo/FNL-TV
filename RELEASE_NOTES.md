## FNL TV v{{VERSION}} — Sortie Audio HP / Bluetooth Auto &amp; Manuel (Façon BurraTube) Partout (Android · TV · Web · iOS · Tesla) · Parité Totale Web / iOS / Tesla (Hiérarchie Chaînes + Tous les Directs)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Sortie Audio HP / Bluetooth / Auto / Discret (façon BurraTube + ExoPlayer `setPreferredAudioDevice`) sur Android, TV, Web, iOS &amp; Tesla** | Oui | Oui |
| **Même hiérarchie stricte partout (Nationales en haut · Régionales &amp; Plages en bas) + Pilule « Tous les directs (N) » sur Android, TV, Web, iOS &amp; Tesla** | Oui | Oui |
| **Cache disque IPTV 100 % intégral GZIP (77 700+ titres) · Matchs Sports Direct-first · Direct TF1+/M6+/France.tv sans pub · Résumés Sport** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **Sélecteur Sortie Audio HP / Bluetooth Auto &amp; Manuel façon BurraTube partout :**
  - **Android &amp; Android TV (`AudioOutputManager.kt`, `AndroidManifest.xml`, `TripleEnginePlayer.kt`, `YouTubeTvScreen.kt`, `BurraApp.kt`) :**
    - Modes 1-clic **`Auto`**, **`Haut-parleur`** (force le HP même si un casque/autoradio Bluetooth est connecté, avec keep-alive silencieux 0 % CPU compatible Android 13–16 / HyperOS), **`Bluetooth`**, **`Écouteur discret`**, liste individuelle de tous les périphériques connectés (Bluetooth, HP, USB-C, HDMI), curseur **Volume média** et bouton **Sélecteur Système Android / HyperOS Hi-Fi**.
    - Routage natif **`exoPlayer.setPreferredAudioDevice(...)`** sur tous les lecteurs ExoPlayer (Direct TV, Ciné, Replay, Résumés Sport et BurraTube).
    - Accessible partout : barre du haut (Mobile &amp; TV), Réglages, OSD du Direct TV, barre `ProVodExoPlayer` et barre **BurraTube**.
  - **Web (`index.html`), Tesla 15" (`tesla.html`) &amp; iPhone/iPad (`ios.html`) (`docs/fnl_sync.js`) :**
    - Nouveau module **`BurraStore.AudioOutput`** : sélection Auto ou Manuelle via `selectAudioOutput()` / `enumerateDevices()` + `video.setSinkId(...)` sur Chrome / Edge / Tesla Chromium (y compris Dual-View), et sélecteur natif **AirPlay / Bluetooth iOS** (`webkitShowPlaybackTargetPicker()`) sur Safari iPhone/iPad.
- **Parité totale Web, iPhone/iPad &amp; Tesla avec Android (`docs/fnl_sync.js`, `docs/index.html`, `docs/ios.html`, `docs/tesla.html`) :**
  - **Même classement strict (`BurraStore.ChannelHierarchy`) :** Nationales uniquement en haut (FR TNT 1–28, ES nationales, PT nationales), Régionales (France 3 Lorraine/Alsace, BFM Régions, ES/PT régionales) en bas et Plages/Webcams tout en bas — même avec un ordre personnalisé synchronisé.
  - **Pilule `Tous les directs (N)`** ajoutée juste à droite de **Pays** sur `ios.html` et en filtre par défaut sur `index.html` et `tesla.html` (séparé de l'IPTV et FAST).
  - Résolution automatique des liens **`/direct`** officiels (TF1+, M6+, France.tv, ARTE) et renommage **`BurraTube`** sur les web apps.
