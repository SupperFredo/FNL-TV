## FNL TV v{{VERSION}} — Correctif Compilateur Kotlin CI + Plateformes Cinéma Gratuites France

### 📦 Quelle édition choisir ?

| Caractéristique | 🔥 Édition **Ultime** (`FNLTV-latest.apk`) | ⚡ Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **Compilation CI stabilisée (in-process · séquentielle · HomeScreen allégé)** | ✅ | ✅ |
| **13 Plateformes Cinéma/Séries gratuites légales + JustWatch FR (« Où voir gratuit »)** | ✅ | ✅ |
| **Store Addons 1-clic, Saisons/Épisodes, Ma Liste, Bandes-Annonces, Sniffer `▶ Natif`** | ✅ | ✅ |
| **Guide → Matchs Sports (J+8), Regroupement Universel & iPhone/iPad (`ios.html`)** | ✅ | ✅ |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | ✅ | ❌ *(exclus pour alléger l'APK)* |

### ✨ Correctifs & Nouveautés v{{VERSION}}
- **🔧 Fix définitif `Daemon compilation failed: null` / `Internal compiler error`** :
  - Compilation Kotlin passée en **`in-process`** (`kotlin.compiler.execution.strategy=in-process`, `kotlin.incremental=false`, `org.gradle.workers.max=1`, heap 4 Go + Metaspace 1 Go) dans `android/gradle.properties` et compilation séquentielle `Full` puis `Light` dans `build-apk.yml`.
  - Allègement de `HomeScreen` (**79 → 53 paramètres** via `HomeFnlExtra`) et suppression du `return` non local dans `GuideTvContent`.
  - Nettoyage de `coroutineScope` redondant et typage explicite `Deferred` dans `CineSeriesEngine.kt`.
- **🎬 Hub Cinéma & Séries Gratuit (Toutes les options légales France 2026)** :
  - Nouvelle barre directe dans l'onglet **Ciné** (et synchronisée sur iPhone/iPad `ios.html`) : **JustWatch FR** (« Où voir gratuit ? »), **Arte.tv**, **France.tv**, **TF1+**, **M6+**, **Pluto TV**, **Rakuten TV Free**, **Plex Free**, **Molotov TNT**, **YouTube Films**, **TV5MONDE+**, **Médiathèque Numérique** (gratuit avec carte de bibliothèque) et **Open Culture / Archive.org FR** (MP4 directs téléchargeables).
  - Nouveau bouton **`Où voir gratuit`** sur chaque fiche film/série.
  - Nouveau bouton **`▶ Natif`** câblé dans la barre de `TvCursorWebBrowser` pour basculer tout flux `.m3u8`/`.mp4` détecté vers ExoPlayer plein écran.
