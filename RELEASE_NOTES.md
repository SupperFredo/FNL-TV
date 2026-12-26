## FNL TV v{{VERSION}} — Design Next-Gen · Sports Sans VPN en Priorité · Raccourcis iOS/Android · Web PiP · Mode Dépôt Privé

### 📦 Quelle édition choisir ?

| Caractéristique | 🔥 Édition **Ultime** (`FNLTV-latest.apk`) | ⚡ Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **Design Next-Gen (Logo géométrique + icônes vectorielles épurées partout)** | ✅ | ✅ |
| **Sports Sans VPN en priorité + Séparation stricte PT / FR / CH / BE / DE / RU** | ✅ | ✅ |
| **Raccourcis écran d'accueil Android + iPhone/iPad (`.mobileconfig` & PWA) + Web PiP** | ✅ | ✅ |
| **100 % compatible dépôt GitHub PRIVÉ (OTA + Catalogue + Sync via PAT)** | ✅ | ✅ |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | ✅ | ❌ *(exclus pour alléger l'APK)* |

### ✨ Nouveautés v{{VERSION}}
- **Design Nouvelle Génération** : refonte complète du logo **FNL TV** (OLED obsidienne + chevron play rouge racing) et remplacement des anciens emojis (flammes, etc.) par des **icônes vectorielles Material Rounded / SVG** épurées sur Android, Android TV, iPhone, iPad et Web.
- **Sports Sans VPN en priorité & séparation stricte des langues** :
  - Séparation automatique des flux russes (`RU` / cyrillique) et arabes (`AR`) : fini les chaînes russes mélangées dans **Sport TV Portugal** ou **beIN / RMC Sport FR** !
  - Lineup complet dédié : **Sport TV 1–6 & + (PT)**, **beIN SPORTS 1–3 & MAX 4–7 (FR)**, **RMC Sport 1–5 (FR)**, **DAZN 1–2**, **Eurosport 1–2**, **RTS 1 & 2 (Suisse)**, **RTBF La Une / Tipik / RTL Club (Belgique)** et **ZDF / ARD (Allemagne)** avec résolveurs directs Sans VPN prioritaires.
  - Mise à jour automatique des liens toutes les **6h sur GitHub Actions** + **24h dans l'app** + nouveau bouton manuel **`MAJ Liens`** dans la barre Sports et les Réglages.
- **Raccourcis écran d'accueil (Android + iPhone/iPad) & Web PiP** :
  - Android : épinglage natif `Raccourci FNL TV` & `Raccourci Sports` depuis Réglages (`ShortcutManagerCompat`).
  - iPhone / iPad : générateur intégré de profil **`FNL-TV-iPhone-iPad.mobileconfig`** + guide Safari plein écran + bouton **PiP** natif sur les interfaces Web (`index.html` et `ios.html`).
- **Compatibilité Dépôt Privé GitHub** : téléchargement OTA privé via Asset API (`application/octet-stream`), lecture du catalogue via GitHub Contents API avec PAT, et prise en charge PAT dans l'interface Web/iOS.
