## FNL TV v{{VERSION}} — Compilation 100 % Corrigée + Web & Tesla Modernisés (`FNL-TV × Burra TV`)

### 📦 Quelle édition choisir ?

| Caractéristique | 🔥 Édition **Ultime** (`FNLTV-latest.apk`) | ⚡ Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **Correctifs Kotlin (`@Composable` + `imageLoader`) & Architecture modulaire sous 64 Ko** | ✅ | ✅ |
| **Interface Web (`index.html`, `ios.html`) & Tesla 15" (`tesla.html`) modernisées + logo `FNL-TV × Burra TV`** | ✅ | ✅ |
| **13 Plateformes Cinéma/Séries gratuites + JustWatch FR + Store Addons 1-clic + Sniffer `▶ Natif`** | ✅ | ✅ |
| **Guide → Matchs Sports (J+8), Regroupement Universel, DVR Live & Dépôt Privé PAT** | ✅ | ✅ |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | ✅ | ❌ *(exclus pour alléger l'APK)* |

### ✨ Correctifs & Nouveautés v{{VERSION}}
- **🔧 Fix définitif de compilation Kotlin (`BurraApp.kt`)** :
  - Replacement de `@Composable` directement sur `fun BurraApp(...)` (au lieu de `private class BurraDialogsState`).
  - Passage de `imageLoader` à `BurraAppSystemDialogs` (résout les 2 références manquantes dans `BroadcasterAccountsDialog` et `BurraAiAssistantDialog`).
- **🎨 Refonte Web & Tesla 15" (`docs/index.html`, `docs/ios.html`, `docs/tesla.html`)** :
  - Nouveau logo exclusif Web & Tesla en haut à gauche : **`FNL-TV × Burra TV`** (`docs/collab_logo.svg`), tout en gardant l'application Android purement **FNL TV**.
  - Remplacement de tous les anciens emojis (flammes, ballons, micros, nuages…) par des **icônes SVG vectorielles modernes** identiques à l'application.
  - Service Worker passé en **Network-First (`fnltv-pwa-v153`)** pour vider automatiquement l'ancien cache navigateur sur mobile et Tesla.
