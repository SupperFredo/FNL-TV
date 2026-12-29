<div align="center">

<img src="docs/icon-512.png" alt="Logo FNL TV" width="136" height="136" />

# FNL TV

**Centre Multimédia Natif Multi-Écrans — Direct TV, Freebox LibVLC, OQEE D-Pad TV, IPTV, Replays 100 % Natifs, Résumés Foot, vStream, Moteur BurraTube v7.0.2 & Contrôle Vocal IA**

[![Version](https://img.shields.io/badge/Version-5.5.2%20(build%2078)-E50914?style=for-the-badge)](RELEASE_NOTES.md)
[![Télécharger APK Ultime](https://img.shields.io/badge/APK%20Ultime-T%C3%A9l%C3%A9charger-0F766E?style=for-the-badge)](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-latest.apk)
[![Télécharger APK Light](https://img.shields.io/badge/APK%20Light-T%C3%A9l%C3%A9charger-1D4ED8?style=for-the-badge)](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-light-latest.apk)
[![Tesla 15"](https://img.shields.io/badge/Tesla%2015%22-Ouvrir-111827?style=for-the-badge)](https://supperfredo.github.io/FNL-TV/tesla.html)
[![iOS PWA](https://img.shields.io/badge/iOS%20PWA-Ouvrir-111827?style=for-the-badge)](https://supperfredo.github.io/FNL-TV/ios.html)
[![Web Desktop](https://img.shields.io/badge/Web%20Desktop-Ouvrir-111827?style=for-the-badge)](https://supperfredo.github.io/FNL-TV/)

</div>

---

## Table des matières

1. [Accès directs et téléchargements](#acces-directs-et-telechargements)
2. [Présentation générale et architecture des moteurs](#presentation-generale-et-architecture-des-moteurs)
3. [Direct TV, Freebox LibVLC, OQEE et TNT internationale](#direct-tv-freebox-libvlc-oqee-et-tnt-internationale)
4. [Moteur BurraTube v7.0.2 intégral (YouTube, Lives et VOD)](#moteur-burratube-v702-integral)
5. [Replays 100 % natifs et Résumés Foot sans publicité](#replays-natifs-et-resumes-foot)
6. [Cinéma, Séries, IPTV Xtream/M3U, vStream et Hors-ligne](#cinema-series-iptv-vstream-et-hors-ligne)
7. [Contrôle vocal total et Traduction / Doublage IA en direct](#controle-vocal-et-traduction-ia)
8. [Guide télécommande Android TV (D-Pad)](#guide-telecommande-android-tv)
9. [Versions Tesla 15", iOS, Web et Cloudflare Worker v5.3](#versions-tesla-ios-web-et-cloudflare-worker)
10. [Synchronisation multi-appareils, Hub Dumps et mises à jour OTA](#synchronisation-dumps-et-ota)
11. [Architecture complète du dépôt](#architecture-complete-du-depot)
12. [Déploiement, compilation GitHub Actions et dépôt privé](#deploiement-et-depot-prive)
13. [Dépannage détaillé](#depannage-detaille)

---

<a id="acces-directs-et-telechargements"></a>
## 1. Accès directs et téléchargements

| Plateforme / Édition | Lien direct | Appareils cibles et particularités |
| :--- | :--- | :--- |
| **Android & Android TV (Ultime)** | [Télécharger FNLTV-latest.apk](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-latest.apk) | Smartphones, tablettes, Sony Google TV, Nvidia Shield. Inclut le moteur IA hors-ligne **Sherpa-ONNX** complet. |
| **Android TV faible RAM (Light)** | [Télécharger FNLTV-light-latest.apk](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-light-latest.apk) | Box et téléviseurs à mémoire limitée. Allégé des modèles IA lourds, conserve 100 % des chaînes, LibVLC, Replays et BurraTube. |
| **Tesla 15" (Navigateur embarqué)** | [Ouvrir FNL TV Tesla](https://supperfredo.github.io/FNL-TV/tesla.html) | Interface dédiée grand écran 15", mot de passe IPTV en clair, chargement Xtream séquentiel anti-saturation RAM. |
| **iOS / iPadOS (PWA Safari)** | [Ouvrir FNL TV iOS](https://supperfredo.github.io/FNL-TV/ios.html) | Application web installable sur l'écran d'accueil avec moteur multi-relais pour playlists M3U et IPTV. |
| **Web Desktop (PC / Mac)** | [Ouvrir FNL TV Web](https://supperfredo.github.io/FNL-TV/) | Accès direct depuis tout navigateur moderne. |
| **Proxy Cloudflare Worker v5.3** | [Voir cloudflare_hls_proxy.js](docs/cloudflare_hls_proxy.js) | Script Worker à déployer sur Cloudflare pour débloquer IPTV Xtream, M3U et HLS sur Tesla, iOS et Web. |
| **Toutes les Releases & Notes** | [Releases GitHub](https://github.com/SupperFredo/FNL-TV/releases) · [RELEASE_NOTES.md](RELEASE_NOTES.md) | Historique complet des versions et suivi des builds dans [GitHub Actions](https://github.com/SupperFredo/FNL-TV/actions). |

---

<a id="presentation-generale-et-architecture-des-moteurs"></a>
## 2. Présentation générale et architecture des moteurs

**FNL TV** est un centre multimédia autonome conçu pour unifier dans une seule interface sombre (*Racing Red*) — fluide au tactile comme à la télécommande Android TV — le Direct TV, la Freebox, l'IPTV, les Replays officiels, les Résumés Foot, le Cinéma/Séries (vStream & VOD) et YouTube sans publicité.

L'application combine **quatre moteurs spécialisés** pour éviter toute redirection vers des applications tierces :

| Moteur | Technologie | Rôle précis |
| :--- | :--- | :--- |
| **Lecteur Principal Live & VOD** | Media3 ExoPlayer (`TripleEnginePlayer`) | Décodage matériel 60 FPS pour HLS (`.m3u8`), DASH (`.mpd`), MP4, IPTV Xtream/M3U, Lives YouTube, Résumés Foot et Replays natifs. |
| **Lecteur Multiposte RTSP** | LibVLC `3.6.5` (`LibVlcRtspPlayer`) | Décodage matériel natif des **522 flux RTSP Freebox** (MPEG-2 TS + pistes audio MP2 `audio/mpeg-L2` / AC3) avec bascule automatique UDP vers TCP. |
| **Extracteur YouTube & Replays** | BurraTube v7.0.2 (`YouTubeNativeStreamExtractor`) | Extraction 4-Tiers (WebView capture + HTML cookies + InnerTube 5 clients) alimentant directement ExoPlayer sans publicité avec SponsorBlock natif. |
| **Navigateur TV DRM-Safe** | `TvCursorWebBrowser` | Accès Widevine intégré aux portails protégés (**OQEE / Free TV**, TF1+, M6+) avec mode télécommande **D-Pad TV** (focus tuile par tuile). |

---

<a id="direct-tv-freebox-libvlc-oqee-et-tnt-internationale"></a>
## 3. Direct TV, Freebox LibVLC, OQEE et TNT internationale

### Freebox Multiposte 100 % natif (522 chaînes sans compte)
- **Détection réseau locale automatique** : repère automatiquement `mafreebox.freebox.fr` sur le Wi-Fi de la Freebox (testé sur Freebox Server Mini, Pop, Delta, Ultra) et charge la playlist Multiposte complète.
- **Décodage matériel LibVLC (`org.videolan.android:libvlc-all:3.6.5`)** : lit directement les flux `rtsp://mafreebox.freebox.fr` sans compte Freebox et sans lecteur externe. Si le réseau local filtre l'UDP, le lecteur bascule automatiquement en **TCP au bout de 6,5 secondes**.
- **Logos HD universels (`ChannelLogoResolver`)** : la playlist Freebox ne contenant aucun attribut `tvg-logo`, FNL TV résout et applique automatiquement les logos officiels HD sur les 522 chaînes (incluant toutes les déclinaisons *France 3 Régions*, *BFM Régions*, chaînes info, sport et cinéma).

### Pont automatique IPTV 100 % natif
- Free exclut contractuellement certains groupes du Multiposte RTSP non chiffré. Dès qu'un compte **Xtream Codes** ou une playlist **M3U** est connecté, FNL TV injecte automatiquement un flux natif en **Source #1 IPTV** (ExoPlayer) sur :
  - **TNT FR exclue du Multiposte** : TF1, M6, W9, TMC, TFX, 6ter, Gulli, CSTAR, Chérie 25, TF1 Séries Films, LCI.
  - **Bouquets Sports** : Sport TV 1 à 6, RMC Sport, beIN SPORTS 1 à 3, Canal+ Foot, DAZN.
- Résultat : à la maison, la TNT publique passe en **Freebox LibVLC HD** et TF1/M6/Sport basculent automatiquement en **IPTV natif** sans quitter le lecteur principal.

### OQEE / Free TV intégré et mode télécommande `D-Pad TV`
- **Suppression du mur Play Store** : `oqee.tv` et `tv.free.fr` forcent automatiquement le **Mode PC (Desktop Chrome)** même sur smartphone, couplé à un spoof `DOCUMENT_START_SCRIPT` complet (`navigator.platform = Win32`, `maxTouchPoints = 0`, `navigator.userAgentData.mobile = false` avec `getHighEntropyValues()` et `toJSON()`).
- **Correction `api_internal_error`** : les domaines `oqee.tv`, `oqee.net`, `tv.free.fr`, `auth.free.fr`, `subscribe.free.fr` et `free.fr` sont automatiquement classés **DRM-Safe** et exclus du tunnel `DNS ON` (DoH) et du bloqueur réseau pour préserver les redirections OAuth et les cookies de session.
- **Compte optionnel** : mémorisation et auto-remplissage des identifiants Freebox dans **Réglages > Comptes Diffuseurs**.
- **Mode `D-Pad TV` natif** : activé par défaut sur Android TV dans OQEE, les flèches sautent de tuile en tuile avec halo blanc/rouge haute visibilité et centrage automatique ; les champs de saisie basculent automatiquement en mode Clavier.

### TNT internationale complète
- **France (FR)** : Freebox Multiposte (522 chaînes), flux publics vérifiés et pont IPTV.
- **Portugal (PT)** : intégration complète de **`LITUATUI/M3UPT`** (chaînes nationales, régionales, info et sport) + raccourci 1-clic dans le gestionnaire M3U.
- **Espagne (ES)** : intégration complète de **`TDTChannels`** (`tv.m3u8`, `tv.json`, EPG `TV.xml.gz`) et `Free-TV` avec dédoublonnage, fusion multi-sources et bouton 1-clic dans l'onglet `ES`.

---

<a id="moteur-burratube-v702-integral"></a>
## 4. Moteur BurraTube v7.0.2 intégral (YouTube, Lives et VOD)

Le moteur **BurraTube v7.0.2** unifie la lecture de **YouTube Sans Pub**, des **Lives YouTube du Direct TV**, des **Résumés Foot** et de tous les **Replays `yt_vid://`**.

### Cascade d'extraction 4-Tiers (`YouTubeNativeStreamExtractor`)
1. **Tier 0 (Capture session WebView)** : réutilise instantanément les manifestes HLS/DASH interceptés pendant la navigation.
2. **Tier 1 (`m.youtube.com` + cookies)** : extraction HTML mobile avec cookies de session actifs et cookie de consentement européen `SOCS`.
3. **Tier 2 (`www.youtube.com` + cookies)** : extraction HTML desktop avec cookies et `SOCS`.
4. **Tier 3 (InnerTube 5 clients v7.0.2)** : cascade **`IOS 20.10.4`** -> **`ANDROID_VR 1.65.10`** -> **`TVHTML5_SIMPLY_EMBEDDED_PLAYER 2.0`** -> **`ANDROID`** -> **`WEB_EMBEDDED_PLAYER`**.
- **Transmission stricte du User-Agent** : le User-Agent exact du client ayant réussi l'extraction est transmis à ExoPlayer pour éviter les erreurs HTTP 403.
- **Secours automatique HLS vers DASH** : si un manifeste HLS échoue, ExoPlayer bascule automatiquement sur le flux DASH correspondant.

### Optimisations Android TV & YouTube Sans Pub
- **User-Agent TV authentique** : **`Cobalt/26 Starboard/17`** (`com.google.android.youtube.tv/6.36.300`) pour débloquer l'interface TV fluide et les flux 1080p60/4K60, avec bascule automatique en UA Mobile propre sur `accounts.google.com` pour la connexion Google.
- **Injection précoce à `t = 0 ms` (`DOCUMENT_START_SCRIPT`)** : via `androidx.webkit:webkit:1.12.1`, injecté avant le chargement du JavaScript YouTube :
  - **Déblocage 1080p / 4K** sur Android TV sans déformer le viewport.
  - **Bouclier PiP et arrière-plan** empêchant YouTube de mettre la vidéo en pause lors du changement de focus ou d'écran éteint.
  - **Garde codecs SDR 8-bit anti-écran-noir** réglable dans les paramètres YouTube : **`Sans AV1`** (bloque l'AV1 logiciel), **`H.264 Strict`** (force le décodage matériel H.264) et **`30 FPS Max`** (pour TV à faible puissance).
- **AdBlock réseau JSON propre** : renvoie un JSON vide `"{}"` sur les endpoints publicitaires (`/get_midroll_info`, `ad_break`, `/api/stats/ads`) au lieu d'une erreur réseau, évitant les plantages silencieux du lecteur.
- **Pilule `BurraTube 60 FPS`** : activable en 1 clic dans la barre YouTube pour ouvrir toute vidéo directement dans `ProVodExoPlayer` (60 FPS matériel) puis revenir sur la grille au bouton Retour.
- **SponsorBlock natif & Return YouTube Dislike** : saut automatique des segments *Sponsor, Intro, Outro, Auto-promo, Rappel abo* directement dans `ProVodExoPlayer` avec notification discrète, et affichage du compteur de dislikes.
- **Lives YouTube enrichis** : les chaînes Direct TV en source YouTube passent dans `HlsDashExoPlayer`, débloquant la **Traduction IA**, le **Doublage Vocal**, le **Boost Audio**, le **Cast** et l'**Enregistrement**.

---

<a id="replays-natifs-et-resumes-foot"></a>
## 5. Replays 100 % natifs et Résumés Foot sans publicité

### Onglet dédié `Résumés Foot` (Français, Récents uniquement & Sans Pub)
- **Compétitions filtrables** : `Tous`, `Ligue des Champions (UCL)`, `Europa League & Conférence (UEL)`, `Premier League (PL)`, `Mondial · Euro · Nations` (Équipe de France, Coupe du Monde, Euro, Ligue des Nations) et `Ligue 1 & France`.
- **Fraîcheur garantie** : sélecteur de période **`48h`**, **`7 jours`**, **`14 jours`** (par défaut) et **`30 jours`** basé sur la date réelle de publication, tri chronologique du plus récent au plus ancien (*Il y a 2h, Hier, Il y a 3j*).
- **Sources officielles FR** : combine les flux Atom RSS de *Canal+ Sport FR, Canal+ Foot, beIN SPORTS France, RMC Sport, TF1/Téléfoot, Équipe de France FFF, L'Équipe, Ligue 1, DAZN FR* avec une recherche YouTube filtrée *Cette semaine* en français.
- **Filtrage strict** : exclut automatiquement les Shorts, jeux vidéo (EA FC / FIFA / eFootball), pronostics et autres sports (rugby, F1, MotoGP, NBA, UFC, tennis, cyclisme, NHL). Lecture directe en **ExoPlayer 60 FPS sans pub**.

### Catch-Up TV et Freebox Replay 100 % natifs
- **Endpoints natifs réparés (`CatchUpTvEngine`)** :
  - **`france.tv`** : chemin complet de taxonomie (`/taxonomies/<chaine>_<slug>/contents`) + secours HTML `/toutes-les-videos/` + extraction `si_id`, `video_id` et `factory_id`.
  - **`TF1+`** : extraction Next.js App Router (RSC) + liens vidéo directs `/videos/...-<id>.html` + nettoyage du titre pour la recherche complémentaire.
  - **`M6+`** : en-tête `x-customer-name: m6web` et interrogation multi-services (`6play`, `m6`, `w9`, `6ter`, `gulli`).
  - **Internationaux** : ARTE HD, Play RTS, RTVE, 3Cat, RTP Play.
- **Garantie anti-`(0)`** : dès qu'une API officielle renvoie moins de 6 épisodes, le moteur complète automatiquement avec des replays français officiels natifs (`yt_vid://`, hors Shorts) lus sans publicité dans ExoPlayer.
- **Freebox Replay natif (`FreeboxReplayCatalog`, `FreeboxReplayScreen`)** : 55 services avec **vrais logos HD**, zéro redirection vers des applications externes, et 6 dossiers natifs ajoutés (*LCP / Public Sénat, France 24 / Euronews / BFM Business, INA / TV5MONDE Docs, Okoo / Gulli Jeunesse, Sport en France / Eurosport, RTBF Auvio*).
- **Fluidité Android TV** : suppression des animations `.scale()` et `.focusable()` redondants, miniatures Coil downsamplées `280×158` en `RGB_565`.

---

<a id="cinema-series-iptv-vstream-et-hors-ligne"></a>
## 6. Cinéma, Séries, IPTV Xtream/M3U, vStream et Hors-ligne

- **IPTV Xtream Codes & M3U (`GlobalIptvUniverseEngine`)** : gestion multi-comptes (Direct TV, Films VOD, Séries), recherche unifiée, bouton Favoris sur chaque affiche, sous-filtre `Favoris` dans le Live et synchronisation multi-appareils.
- **vStream intégré (`KodiPluginEngine`)** :
  - **Films & Séries** : scraping multi-sites FR actifs (*Coflix, Cpasmieux, French-stream, WiFlix...*) avec découverte dynamique des URLs de catégories réelles (`ACTION`, `SERIES`, `ANIMATION`, `DOCS`, `HORROR`, `THRILLER`...).
  - **Directs TV vStream** : remplacement de l'ancien script obsolète par un bouquet de flux HTTPS vérifiés et les listes maintenues (*Free-TV, TDTChannels, M3UPT*) affichés sur plaque logo HD dédiée.
  - **Replays TV vStream** : pilule dédiée à côté de `Directs TV` dans **Ciné > vStream**, branchée sur les catégories `DOCS`, `ANIMATION` et `SERIES`.
- **Médias locaux et téléchargements hors-ligne** : lecture des vidéos stockées sur l'appareil (`LocalMediaEngine`) et gestionnaire de téléchargement de replays hors-ligne (`OfflineReplayManager`).

---

<a id="controle-vocal-et-traduction-ia"></a>
## 7. Contrôle vocal total et Traduction / Doublage IA en direct

### Contrôle vocal total (Moteur local 0 ms + Routeur Gemini IA)
Accessible depuis l'accueil, le lecteur Live et la télécommande Android TV (avec saisie texte directe disponible sur mobile).

| Catégorie | Exemples de commandes locales (0 ms, sans clé API) |
| :--- | :--- |
| **Zapping & lecteur** | « Mets TF1 », « Chaîne 6 », « Chaîne suivante / précédente », « Dernière chaîne », « Source suivante », « Lien de secours », « Format / Zoom », « Boost audio », « Veille 30 minutes », « Enregistre 60 minutes », « Ferme » |
| **Ordre & favoris** | « Mets TF1 en position 1 », « Monte Sport TV 1 en haut », « Échange la 2 et la 5 », « Ajoute aux favoris », « Retire TF1 des favoris » |
| **Navigation & système** | « Ouvre Direct / Guide / Matchs Sports / Ciné / Replay / Résumés Foot / IPTV / YouTube / Réglages », « Cherche [titre] dans Ciné / Replay », « Synchronise », « Envoie mon appareil », « Mise à jour » |
| **Multi-actions Gemini IA** | *(Avec clé API Gemini)* : « Mets Canal+ Foot en numéro 2, ajoute-la aux favoris et synchronise » (exécution en chaîne avec rotation multi-clés et Anti-429). |

### Traduction et doublage vocal en direct
- **Capture audio PCM temps réel** (`LiveAudioTapProcessor`) directement depuis le pipeline audio ExoPlayer.
- **Moteurs vocaux** : Gemini Live Interpreter, TTS Android neuronal HD local, ou moteur hors-ligne **Sherpa-ONNX** (Édition Ultime : packs VITS / Kokoro) avec atténuation automatique du son original (*ducking*).

---

<a id="guide-telecommande-android-tv"></a>
## 8. Guide télécommande Android TV (D-Pad)

| Contexte | Touches télécommande | Action |
| :--- | :--- | :--- |
| **Grilles & menus FNL TV** | Flèches + OK | Navigation haute visibilité (bordure blanche `2.5 dp`, fond contrasté, sans `.scale()`). |
| **Lecteur Live / VOD** | Haut / Bas ou CH+ / CH- | Zapping chaîne précédente / suivante ou ouverture de la liste des chaînes. |
| **OQEE / Free TV (Mode `D-Pad TV`)** | Flèches + OK | Saut direct de tuile en tuile (halo blanc + rouge) et lancement de la chaîne. |
| **OQEE / Free TV (Champs login)** | OK sur un champ texte | Bascule automatique en mode **Clavier** pour ouvrir le clavier Android TV. |
| **OQEE / Free TV (Lecture vidéo)** | Play/Pause, Rewind, Fast-Forward | Lecture/pause, recul -15 s et avance +15 s (en plein écran : OK = Play/Pause, Gauche/Droite = ±10 s). |
| **OQEE / Free TV (Changement mode)** | Touche **Menu** | Alterne instantanément entre **`D-Pad TV`**, **`Souris`** (curseur virtuel) et **`Clavier`**. |

---

<a id="versions-tesla-ios-web-et-cloudflare-worker"></a>
## 9. Versions Tesla 15", iOS, Web et Cloudflare Worker v5.3

### Améliorations IPTV Tesla, iOS & Web
- **Chargement Xtream séquentiel en 4 étapes** :
  1. Authentification `player_api.php` + détection automatique du port HTTPS (`server_info.https_port`) et affichage clair des erreurs éventuelles.
  2. Chargement du **Direct TV en priorité** (avec secours automatique `get.php?type=m3u_plus&output=m3u8` si l'API JSON renvoie 0 chaîne).
  3. Chargement des **Films VOD** puis des **Séries** en arrière-plan avec plafonds mémoire adaptés au navigateur Chromium Tesla.
- **Mot de passe en clair** : les champs mot de passe IPTV sur Tesla (`#xtPass`) et Web/iOS (`#fphXtPass`) sont affichés en clair (`type="text"`).
- **Collage direct `get.php`** : accepte une URL `get.php` complète directement dans le champ Serveur.

### Cloudflare Worker Proxy v5.3 ([docs/cloudflare_hls_proxy.js](docs/cloudflare_hls_proxy.js))
- Envoie `User-Agent: VLC/3.0.20` sur les requêtes Xtream/IPTV pour éviter les rejets anti-navigateur.
- Transmet l'en-tête HTTP `Range` pour permettre l'avance rapide dans les films VOD.
- Réécrit uniquement les vrais manifests HLS (`#EXT-X-`) sans corrompre les playlists M3U de chaînes.
- Branché sur Tesla, Web et les playlists M3U d'`ios.html`.

### Matrice de compatibilité (APK Android vs Navigateurs + Cloudflare)

| Module | Android / Android TV (APK) | Tesla 15" / iOS / Web + Cloudflare |
| :--- | :---: | :---: |
| **Direct TV FNL-TV & M3U publics** (TDTChannels, M3UPT, Free-TV) | 100 % natif | Oui, partout |
| **IPTV Xtream Codes & M3U** (Live, VOD, Séries) | 100 % natif | Oui, partout *(selon filtrage IP fournisseur)* |
| **Catch-Up sans DRM** (ARTE, RTS, 3Cat, RTVE, france.tv) | 100 % natif | Oui, partout |
| **Sync Multi-Appareils, Favoris, Guide & Matchs** | 100 % natif | Oui, partout |
| **vStream Films & Séries** (hébergeurs liés à l'IP + anti-bot) | 100 % natif | Non (nécessite relais résidentiel) |
| **Freebox 522 chaînes RTSP** (`mafreebox.freebox.fr`) | 100 % natif (Wi-Fi Freebox) | Non (protocole RTSP local) |

---

<a id="synchronisation-dumps-et-ota"></a>
## 10. Synchronisation multi-appareils, Hub Dumps et mises à jour OTA

### Synchronisation multi-appareils sélective (`GitHubSyncManager`)
- Synchronise via GitHub (dépôt public ou privé avec PAT) : l'ordre personnalisé des chaînes Direct (`custom_order` horodaté), les favoris Direct, les favoris **IPTV** (Live, Films, Séries), les favoris **Ciné** et les profils liés entre Android, Android TV, Tesla, iOS et Web.

### Hub Dumps Multi-Appareils (`docs/data/device_dumps.json`)
- **Journal de crash persistant** : un `UncaughtExceptionHandler` enregistre automatiquement toute erreur fatale dans `last_crash.txt` (avec les 25 derniers événements) et l'inclut en tête du dump suivant.
- **Stockage non destructif** : conserve jusqu'à **16 dumps** (2 par appareil, identifiés par Nom, Profil, Modèle, Version, Date/Heure et badge **`CRASH`**) avec commit préfixé `sync:` ne déclenchant aucune compilation APK.
- **Consultation Mobile & TV** : dans **Réglages > Dump Logs & Diagnostic**, deux onglets (**`Cet appareil`** et **`Tous appareils`**) permettent d'**Ouvrir**, **Copier**, **Partager en `.txt`** (`fnltv_dump_<appareil>.txt`) ou **Supprimer** le dump de n'importe quel appareil.

### Mises à jour automatiques OTA (`AppUpdater`)
- Vérifie automatiquement les nouvelles releases GitHub au démarrage (dépôt public ou privé via PAT, détection automatique de l'édition **Ultime** ou **Light**) et télécharge l'APK en arrière-plan.
- **Zéro interruption** : si une vidéo est en cours de lecture, la fenêtre de mise à jour ne s'ouvre pas par-dessus ; l'APK reste prêt avec un badge discret en haut de l'écran.
- **100 % désactivable** : deux interrupteurs dédiés dans **Réglages** (*Mise à jour auto au démarrage* et *Téléchargement & installation auto*) + bouton *Plus tard* mémorisant la version ignorée.

---

<a id="architecture-complete-du-depot"></a>
## 11. Architecture complète du dépôt

```text
FNL-TV/
├── android/
│   └── app/src/
│       ├── full/java/com/fnltv/app/ai/     # Moteur IA hors-ligne Sherpa-ONNX (Édition Ultime)
│       ├── light/java/com/fnltv/app/ai/    # Stubs légers sans modèles IA (Édition Light)
│       └── main/java/com/fnltv/app/
│           ├── accounts/                   # BroadcasterAccountsManager (TF1+, M6+, OQEE/Free TV)
│           ├── adblock/                    # AdBlockEngine (règles réseau, JSON propre, DRM-Safe)
│           ├── ai/                         # BurraAiEngine, GeminiLiveInterpreter, LiveVoiceDubber, Diagnostics
│           ├── cast/                       # CastManager & LocalCastHttpServer
│           ├── data/                       # Catalog, CatchUpTv, ChannelLogoResolver, FootHighlights, Freebox, IPTV, vStream
│           ├── offline/                    # OfflineReplayManager (téléchargements hors-ligne)
│           ├── player/                     # TripleEnginePlayer, LibVlcRtspPlayer, TvCursorWebBrowser, LiveStreamResolver
│           ├── sync/                       # GitHubSyncManager (Sync sélective & Hub Dumps multi-appareils)
│           ├── ui/                         # Jetpack Compose (BurraApp, BurraViewModel, CineSeries, FootHighlights, FreeboxReplay)
│           ├── update/                     # AppUpdater (Mises à jour OTA GitHub)
│           └── youtube/                    # BurraTube v7.0.2 (YouTubeNativeStreamExtractor, YouTubeAdFreeEngine, YouTubeTvScreen)
├── core/                                   # Scripts Python & catalogues JSON prioritaires
└── docs/                                   # index.html, tesla.html, ios.html, fnl_pro_web.js, fnl_sync.js, cloudflare_hls_proxy.js
```

---

<a id="deploiement-et-depot-prive"></a>
## 12. Déploiement, compilation GitHub Actions et dépôt privé

### Compilation automatique des APK
1. Déposer uniquement l'archive **`latest.zip`** à la racine de **`SupperFredo/FNL-TV`** (sans modifier `.github/workflows/build-apk.yml`).
2. Le workflow **`Build Dual RELEASE APKs`** compile automatiquement `FNLTV-latest.apk` (Ultime) et `FNLTV-light-latest.apk` (Light), puis publie la release et met à jour les pages web `docs/`.

### Déploiement du Proxy Cloudflare Worker v5.3
1. Copier le contenu de [docs/cloudflare_hls_proxy.js](docs/cloudflare_hls_proxy.js).
2. Créer ou ouvrir un Worker sur `dash.cloudflare.com`, coller le code et cliquer sur **Deploy**.
3. Ouvrir l'URL du Worker pour vérifier la réponse **`FNL-TV Proxy v5.3 OK`**, puis coller cette URL dans **Sync** sur Tesla / iOS / Web.

### Utilisation avec un dépôt GitHub privé
- **APK & Mises à jour OTA** : renseigner le token GitHub (PAT) dans **Réglages > Sync** pour activer la synchro, les dumps multi-appareils et les mises à jour automatiques sur dépôt privé.
- **Pages Web / Tesla / iOS** : connecter le dépôt privé à **Cloudflare Pages** (gratuit) en pointant le répertoire de sortie sur `docs/`.

---

<a id="depannage-detaille"></a>
## 13. Dépannage détaillé

| Symptôme | Cause identifiée | Solution |
| :--- | :--- | :--- |
| **Les chaînes `mafreebox.freebox.fr` ne démarrent pas** | Le Multiposte RTSP Freebox est accessible uniquement sur le réseau local de la box. | Connecter l'appareil au **Wi-Fi de la Freebox** (pas en 4G/5G). LibVLC bascule automatiquement en TCP après 6,5 s si l'UDP est filtré. |
| **TF1 / M6 absentes de `mafreebox.freebox.fr`** | Free exclut ces chaînes du Multiposte libre (hors antenne TNT râteau branchée sur le Player). | Connecter un compte **IPTV** pour activer le pont natif automatique en Source #1, ou utiliser **OQEE / Free TV** intégré. |
| **IPTV affiche `0 chaînes` sur Tesla** | Blocage Mixed-Content/CORS ou ancien Worker Cloudflare. | Déployer le **Cloudflare Worker v5.3** ([docs/cloudflare_hls_proxy.js](docs/cloudflare_hls_proxy.js)), vérifier le mot de passe en clair dans **Config IPTV**, ou coller directement l'URL `get.php`. |
| **Accueil YouTube vide dans FNL TV** | Les cookies WebView sont isolés des autres applications. | Cliquer sur **Connexion** dans la barre YouTube pour retrouver ses abonnements et recommandations. |
| **Erreur sur un menu OQEE Android TV** | Certains boutons web spécifiques nécessitent un clic précis. | Appuyer sur la touche **Menu** de la télécommande pour passer du mode `D-Pad TV` au mode `Souris` (curseur virtuel). |