<p align="center">
  <img src="docs/icon.svg" alt="BurraTube Logo" width="136" height="136" />
</p>

<h1 align="center">BurraTube — Client YouTube OLED Dark &amp; Racing Red</h1>
<p align="center"><strong>Android TV (Sony Bravia &amp; Hisense) • Smartphone &amp; Tablette Android • Télécommande Chromecast • iPhone/iPad PWA • Tesla Theater</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-7.1.1%20RELEASE%20AOT-E50914?style=for-the-badge" alt="Version" />
  <img src="https://img.shields.io/badge/Android%20TV-1080p%2F4K%20%2B%20Media3%20ExoPlayer-1DB954?style=for-the-badge" alt="Android TV" />
  <img src="https://img.shields.io/badge/Chromecast-T%C3%A9l%C3%A9commande%20Next--Gen-E50914?style=for-the-badge" alt="Chromecast" />
  <img src="https://img.shields.io/badge/Langues-Fran%C3%A7ais%20%7C%20Portugu%C3%AAs-141418?style=for-the-badge" alt="Langues" />
  <img src="https://img.shields.io/badge/CI%2FCD-1%20%C3%89tape%20Autonome-141418?style=for-the-badge" alt="CI/CD" />
</p>

**BurraTube** est une application YouTube tout-en-un au design **OLED Dark (`#07070B`) & Racing Red (`#E50914`)**, construite autour d'un **APK Release AOT universel unique** (auto-adaptatif Android TV / Mobile / Tablette / Pliable) et d'un compagnon Web statique **`docs/`** pour **iPhone, iPad et Tesla**.

Conçue pour offrir un **1080p/4K fluide sur Android TV** (même sur téléviseurs 1–2 Go RAM), une **télécommande Chromecast bidirectionnelle complète**, un **lecteur de directs HD Media3 ExoPlayer**, un **PiP mobile sans coupure**, un **routage audio mobile avancé** et un **anti-pubs triple couche**, elle se met à jour automatiquement sur GitHub (dépôt public ou privé via PAT) et Cloudflare Pages.

---

## Liens directs (`SupperFredo/BurraTube`)

