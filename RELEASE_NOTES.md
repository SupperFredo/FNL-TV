## FNL TV v{{VERSION}} — Plugins Sites Web Perso v2 : Lecture Directe Lecteur FNL TV · Catégories Anti-Bot · Mot de Passe &amp; Empreinte Digitale Optionnels · Compatible PWA Web / iOS / Tesla

### Nouveautés v{{VERSION}}
- **Lecture DIRECTE dans le lecteur natif FNL TV (`CustomWebSitePluginEngine.kt`, `HeadlessStreamSniffer.kt`, `BurraApp.kt`) :**
  - Extraction directe enrichie des flux vidéo (`.m3u8`, `.mp4`, `.mp4/`, `/get_file/`, `html5player`, `flashvars` / `mediaDefinitions`, KVS `function/0/`, `<video>` / `<source>`, Base64, iframes) + détection réseau `video/*` / `206` et fermeture auto des popups 18+/cookies dans le Sniffer invisible DoH.
  - Ne te renvoie **plus jamais automatiquement sur le site web** : la vidéo démarre directement dans **`ProVodExoPlayer`** (avec Cast FNL-TV Wi-Fi / Chromecast et étiquettes `Déjà vu / En cours`).
- **Correction des catégories (`CustomWebSitePluginEngine.kt`, `HeadlessStreamSniffer.kt`) :**
  - Préservation des `/` finaux, en-têtes Chrome complets (`Sec-Fetch-*`), retry intelligent DoH/Direct, et nouveau **chargeur HTML invisible `HeadlessHtmlPageFetcher`** qui rend automatiquement les catégories protégées par anti-bot ou JavaScript (ex. *Top Rated*, *Most Popular*…).
- **Mot de passe &amp; empreinte digitale OPTIONNELS par plugin (`CustomWebSitePluginsUi.kt`, `build.gradle.kts`) :**
  - Lors de la création ou via le bouton **`Mot de passe`** d'un plugin, tu choisis librement si tu veux protéger son ouverture par **mot de passe** (hachage SHA-256) et **empreinte digitale** (`androidx.biometric:biometric:1.1.0`) sur mobile.
  - Un plugin verrouillé masque complètement ses catégories, son URL et ses vidéos jusqu'au déverrouillage, avec bouton **`Verrouiller`** en 1 clic.
- **100 % compatible Web PWA (`index.html`), iPhone/iPad (`ios.html`) et Tesla 15" (`tesla.html`) :**
  - Nouvel onglet **`Mes Sites`** dans `FnlProHub` (`fnl_pro_web.js`) + bouton dédié **`Mes Sites`** sur Web, iOS et Tesla (support natif du lecteur `vidA` Tesla), avec plugins isolés, mot de passe optionnel, catégories auto et lecture directe.
