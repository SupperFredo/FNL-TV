## 📺🚀 FNL TV v{{VERSION}} — TNT France Native · Auto-Secours Quotidien · PiP Instantané · Télécommande Pro

### 📦 Quelle édition choisir ?

| Caractéristique | 🔥 Édition **Ultime** (`FNLTV-latest.apk`) | ⚡ Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **🇫🇷 25 Chaînes TNT France natives (style Kodi/vStream) + Recherche quotidienne de liens frais** | ✅ | ✅ |
| **⚽ Auto-Secours 1-clic Sports (`Sport TV`, `RMC`, `beIN`, `DAZN`) + Sniffer Web → ExoPlayer** | ✅ | ✅ |
| **📱 PiP Système instantané 100 % vidéo propre + 1 appui simple sur Trad IA / CC** | ✅ | ✅ |
| **🎮 Télécommande Pro : `P+/P-` même sur chaînes Web + Retour 2 étapes (ferme OSD puis quitte)** | ✅ | ✅ |
| **🎬 Films/Séries VOD hors ligne + ⏺️ Enregistrement Direct (DVR) + Pays retirables `✕`** | ✅ | ✅ |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | ✅ | ❌ *(exclus pour alléger l'APK)* |

### ✨ Nouveautés & Correctifs v{{VERSION}}
- **🍎 Compatibilité complète iPhone & iPad (`https://SupperFredo.github.io/FNL-TV/ios.html`)** : nouvelle application Web PWA plein écran avec icône Apple HD (`apple-touch-icon.png`), lecteur HLS natif Safari, **AirPlay**, **PiP iOS**, **Multi-Vue 2 chaînes sur iPad**, **160+ pays**, **Sports**, **FAST TV**, **Import M3U**, **Coffre 18+ PIN** et raccourcis **VLC / Infuse**.
- **🔧 Publication GitHub Release réparée** : suppression propre du tag local `latest` avant création + `--target` explicite dans `build-apk.yml`.
- **📱 PiP Système corrigé (vidéo propre instantanée)** : dès le passage en Picture-in-Picture, toute la barre OSD disparaît instantanément (avant même l'animation) pour afficher la vidéo plein cadre sans attendre.
- **🎮 Touche RETOUR intelligente en 2 étapes** : sur la barre horizontale du lecteur, un **1ᵉʳ appui sur Retour** masque uniquement la barre de contrôles ; un **2ᵉ appui sur Retour** quitte la vidéo vers la liste des chaînes.
- **👆 Appui simple immédiat sur `Trad IA`, `CC`, `Secours` et tous les boutons** : suppression du double nœud focusable qui obligeait à faire un appui long/double appui.
- **📺 `P+ / P-` actifs même dans une chaîne Web Officiel** : interception globale dans `MainActivity` + boutons rapides `P-` / `P+` et `🔍 Secours` intégrés au navigateur Web.
- **🔄 Recherche automatique quotidienne de nouveaux liens + priorité aux flux directs** :
  - Tâche automatique toutes les 6h côté GitHub Actions + rafraîchissement quotidien 24h dans l'app.
  - Résolveurs natifs FR TNT (France.tv, Arte, TF1 Mediainfo, Dailymotion Live) + pool de miroirs directs testés **avant** de basculer sur le site web.
  - **Suppression de `YouTube Live`** sur toutes les chaînes qui n'ont pas de vrai flux YouTube en direct actif.
  - Fusion des doublons Sports + support natif `#EXTVLCOPT` (`User-Agent` / `Referer`) + bouton **`🔍 Secours`** et **Sniffer Web → ExoPlayer**.
- **🔄 Mise à jour OTA dans l'app réparée (`HTTP 404` corrigé)**, **logo Rafraîchir non coupé sur mobile** et **pays ajoutables/retirables en 1 clic (`✕`)**.
