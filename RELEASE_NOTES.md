## FNL TV v{{VERSION}} — Correctif Bytecode JVM (`Method too large`) · Compilation CI 100 % Verte

### 📦 Quelle édition choisir ?

| Caractéristique | 🔥 Édition **Ultime** (`FNLTV-latest.apk`) | ⚡ Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **Découpage modulaire de `BurraApp` (sous la limite JVM 64 Ko)** | ✅ | ✅ |
| **13 Plateformes Cinéma/Séries gratuites + JustWatch FR + Store Addons 1-clic** | ✅ | ✅ |
| **Guide → Matchs Sports (J+8), Regroupement Universel, Sniffer `▶ Natif` & DVR Live** | ✅ | ✅ |
| **iPhone & iPad (`ios.html`), Web PiP, Raccourcis écran d'accueil & Dépôt Privé PAT** | ✅ | ✅ |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | ✅ | ❌ *(exclus pour alléger l'APK)* |

### ✨ Correctif v{{VERSION}}
- **🔧 Fix définitif `Method too large: BurraAppKt.BurraApp`** : découpage propre de `BurraApp()` (1 192 lignes → **499 lignes**) en 4 sous-composables dédiés (`BurraAppPlayerLayer`, `BurraAppCoreDialogs`, `BurraAppFnlDialogs`, `BurraAppSystemDialogs`) partageant un état léger `BurraDialogsState`. Chaque méthode compilée reste largement sous la limite JVM de 64 Ko.
- **🎬 Inclut 100 % des nouveautés v1.5** : 13 plateformes Cinéma/Séries gratuites France + bouton `Où voir gratuit` (JustWatch FR), Store Addons 1-clic, Saisons/Épisodes, Ma Liste, Bandes-Annonces VF, bouton `▶ Natif` dans le Sniffer Web, Guide Matchs Sports J+8, Regroupement Universel et `ios.html` iPhone/iPad.
