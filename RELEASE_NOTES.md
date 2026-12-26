## FNL TV v{{VERSION}} — Fix MAJ OTA Tél & TV · Organisation & Édition Totale des Chaînes · Proxy Cloudflare + Traduction IA Web/iOS/Tesla

### Quelle édition choisir ?

| Caractéristique | Édition **Ultime** (`FNLTV-latest.apk`) | Édition **Light** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** *(ARM32+ARM64 compressé)* | **~{{LIGHT_MB}} Mo** *(ultra-léger)* |
| **Appareils conseillés** | Smartphones, Pliables & TV Sony / Google TV | **TV Hisense / Mi Box** & mobiles légers |
| **MAJ OTA dans l'app réparée (Tél + Android TV, dépôt Public & Privé PAT)** | Oui | Oui |
| **Organisation libre 100 % fonctionnelle (`<` `>` `#1` `✎` + Position exacte `#N`)** | Oui | Oui |
| **Édition complète de toutes les chaînes (tous les liens de secours HLS/DASH préservés)** | Oui | Oui |
| **Web / iPhone / iPad / Tesla : Proxy Cloudflare Worker + Traduction IA Web + `sw.js` Network-First** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non *(exclus pour alléger l'APK)* |

### Correctifs & Nouveautés v{{VERSION}}
- **Fix définitif des mises à jour OTA dans l'app (Téléphone + Android TV)** :
  - Gestion sécurisée des redirections GitHub (`Authorization` envoyé uniquement à `api.github.com` / `github.com` et retiré automatiquement sur la redirection CDN `objects.githubusercontent.com` qui provoquait des erreurs `HTTP 400 / 403`).
  - Lancement de l'installeur Android sur le thread principal (`Dispatchers.Main`) avec secours `ACTION_INSTALL_PACKAGE` + secours paramètres sources inconnues pour Android TV (Sony / Hisense / Mi Box).
- **Organisation & Édition 100 % réparées et complètes** :
  - `customOrder` passe désormais **en priorité absolue** (fini les favoris figés en haut qui empêchaient de déplacer les chaînes `#1..#5` ou d'envoyer une chaîne en `#1` !).
  - Remplacement des boutons vides du mode édition par des icônes vectorielles nettes **`<` · `>` · `#1` · `✎`** gris uniforme.
  - **Tout est modifiable** dans l'éditeur : **Position exacte (`N°`)**, **Nom**, **Favori**, **13 catégories/pays**, **multi-lignes Flux HLS/DASH** (préserve et permet d'éditer tous les liens de secours !), YouTube, Web, Replay, Logo, EPG et Auto-VPN.
- **Portage complet des fonctions Web / iPhone / iPad / Tesla de BurraTV vers FNL-TV** :
  - **`docs/sw.js` (`fnltv-pwa-v180`)** en mode **Network-First** + purge automatique de tous les anciens caches (`burratv-pwa-*`, `fnltv-pwa-*`).
  - **`docs/cloudflare_worker.js`** + intégration dans **`ios.html`**, **`index.html`** et **`tesla.html`** : débloque 100 % des flux CORS et HTTP Mixed-Content sur iPhone, iPad, Chrome et Tesla (bouton *Copier le code Worker* en 1 clic dans Réglages).
  - **`docs/fnl_ai_web.js`** : **Traduction IA en direct** dans le navigateur via Web Audio API (WAV 16 kHz / 5 s) + rotation **Anti-429** Gemini + Sous-titres incrustés (**Mode Éco API**) + **Doublage Vocal Web gratuit** (`speechSynthesis` avec ducking automatique) + secours pistes **`CC`** natives.
