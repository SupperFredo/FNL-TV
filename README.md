<div align="center">

<img src="docs/icon.svg" width="84" alt="FNL TV" />

# FNL TV

**Plateforme IPTV, Ciné, Séries, vStream, Replay, YouTube sans pub et Lecteur Local — conçue pour Android TV, Smartphone, Pliable, iOS PWA, Web et Tesla 15".**

`Version 3.6.1` · `Release AOT` · `OLED Dark / Accent Rouge` · `100 % Autonome via GitHub Actions`

</div>

---

## Table des matières

1. [Téléchargements directs](#téléchargements-directs)
2. [Comparatif : Édition Ultime vs Édition Light](#comparatif--édition-ultime-vs-édition-light)
3. [Toutes les fonctionnalités de A à Z](#toutes-les-fonctionnalités-de-a-à-z)
   - [A — AdBlock · Android TV · Auto-Failover](#a--adblock--android-tv--auto-failover)
   - [B — Backup .zip · Bouclier Anti-Faux Clips](#b--backup-zip--bouclier-anti-faux-clips)
   - [C — Cache Disque Instantané · Catch-Up TV · Chromecast Universel · Ciné & Séries](#c--cache-disque-instantané--catch-up-tv--chromecast-universel--ciné--séries)
   - [D — DNS-over-HTTPS (DoH 1.1.1.1) · Doublage & Traduction IA · Dump Diagnostic](#d--dns-over-https-doh-1111--doublage--traduction-ia--dump-diagnostic)
   - [E — Enregistrement Direct (REC) · EPG Guide TV · Épisodes & Saisons](#e--enregistrement-direct-rec--epg-guide-tv--épisodes--saisons)
   - [F — Favoris Synchronisés (Étoile) · Filtres Pro & Recherche Avancée](#f--favoris-synchronisés-étoile--filtres-pro--recherche-avancée)
   - [G — Gestionnaire Multi-Sources & Regroupement](#g--gestionnaire-multi-sources--regroupement)
   - [H — Hors Ligne & Téléchargements (HLS + MP4)](#h--hors-ligne--téléchargements-hls--mp4)
   - [I — IPTV M3U / Xtream · Interface OLED Monochrome](#i--iptv-m3u--xtream--interface-oled-monochrome)
   - [L — Lecteur Local Pro (SeekableLocalDataSource O(1))](#l--lecteur-local-pro-seekablelocaldatasource-o1)
   - [M — Mini-Résumés Français · Mises à jour OTA · Multi-Appareils](#m--mini-résumés-français--mises-à-jour-ota--multi-appareils)
   - [N — Navigateur DoH Sécurisé · Notifications Système](#n--navigateur-doh-sécurisé--notifications-système)
   - [P — Performance Zéro-Lag · Picture-in-Picture · Proxy LAN](#p--performance-zéro-lag--picture-in-picture--proxy-lan)
   - [R — Reprise Multi-Appareils · Retour au Résumé](#r--reprise-multi-appareils--retour-au-résumé)
   - [S — Sécurité WebView · Sous-Titres Externes · Sports & Matchs · Synchronisation Cloud](#s--sécurité-webview--sous-titres-externes--sports--matchs--synchronisation-cloud)
   - [T — Télécommande & Pavé Numérique · Tesla 15" · Traduction Hors Ligne](#t--télécommande--pavé-numérique--tesla-15--traduction-hors-ligne)
   - [V — VPN Intégré · vStream Natif Headless](#v--vpn-intégré--vstream-natif-headless)
   - [Y — YouTube Sans Pub & Mode TV](#y--youtube-sans-pub--mode-tv)
   - [Z — Zéro Gel GC (Architecture Haute Fluidité)](#z--zéro-gel-gc-architecture-haute-fluidité)
4. [Compatibilité par plateforme](#compatibilité-par-plateforme)
5. [Architecture technique](#architecture-technique)
6. [Déploiement autonome depuis mobile](#déploiement-autonome-depuis-mobile)

---

## Téléchargements directs

| Plateforme / Usage | Lien permanent |
| :--- | :--- |
| **Android — Édition Ultime (Release AOT + IA hors ligne)** | [`FNLTV-latest.apk`](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-latest.apk) |
| **Android TV — Édition Light (Release AOT ultra-léger)** | [`FNLTV-light-latest.apk`](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-light-latest.apk) |
| **iPhone, iPad &amp; Pliable (PWA · AirPlay · PiP)** | [`ios.html`](https://SupperFredo.github.io/FNL-TV/ios.html) |
| **Application Web / Desktop** | [`index.html`](https://SupperFredo.github.io/FNL-TV/) |
| **Cockpit Tesla 15" (Multi-Vue · Éditeur · IA)** | [`tesla.html`](https://SupperFredo.github.io/FNL-TV/tesla.html) |
| **Tesla Plein Écran (Theater)** | `https://www.youtube.com/redirect?q=https://SupperFredo.github.io/FNL-TV/tesla.html` |
| **Playlist M3U8 Universelle (VLC, Kodi, TiviMate)** | [`fnltv.m3u`](https://SupperFredo.github.io/FNL-TV/fnltv.m3u) |
| **Proxy HLS Cloudflare Worker (CORS Web &amp; Tesla)** | [`docs/cloudflare_hls_proxy.js`](docs/cloudflare_hls_proxy.js) |
| **Synchronisation Cloud (Favoris, Ordre, Reprise)** | [`docs/data/user_sync.json`](https://raw.githubusercontent.com/SupperFredo/FNL-TV/main/docs/data/user_sync.json) |
| **Dernier Dump Diagnostic** | [`docs/data/last_dump.txt`](https://raw.githubusercontent.com/SupperFredo/FNL-TV/main/docs/data/last_dump.txt) |

---

## Comparatif : Édition Ultime vs Édition Light

Les deux éditions sont compilées en **Release AOT** et signées avec la même clé persistante (`debug_keystore.zip`). Il est possible de basculer d'une édition à l'autre sans perdre ses favoris, ses playlists IPTV, ses téléchargements ni ses réglages.

| Caractéristique | Édition Ultime (`FNLTV-latest.apk`) | Édition Light (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids estimé de l'APK** | ~45–55 Mo | ~16–22 Mo |
| **Appareils recommandés** | Smartphones, Pliables, Tablettes, Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box, Android 9 |
| **Direct TV, IPTV M3U/Xtream, Guide EPG, Replay, YouTube** | Oui | Oui |
| **Ciné, Séries, vStream natif, Lecteur Local, Hors ligne** | Oui | Oui |
| **Chromecast Universel (Live, VOD, vStream, Fichiers locaux)** | Oui | Oui |
| **Architecture Zéro Gel GC &amp; Protection TV faible RAM** | Oui | Oui |
| **Traduction &amp; Doublage IA hors ligne (ML Kit + Sherpa-ONNX)** | Oui | Non |

---

## Toutes les fonctionnalités de A à Z

### A — AdBlock · Android TV · Auto-Failover

- **AdBlock intelligent (`AdBlockEngine`)** : bloque les régies publicitaires, trackers et réseaux de pop-unders agressifs tout en préservant les handshakes DRM (`TF1+`, `M6+`, `France.tv`, `Canal+`, `Atresplayer`, `OPTO`, `TVI`) grâce au mode **DRM-Safe**.
- **Navigation Android TV native** : focus haute visibilité (bordure blanche 2,5 dp), auto-focus sur les actions principales (`LIRE`, `OK`), pavé numérique à la télécommande, et option **Actualisation auto Films IPTV &amp; vStream** désactivée par défaut sur TV pour éviter tout lag.
- **Auto-Failover multi-sources** : bascule automatiquement sur la source de secours suivante en cas de flux mort, d'erreur HTTP 403 (`Origin` retiré automatiquement sur Vidzy/CDN) ou de conteneur HLS masqué (`ERROR_CODE_PARSING_CONTAINER_UNSUPPORTED` relancé en `MimeTypes.APPLICATION_M3U8`).

### B — Backup .zip · Bouclier Anti-Faux Clips

- **Sauvegarde &amp; Restauration `.zip` (`BackupRestoreManager`)** : exporte et restaure en un fichier l'ensemble des chaînes personnalisées, favoris, comptes IPTV, clés et préférences (compatible Google Drive).
- **Bouclier anti-faux clips pub / NSFW (double niveau)** :
  - Avant ouverture (`verifyDirectMediaUrl`), tout MP4 inférieur à **20 Mo** ou playlist HLS finie de moins de **3 minutes** est automatiquement rejeté.
  - Dans le lecteur (`ProVodExoPlayer`), toute vidéo distante prête d'une durée comprise entre **1 et 90 secondes** est stoppée net et bascule sur le serveur de secours.

### C — Cache Disque Instantané · Catch-Up TV · Chromecast Universel · Ciné &amp; Séries

- **Cache disque persistant + mise à jour delta** : les catalogues Ciné (`fnltv_cine_web_cache_v1.json`) et vStream (`fnltv_vstream_cache_v1.json`, incluant les années enrichies) s'affichent instantanément au démarrage. Seules les dernières nouveautés (Page 1) sont vérifiées et ajoutées en tête. Un cache mémoire (`previewCache`) rend la réouverture des fiches instantanée.
- **Catch-Up TV &amp; Replays propres** : sépare clairement les **Directs TV** vérifiés quotidiennement et **38 portails Replay officiels** classés par pays (`France`, `Belgique`, `Suisse`, `Portugal`, `Espagne`, `Canada`, `Europe`, `Monde`).
- **Chromecast Universel (`CastManager` + `LocalCastHttpServer`)** :
  - Bouton **Cast** disponible en direct pendant la lecture sur **Live TV**, **IPTV VOD**, **Séries**, **vStream**, **Hors ligne** et **Fichiers Locaux**.
  - Serveur HTTP LAN intégré diffusant les fichiers locaux (`content://`, `file://`) avec support complet **HTTP 206 Partial Content Range** (avance rapide sur TV), relayant les flux vStream protégés avec DNS DoH + `Referer` + `Cookie` + réécriture HLS, et convertissant automatiquement les sous-titres `.srt` en WebVTT.
  - Auto-Cast à la seconde exacte + panneau télécommande intégré (`-30s`, `Play / Pause`, `+30s`, `Arrêter Cast &amp; reprendre ici`).
- **Hub Ciné &amp; Séries unifié** : centralise Films IPTV, Séries IPTV, Nouveautés, vStream, Fichiers locaux, Ma Liste et Hors ligne dans une grille plein écran dédiée aux affiches.

### D — DNS-over-HTTPS (DoH 1.1.1.1) · Doublage &amp; Traduction IA · Dump Diagnostic

- **DNS-over-HTTPS intégré** : contourne les blocages DNS opérateur (Cloudflare `1.1.1.1`, Quad9, Google ou serveur DoH personnalisé) dans le moteur vStream, dans le lecteur `ExoPlayer`, dans le chargeur de jaquettes Coil et dans le Navigateur DoH.
- **Traduction &amp; Doublage IA (`BurraAiEngine`, `LiveVoiceDubber`, `GeminiLiveInterpreter`)** : sous-titres traduits en temps réel, doublage vocal neuronal (Android TTS HD ou Sherpa-ONNX Piper/Kokoro hors ligne sur l'édition Ultime) et support multi-clés Gemini.
- **Dump Diagnostic en 1 clic (`BurraDiagnostics`)** : génère et partage un rapport complet (appareil, RAM, codecs, événements `[vStream]`, `[ProVod]`, `[Download]`, `[Security]`, `[Cast]` et logcat natif).

### E — Enregistrement Direct (REC) · EPG Guide TV · Épisodes &amp; Saisons

- **Enregistrement Direct (REC)** : enregistre une chaîne Live pendant une durée définie et la classe dans **Hors ligne** avec export possible vers le dossier Téléchargements.
- **Guide TV EPG complet** : programmes en cours et à venir, barres de progression, recherche par mots-clés et rappels programmables.
- **Saisons &amp; Épisodes complets** : sélecteur unifié par saisons et épisodes (`E01`, `E02`, `E03`…) avec boutons individuels **Lire** et **Télécharger** pour les séries IPTV et vStream (extraction profonde HTML + AJAX DooPlay + dépliage des pages saisons + secours Cinemeta).

### F — Favoris Synchronisés (Étoile) · Filtres Pro &amp; Recherche Avancée

- **Favoris Étoile unifiés** : icône étoile disponible sur les chaînes TV, les affiches vStream, les fiches résumé, **Ma Liste** et directement dans la barre haute du lecteur vidéo pendant la lecture — synchronisés sur tous les appareils.
- **Barre `Filtres Pro` &amp; Recherche multicritères** :
  - Filtrage par **Année de sortie** (`2026`, `2025`, `2024`, `2020-23`, `2010-19`, `< 2010`) avec normalisation stricte `1920..2027` (empêche les titres futuristes comme *Blade Runner 2049* ou *2099* de fausser les nouveautés).
  - Filtrage par **Note minimale** (`6+`, `7+`, `8+`) avec arrondi propre (`7.6`).
  - **Tri dynamique** (`Défaut`, `Année ↓`, `Note ↓`, `A→Z`).
  - **Bouton `Surprends-moi`** : sélectionne un film ou une série au hasard correspondant aux filtres actifs.
  - Recherche étendue sur le titre, l'année, le genre, la source, le réalisateur et le casting.

### G — Gestionnaire Multi-Sources &amp; Regroupement

- **Regroupement automatique des doublons** : en mode **Multi-Sites FR**, un film disponible sur plusieurs sites (ex. WiFlix, Coflix, Cpasmieux, French-Stream) n'apparaît qu'une seule fois avec un badge `2 sources` / `3 sources`.
- **Sélecteur de source dans la fiche** : permet de basculer d'un site à l'autre en un clic, avec essai automatique des sources regroupées si la première échoue.
- **Correspondance stricte de titre** : en recherche multi-sites de secours, seules les fiches correspondant réellement au titre demandé sont retenues.

### H — Hors Ligne &amp; Téléchargements (HLS + MP4)

- **Téléchargement 1 clic partout (`OfflineReplayManager`)** : fonctionne sur les flux directs IPTV, les séries, les affiches vStream et depuis le lecteur vidéo.
- **Prise en charge complète** : transmission `Referer` + `Origin` + `Cookie`, détection automatique HLS par `Content-Type` / `#EXTM3U`, téléchargement local des clés `AES-128`, rejet des pages HTML expirées.
- **Suivi en temps réel** : notification système Android (`%`, Mo, Mo/s), bandeau flottant global cliquable en bas de l'écran et gestion complète dans **Ciné &gt; Hors ligne** (avec fiche résumé français avant lecture et export vers `Downloads`).

### I — IPTV M3U / Xtream · Interface OLED Monochrome

- **Moteur IPTV complet (`GlobalIptvUniverseEngine`)** : import illimité de comptes Xtream Codes et playlists M3U (Direct TV, Films VOD, Séries avec saisons/épisodes), détection automatique des langues (`FR`, `MULTI`, `VOSTFR`, `PT`, `ES`, `EN`) et gestion des catégories.
- **Design OLED épuré** : fond noir pur OLED, accents rouge racing, icônes vectorielles gris monochrome (`#B4B4C8`) et zéro élément superflu.

### L — Lecteur Local Pro (`SeekableLocalDataSource` O(1))

- **Lecture universelle** : lit les fichiers locaux et clés USB (`MKV`, `MP4`, `AVI`, `TS`, `MP4A-LATM`) avec accès aléatoire O(1) via `ParcelFileDescriptor` + `FileChannel.position()` (avance rapide fluide sans jamais revenir à `00:00`).
- **Durée fiable &amp; contrôles pro** : `ConstantBitrateSeekingAlwaysEnabled`, fenêtre PCR 4 Mo, secours `MediaMetadataRetriever`, `SeekParameters.CLOSEST_SYNC`, sélection pistes audio/sous-titres, vitesse (`0.5x` à `2.0x`), boost audio matériel (`+4/+8/+12 dB`), boucle, minuterie de veille, verrouillage tactile et format d'image (`Adapter` / `Zoom` / `Plein`).
- **Rendu anti-écran noir** : `PlayerView` en mode `TextureView` par défaut avec re-liaison garantie et bascule automatique de surface si aucune image n'est rendue.

### M — Mini-Résumés Français · Mises à jour OTA · Multi-Appareils

- **Résumés 100 % en français** : extraction depuis la fiche source avec rejet strict du spam SEO et des biographies Wikipédia de personnes, complétée par Cinemeta HD, iTunes FR, Wikipédia FR et traduction française automatique (y compris sur les fichiers locaux, les films téléchargés hors ligne et les mini-résumés d'épisodes de séries en 1 appel batch).
- **Mises à jour OTA intégrées (`AppUpdater`)** : détecte les nouvelles releases GitHub et télécharge/installe l'édition correspondante (`Ultime` ou `Light`) directement depuis l'application.

### N — Navigateur DoH Sécurisé · Notifications Système

- **Navigateur DoH intégré (`TvCursorWebBrowser`)** : curseur virtuel pilotable à la télécommande TV, partage des cookies `cf_clearance` avec le moteur vStream, détection automatique des flux vidéo (`.m3u8` / `.mp4`) pour bascule vers le lecteur natif.
- **Notifications Android 13+** : progression en direct des téléchargements hors ligne, notification de fin et d'erreur.

### P — Performance Zéro-Lag · Picture-in-Picture · Proxy LAN

- **Fluidité optimale** : protection spécifique pour les décodeurs TV faible RAM (`OMX.MS.AVC.Decoder`), polling UI cadencé et cache disque persistant.
- **Picture-in-Picture (PiP)** : permet de continuer à regarder un flux en fenêtre flottante sur Android.

### R — Reprise Multi-Appareils · Retour au Résumé

- **Reprendre la lecture** : mémorise la position exacte des films et séries (avec jaquette HD et rattrapage automatique des jaquettes manquantes au démarrage), synchronisée entre appareils et accessible dans **Ciné**, **Nouv. Films** et **vStream**.
- **Retour au résumé &amp; position conservée** : quitter une vidéo ou fermer un lien mort rouvre automatiquement la fiche résumé du film sans jamais remonter en haut de la grille.

### S — Sécurité WebView · Sous-Titres Externes · Sports &amp; Matchs · Synchronisation Cloud

- **Bouclier sécurité WebView &amp; Sniffer** : blocage absolu des téléchargements `.apk` / `.xapk` / `.exe`, blocage des schémas dangereux (`intent://`, `market://`, `tel:`, `file://`), `Google Safe Browsing` actif, `allowFileAccess = false`, blocage des pop-ups et fausses alertes JS (*« Votre téléphone est infecté »*), plus bouton **Nettoyer cache &amp; cookies navigateur** dans Réglages.
- **Sous-titres externes** : chargement de fichiers `.srt`, `.vtt`, `.ass` avec réglage de la taille et de la couleur, et conversion automatique vers Chromecast.
- **Guide Sports &amp; Matchs (`SportsScheduleEngine`)** : programme des rencontres sportives relié aux chaînes disponibles.
- **Synchronisation Cloud GitHub (`GitHubSyncManager`)** : synchronise favoris TV, favoris vStream, ordre des chaînes, sources préférées et progression de lecture via `docs/data/user_sync.json`.

### T — Télécommande &amp; Pavé Numérique · Tesla 15" · Traduction Hors Ligne

- **Zapping numérique** : saisie directe du numéro de chaîne à la télécommande ou via le pavé virtuel.
- **Interface Tesla 15"** : version web dédiée (`docs/tesla.html`) avec Multi-Vue et proxy HLS Cloudflare Worker.

### V — VPN Intégré · vStream Natif Headless

- **VPN rapide (`AutoVpnManager`)** : gestion et bascule rapide par pays directement depuis l'interface.
- **Moteur vStream natif (`KodiPluginEngine`)** :
  - Lit les catalogues sans exécuter de code Python (analyse statique sécurisée des plugins).
  - Découverte dynamique des vraies catégories par site (`Action`, `Comédie`, `Horreur`, `Sci-Fi`, `Thriller`, `Animation`, `Fantastique`, `Policier`, `Documentaires`, `Populaires`, `Box-Office`, `Séries`) + pagination multi-pages.
  - Miroirs automatiques **WiFlix** (`flemmix.mobi` / `flemmix.bio`), **Coflix** (`coflix.red` + AJAX DooPlay + `lecteurvideo`), **Cpasmieux** (recherche POST DLE), **French-Stream** (attributs `data-*`, Vidzy/Fsvid) et client JSON récursif **PurStream**.
  - Extracteur parallèle + décodeur Dean Edwards JS + Sniffer WebView invisible isolé en secours.

### Y — YouTube Sans Pub &amp; Mode TV

- **Client YouTube intégré (`YouTubeAdFreeEngine` + `YouTubeTvScreen`)** : recherche, lecture plein écran, bandes-annonces directes depuis les fiches Ciné et navigation adaptée Android TV.

### Z — Zéro Gel GC (Architecture Haute Fluidité)

- **Snapshots immuables (`DerivedChannelsSnapshot`)** et **ExoPlayer persistant** évitant les allocations massives et les gels d'interface lors du défilement de dizaines de milliers d'entrées IPTV.

---

## Compatibilité par plateforme

| Fonctionnalité | Android Mobile / Pliable | Android TV | iOS PWA | Web / Desktop | Tesla 15" |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Direct TV &amp; IPTV (M3U / Xtream)** | Oui | Oui | Oui | Oui | Oui |
| **Ciné &amp; Séries IPTV (VOD / Séries)** | Oui | Oui | Oui | Oui | Oui |
| **vStream Natif (DoH + Sniffer + Referer)** | Oui | Oui | Non* | Non* | Non* |
| **Fichiers Locaux &amp; Hors ligne** | Oui | Oui | Non | Non | Non |
| **Chromecast Universel / AirPlay** | Cast | Récepteur | AirPlay | Cast | Web |
| **Synchronisation Cloud (Favoris &amp; Reprise)** | Oui | Oui | Oui | Oui | Oui |

*\*Les navigateurs web purs (iOS Safari, Tesla, Desktop) bloquent par politique CORS les requêtes inter-domaines, le contournement DNS DoH applicatif et la réécriture de l'en-tête `Referer` nécessaires aux hébergeurs vStream.*

---

## Architecture technique

| Module | Rôle |
| :--- | :--- |
| `ui/BurraApp.kt` · `ui/BurraViewModel.kt` | Navigation principale, état réactif, synchronisation cloud, lecteur Live et dialogues |
| `ui/CineSeriesScreen.kt` | Hub Ciné, Filtres Pro, grilles vStream/IPTV/Locaux, fiches résumé et sélecteurs d'épisodes |
| `data/KodiPluginEngine.kt` | Moteur vStream natif, DoH `1.1.1.1`, cache disque, regroupement multi-sources, parseur séries et résumés FR |
| `data/GlobalIptvUniverseEngine.kt` | Import Xtream/M3U, détection langues/années sûres et catalogue VOD/Séries IPTV |
| `data/CineSeriesEngine.kt` · `data/LocalMediaEngine.kt` | Catalogue Cinemeta/Addons avec cache disque et gestionnaire de fichiers locaux/USB |
| `player/TripleEnginePlayer.kt` | Lecteur `ProVodExoPlayer`, `SeekableLocalDataSource` O(1), `TextureView` anti-écran noir, bouclier anti-clips |
| `player/TvCursorWebBrowser.kt` · `player/HeadlessStreamSniffer.kt` | Navigateur DoH sécurisé avec curseur TV et sniffer invisible cloisonné |
| `cast/CastManager.kt` · `cast/LocalCastHttpServer.kt` | Diffusion Chromecast Live/VOD/Local avec serveur HTTP LAN `206 Range` et proxy DoH |
| `offline/OfflineReplayManager.kt` | Téléchargements HLS/MP4 avec `Referer`/`Cookie`/AES-128 et notifications système Android |
| `adblock/AdBlockEngine.kt` | Bloqueur de pubs DRM-Safe, blocage `.apk`/`intent://` et anti-fausses alertes JS |

---

## Déploiement autonome depuis mobile

Le projet est conçu pour être compilé et publié sans PC via **GitHub Actions** :

1. Dépose l'archive **`latest.zip`** à la racine du dépôt `SupperFredo/FNL-TV` (sans modifier `.github/workflows/build-apk.yml`).
2. Le workflow **`Build Dual RELEASE APKs`** extrait l'archive, compile les deux APK **Release AOT** signés (`FNLTV-latest.apk` et `FNLTV-light-latest.apk`), met à jour `docs/` (Web, iOS PWA, Tesla 15") et publie automatiquement la release GitHub.
3. Les appareils déjà équipés de FNL TV proposent la mise à jour OTA directement au lancement.
