<div align="center">

# 📺 FNL TV — Centre Multimédia Natif Multi-Écrans

**Direct TV · Freebox LibVLC · IPTV Xtream/M3U · Replays 100 % Natifs · Résumés Foot · vStream · Moteur BurraTube v7.0.2 · Contrôle Vocal IA**

![Version](https://img.shields.io/badge/Version-v5.5.2%20(code%2078)-E50914?style=for-the-badge)
![Plateformes](https://img.shields.io/badge/Plateformes-Android%20%7C%20Android%20TV%20%7C%20Tesla%2015%22%20%7C%20iOS%20%7C%20Web-111827?style=for-the-badge)
![Moteurs](https://img.shields.io/badge/Moteurs-ExoPlayer%20%7C%20LibVLC%203.6.5%20%7C%20BurraTube%20v7.0.2-2563EB?style=for-the-badge)
![Build](https://img.shields.io/badge/Build-Dual%20APK%20(Ultime%20%26%20Light)-16A34A?style=for-the-badge)

</div>

---

## 📑 Table des matières

1. [Présentation générale](#-1-présentation-générale)
2. [Éditions & Plateformes supportées](#-2-éditions--plateformes-supportées)
3. [Direct TV, Freebox, OQEE & TNT Internationale](#-3-direct-tv-freebox-oqee--tnt-internationale)
4. [Moteur BurraTube v7.0.2 Intégral (YouTube, Lives & VOD)](#-4-moteur-burratube-v702-intégral-youtube-lives--vod)
5. [Replays 100 % Natifs & Résumés Foot Sans Pub](#-5-replays-100--natifs--résumés-foot-sans-pub)
6. [Ciné, Séries, IPTV & vStream](#-6-ciné-séries-iptv--vstream)
7. [Contrôle Vocal Total & Traduction IA en Direct](#-7-contrôle-vocal-total--traduction-ia-en-direct)
8. [Versions Tesla 15", iOS, Web & Cloudflare Worker v5.3](#-8-versions-tesla-15-ios-web--cloudflare-worker-v53)
9. [Synchronisation Multi-Appareils, Hub Dumps & MàJ Auto](#-9-synchronisation-multi-appareils-hub-dumps--màj-auto)
10. [Architecture technique du projet](#-10-architecture-technique-du-projet)
11. [Installation & Déploiement (GitHub Actions)](#-11-installation--déploiement-github-actions)
12. [Dépannage rapide](#-12-dépannage-rapide)

---

## 🚀 1. Présentation générale

**FNL TV** est un centre multimédia autonome et 100 % natif conçu pour réunir sur une seule interface sombre (thème *Racing Red*, optimisé tactile et télécommande D-Pad) toute la télévision en direct, les replays, le cinéma/séries, les résumés sportifs et YouTube sans publicité.

L'application repose sur **3 moteurs de lecture complémentaires** afin de garantir une lecture fluide à **60 FPS** sans recourir à des applications externes :
- **Media3 ExoPlayer (Matériel)** : flux HLS/DASH, IPTV Xtream/M3U, VOD, Lives YouTube et Replays extraits par le moteur BurraTube.
- **LibVLC 3.6.5 (Natif intégré)** : décodage matériel des flux **RTSP Freebox Multiposte** (MPEG-2 TS + audio MP2 `audio/mpeg-L2` / AC3).
- **Navigateur TV DRM-Safe (`TvCursorWebBrowser`)** : accès aux portails protégés Widevine (**OQEE / Free TV**, TF1+, M6+) avec mode **D-Pad TV** et contrôles vidéo à la télécommande.

---

## 📱 2. Éditions & Plateformes supportées

| Support | Format / Fichier | Usage recommandé |
| :--- | :--- | :--- |
| **Android & Android TV (Ultime)** | `FNLTV-latest.apk` (`full`) | Smartphones, tablettes, Android TV (Sony, Shield, Google TV) avec IA locale **Sherpa-ONNX** complète. |
| **Android TV faible RAM (Light)** | `FNLTV-light-latest.apk` (`light`) | Box et téléviseurs Android TV à mémoire limitée (allégé des modèles IA lourds, 100 % des chaînes/replays/BurraTube inclus). |
| **Tesla 15" (Navigateur embarqué)** | `docs/tesla.html` | Interface dédiée grand écran 15", mot de passe IPTV en clair, chargement Xtream séquentiel anti-saturation RAM. |
| **iOS / iPadOS (PWA Safari)** | `docs/ios.html` | Web App installable sur l'écran d'accueil avec relais proxy multi-sources pour IPTV et M3U. |
| **Web Desktop** | `docs/index.html` | Consultation directe depuis n'importe quel navigateur PC/Mac. |

---

## 📡 3. Direct TV, Freebox, OQEE & TNT Internationale

### Freebox Multiposte 100 % Natif (522 chaînes sans compte)
- **Détection locale automatique** de `mafreebox.freebox.fr` sur le Wi-Fi Freebox.
- **Lecture native LibVLC (`LibVlcRtspPlayer`)** : support complet des flux `rtsp://mafreebox.freebox.fr` avec auto-bascule **UDP → TCP** en 6,5 s si le réseau filtre l'UDP.
- **Logos HD universels (`ChannelLogoResolver`)** : attribution automatique des logos officiels HD sur les 522 chaînes Freebox (y compris les déclinaisons France 3 Régions et BFM Régions).

### Pont Automatique IPTV (`IPTV ★`)
- Les chaînes absentes du Multiposte libre Freebox (**TF1, M6, W9, TMC, TFX, 6ter, Gulli, CSTAR, Chérie 25, TF1 Séries Films, LCI**) ainsi que les chaînes sportives (**Sport TV 1–6, RMC Sport, beIN SPORTS 1–3, Canal+ Foot, DAZN**) basculent automatiquement en **Source #1 `IPTV ★`** (ExoPlayer natif) dès qu'un compte Xtream ou M3U est connecté.

### OQEE / Free TV sans mur Play Store + Mode D-Pad TV
- **Spoof Desktop Chrome (`DOCUMENT_START_SCRIPT`)** : force le mode PC sur `oqee.tv` et `tv.free.fr` (même sur smartphone) et complète `navigator.userAgentData` pour supprimer la page « Télécharger Free TV sur Play Store ».
- **Exclusion DNS / AdBlock** : les domaines `oqee.tv`, `oqee.net`, `tv.free.fr` et `auth.free.fr` sont exclus du tunnel `DNS ON` (DoH) pour éviter toute erreur `api_internal_error` lors de l'authentification Freebox.
- **Navigation télécommande `D-Pad TV`** : activée par défaut sur Android TV, les flèches sautent directement de tuile en tuile avec halo blanc/rouge et bascule automatique en mode Clavier sur les champs identifiant/mot de passe. Touches **Play/Pause**, **-15 s / +15 s** et **Menu** (`D-Pad TV` / `Souris` / `Clavier`).

### TNT Internationale intégrée
- **France (FR)** : Freebox LibVLC + flux publics vérifiés + pont IPTV.
- **Portugal (PT)** : intégration complète **`LITUATUI/M3UPT`** + chaînes régionales et sportives.
- **Espagne (ES)** : intégration complète **`TDTChannels`** (`tv.m3u8`, `tv.json`, EPG) + `Free-TV` avec dédoublonnage et fusion des flux.

---

## ▶️ 4. Moteur BurraTube v7.0.2 Intégral (YouTube, Lives & VOD)

Le moteur d'extraction et d'optimisation **BurraTube v7.0.2** est unifié sur **toutes** les surfaces YouTube de l'application (**YouTube Sans Pub**, **Lives YouTube du Direct TV**, **Résumés Foot** et **Replays `yt_vid://`**) :

- **Extracteur 4-Tiers (`YouTubeNativeStreamExtractor`)** :
  - **Tier 0** : capture directe des manifestes HLS/DASH depuis la session WebView active.
  - **Tier 1 & Tier 2** : extraction HTML `m.youtube.com` et `www.youtube.com` avec cookies de session + cookie EU `SOCS`.
  - **Tier 3** : cascade InnerTube 5 clients (**`IOS 20.10.4`**, **`ANDROID_VR 1.65.10`**, **`TVHTML5_SIMPLY_EMBEDDED_PLAYER 2.0`**, `ANDROID`, `WEB_EMBED`) avec transmission du **User-Agent exact à ExoPlayer** et **secours automatique HLS → DASH**.
- **YouTube Sans Pub & Android TV (`YouTubeTvScreen`, `YouTubeAdFreeEngine`)** :
  - Vrai User-Agent Android TV **`Cobalt/26 Starboard/17`** (`com.google.android.youtube.tv/6.36.300`) avec bascule auto Mobile sur `accounts.google.com`.
  - Injection précoce **`DOCUMENT_START_SCRIPT` à `t = 0 ms`** (`androidx.webkit:webkit:1.12.1`) : déblocage 1080p/4K sans déformation, bouclier PiP / arrière-plan, garde codecs SDR 8-bit anti-écran-noir (**`Sans AV1`**, **`H.264 Strict`**, **`30 FPS Max`**).
  - Filtre AdBlock réseau renvoyant un JSON propre `"{}"` sur les endpoints publicitaires.
  - **Pilule `BurraTube 60 FPS`** activable/désactivable en 1 clic pour lire les vidéos en décodage matériel **ExoPlayer 60 FPS**.
- **SponsorBlock Natif & Return YouTube Dislike** : saut automatique des segments *Sponsor, Intro, Outro, Auto-promo, Rappel abo* directement dans `ProVodExoPlayer`.
- **Bonus Lives YouTube** : les directs YouTube du Direct TV lus via `HlsDashExoPlayer` deviennent compatibles **Traduction IA, Doublage Vocal, Boost Audio, Cast et Enregistrement**.

---

## ⚽ 5. Replays 100 % Natifs & Résumés Foot Sans Pub

### Onglet dédié `Résumés Foot` (Français, Récents uniquement & Sans Pub)
- **Compétitions** : *Tous*, *Ligue des Champions (UCL)*, *Europa League (UEL)*, *Premier League (PL)*, *Mondial · Euro · Ligue des Nations (Équipe de France)*, *Ligue 1 & France*.
- **Fraîcheur stricte** : sélecteur **`48h`**, **`7 jours`**, **`14 jours`** (défaut) ou **`30 jours`**, trié du plus récent au plus ancien. Exclusion stricte des Shorts, jeux vidéo et autres sports.
- **Sources** : flux officiels français (*Canal+ Sport/Foot, beIN SPORTS FR, RMC Sport, TF1/Téléfoot, FFF, L'Équipe, DAZN FR*) + recherche YouTube *Cette semaine* en français. Lecture **100 % sans pub** en ExoPlayer 60 FPS.

### Catch-Up TV & Freebox Replay 100 % Natifs
- **APIs natives réparées (`CatchUpTvEngine`)** : `france.tv` (taxonomies complètes + secours HTML), `TF1+` (Next.js RSC + liens directs), `M6+` (multi-services `6play/m6/w9/6ter/gulli`), `ARTE`, `Play RTS`, `RTVE`, `3Cat`, `RTP`.
- **Garantie anti-`(0)` sans pub** : si une API officielle renvoie moins de 6 épisodes, le moteur complète automatiquement avec des replays officiels français lus nativement sans pub.
- **Freebox Replay natif** : 55 services avec vrais logos HD, **zéro redirection vers des apps externes**, et 6 dossiers natifs supplémentaires (*LCP/Public Sénat, Info, INA/TV5MONDE Docs, Jeunesse, Sport, RTBF Auvio*).
- **Grilles TV zéro lag** : suppression des animations `.scale()`, miniatures Coil downsamplées `280×158` en `RGB_565` sur Android TV.

---

## 🎬 6. Ciné, Séries, IPTV & vStream

- **IPTV Xtream Codes & M3U** : gestion multi-comptes Live TV, Films VOD et Séries, recherche globale, favoris synchronisés (`★`) sur chaque affiche et filtre `★ Favoris` dans le Live.
- **vStream intégré (`KodiPluginEngine`)** :
  - **Films & Séries** : scraping multi-sites FR actifs (*Coflix, Cpasmieux, French-stream, WiFlix…*) avec découverte automatique des catégories réelles.
  - **Directs TV vStream** : flux HTTPS vérifiés + bouquets maintenus (*Free-TV, TDTChannels, M3UPT*) affichés sur plaque logo HD dédiée.
  - **Replays TV vStream** : onglet dédié branché sur les catégories `DOCS`, `ANIMATION` et `SERIES`.
- **Médias locaux & Hors-ligne** : lecture de fichiers locaux et téléchargement de replays pour consultation hors connexion.

---

## 🎙️ 7. Contrôle Vocal Total & Traduction IA en Direct

### Contrôle Vocal Total (Moteur Local 0 ms + Routeur Gemini IA)
- **Moteur local instantané (sans clé API)** :
  - *Zapping & lecteur* : « Mets TF1 », « Chaîne 6 », « Chaîne suivante / précédente », « Source suivante », « Format / Zoom », « Boost audio », « Veille 30 minutes », « Enregistre 60 minutes », « Mise à jour ».
  - *Organisation des chaînes à la voix* : « Mets TF1 en position 1 », « Échange la 2 et la 5 », « Ajoute aux favoris ».
  - *Navigation & synchro* : « Ouvre Résumés Foot / Replay / Ciné / Guide / Réglages », « Synchronise », « Envoie mon appareil ».
- **Routeur Gemini IA multi-actions** : si une clé API Gemini est configurée, exécute des commandes naturelles en chaîne (*« Mets Canal+ Foot en 2, ajoute-la aux favoris et synchronise »*) avec gestion Anti-429.

### Traduction & Doublage Vocal en Direct
- **Capture audio PCM temps réel** (`LiveAudioTapProcessor`) sur ExoPlayer.
- **Traduction & doublage** via Gemini Live / TTS Android neuronal HD ou moteur hors-ligne **Sherpa-ONNX** (Édition Ultime), avec atténuation automatique du volume original (*ducking*).

---

## 🚗 8. Versions Tesla 15", iOS, Web & Cloudflare Worker v5.3

- **Chargement Xtream séquentiel en 4 étapes** : authentification + détection auto `https_port` → Direct TV en priorité → Films VOD → Séries en arrière-plan (élimine les erreurs `0 chaînes`, les rejets `429` et la saturation mémoire sur Tesla).
- **Secours automatique `get.php`** : bascule sur `get.php?type=m3u_plus&output=m3u8` si l'API JSON est vide, et accepte le collage direct d'un lien `get.php`.
- **Mot de passe IPTV en clair** : saisie visible (`type="text"`) sur Tesla et Web/iOS pour éviter les fautes de frappe.
- **Cloudflare Worker Proxy v5.3 (`docs/cloudflare_hls_proxy.js`)** :
  - Envoie `User-Agent: VLC/3.0.20` aux serveurs Xtream/IPTV.
  - Transmet l'en-tête `Range` pour le seek dans les films VOD.
  - Réécrit uniquement les vrais manifests HLS (`#EXT-X-`) sans corrompre les playlists M3U.
- **Compatibilité dépôt privé** : publiable gratuitement via **Cloudflare Pages** (dossier `docs/`) tout en gardant le dépôt GitHub en privé.

---

## 🔄 9. Synchronisation Multi-Appareils, Hub Dumps & MàJ Auto

- **Synchronisation Multi-Appareils sélective (`GitHubSyncManager`)** : synchronise l'ordre des chaînes Direct (`custom_order` horodaté), les favoris Direct / IPTV / Ciné, les profils et les liaisons entre appareils sur Android, Android TV, Tesla, iOS et Web.
- **Hub Dumps Multi-Appareils (`docs/data/device_dumps.json`)** :
  - Journal de crash persistant (`UncaughtExceptionHandler` -> `last_crash.txt`).
  - Jusqu'à **16 dumps** conservés (2 par appareil, commit `sync:` sans déclencher de build APK) avec badge rouge **`CRASH`** automatique.
  - Consultable sur Mobile & TV via 2 onglets (**`Cet appareil`** / **`Tous appareils (N)`**) : Ouvrir, Copier, Partager en `.txt` ou Supprimer.
- **Mise à jour automatique façon BurraTube (`AppUpdater`)** :
  - Vérification et téléchargement auto en arrière-plan au démarrage (dépôt public ou privé via PAT, sélection auto Ultime/Light).
  - **Zéro interruption pendant une vidéo** (l'APK reste prêt en cache avec un badge discret).
  - **100 % désactivable** dans **Réglages** (2 interrupteurs dédiés + bouton *Plus tard*).

---

## 🗂️ 10. Architecture technique du projet

```text
FNL-TV/
├── android/
│   └── app/src/
│       ├── full/java/com/fnltv/app/ai/     # Moteur IA hors-ligne Sherpa-ONNX (Ultime)
│       ├── light/java/com/fnltv/app/ai/    # Stubs légers (Light)
│       └── main/java/com/fnltv/app/
│           ├── accounts/                   # Comptes diffuseurs (TF1+, M6+, OQEE/Free TV)
│           ├── adblock/                    # AdBlockEngine & règles DRM-Safe
│           ├── ai/                         # BurraAiEngine, GeminiLive, LiveVoiceDubber, Diagnostics
│           ├── cast/                       # CastManager & serveur HTTP local
│           ├── data/                       # Catalog, CatchUpTv, FootHighlights, Freebox, IPTV, vStream, Logos
│           ├── player/                     # TripleEnginePlayer, LibVlcRtspPlayer, TvCursorWebBrowser
│           ├── sync/                       # GitHubSyncManager (Sync & Multi-Dumps)
│           ├── ui/                         # Jetpack Compose UI (BurraApp, ViewModel, Cine, Replay, Foot)
│           ├── update/                     # AppUpdater (MàJ Auto OTA GitHub)
│           └── youtube/                    # Moteur BurraTube v7.0.2 (4-Tiers, Cobalt TV, AdFree)
├── core/                                   # Scripts & JSON de génération du catalogue
└── docs/                                   # Web (index.html), Tesla (tesla.html), iOS (ios.html) & Worker v5.3
```

---

## 🛠️ 11. Installation & Déploiement (GitHub Actions)

1. Dépose l'archive **`latest.zip`** à la racine du dépôt GitHub **`SupperFredo/FNL-TV`** (ne pas modifier `.github/workflows/build-apk.yml`).
2. Le workflow **`Build Dual RELEASE APKs`** compile automatiquement les deux variantes signées en ~4–5 minutes :
   - **`FNLTV-latest.apk`** (Édition Ultime — Mobile & Android TV puissantes).
   - **`FNLTV-light-latest.apk`** (Édition Light — Android TV faible RAM).
3. Les pages web (`docs/tesla.html`, `docs/ios.html`, `docs/index.html`) sont mises à jour automatiquement.
4. *(Pour Tesla / iOS / Web)* : copie le contenu de `docs/cloudflare_hls_proxy.js` dans ton **Cloudflare Worker**, déploie-le et vérifie qu'il affiche `FNL-TV Proxy v5.3 OK`.

---

## 🩺 12. Dépannage rapide

- **Les chaînes `mafreebox.freebox.fr` ne chargent pas :** vérifie que ton appareil est bien connecté en **Wi-Fi sur ta Freebox** (le Multiposte RTSP local ne fonctionne pas en 4G/5G).
- **TF1 / M6 sur Freebox :** Free exclut ces chaînes du Multiposte libre (hors antenne TNT branchée sur le Player). Connecte un compte **IPTV Xtream/M3U** pour le pont natif automatique, ou utilise **OQEE / Free TV** intégré (avec identifiants Freebox).
- **IPTV affiche 0 chaîne sur Tesla :** vérifie que ton **Cloudflare Worker v5.3** est bien déployé et renseigné dans **Sync**, puis vérifie ton mot de passe affiché en clair dans **Config IPTV** (ou colle directement ton lien `get.php`).
- **Accueil YouTube vide dans FNL TV :** les cookies sont isolés des autres apps — clique sur **Connexion** dans la barre YouTube pour retrouver tes abonnements et recommandations.