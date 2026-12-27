## FNL TV v{{VERSION}} — Design OLED Sans Cadres · Zapping Instantané ExoPlayer Unique · Multi-Liens Défaut ★ · Scores Live 30s · Web & Tesla Pro

### Quelle édition choisir ?

| Caractéristique | Édition **Ultime** (`FNLTV-latest.apk`) | Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones, Pliables & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers (1–2 Go RAM) |
| **Design OLED sans cadres + Icônes gris `#B4B4C8` + Étoile ★ partout** | Oui | Oui |
| **ExoPlayer unique persistant + Buffer Live TV 500 ms (4× moins de RAM) + EPG séquentiel** | Oui | Oui |
| **Mode Organiser complet (Mobile 2 touches · Android TV 1 focus + auto-scroll · Web)** | Oui | Oui |
| **Multi-liens non destructifs (`extra_streams`) + Source `Défaut ★` + bouton `Recharger`** | Oui | Oui |
| **Scores Sportifs Live auto-rafraîchis 30 s (`Direct HH:mm`) + `Recharger EPG`** | Oui | Oui |
| **Backup `.zip` (Placement & Complet) → Google Drive + Manuel 5 onglets (`MenuBook`)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non *(exclus pour RAM & fluidité maximale sur TV)* |

### Nouveautés & Optimisations v{{VERSION}}
- **Design OLED sans cadres & gris `#B4B4C8` uniforme** : suppression de tous les cadres parasites et zooms `.scale()` qui rognes les bords TV (contour blanc net `2.dp` uniquement au focus), étoile grise ★ sur toutes les cartes favorites (y compris Android TV et tiroir Chaînes cliquable), et `MiniBadge` verrouillés sur 1 ligne.
- **Zapping instantané & Optimisation Max Android TV (1–2 Go RAM)** :
  - Instance unique persistante d'`ExoPlayer` + `LiveAudioTapProcessor`, `DefaultLoadControl` Live TV (`500 ms` démarrage / `12 s` max = 4× moins de RAM), `setEnableDecoderFallback(true)` et garde-fou 12 s anti-faux-positif.
  - EPG XMLTV séquentiel (tampon 8 Ko) + parseur de dates entier zéro-`SimpleDateFormat` + chargement paresseux des onglets Guide/Matchs/Replay/Ciné + Coil `allowRgb565(isTv)` (8 % RAM) + `DialogsHost` conditionnel sous la limite JIT ART.
- **Mode Organiser + Multi-Liens (`extra_streams`) + Source `Défaut ★`** :
  - Favoris toujours en `#1, #2, #3…` réorganisables entre eux ; Mobile en 2 touches + 4 boutons égaux ; Android TV 1 seul focus propre avec auto-scroll (`OK`, `◀▶▲▼`, Rouge `#1`, Jaune Modifier).
  - Boutons **`Recharger`**, **`Défaut ★`** et **`+ Lien`** directement dans le lecteur (Android/TV, Web/iOS & Tesla 15"), panneau **Liens de cette chaîne** dans l'éditeur, fusion **TF1 FR/CH/BE** et séparation stricte **M6 / W9**.
- **Scores Live 30 s + Manuel 5 onglets + Web/Tesla Pro** :
  - Auto-rafraîchissement silencieux des scores toutes les 30 s (`FORCE_NETWORK`), bouton **`Direct HH:mm`** et **`Recharger EPG`**.
  - **Manuel** (icône `MenuBook`, 5 onglets D-Pad), Backup `.zip` Placement (incluant M3U) / Complet → Drive, et Web/iOS/Tesla mis à niveau (`updateViaCache: "none"`, démarrage auto dernière chaîne + pastille `Activer le son`, `cloudflare_hls_proxy.js`, Trad IA Web, Export/Import Backup JSON).
