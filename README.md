<div align="center">

<img src="docs/icon-512.png" alt="Logo FNL TV" width="128" height="128" />

# FNL TV

**Centre Multimédia Natif Multi-Écrans — Direct TV, Freebox LibVLC, IPTV, Replays 100 % Natifs, Résumés Foot, vStream, Moteur BurraTube v7.0.2 & Contrôle Vocal IA**

[![Version](https://img.shields.io/badge/Version-5.5.2%20(build%2078)-E50914?style=for-the-badge)](RELEASE_NOTES.md)
[![Plateformes](https://img.shields.io/badge/Plateformes-Android%20%7C%20Android%20TV%20%7C%20Tesla%2015%22%20%7C%20iOS%20%7C%20Web-111827?style=for-the-badge)](#2-éditions-et-plateformes-supportées)
[![Moteurs](https://img.shields.io/badge/Moteurs-ExoPlayer%20%7C%20LibVLC%203.6.5%20%7C%20BurraTube%20v7.0.2-1F2937?style=for-the-badge)](#1-présentation-générale)
[![Éditions](https://img.shields.io/badge/APK-Ultime%20%26%20Light-0F766E?style=for-the-badge)](#11-installation-et-déploiement)

</div>

---

## Table des matières

1. [Présentation générale](#1-présentation-générale)
2. [Éditions et plateformes supportées](#2-éditions-et-plateformes-supportées)
3. [Direct TV, Freebox, OQEE et TNT internationale](#3-direct-tv-freebox-oqee-et-tnt-internationale)
4. [Moteur BurraTube v7.0.2 intégral (YouTube, Lives et VOD)](#4-moteur-burratube-v702-intégral-youtube-lives-et-vod)
5. [Replays 100 % natifs et Résumés Foot sans publicité](#5-replays-100--natifs-et-résumés-foot-sans-publicité)
6. [Cinéma, Séries, IPTV et vStream](#6-cinéma-séries-iptv-et-vstream)
7. [Contrôle vocal total et traduction IA en direct](#7-contrôle-vocal-total-et-traduction-ia-en-direct)
8. [Versions Tesla 15", iOS, Web et Cloudflare Worker v5.3](#8-versions-tesla-15-ios-web-et-cloudflare-worker-v53)
9. [Synchronisation multi-appareils, Hub Dumps et mises à jour OTA](#9-synchronisation-multi-appareils-hub-dumps-et-mises-à-jour-ota)
10. [Architecture technique du dépôt](#10-architecture-technique-du-dépôt)
11. [Installation et déploiement](#11-installation-et-déploiement)
12. [Dépannage rapide](#12-dépannage-rapide)

---

## 1. Présentation générale

**FNL TV** est un centre multimédia autonome conçu pour réunir, dans une seule interface sombre (*Racing Red*) adaptée au tactile comme à la télécommande D-Pad Android TV, l'ensemble des usages TV, Replay, Cinéma, Sport et YouTube sans publicité.

L'application repose sur **trois moteurs de lecture natifs complémentaires** pour garantir une fluidité à **60 FPS** sans aucune redirection vers des applications externes :

| Moteur | Technologie | Rôle dans FNL TV |
| :--- | :--- | :--- |
| **Lecteur Principal** | Media3 ExoPlayer (décodage matériel) | Direct HLS/DASH, IPTV Xtream/M3U, VOD, Lives YouTube et Replays extraits par BurraTube. |
| **Lecteur Multiposte** | LibVLC `3.6.5` (natif intégré) | Décodage matériel des 522 flux **RTSP Freebox** (MPEG-2 TS + audio MP2 `audio/mpeg-L2` / AC3) avec bascule auto UDP vers TCP. |
| **Navigateur TV DRM** | `TvCursorWebBrowser` (Widevine DRM-Safe) | Accès intégré aux portails protégés (**OQEE / Free TV**, TF1+, M6+) avec navigation télécommande **D-Pad TV** et contrôles vidéo. |

---

## 2. Éditions et plateformes supportées

| Support | Livrable | Caractéristiques |
| :--- | :--- | :--- |
| **Android & Android TV (Ultime)** | `FNLTV-latest.apk` (`full`) | Smartphones, tablettes et Android TV performantes (Sony, Shield, Google TV). Inclut le moteur IA hors-ligne **Sherpa-ONNX** complet. |
| **Android TV faible RAM (Light)** | `FNLTV-light-latest.apk` (`light`) | Box et téléviseurs à mémoire limitée. Allégé des modèles IA lourds tout en conservant 100 % des chaînes, Replays, LibVLC et BurraTube. |
| **Tesla 15" (Navigateur embarqué)** | `docs/tesla.html` | Interface dédiée grand écran 15", saisie mot de passe IPTV en clair, chargement Xtream séquentiel anti-saturation RAM. |
| **iOS / iPadOS (PWA Safari)** | `docs/ios.html` | Web App installable sur l'écran d'accueil avec moteur multi-relais pour playlists M3U et IPTV. |
| **Web Desktop** | `docs/index.html` | Accès direct depuis tout navigateur PC ou Mac. |

---

## 3. Direct TV, Freebox, OQEE et TNT internationale

### Freebox Multiposte 100 % natif (522 chaînes sans compte)
- **Détection locale automatique** du serveur `mafreebox.freebox.fr` sur le réseau Wi-Fi de la Freebox.
- **Lecture native LibVLC (`LibVlcRtspPlayer`)** : prise en charge native des flux `rtsp://mafreebox.freebox.fr` sans compte Freebox et sans lecteur externe, avec bascule automatique **UDP vers TCP** après 6,5 secondes si le réseau filtre l'UDP.
- **Logos HD universels (`ChannelLogoResolver`)** : attribution automatique des logos officiels HD sur les 522 chaînes Freebox, incluant toutes les déclinaisons *France 3 Régions* et *BFM Régions*.

### Pont automatique IPTV (`IPTV`)
- Les chaînes exclues par Free du Multiposte non chiffré (**TF1, M6, W9, TMC, TFX, 6ter, Gulli, CSTAR, Chérie 25, TF1 Séries Films, LCI**) ainsi que les chaînes sportives (**Sport TV 1–6, RMC Sport, beIN SPORTS 1–3, Canal+ Foot, DAZN**) basculent automatiquement en **Source #1 IPTV** (ExoPlayer natif) dès qu'un compte Xtream ou une playlist M3U est connecté.

### OQEE / Free TV intégré et mode télécommande `D-Pad TV`
- **Suppression du mur Play Store** : mode Desktop Chrome forcé automatiquement sur `oqee.tv` et `tv.free.fr` (y compris sur smartphone) avec spoof `DOCUMENT_START_SCRIPT` complet (`navigator.userAgentData`, `platform`, `maxTouchPoints`).
- **Exclusion DNS / AdBlock** : les domaines `oqee.tv`, `oqee.net`, `tv.free.fr`, `auth.free.fr` et `subscribe.free.fr` sont exclus du tunnel `DNS ON` (DoH) pour éliminer les erreurs `api_internal_error` lors de l'authentification Freebox.
- **Compte optionnel** : mémorisation et auto-remplissage disponibles dans **Réglages > Comptes Diffuseurs**.
- **Navigation `D-Pad TV` sur Android TV** : activée par défaut sur OQEE, les flèches sautent directement de tuile en tuile avec halo de focus haute visibilité (blanc + rouge), bascule automatique en mode Clavier sur les champs de saisie, contrôles vidéo (**Play/Pause**, **-15 s / +15 s**, **Gauche/Droite/OK** en plein écran) et touche **Menu** pour alterner entre `D-Pad TV`, `Souris` et `Clavier`.

### TNT internationale
- **France (FR)** : Freebox LibVLC + flux publics vérifiés + pont IPTV.
- **Portugal (PT)** : intégration complète **`LITUATUI/M3UPT`** avec chaînes nationales, régionales et sportives.
- **Espagne (ES)** : intégration complète **`TDTChannels`** (`tv.m3u8`, `tv.json`, EPG `TV.xml.gz`) et `Free-TV` avec dédoublonnage et fusion des flux.

---

## 4. Moteur BurraTube v7.0.2 intégral (YouTube, Lives et VOD)

Le moteur **BurraTube v7.0.2** est intégré de manière unifiée pour **YouTube Sans Pub**, les **Lives YouTube du Direct TV**, les **Résumés Foot** et tous les **Replays `yt_vid://`**.

- **Extracteur 4-Tiers (`YouTubeNativeStreamExtractor`)** :
  - **Tier 0** : capture directe des manifestes HLS/DASH depuis la session WebView active.
  - **Tier 1 & Tier 2** : extraction HTML `m.youtube.com` et `www.youtube.com` avec cookies de session et cookie européen `SOCS`.
  - **Tier 3** : cascade InnerTube 5 clients (**`IOS 20.10.4`**, **`ANDROID_VR 1.65.10`**, **`TVHTML5_SIMPLY_EMBEDDED_PLAYER 2.0`**, `ANDROID`, `WEB_EMBED`) avec transmission du **User-Agent exact à ExoPlayer** et **secours automatique HLS vers DASH**.
- **Optimisation Android TV (`YouTubeTvScreen`, `YouTubeAdFreeEngine`)** :
  - User-Agent Android TV **`Cobalt/26 Starboard/17`** (`com.google.android.youtube.tv/6.36.300`) avec bascule automatique en UA Mobile propre sur `accounts.google.com`.
  - Injection précoce **`DOCUMENT_START_SCRIPT` à `t = 0 ms`** (`androidx.webkit:webkit:1.12.1`) : déblocage 1080p/4K sans déformation du viewport, bouclier PiP / arrière-plan, garde codecs SDR 8-bit anti-écran-noir (**`Sans AV1`**, **`H.264 Strict`**, **`30 FPS Max`**).
  - Filtre AdBlock réseau renvoyant un JSON propre `"{}"` sur les endpoints publicitaires.
  - **Mode `BurraTube 60 FPS`** activable en un clic pour rediriger la lecture vers `ProVodExoPlayer` (décodage matériel 60 FPS).
- **SponsorBlock natif et Return YouTube Dislike** : saut automatique des segments *Sponsor, Intro, Outro, Auto-promo, Rappel abonnement* directement dans `ProVodExoPlayer`.
- **Lives YouTube enrichis** : la lecture des directs YouTube dans `HlsDashExoPlayer` débloque la **Traduction IA**, le **Doublage Vocal**, le **Boost Audio**, le **Cast** et l'**Enregistrement**.

---

## 5. Replays 100 % natifs et Résumés Foot sans publicité

### Onglet dédié `Résumés Foot`
- **Compétitions en français** : *Tous*, *Ligue des Champions (UCL)*, *Europa League (UEL)*, *Premier League (PL)*, *Mondial / Euro / Ligue des Nations (Équipe de France)* et *Ligue 1 & France*.
- **Filtrage strict par fraîcheur** : sélecteur **`48h`**, **`7 jours`**, **`14 jours`** (par défaut) ou **`30 jours`**, tri chronologique décroissant, exclusion stricte des Shorts, jeux vidéo et autres sports.
- **Sources officielles** : flux Atom RSS français (*Canal+ Sport/Foot, beIN SPORTS FR, RMC Sport, TF1/Téléfoot, FFF, L'Équipe, DAZN FR*) complétés par une recherche YouTube filtrée *Cette semaine* en français. Lecture **sans publicité** en ExoPlayer 60 FPS.

### Catch-Up TV et Freebox Replay natifs
- **APIs natives réparées (`CatchUpTvEngine`)** : `france.tv` (taxonomies complètes + secours HTML), `TF1+` (Next.js RSC + liens directs), `M6+` (multi-services `6play/m6/w9/6ter/gulli`), `ARTE`, `Play RTS`, `RTVE`, `3Cat`, `RTP`.
- **Garantie anti-`(0)` sans publicité** : complétion automatique par des replays officiels français natifs dès qu'une API renvoie moins de 6 épisodes.
- **Freebox Replay natif (`FreeboxReplayCatalog`, `FreeboxReplayScreen`)** : 55 services avec vrais logos HD, aucune redirection vers des apps externes, et 6 dossiers natifs supplémentaires (*LCP / Public Sénat, Info, INA / TV5MONDE Docs, Jeunesse, Sport, RTBF Auvio*).
- **Grilles TV zéro lag** : suppression des animations `.scale()`, miniatures Coil downsamplées `280×158` en `RGB_565` sur Android TV.

---

## 6. Cinéma, Séries, IPTV et vStream

- **IPTV Xtream Codes & M3U (`GlobalIptvUniverseEngine`)** : gestion multi-comptes Live TV, Films VOD et Séries, recherche globale, favoris synchronisés sur chaque affiche et sous-filtre `Favoris` dans le Live.
- **vStream intégré (`KodiPluginEngine`)** :
  - **Films & Séries** : scraping multi-sites FR actifs (*Coflix, Cpasmieux, French-stream, WiFlix...*) avec découverte automatique des catégories réelles.
  - **Directs TV vStream** : flux HTTPS vérifiés et bouquets maintenus (*Free-TV, TDTChannels, M3UPT*) affichés sur plaque logo HD dédiée.
  - **Replays TV vStream** : onglet dédié branché sur les catégories `DOCS`, `ANIMATION` et `SERIES`.
- **Médias locaux et hors-ligne** : lecture de fichiers locaux (`LocalMediaEngine`) et téléchargement de replays pour lecture sans connexion (`OfflineReplayManager`).

---

## 7. Contrôle vocal total et traduction IA en direct

### Contrôle vocal total (Moteur local 0 ms + Routeur Gemini IA)
- **Moteur local instantané (fonctionne sans clé API)** :
  - *Zapping et lecteur* : « Mets TF1 », « Chaîne 6 », « Chaîne suivante / précédente », « Source suivante », « Format / Zoom », « Boost audio », « Veille 30 minutes », « Enregistre 60 minutes », « Mise à jour ».
  - *Organisation des chaînes* : « Mets TF1 en position 1 », « Échange la 2 et la 5 », « Ajoute aux favoris », « Retire des favoris ».
  - *Navigation et synchro* : « Ouvre Résumés Foot / Replay / Ciné / Guide / Réglages », « Synchronise », « Envoie mon appareil ».
- **Routeur Gemini IA multi-actions** : si une clé API Gemini est renseignée dans les réglages, interprète les phrases naturelles et exécute plusieurs actions en chaîne (*« Mets Canal+ Foot en 2, ajoute-la aux favoris et synchronise »*) avec gestion Anti-429.

### Traduction et doublage vocal en direct
- **Capture audio PCM temps réel** (`LiveAudioTapProcessor`) directement depuis ExoPlayer.
- **Traduction et doublage** via Gemini Live, TTS Android neuronal HD ou moteur hors-ligne **Sherpa-ONNX** (Édition Ultime), avec atténuation automatique du volume original (*ducking*).

---

## 8. Versions Tesla 15", iOS, Web et Cloudflare Worker v5.3

- **Chargement Xtream séquentiel en 4 étapes** : authentification et détection automatique du port HTTPS (`server_info.https_port`) -> Direct TV en priorité -> Films VOD -> Séries en arrière-plan. Élimine les erreurs `0 chaînes`, les rejets `429` et la saturation mémoire sur Tesla.
- **Secours automatique `get.php`** : bascule sur `get.php?type=m3u_plus&output=m3u8` si l'API JSON est vide, et accepte le collage direct d'une URL `get.php`.
- **Mot de passe IPTV en clair** : champ visible (`type="text"`) sur Tesla et Web/iOS pour vérifier la saisie sans erreur.
- **Cloudflare Worker Proxy v5.3 (`docs/cloudflare_hls_proxy.js`)** :
  - Envoie `User-Agent: VLC/3.0.20` aux serveurs Xtream/IPTV.
  - Transmet l'en-tête `Range` pour l'avance rapide dans les films VOD.
  - Réécrit uniquement les vrais manifests HLS (`#EXT-X-`) sans corrompre les playlists M3U.
- **Dépôt privé compatible** : publiable gratuitement via **Cloudflare Pages** (dossier `docs/`) tout en conservant le dépôt GitHub en privé.

---

## 9. Synchronisation multi-appareils, Hub Dumps et mises à jour OTA

- **Synchronisation sélective (`GitHubSyncManager`)** : synchronise l'ordre des chaînes Direct (`custom_order` horodaté), les favoris Direct / IPTV / Ciné, les profils et les liaisons d'appareils entre Android, Android TV, Tesla, iOS et Web.
- **Hub Dumps Multi-Appareils (`docs/data/device_dumps.json`)** :
  - Journal de crash persistant (`UncaughtExceptionHandler` vers `last_crash.txt`).
  - Jusqu'à **16 dumps** conservés (2 par appareil, commit `sync:` ne déclenchant aucun build APK) avec badge **`CRASH`** automatique.
  - Consultation sur Mobile et TV via 2 onglets (**`Cet appareil`** / **`Tous appareils`**) : Ouvrir, Copier, Partager en `.txt` ou Supprimer.
- **Mises à jour automatiques OTA (`AppUpdater`)** :
  - Vérification et téléchargement automatiques en arrière-plan au démarrage (dépôt public ou privé via PAT, sélection automatique Ultime / Light).
  - **Zéro interruption pendant la lecture** : l'APK reste prêt en cache avec un badge discret.
  - **100 % désactivable** dans **Réglages** (2 interrupteurs dédiés + bouton *Plus tard*).

---

## 10. Architecture technique du dépôt

```text
FNL-TV/
├── android/
│   └── app/src/
│       ├── full/java/com/fnltv/app/ai/     # Moteur IA hors-ligne Sherpa-ONNX (Ultime)
│       ├── light/java/com/fnltv/app/ai/    # Stubs légers sans modèles IA (Light)
│       └── main/java/com/fnltv/app/
│           ├── accounts/                   # Comptes diffuseurs (TF1+, M6+, OQEE/Free TV)
│           ├── adblock/                    # AdBlockEngine & règles DRM-Safe
│           ├── ai/                         # BurraAiEngine, GeminiLive, LiveVoiceDubber, Diagnostics
│           ├── cast/                       # CastManager & serveur HTTP local
│           ├── data/                       # Catalog, CatchUpTv, FootHighlights, Freebox, IPTV, vStream, Logos
│           ├── player/                     # TripleEnginePlayer, LibVlcRtspPlayer, TvCursorWebBrowser
│           ├── sync/                       # GitHubSyncManager (Sync multi-appareils & Hub Dumps)
│           ├── ui/                         # Interface Jetpack Compose (BurraApp, ViewModel, Cine, Replay, Foot)
│           ├── update/                     # AppUpdater (Mises à jour OTA GitHub)
│           └── youtube/                    # Moteur BurraTube v7.0.2 (4-Tiers, Cobalt TV, AdFree)
├── core/                                   # Scripts Python & JSON de génération du catalogue
└── docs/                                   # Web (index.html), Tesla (tesla.html), iOS (ios.html) & Worker v5.3
```

---

## 11. Installation et déploiement

1. Déposer l'archive **`latest.zip`** à la racine du dépôt GitHub **`SupperFredo/FNL-TV`** (ne pas modifier `.github/workflows/build-apk.yml`).
2. Le workflow **`Build Dual RELEASE APKs`** compile automatiquement les deux éditions signées :
   - **`FNLTV-latest.apk`** (Édition Ultime — Mobile & Android TV).
   - **`FNLTV-light-latest.apk`** (Édition Light — Android TV faible RAM).
3. Les interfaces web (`docs/tesla.html`, `docs/ios.html`, `docs/index.html`) sont mises à jour automatiquement.
4. *(Pour Tesla / iOS / Web)* : copier le contenu de `docs/cloudflare_hls_proxy.js` dans un **Cloudflare Worker**, déployer et vérifier la réponse `FNL-TV Proxy v5.3 OK`.

---

## 12. Dépannage rapide

| Symptôme | Cause et solution |
| :--- | :--- |
| **Les chaînes `mafreebox.freebox.fr` ne chargent pas** | Le Multiposte RTSP fonctionne uniquement sur le réseau **Wi-Fi local de la Freebox** (pas en 4G/5G). |
| **TF1 / M6 absentes de `mafreebox.freebox.fr`** | Free exclut ces chaînes du Multiposte libre (hors antenne TNT branchée sur le Player). Connecter un compte **IPTV** pour le pont natif automatique, ou utiliser **OQEE / Free TV** intégré. |
| **IPTV affiche `0 chaînes` sur Tesla** | Vérifier que le **Cloudflare Worker v5.3** est déployé et configuré dans **Sync**, puis vérifier le mot de passe en clair dans **Config IPTV** (ou coller directement l'URL `get.php`). |
| **Accueil YouTube vide dans FNL TV** | Les cookies sont isolés des autres applications : cliquer sur **Connexion** dans la barre YouTube pour retrouver ses abonnements. |