| Plateforme | Lien direct | Détails |
| :--- | :--- | :--- |
| **Android TV (Sony / Hisense) & Smartphone Android** | [Télécharger `BurraTube-latest.apk`](https://github.com/SupperFredo/BurraTube/releases/latest/download/BurraTube-latest.apk) | APK Release AOT universel signé (mise à jour sur place sans perdre le compte Google ni le PAT) |
| **iPhone & iPad (PWA Safari)** | [Ouvrir BurraTube iOS (`ios.html`)](https://SupperFredo.github.io/BurraTube/ios.html) | Safari → *Partager* → *Sur l'écran d'accueil* (compatible AirPlay & PiP Safari) |
| **Tesla Theater & Navigateur Web** | [Ouvrir BurraTube Web (`index.html`)](https://SupperFredo.github.io/BurraTube/) | Mode Plein Écran Theater bord à bord + lecteur `youtube-nocookie.com` |
| **Toutes les Releases & Notes de version** | [Voir GitHub Releases](https://github.com/SupperFredo/BurraTube/releases) | Historique complet (`BurraTube-latest.apk` + `BurraTube-v7.1.1.apk`) |

> **Dépôt privé GitHub ?** GitHub Pages gratuit requiert un dépôt public. En dépôt privé, connectez gratuitement **Cloudflare Pages** sur la branche `main` avec le répertoire de sortie **`docs`** (sans commande de build) : vos versions **iOS & Tesla** se mettent à jour automatiquement à chaque envoi de `latest.zip`, tandis que les **MAJ OTA de l'APK** fonctionnent nativement sur vos téléphones et TV grâce au **PAT GitHub** intégré.

---

## Table des matières

1. [Vue d'ensemble et architecture zéro-maintenance](#1-vue-densemble-et-architecture-zéro-maintenance)
2. [Matrice complète des plateformes](#2-matrice-complète-des-plateformes)
3. [Android TV : Moteur Turbo, 1080p/4K et blindage anti-écran noir](#3-android-tv--moteur-turbo-1080p4k-et-blindage-anti-écran-noir)
4. [Directs TV HD : Lecteur natif Media3 ExoPlayer 1.4.1](#4-directs-tv-hd--lecteur-natif-media3-exoplayer-141)
5. [Télécommande Chromecast nouvelle génération](#5-télécommande-chromecast-nouvelle-génération)
6. [Expérience Mobile Pro : Barre Haute, Dock, Plein Écran et PiP 5 couches](#6-expérience-mobile-pro--barre-haute-dock-plein-écran-et-pip-5-couches)
7. [Studio Audio et sélecteur de sortie audio mobile](#7-studio-audio-et-sélecteur-de-sortie-audio-mobile)
8. [Anti-Pubs triple couche, SponsorBlock, Dislikes et confort cinéma](#8-anti-pubs-triple-couche-sponsorblock-dislikes-et-confort-cinéma)
9. [Téléchargement hors-ligne et cache vidéo (Mobile uniquement)](#9-téléchargement-hors-ligne-et-cache-vidéo-mobile-uniquement)
10. [Transfert d'abonnements Anti-Ban et sauvegarde locale `.zip`](#10-transfert-dabonnements-anti-ban-et-sauvegarde-locale-zip)
11. [Mises à jour automatiques OTA, dépôt privé (PAT) et Cloudflare Pages](#11-mises-à-jour-automatiques-ota-dépôt-privé-pat-et-cloudflare-pages)
12. [Commandes télécommande et raccourcis](#12-commandes-télécommande-et-raccourcis)
13. [Diagnostic local, Dumps et dépannage](#13-diagnostic-local-dumps-et-dépannage)
14. [Architecture technique des 18 modules Kotlin](#14-architecture-technique-des-18-modules-kotlin)
15. [Installation et pipeline GitHub 100 % autonome](#15-installation-et-pipeline-github-100--autonome)
16. [Resumo em Português](#16-resumo-em-português)

---

## 1. Vue d'ensemble et architecture zéro-maintenance

Contrairement aux clients tiers qui dépendent uniquement d'extracteurs privés cassant à chaque changement serveur de YouTube, **BurraTube** combine deux approches complémentaires :

* **Cœur officiel YouTube TV & Mobile :** s'appuie directement sur les interfaces officielles (`youtube.com/tv` sur TV, `m.youtube.com` sur mobile) maintenues par Google, avec connexion officielle au compte Google (QR Code / code TV ou login Chrome propre sans marqueur `; wv`).
* **Surcouche native Android & W3C stable :** interception réseau native (`AdBlockFilter`), scripts injectés à `t = 0 ms` (`DOCUMENT_START_SCRIPT`) sur les API standards (`MediaSource`, `MediaCapabilities`, `fetch`, `XMLHttpRequest`, `HTMLMediaElement`), plus des moteurs natifs Android dédiés (**Media3 ExoPlayer 1.4.1**, **Google Cast v2 TLS + YouTube Lounge**, **`AudioOutputManager`**, **`MediaMuxer`**).
* **Bilingue intégral :** interface complète en **Français** et **Portugais** (276 clés synchronisées, bascule instantanée dans les réglages ou via la touche **BLEUE** sur TV).
* **Un seul APK universel auto-adaptatif :** détecte automatiquement le matériel (**Sony Bravia**, **Hisense TV**, **Android TV générique**, **Smartphone**, **Tablette / Pliable**, **Tesla**) tout en permettant de forcer manuellement le profil dans le Centre de Contrôle.

---

## 2. Matrice complète des plateformes

| Appareil / Plateforme | Interface | Connexion Google | Plein Écran | Anti-Pubs & SponsorBlock | Fonctions exclusives |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sony Bravia (Android TV / Google TV)** | YouTube TV Leanback (`youtube.com/tv`) | QR Code / Code TV officiel | Permanent (immersif) | Complet (touche **VERTE** ON/OFF) | ExoPlayer Directs HD, choix moteur TV, focus blanc `2.5dp`, zéro téléchargement local |
| **Hisense (Android TV / Google TV)** | YouTube TV Leanback (`youtube.com/tv`) | QR Code / Code TV officiel | Permanent (immersif) | Complet (touche **VERTE** ON/OFF) | ExoPlayer Directs HD, déblocage 1080p/4K, anti-écran noir GPU/HDR |
| **Smartphone & Tablette / Pliable Android** | YouTube Mobile + Barre Haute ou Dock Flottant | Login Google Chrome propre | 1-clic + sortie Retour / Pilule | Complet + compteur vert cliquable | PiP continu 5 couches, Télécommande Cast, Sortie Audio HP/BT/Discret, Téléchargement MP4 hors-ligne |
| **iPhone & iPad (`docs/ios.html`)** | PWA Safari Standalone (`viewport-fit=cover`) | YouTube Mobile / Lecteur `nocookie` | Plein écran + AirPlay + PiP Safari | Lecteur `youtube-nocookie.com` | Raccourci écran d'accueil, Network-First `sw.js`, modale PAT |
| **Tesla (`docs/index.html` ou profil APK)** | Tesla Theater 15" / Paysage forcé | Compte Google officiel | Plein Écran Theater bord à bord | Lecteur `youtube-nocookie.com` (Web) / Complet (APK) | Horloge en direct, redirection plein écran Tesla officielle |

---

## 3. Android TV : Moteur Turbo, 1080p/4K et blindage anti-écran noir

Sur les téléviseurs Android TV (y compris modèles 1–2 Go de RAM), BurraTube élimine les bridages 720p/480p, les saccades et les écrans noirs grâce à un ensemble de réglages matériels dédiés :

| Fonction / Optimisation | Rôle exact | Valeur par défaut |
| :--- | :--- | :---: |
| **Moteur YouTube TV (Sélecteur User-Agent)** | Choix en 1 clic dans le Centre de Contrôle : **Smart TV WebOS 4K (`Chrome/108 WebAppManager`)**, **PlayStation 5 4K60**, **Cobalt Android TV 4K60** ou **Cobalt Console 4K60**, avec **bascule de secours automatique en 8 s** vers WebOS si Cobalt reste vide | **WebOS 4K** |
| **Décodeur Vidéo TV (`tvCodecMode`)** | 3 modes : **GPU 1080p/4K (Sans AV1)** (bloque l'AV1 logiciel tout en gardant H.264 et VP9 matériels), **H.264 Strict (Secours)** ou **Tous les codecs** — ne supprime jamais le seul flux 1080p existant | **Sans AV1** |
| **Garde HDR 10-bit anti-écran noir** | Empêche `MediaSource` et `MediaCapabilities` d'accepter un faux-positif HDR 10-bit (`vp09.02`, `vp09.03`, `smpte2084`, `arib-std-b67`, `bt2020`) sur un téléviseur 8-bit 2K, tout en débloquant le **1080p SDR 8-bit** | **Toujours actif** |
| **Rendu GPU natif (`LAYER_TYPE_NONE`)** | Désactive la copie FBO hors-écran redondante sur WebView pour libérer ~40 Mo de VRAM et supprimer les cadres vidéo noirs | **Toujours actif** |
| **Mode TV Turbo (`tvTurboMode` + `largeHeap`)** | Étend la mémoire RAM autorisée, supprime les flous GPU lourds (`backdrop-filter`) et le mode ambiant de YouTube, allège la boucle de surveillance (`650 ms`) | **ON** |
| **Déblocage DPR & Réseau virtuel TV** | Injecté à `t = 0 ms` (`DOCUMENT_START_SCRIPT`) : déclare la surface `1920×1080` (ou `3840×2160` en 4K) et un débit confortable (`downlink: 100`) pour éviter le bridage ABR au démarrage | **Automatique** |
| **Thème Cinéma TV & Voile `#burra-watch-scrim`** | Assombrit proprement l'arrière-plan uniquement lorsque les contrôles ou le tiroir de recommandations apparaissent (0 % CPU hors survol, verrouillé sur `ytlr-watch-next-feed` / `ytlr-watch-overlay` pour ne jamais masquer la vidéo) | **ON** |
| **Limiteur 30 FPS (Secours vieille TV)** | Force un `1080p30` fluide sans perte d'image si une chaîne 60 fps saccade sur un téléviseur ancien | **OFF** |
| **Focus TV haute visibilité (`2.5dp`)** | Bordure blanche nette et fond contrasté sur toutes les lignes et boutons des réglages, sauvegardes et diagnostics | **Toujours actif** |
| **Compilation Native Release AOT** | Compilé en `assembleRelease` (3× à 5× plus rapide qu'un APK Debug, zéro surcharge JDWP) avec la même signature persistante | **Automatique** |

---

## 4. Directs TV HD : Lecteur natif Media3 ExoPlayer 1.4.1

Certains directs YouTube (comme *Canal Sur Andalucía*) restent plafonnés à `480p` dans le lecteur WebView TV alors qu'ils diffusent en `720p` / `1080p`. BurraTube intègre un **lecteur plein écran natif AndroidX Media3 ExoPlayer 1.4.1** (`NativeExoPlayerDialog.kt`) :

* **Basculement automatique ou manuel (`autoNativeLive1080p`) :** si un direct TV reste bridé à `<= 480p` après 3,2 secondes alors qu'une qualité HD est demandée, BurraTube propose et lance automatiquement le flux HD dans ExoPlayer (également déclenchable manuellement dans le Centre de Contrôle → **Forcer ce Direct en 1080p Natif**).
* **Extraction multi-sources HLS + DASH avec contournement consentement EU (`SOCS=`) :** recherche le manifeste dans cet ordre :
  1. Manifestes HLS / DASH capturés dans la session WebView ;
  2. Extraction HTML directe `m.youtube.com/watch?v=...` avec cookie européen `SOCS=` ;
  3. Extraction HTML `www.youtube.com/watch?v=...` avec cookie `SOCS=` ;
  4. Clients InnerTube `IOS` → `ANDROID_VR` → `TV_EMBED`.
* **Qualité adaptative HD sans jamais retomber en 480p :** `DefaultTrackSelector` démarre en **Auto HD (720p–1080p)** pour suivre les variations de débit d'un direct entre `720p` et `1080p`.
* **Zéro écran noir garanti :**
  * `SurfaceView.setZOrderMediaOverlay(true)` + masquage propre de la WebView sous-jacente pendant la lecture ;
  * Transmission automatique des cookies `youtube.com` dans `DefaultHttpDataSource` ;
  * Sécurité `onTracksChanged()` (relâche automatiquement vers Auto HD / Auto Libre si une contrainte stricte ne sélectionne aucune piste vidéo) ;
  * **Watchdog 8 s sur la première image (`onRenderedFirstFrame`)** + bascule automatique HLS → DASH + récupération transparente des discontinuités live (`ERROR_CODE_BEHIND_LIVE_WINDOW`).
* **OSD minimaliste & télécommande :** badge résolution réelle en temps réel (`1080p LIVE` / `720p LIVE`), masqué automatiquement après 4,5 s, touche **JAUNE** ou **HAUT** pour alterner `Auto HD (720–1080p)` / `Forcer 1080p` / `Forcer 720p` / `Auto (Libre)`, **OK** pour Play/Pause, **RETOUR** en 2 étapes (masque l'OSD puis quitte).

---

## 5. Télécommande Chromecast nouvelle génération

Sur mobile, BurraTube embarque une pile **Google Cast v2 native** (`CastManager.kt` : découverte mDNS `_googlecast._tcp.` + SSDP/DIAL, TLS port `8009`, framing Protobuf, lancement de l'app YouTube TV `233637DE`, session **YouTube Lounge bidirectionnelle persistante** avec polling temps réel et auto-rebind) couplée à une interface complète (`CastRemoteDialog.kt`).

### Anti-doublage anglais automatique
Toutes les requêtes YouTube Lounge transmettent votre langue (`fr-FR` ou `pt-PT`), les paramètres `hl` / `gl` et le cookie `PREF` YouTube afin que la TV diffuse dans votre langue et ne bascule plus sur le doublage audio anglais par défaut.

### Les 3 onglets de la Télécommande Cast (ouverte automatiquement à l'envoi)

| Onglet | Contrôles disponibles |
| :--- | :--- |
| **1. Lecture** | • Barre de progression tactile synchronisée en temps réel (`04:12 / 18:30` ou **`● LIVE`**)<br>• Transport complet : **`⏮ Précédent`**, **`-30s`**, **`-10s`**, **`▶ / ⏸`**, **`+10s`**, **`+30s`**, **`⏭ Suivant`**<br>• **Volume TV 0–100 % & Muet** (double commande Lounge + récepteur Cast v2) + **pilotage direct par les boutons physiques Volume +/- du téléphone**<br>• Actions rapides : **Vitesse** (`1.0x → 2.0x`), **Sous-titres (CC)**, **Passer Pub (`skipAd`)**, **★ Sauver Chaîne** et zapping **`CH-` / `CH+`** |
| **2. Chaînes** | • **Recherche YouTube intégrée** (tapez *Andalucía TV*, une chaîne ou un direct) avec badge `LIVE`, **1 tap = lancer sur la TV** sans redémarrer l'app TV, et icône **`+ File`** (ajout à la file d'attente sans couper la vidéo en cours)<br>• **Envoyer la vidéo ouverte sur le téléphone**<br>• **Mes Chaînes & Directs Favoris** (persistés et sauvegardés dans le backup `.zip`), **Historique de session** et accès rapide à vos **abonnements exportés** |
| **3. Pavé TV** | • Pavé directionnel circulaire **`▲ ▼ ◄ ►`** + bouton central **`OK`**<br>• Boutons **`Retour`**, **`Vol -`** et **`Vol +`** pour naviguer dans tous les menus YouTube TV sans télécommande physique |

### Mini-Barre Cast persistante
Si vous réduisez la télécommande pour continuer à naviguer sur votre téléphone, une **mini-barre OLED** reste en bas de l'écran (masquée en plein écran, PiP et TV) pour voir le titre en cours, faire **Play/Pause**, **envoyer la nouvelle vidéo ouverte sur le téléphone en 1 tap**, rouvrir la télécommande ou couper la diffusion. Il est également possible de se connecter à une TV **sans vidéo ouverte** en mode télécommande pure, ou via appairage par code TV (`youtube.com/pair`).

---

## 6. Expérience Mobile Pro : Barre Haute, Dock, Plein Écran et PiP 5 couches

### Barre Haute style BurraMusic ou Bouton Flottant au choix
* **Mode Barre Haute (par défaut) :** placée **au-dessus** de la WebView YouTube (ne recouvre jamais le menu `⋮` ni la recherche YouTube) : logo petit âne, **compteur de pubs vert en direct cliquable ON/OFF**, **badge résolution réelle** (`1080p` / `4K`), **Télécharger** (appui long → Bibliothèque), **Cast**, **Sortie Audio**, **Plein Écran**, **PiP**, **Verrouillage tactile**, **Réglages** et bouton **`^`** pour replier vers une pilule centrée discrète.
* **Mode Bouton Flottant Déplaçable :** commutable dans le Centre de Contrôle, aimanté au bord gauche ou droit, mémorisant sa hauteur, avec atténuation automatique après inactivité.
* **Zéro bouton « Ouvrir l'application » :** masquage CSS/JS chirurgical des bannières YouTube Mobile + blocage natif des redirections `intent://`, `vnd.youtube:` et Play Store.
* **Pull-to-Refresh intelligent :** geste glisser-vers-le-bas Racing Red bloqué automatiquement lorsque vous faites défiler la page, un panneau de commentaires ou touchez le lecteur vidéo.
* **Adapté aux pliables, tablettes et encoches :** calcul dynamique des marges (`WindowInsetsCompat`) et adaptation automatique des boutons selon la largeur d'écran.

### Plein Écran sans blocage
* Masque totalement les barres BurraTube en plein écran vidéo natif YouTube.
* En plein écran manuel mobile, la touche **Retour** quitte immédiatement le mode plein écran, la pilule centrée reste accessible en transparence (`65 %`) pour restaurer la barre haute en 1 tap, et le plein écran est réinitialisé au démarrage pour ne jamais rester piégé.

### Picture-in-Picture (PiP) continu 5 couches & Lecture écran éteint
Conçu spécialement pour résister aux restrictions d'Android 14–16 / HyperOS :
1. **`BurraWebView.kt` :** intercepte `onWindowVisibilityChanged`, `dispatchWindowVisibilityChanged`, `onVisibilityChanged` et `onWindowFocusChanged` pour empêcher Chromium de suspendre le décodeur vidéo.
2. **`BackgroundPlayService.kt` :** service premier plan `mediaPlayback` avec **`MediaSessionCompat`** (`STATE_PLAYING`, contrôles Play/Pause sur l'écran de verrouillage et la notification) et **`PARTIAL_WAKE_LOCK`** (empêche le freezer HyperOS/Millet de geler WebView) — **sans jamais voler l'`AudioFocus`** de Chromium.
3. **Bouclier précoce `DOCUMENT_START_SCRIPT` à `t = 0 ms` :** bloque `visibilitychange`, `webkitvisibilitychange`, `pagehide`, `freeze` et `blur` avant même le chargement de `base.js`, et verrouille `document.hidden = false` + `document.hasFocus() = true`.
4. **Garde anti-pause permanente + Heartbeat 1,5 s :** empêche les pauses automatiques de YouTube pendant toute la durée du PiP (sans expiration de 5 s, tout en respectant votre bouton Play/Pause) et relance immédiatement `<video>` si l'OS tente de le mettre en pause.
5. **PiP strictement ciblé & retour propre :** ne se déclenche **que** sur une vraie page vidéo (`/watch` ou `/shorts/` avec ID 11 caractères) — **jamais** sur les mini-vidéos automatiques de l'écran d'accueil — et réinitialise l'orientation et le ratio vidéo (`BurraRestoreVideoLayout()`) au retour dans l'application.

### Lancement vidéo rapide & protection anti-redirection compte
* Pré-filtre texte rapide sur `/browse`, `/next` et `/search` (évite les `JSON.parse` inutiles au démarrage d'une vidéo).
* Watchdog non intrusif (relance douce `play()` à 5,5 s si en pause, rechargement uniquement après 11 s si `readyState === 0`).
* Protection anti-hijack bloquant les renvois involontaires vers l'écran de choix de compte Google lorsque vous cliquez une vidéo.

---

## 7. Studio Audio et sélecteur de sortie audio mobile

Accessible en **1 clic** depuis l'icône **Haut-parleur** de la barre haute (qui passe en **Racing Red** dès qu'une sortie est forcée), depuis le dock ou depuis le Centre de Contrôle (Mobile uniquement) :

* **Haut-parleur du téléphone (Forcé) :** bascule le son sur le HP du téléphone **tout en gardant votre Bluetooth connecté** (voiture, montre ou écouteurs restent appairés). Utilise `setCommunicationDevice()` natif Android 12–16 (sans conflit avec les anciennes API SCO) + piste silencieuse `USAGE_VOICE_COMMUNICATION` (0 % CPU, 1 Ko) pour forcer l'activation dans `AudioFlinger` sous Android 14–16 / HyperOS.
* **Automatique / Bluetooth Hi-Fi :** retour instantané en stéréo Hi-Fi sur votre périphérique Bluetooth ou USB-C.
* **Écouteur oreille (Mode Discret) :** envoie le son dans l'écouteur d'appel en haut du téléphone pour écouter discrètement sans casque.
* **Sortie audio par défaut mémorisée (`defaultAudioOutput`) :** votre choix (ex. *HP du téléphone*) est sauvegardé dans les réglages et réappliqué automatiquement à chaque retour dans BurraTube, tout en libérant proprement le mode audio lorsque vous quittez l'application sans lecture active.
* **Sélecteur Système Android / HyperOS en 1 clic :** déclenche le broadcast natif `LAUNCH_MEDIA_OUTPUT_DIALOG` (avec `MediaSession` active) pour ouvrir le panneau système et profiter du routage Hi-Fi par application.
* **Liste en direct des périphériques connectés & volume dédié** (Bluetooth, USB-C/filaire, HP, écouteur).
* **Audio Mono (1 seul écouteur) :** fusionne les canaux gauche et droite dans le moteur WebAudio quand vous n'utilisez qu'un seul écouteur Bluetooth.
* **Pause auto à la déconnexion Bluetooth / Casque (`ACTION_AUDIO_BECOMING_NOISY`) :** met immédiatement la vidéo en pause si vos écouteurs se débranchent.
* **Égaliseur 5 bandes & Boost Audio :** préréglages **Flat** *(Pass-Through 0 % CPU)*, **Cinéma**, **Bass Boost+**, **Voix Claire**, **Voiture / Tesla** (`60 Hz / 230 Hz / 910 Hz / 3,6 kHz / 14 kHz`) + **Boost 100 % → 200 %**.

---

## 8. Anti-Pubs triple couche, SponsorBlock, Dislikes et confort cinéma

* **Anti-Pubs Triple Couche (activable/désactivable à chaud) :**
  1. **Couche réseau native (`AdBlockFilter.kt`) :** bloque les domaines publicitaires (`doubleclick.net`, `googlesyndication.com`, `googleadservices.com`, `imasdk.googleapis.com`, etc.) et endpoints pubs (`/pagead/`, `/api/stats/ads`, `/get_midroll_info`, `ad_break`) tout en préservant `googlevideo.com` et les services Google.
  2. **Nettoyage JSON synchrone (`fetch` & `XHR`) :** supprime `adPlacements`, `playerAds`, `adSlots`, bannières et cartes sponsorisées des réponses `/youtubei/v1/player`, `/browse`, `/next` et `/search` avant même le rendu (zéro délai pré-roll).
  3. **Auto-skip de secours :** accélère et saute automatiquement toute publicité résiduelle.
* **SponsorBlock intégral :** interroge `sponsor.ajay.app` pour sauter automatiquement sponsors, intros, outros, auto-promos, rappels d'abonnement et passages hors-musique, avec cumul du temps économisé.
* **Return YouTube Dislike :** affiche le compteur réel de « Je n'aime pas » via `returnyoutubedislikeapi.com`.
* **Confort & contrôle lecture :**
  * **Qualité vidéo préférée** (`Auto`, `2160p 4K`, `1440p`, `1080p`, `720p`, `480p`) avec verrouillage persistant ;
  * **Vitesse de lecture** (`0.5x → 3.0x`) et **Pas de saut** (`±5s / ±10s / ±15s / ±30s`) ;
  * **Masquage au choix :** **Shorts**, **Commentaires / Chat Live**, **Fiches de fin** ;
  * **Zoom Remplissage Écran** (supprime les bandes noires), **Sous-titres auto (CC)**, **Boucle Vidéo**, **Anti-inactivité** (*« Vous regardez toujours ? »*), **Mode Nuit / Protection OLED** (voile sombre anti-marquage), **Minuterie de sommeil** (`15 → 90 min`) et **Mode Incognito** (bloque `/api/stats/watchtime`, `/playback`, `/qoe` sans vous déconnecter).

---

## 9. Téléchargement hors-ligne et cache vidéo (Mobile uniquement)

> **Strictement mobile :** toute la section téléchargement, le bouton de la barre haute, les bandeaux de cache et la bibliothèque hors-ligne sont totalement masqués et désactivés sur Android TV.

* **Moteur d'extraction multi-sources 6 niveaux (`OfflineVideoManager.kt`) :**
  1. **`TV_SAMSUNG`** (`TVHTML5 5.20220918` Samsung UKS9800) ;
  2. **`ANDROID_VR`** (`1.65.10` avec vrai `visitorData` capturé depuis WebView) ;
  3. **`IOS`** (`20.10.4` : HLS VOD ou flux continu 1080p H.264 + AAC) ;
  4. **`VISIONOS`** (HLS VOD 1080p par segments + muxing MP4 natif) ;
  5. **`ANDROID`** (`20.10.38`) ;
  6. **`TV_EMBED`** + capture directe WebView / progressif MP4 avec `PO Token` (`pot`) et authentification `SAPISIDHASH`.
* **Flux continu anti-mur `HTTP 403` + progression :** privilégie une connexion GET continue sans découpage `&range=` (reprise par blocs de 10 Mo `Range: bytes=...` uniquement en cas de coupure), assemble vidéo + audio en MP4 standard via **`MediaMuxer` natif Android** (zéro binaire FFmpeg lourd) et affiche des **toasts de progression (25 %, 50 %, 75 %, 95 %)**.
* **3 modes de Cache Lecture :** **Manuel** (bouton Télécharger), **Me demander** (bandeau discret *Cache / Hors-Ligne* à l'ouverture d'une vidéo) ou **Auto-Cache** (limite réglable `500 Mo → 4 Go` avec purge automatique des plus anciens).
* **Bibliothèque Hors-Ligne intégrée :** lecture plein écran sans connexion, promotion *Cache → Permanent*, suppression individuelle ou nettoyage global.
* **Transfert direct vers DownStats :** bouton dédié dans le Centre de Contrôle pour envoyer la vidéo en cours vers **DownStats** (ou le sélecteur de partage Android) en 1 clic.
* **Emplacements des fichiers :**
  * **Copie publique (visible dans Fichiers / Galerie / PC) :** `Téléchargements/BurraTube_Offline/<Titre>_<ID>.mp4` (`MediaStore.Downloads`) ;
  * **Dossier interne bibliothèque :** `Android/data/com.burratube.app/files/Download/BurraTube_Offline/` (`library_index.json`) ;
  * **Cache lecture temporaire :** `cache/BurraTube_WatchCache/`.

---

## 10. Transfert d'abonnements Anti-Ban et sauvegarde locale `.zip`

### Migration d'abonnements Anti-Ban (`SubscriptionManager.kt`)
Pour transférer vos abonnements vers un autre compte Google sans blocage anti-spam :
1. **1. Exporter mes abonnements :** connecté sur l'ancien compte, BurraTube ouvre `/feed/channels`, extrait toutes vos chaînes et les enregistre en mémoire ainsi que dans `BurraTube_Backups/BurraTube-Abonnements.json` et `.csv`.
2. **2. Changer de compte Google :** efface uniquement la session Google tout en conservant la liste en mémoire.
3. **3. Transférer en mode Anti-Ban :** ré-abonne chaîne par chaîne avec un délai humain aléatoire de **3,5 à 6,5 secondes** et une pause de sécurité de **12 secondes** toutes les 20 chaînes (interruptible à tout moment).

### Sauvegarde et restauration complète `.zip` (`BackupManager.kt`)
Exporte et restaure en **1 clic** (autonome sur Android TV comme sur Mobile, sans dépendre d'un gestionnaire SAF absent sur TV) l'intégralité de vos préférences, favoris Cast, abonnements et configuration dans `Download/BurraTube_Backups/` (format `.zip` / `.json`).

---

## 11. Mises à jour automatiques OTA, dépôt privé (PAT) et Cloudflare Pages

### Mises à jour OTA de l'APK (Public & Privé via PAT)
* **Vérification automatique au démarrage (`OtaUpdateManager.kt`) :** activée par défaut et désactivable dans le Centre de Contrôle, avec **comparateur sémantique de version** (zéro fausse boucle de mise à jour) et contrôle HTTP + taille minimale avant installation via `FileProvider`.
* **Pilule discrète `MAJ` en haut à gauche :**
  * **Sur Android TV :** non-focusable (`focusable="false"` pour ne jamais gêner le D-Pad), visible uniquement sur l'écran d'accueil (`MAJ vX.X • ROUGE`) et masquée dès qu'une vidéo joue ; dans le menu **ROUGE**, le bouton **MAJ OTA** passe en rouge vif.
  * **Sur Mobile :** 1 tap télécharge et lance l'installeur Android (avec croix `×` pour la masquer et masquage automatique en plein écran / PiP).
* **Téléchargement automatique des MAJ (optionnel) :** activable dans les réglages pour télécharger automatiquement toute nouvelle Release dès sa détection.
* **Prise en charge native des dépôts privés (PAT Fine-grained) :**
  1. Sur GitHub : **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
  2. Limitez l'accès au seul dépôt **`SupperFredo/BurraTube`**.
  3. Accordez uniquement **Repository permissions → Contents : Read-only** (pour les MAJ OTA) ou **Read and write** (si vous utilisez aussi l'envoi de Dumps `sync:` vers GitHub).
  4. Collez le jeton `github_pat_...` dans **Centre de Contrôle → Jeton GitHub (PAT) & Dépôt Privé** (option *Dumps uniquement* disponible). Le PAT reste strictement local et n'est jamais inclus dans le dépôt.

### Hébergement Web / iOS / Tesla sur Cloudflare Pages (Dépôt privé)
1. Sur **dash.cloudflare.com** → **Workers et Pages → Pages → Importer un dépôt Git**, sélectionnez `SupperFredo/BurraTube`.
2. Branche : **`main`** • Commande de build : *(vide)* • Répertoire de sortie : **`docs`**.
3. À chaque nouvel envoi de `latest.zip` sur GitHub, `build-apk.yml` met à jour `docs/` sur `main` et Cloudflare Pages redéploie automatiquement vos versions **Tesla** (`/`) et **iPhone/iPad** (`/ios.html`).

---

## 12. Commandes télécommande et raccourcis

### Navigation YouTube TV (Sony Bravia & Hisense)

| Touche Télécommande | Action |
| :--- | :--- |
| **Flèches + `OK`** | Navigation complète YouTube TV & Centre de Contrôle BurraTube |
| **`ROUGE` / `MENU` / `INFO` / `SETTINGS` / `BOOKMARK`** | Ouvre le **Centre de Contrôle BurraTube** |
| **`VERTE`** | **Active / Désactive le bloqueur de pubs en direct** |
| **`JAUNE`** | Change la **vitesse de lecture** (`1.0x → 1.25x → 1.5x → 2.0x → 0.75x`) |
| **`BLEUE`** | Bascule instantanément **Français ↔ Português** |
| **`Avance / Retour Rapide`** | Saute de `±5s / ±10s / ±15s / ±30s` (configurable) |
| **`Play / Pause`** | Lecture / Pause directe |
| **`RETOUR` (1 appui)** | Retour dans les menus YouTube TV |
| **`RETOUR` (Double appui rapide à l'accueil)** | Quitte proprement BurraTube |

### Lecteur Direct Natif Media3 ExoPlayer (TV)

| Touche Télécommande | Action |
| :--- | :--- |
| **`OK` / `Play / Pause`** | Lecture / Pause du direct + affichage OSD |
| **`JAUNE` / `HAUT` / `MENU`** | Change le profil qualité : **`Auto HD (720–1080p)` → `Forcer 1080p` → `Forcer 720p` → `Auto (Libre)`** |
| **`BAS` / `INFO`** | Affiche le bandeau résolution réelle (`1080p LIVE` / `720p LIVE`) |
| **`RETOUR` (1er appui / 2e appui)** | Masque l'OSD d'abord, puis revient à YouTube TV au 2e appui |

---

## 13. Diagnostic local, Dumps et dépannage

BurraTube intègre un **Centre de Diagnostic (`DiagnosticManager.kt`)** accessible depuis le Centre de Contrôle :
* **Dump Diagnostic Local :** génère et enregistre un rapport horodaté (`BurraTube_Dump_YYYYMMDD_HHMMSS.txt`) contenant version, résolution réelle, qualités disponibles, état MSE, événements lecteur, moteur TV, logs Audio, Cast, PiP et téléchargement (copiable, partageable ou poussable sur GitHub en commit `sync:` sans déclencher de recompilation APK).

### Dépannage rapide

| Symptôme | Solution immédiate |
| :--- | :--- |
| **Une chaîne TV plafonne à 720p ou affiche un écran noir** | Ouvrez **ROUGE → Moteur YouTube TV** : essayez **WebOS 4K** *(recommandé)*, **PlayStation 5 4K60** ou **Cobalt Android TV 4K60**, puis cliquez sur **Cache** |
| **Un direct TV reste en 480p (ex. Canal Sur Andalucía)** | Vérifiez **ROUGE → Auto-1080p Directs TV = ON** et **Qualité préférée = 1080p**, ou cliquez **Forcer ce Direct en 1080p Natif** |
| **Saccades sur une vidéo 1080p60 (TV ancienne)** | Dans **ROUGE** : **Décodeur Vidéo TV = H.264 Strict**, **Mode TV Turbo = ON**, **Égaliseur = Flat**, **Boost = 100 %**, **Limiter à 30 FPS = ON** |
| **PiP interrompu après plusieurs minutes sur Xiaomi HyperOS** | Dans les réglages Android de BurraTube → **Batterie → Aucune restriction** |
| **Erreur `404` lors de MAJ OTA sur dépôt privé** | Vérifiez votre PAT (`github_pat_...` avec `Contents: Read-only`) dans **Centre de Contrôle → Jeton GitHub (PAT)** |
| **Vidéo protégée bloquée dans le lecteur intégré iOS / Tesla** | Utilisez le bouton **Ouvrir YouTube** ou **Ouvrir Mode TV** (certaines chaînes désactivent l'intégration `embed`) |

---

## 14. Architecture technique des 18 modules Kotlin

| Module (`com.burratube.app`) | Rôle principal |
| :--- | :--- |
| `MainActivity.kt` | Activité principale adaptative TV/Mobile, cycle de vie PiP, plein écran, barre haute, dock, mini-barre Cast, pilule MAJ, pont JS `BurraBridge` |
| `BurraJsInjector.kt` | Scripts `DOCUMENT_START_SCRIPT` (`t=0ms`) et moteur JS principal : anti-pubs JSON, SponsorBlock, RYD, déblocage TV, bouclier PiP, égaliseur/mono WebAudio |
| `BurraSettingsDialog.kt` | Centre de Contrôle complet (TV D-Pad haute visibilité + Mobile), sélecteur de sortie audio, sélecteur Cast, bibliothèque hors-ligne |
| `BurraPrefs.kt` | Stockage typé et sérialisation JSON de tous les réglages (TV, Mobile, Audio, Cast, OTA/PAT, Cache, Abonnements) |
| `BurraStrings.kt` | Localisation intégrale **Français / Portugais** (276 clés strictement synchronisées) |
| `BurraWebView.kt` | Sous-classe `WebView` verrouillant les 4 callbacks de visibilité/focus pour un PiP continu sous Android 14–16 |
| `AdBlockFilter.kt` | Filtre réseau natif `shouldInterceptRequest` (hôtes pubs, endpoints pubs, protection vie privée Incognito) |
| `UserAgentManager.kt` | Détection matérielle et profils User-Agent (WebOS 4K, PS5 4K60, Cobalt ATV/PS4, Mobile Chrome propre, Tesla, anti-hijack compte Google) |
| `NativeExoPlayerDialog.kt` | Lecteur plein écran natif **AndroidX Media3 ExoPlayer 1.4.1** (HLS fMP4 + DASH, `DefaultTrackSelector` HD, `SurfaceView` overlay, watchdog 8 s) |
| `CastManager.kt` | Pile Google Cast v2 native (mDNS + SSDP/DIAL + TLS 8009 Protobuf + session YouTube Lounge temps réel + recherche YouTube + favoris zapping) |
| `CastRemoteDialog.kt` | Interface Télécommande Chromecast 3 onglets (**Lecture**, **Chaînes**, **Pavé TV**) avec contrôle volume par touches matérielles |
| `AudioOutputManager.kt` | Routage sortie audio mobile (`setCommunicationDevice`, piste silencieuse `USAGE_VOICE_COMMUNICATION`, mode Discret, sélecteur système HyperOS) |
| `OfflineVideoManager.kt` | Téléchargement MP4 mobile 6 moteurs + `MediaMuxer` natif + résolution manifestes directs HLS/DASH (`SOCS=`) + bibliothèque hors-ligne/cache |
| `BackgroundPlayService.kt` | Service premier plan `mediaPlayback` avec `MediaSessionCompat`, notification média et `PARTIAL_WAKE_LOCK` (sans vol d'`AudioFocus`) |
| `OtaUpdateManager.kt` | Vérification sémantique des Releases GitHub (public/privé via PAT), téléchargement validé et installation `FileProvider` |
| `SubscriptionManager.kt` | Export JSON/CSV des abonnements et ré-abonnement progressif Anti-Ban |
| `BackupManager.kt` | Sauvegarde et restauration locale autonome `.zip` / `.json` (compatible TV sans SAF) |
| `DiagnosticManager.kt` | Journal circulaire d'événements natifs/JS, génération de Dumps locaux et envoi GitHub `sync:` |

**Stack technique :** Kotlin `1.9.24` • AGP `8.4.2` • `compileSdk 34` / `targetSdk 34` / `minSdk 23` • AndroidX Media3 ExoPlayer `1.4.1` (Core, HLS, DASH, DataSource, UI) • AndroidX WebKit `1.11.0` • Leanback `1.0.0` • Coroutines `1.8.1` • ABI `armeabi-v7a` + `arm64-v8a`.

---

## 15. Installation et pipeline GitHub 100 % autonome

### Installation par appareil
* **Sony Bravia & Hisense (Android TV / Google TV) :** téléchargez `BurraTube-latest.apk`, transférez-le via *Send Files to TV* ou clé USB, puis installez-le (apparaît dans vos applications TV avec bannière dédiée). Les mises à jour suivantes se font directement en 1 clic via **MAJ OTA**.
* **Smartphone / Tablette Android :** téléchargez et installez `BurraTube-latest.apk` depuis **Releases**, puis laissez **MAJ OTA** gérer les mises à jour suivantes.
* **iPhone / iPad :** ouvrez `/ios.html` (GitHub Pages ou Cloudflare Pages) dans Safari → **Partager → Sur l'écran d'accueil**.
* **Tesla :** ouvrez `/` (GitHub Pages ou Cloudflare Pages) dans le navigateur Tesla → **Activer Plein Écran**.

### Pipeline 1-Step Autonomous Pack (1 seul fichier pour chaque MAJ)
* **Mise en place initiale (1 seule fois) :**
  1. Placez `.github/workflows/build-apk.yml` dans votre dépôt.
  2. Réglez **Settings → Actions → General → Workflow permissions** sur **Read and write permissions**.
  3. Uploadez **`latest.zip`** à la racine du dépôt (conservez votre `debug.keystore` / `debug_keystore.zip` persistant pour éviter toute erreur `-7` de signature).
* **Toutes les futures mises à jour (1 étape) :** remplacez uniquement **`latest.zip`** à la racine. GitHub Actions extrait automatiquement `README.md`, `RELEASE_NOTES.md` et `docs/`, détecte la version dans `app/build.gradle.kts`, compile l'APK **Release AOT** signé avec votre clé persistante et publie la **GitHub Release** (déclenchant aussi Cloudflare Pages si connecté).

---

## 16. Resumo em Português

O **BurraTube v7.1.1** é um cliente YouTube completo com design **OLED Dark (`#07070B`) e Racing Red (`#E50914`)**, compatível com **Android TV (Sony Bravia e Hisense)**, **Smartphones e Tablets Android**, **iPhone/iPad (PWA Safari)** e **Tesla Theater**:

* **Android TV 1080p/4K fluido e sem ecrã preto :** seletor de motor TV (**WebOS 4K**, **PS5 4K60**, **Cobalt**), descodificação GPU (sem AV1 por software), proteção HDR 10-bit e **leitor nativo Media3 ExoPlayer 1.4.1** para diretos HD (`720p ↔ 1080p` adaptativo com contorno de consentimento europeu `SOCS=`).
* **Comando Chromecast de nova geração :** sessão YouTube Lounge em tempo real (sem dobragem automática em inglês), separadores **Reprodução**, **Canais** (pesquisa YouTube, favoritos, zapping `CH-/CH+`, fila TV) e **Teclado TV** (`▲▼◄► OK Voltar`), volume controlado pelos botões físicos do telemóvel e mini-barra persistente.
* **Áudio e PiP Mobile avançados :** escolha da saída de áudio (**Altifalante do telemóvel forçado mantendo o Bluetooth ligado**, **Modo Discreto orelha**, **Automático / Bluetooth Hi-Fi**, **Áudio Mono 1 auricular**, pausa automática ao desligar Bluetooth, saída predefinida memorizada), equalizador de 5 bandas, **PiP contínuo de 5 camadas** (nunca ativa nas pré-visualizações do ecrã inicial) e **transferência offline MP4 até 1080p** exclusiva para telemóvel.
* **Sem anúncios e 100 % autónomo :** bloqueador triplo de anúncios (botão **VERDE**), **SponsorBlock**, **Return YouTube Dislike**, transferência Anti-Ban de subscrições, cópia de segurança local `.zip`, atualizações automáticas **OTA** (repositório público ou privado via **PAT**) e publicação automática **Cloudflare Pages** com um único upload de **`latest.zip`**.
