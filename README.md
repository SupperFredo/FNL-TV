<p align="center">
  <img src="docs/icon.svg" width="112" alt="Logo FNL TV" />
</p>

<h1 align="center">FNL TV v3.3.2 — IPTV Monde · Guide TV Complet · Ciné &amp; Séries · Enregistrement Direct · Sports · IA</h1>

<p align="center">
  <strong>Android TV (Sony · Hisense · Mi Box · Google TV) · Smartphone &amp; Pliable Android · iPhone &amp; iPad (PWA · AirPlay · PiP) · Web · Tesla 15"</strong><br/>
  Interface OLED sans cadres · Icônes vectorielles gris monochrome (#B4B4C8) · Compilation Release AOT ultra-fluide · Multi-liens Défaut ★ · Guide EPG intelligent par mots-clés · Backup .zip Google Drive · Traduction IA
</p>

---

## Téléchargements directs (`SupperFredo/FNL-TV`)

| Plateforme / Usage | Lien permanent |
| :--- | :--- |
| **APK Édition Ultime (Release AOT + Packs IA hors ligne)** | [`FNLTV-latest.apk`](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-latest.apk) |
| **APK Édition Light (Release AOT ultra-léger · TV 907 Mo / Hisense / Mi Box)** | [`FNLTV-light-latest.apk`](https://github.com/SupperFredo/FNL-TV/releases/latest/download/FNLTV-light-latest.apk) |
| **iPhone, iPad &amp; Pliable (Web PWA 2 colonnes · AirPlay · Cast · PiP)** | [**Ouvrir FNL TV Mobile / iOS**](https://SupperFredo.github.io/FNL-TV/ios.html) |
| **FNL TV Web / Desktop** | [**Ouvrir FNL TV Web**](https://SupperFredo.github.io/FNL-TV/) |
| **Mode Tesla 15" (Multi-Vue · Éditeur · Traduction IA)** | [`tesla.html`](https://SupperFredo.github.io/FNL-TV/tesla.html) |
| **Tesla Plein Écran (Mode Theater)** | `https://www.youtube.com/redirect?q=https://SupperFredo.github.io/FNL-TV/tesla.html` |
| **Playlist M3U8 Universelle (TiviMate, Kodi, VLC)** | [`fnltv.m3u`](https://SupperFredo.github.io/FNL-TV/fnltv.m3u) |
| **Proxy HLS Cloudflare Worker (CORS / HTTP Web &amp; Tesla)** | [`docs/cloudflare_hls_proxy.js`](docs/cloudflare_hls_proxy.js) |
| **Sync Cloud (chaînes perso, ordre, favoris &amp; liens par défaut)** | [`docs/data/user_sync.json`](https://raw.githubusercontent.com/SupperFredo/FNL-TV/main/docs/data/user_sync.json) |
| **Dernier Dump Diagnostic TV** | [`docs/data/last_dump.txt`](https://raw.githubusercontent.com/SupperFredo/FNL-TV/main/docs/data/last_dump.txt) |

---

## Comparatif : Édition Ultime vs Édition Light

Les deux éditions sont compilées en **Release AOT** et signées avec la **même clé persistante (`debug_keystore.zip`)** : tu peux passer d'une édition à l'autre sans perdre tes favoris, ton placement, tes playlists M3U/Xtream ni tes réglages. La mise à jour OTA dans l'application reste automatiquement sur l'édition installée.

| Fonctionnalité | Édition Ultime (`FNLTV-latest.apk`) | Édition Light (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Poids APK (ARM32 + ARM64 compressé)** | ~45–55 Mo | ~16–22 Mo |
| **Appareils recommandés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Architecture Zéro Gel GC (`DerivedChannelsSnapshot`) &amp; ExoPlayer unique persistant** | Oui | Oui |
| **Protection TV faible RAM (`OMX.MS.AVC.Decoder` 720p/30fps/4 Mo + WebView anti-crash)** | Oui | Oui |
| **Guide TV complet (FR, PT, ES, Sports) + Matching EPG auto par mots-clés + Bandeau transparent Live** | Oui | Oui |
| **Matchs Sports en Direct (auto-refresh 30 s) : LDC, Europa, Top 6 Championnats &amp; NHL** | Oui | Oui |
| **Favoris ★ en #1 + Mode Organiser (Mobile 2 touches · Android TV 1 focus · Web)** | Oui | Oui |
| **Multi-liens non destructifs (`extra_streams`) + Source `Défaut ★` + Blocage Web strict** | Oui | Oui |
| **Enregistrement Direct HLS (`REC Direct` → Replay Hors ligne) + Export `Download/FNL-TV`** | Oui | Oui |
| **Onglet Ciné &amp; Séries (Addons Stremio + Renvoi direct Netflix, Disney+, Prime, TF1+, M6+…)** | Oui | Oui |
| **Backup &amp; Restauration `.zip` (Placement &amp; Complet) vers Google Drive &amp; Local TV** | Oui | Oui |
| **Traduction IA Gemini (Android + Web/iOS/Tesla — toutes les API Gemini + Anti-429)** | Oui | Oui |
| **Packs IA hors ligne embarqués (ML Kit + Piper/Kokoro + Whisper ASR)** | Oui | Non |

---

## Sommaire

1. [Guide TV Complet, Matching par Mots-Clés &amp; Bandeau Live Transparent](#1-guide-tv-complet-matching-par-mots-clés--bandeau-live-transparent)
2. [Performances Android TV (Release AOT · Zéro Gel GC · Anti-Crash)](#2-performances-android-tv-release-aot--zéro-gel-gc--anti-crash)
3. [Favoris ★, Mode Organiser, Multi-Liens &amp; Défaut ★](#3-favoris--mode-organiser-multi-liens--défaut-)
4. [Enregistrement Direct (DVR HLS) &amp; Onglet Ciné / Séries](#4-enregistrement-direct-dvr-hls--onglet-ciné--séries)
5. [Backup .zip Multi-Appareils (Google Drive &amp; TV Autonome)](#5-backup-zip-multi-appareils-google-drive--tv-autonome)
6. [Web App Pliable, iPhone / iPad, Tesla 15" &amp; Traduction IA Web](#6-web-app-pliable-iphone--ipad-tesla-15--traduction-ia-web)
7. [Commandes Télécommande Android TV &amp; Déploiement Automatique](#7-commandes-télécommande-android-tv--déploiement-automatique)

---

## 1. Guide TV Complet, Matching par Mots-Clés &amp; Bandeau Live Transparent

- **Sources XMLTV complètes (FR · PT · ES · Sports · Europe)** : agrégation séquentielle à faible mémoire (tampon 8 Ko, parseur entier zéro-allocation) couvrant la TNT française complète, Canal+, Canal+ Foot, beIN SPORTS, RMC Sport, Eurosport, L'Équipe, toutes les chaînes espagnoles (La 1, La 2, 24h, Teledeporte, régionales), portugaises (RTP 1/2/3/INT/Açores/Madeira, SIC, TVI, CNN PT, CMTV, Porto Canal, Canal 11, Sport TV 1–6) et européennes (RTS, RTBF, RTL Club, ZDF, ARD).
- **Détection automatique par mots-clés (`epgCanonicalKeyword`)** : associe automatiquement le programme à n'importe quelle chaîne (`TF1`, `M6`, `W9`, `beIN SPORTS 1`, `Sport TV 1`, `Canal+ Foot`…), y compris les chaînes ajoutées via M3U / Xtream ou renommées.
- **Bandeau programme transparent en direct** : appuie sur **OK** (TV) ou touche l'écran (mobile) pour afficher sur un fond transparent léger le programme en cours (`EN COURS`, horaire, barre de progression, court résumé) et le programme suivant (`À suivre`). Il disparaît automatiquement avec la barre horizontale.
- **Guide → Matchs Sports** : calendrier en direct auto-rafraîchi toutes les **30 secondes** (Ligue des Champions, Europa League, Conference League, Ligue 1, LaLiga, Premier League, Serie A, Bundesliga, Liga Portugal et NHL) avec renvoi 1-clic vers les chaînes fonctionnelles et Rappel Auto-Zap.

---

## 2. Performances Android TV (Release AOT · Zéro Gel GC · Anti-Crash)

- **Zéro gel Garbage Collector** : toutes les listes dérivées sont pré-calculées dans un **`DerivedChannelsSnapshot`** immuable (aucun `by lazy` dans l'état UI), avec cache disque 4 h sur `Dispatchers.Default` et `android:largeHeap="true"`.
- **Options confort lecteur dans Réglages** : gestes tactiles Luminosité & Volume **désactivés par défaut** (activables en 1 clic sur mobile), **Boost Audio matériel** (`Normal`, `+4 dB`, `+8 dB`), **durée d'affichage OSD réglable** (`5s` à `20s`), **horloge permanente discrète** (désactivée par défaut) et mémorisation automatique du format d'image.
- **Zapping instantané (`ExoPlayer` unique persistant)** : le lecteur réutilise une seule instance d'`ExoPlayer` + `LiveAudioTapProcessor` (`DefaultLoadControl` Live TV 500 ms démarrage / 12 s max, et mode TV faible RAM ≤ 1,5 Go plafonné à 720p / 30 fps / 4 Mo avec secours auto 540p sur erreur décodeur matériel `OMX.MS.AVC.Decoder`).
- **WebView &amp; YouTube anti-crash** : `RENDERER_PRIORITY_BOUND`, gestion `onRenderProcessGone` (détachement propre + carte de relance contour blanc 2 dp) et garde MSE H.264 bloquant `vp9`/`av01`/`webm` sur Android TV API ≤ 28.
- **Zapping par chiffres 0–9 (télécommande &amp; pavé 123)** : `StateFlow<TypedDigitsState>` isolé jusqu'à 4 chiffres (`1–9999`), auto-zap 1 800 ms, overlay flottant `zIndex(50f)` sans recomposition du lecteur.

---

## 3. Favoris ★, Mode Organiser, Multi-Liens &amp; Défaut ★

- **Ordre automatique strict** : **1. Favoris ★** (étoile grise uniforme `#B4B4C8`, librement réorganisables entre eux) → **2. France (ordre TNT, M6 et W9 strictement séparées)** → **3. Portugal** → **4. Espagne** → **5. Sports étrangers** → **6. FAST TV &amp; Monde**.
- **Mode Organiser** :
  - *Android TV :* 1 seul focus propre par carte (`OK` saisir → `◀ ▶ ▲ ▼` déplacer avec auto-scroll → `OK` poser · Rouge `#1` · Jaune Modifier · Retour quitter).
  - *Smartphone / Pliable :* 4 boutons égaux (`◀`, `▶`, `#1`, Modifier) + déplacement rapide en 2 touches.
- **Multi-liens non destructifs &amp; Blocage Web strict** : ajoute plusieurs flux (`.m3u8`, `.mpd`, YouTube) via **`+ Lien`** sans écraser les flux automatiques, épingle ton meilleur lien en **`Défaut ★`** (#1 absolu avec +10 s de grâce), bascule entre **Flux Auto (`15s/20s/30s/45s`)** et **Flux Manuel**, et bloque par défaut l'ouverture intempestive des pages Web.

---

## 4. Enregistrement Direct (DVR HLS) &amp; Onglet Ciné / Séries

- **REC Direct (`OfflineReplayManager`)** : clique sur **`REC`** dans le lecteur HLS pour enregistrer les segments `.ts` en direct dans `local.m3u8` (avec pastille rouge `● REC mm:ss · X Mo`), puis relis hors ligne ou exporte vers `Download/FNL-TV`.
- **Moteur Natif Plugins Kodi, vStream (45+ hébergeurs), DNS-over-HTTPS &amp; Pont JSON-RPC optionnel** : installation 1-clic de vStream ou tout plugin `.zip`/GitHub/Python, résolution native de 45 hébergeurs vidéo, déblocage FAI par DNS-over-HTTPS (1.1.1.1, 8.8.8.8, AdGuard, Quad9) et pont JSON-RPC optionnel.
- **Reprise multi-appareils façon Netflix (`watch_progress`) &amp; Lecteur VOD Pro** : reprends tes films/séries IPTV, vStream ou Replays exactement là où tu les as laissés entre ta TV, ton téléphone, iOS/Web et Tesla, avec barre de progression, `-10s/+10s`, pistes Audio VF/VO, Sous-titres, vitesse `0.75x–2.0x` et Boost Audio.
- **Onglet Chaînes à gauche dans le lecteur (Android TV &amp; Mobile)** : navigation D-Pad isolée sans bug, focus blanc 2,5 dp, recherche, filtres (Tout, Favoris, Récents, FR, PT, ES, Sports, FAST, Perso) et programme EPG en direct.
- **Traduction IA Multi-Clés API Gemini + Session Gemini Pro Web** : colle plusieurs clés API (1 par ligne) ou une clé facturée Tier-1 pour multiplier les quotas Live, ou ouvre directement ta session Web Gemini Pro.
- **Onglet Ciné &amp; Séries** : catalogues HD, saisons/épisodes, gestionnaire d'addons Stremio (`manifest.json`), fusion de tes VOD IPTV, plateformes gratuites FR et **renvoi direct vers les applications officielles installées** (Netflix, Disney+, Prime Video, Canal+, Max, Apple TV+, TF1+, M6+, ARTE, France.tv…).

---

## 5. Backup `.zip` Multi-Appareils (Google Drive &amp; TV Autonome)

Dans **Réglages → Backup .zip Autonome &amp; Google Drive** :
- **Backup Placement (`.zip`)** : ordre des chaînes, favoris ★, chaînes perso, `extra_streams`, `preferred_sources`, overrides et playlists M3U.
- **Backup Complet (`.zip`)** : tout le placement + clé Gemini, comptes diffuseurs, VPN, AdBlock, Sync GitHub et réglages.
- Export vers **Google Drive**, **Téléchargements** ou sauvegarde locale directe **`FNLTV_Backups`** (restaurable en 1 clic au D-Pad sur Android TV même sans sélecteur de fichiers), plus boutons **Lire GitHub** / **Pousser GitHub**.

---

## 6. Web App Pliable, iPhone / iPad, Tesla 15" &amp; Traduction IA Web

- **Pliable &amp; iPad (`docs/ios.html`)** : disposition **2 colonnes adaptative** dès 680 px (lecteur fixe à gauche + grille de chaînes défilable à droite), mode Organiser, `+ Lien`, `Défaut ★`, Chromecast, AirPlay, PiP, raccourci `.mobileconfig` iOS et Export/Import Backup JSON.
- **Tesla 15" (`docs/tesla.html`)** : barre de sources défilable (`Source 1`, `Source 2`…), **`Recharger`**, **`Défaut ★`**, **`+ Lien`**, éditeur **`Modifier`** sur chaque chaîne et Multi-Vue 2 écrans.
- **Traduction IA Web (`docs/fnl_ai_web.js`)** : panneau unifié avec **toutes les API Gemini** (`Auto Anti-429`, `3.8 Flash`, `3.5 Lite`, `3.1 Lite`, `3.6 Flash`, `4 Hydrogen`, `3 Flash`, `2.5 Lite`, `2.5 Flash`), Scanner API, Testeur, Mode Éco Sous-titres, Doublage Vocal Web gratuit + Ducking et Proxy HLS Cloudflare Worker (`docs/cloudflare_hls_proxy.js`).

---

## 7. Commandes Télécommande Android TV &amp; Déploiement Automatique

- **Manuel intégré (`Manuel`, icône livre dans la barre haute)** : 5 onglets navigables au D-Pad détaillant toutes les commandes (Rouge Favoris / `#1`, Verte Pays / Source suivante, Jaune Sports / Trad IA / Modifier, Bleue YouTube / Format, Retour 2 étapes, `P+/P-`, pavé `0–9`).
- **Pipeline GitHub Actions autonome** : chaque dépôt de `latest.zip` à la racine de `SupperFredo/FNL-TV` rafraîchit le catalogue + le calendrier sports, met à jour `README.md` et `docs/`, compile les deux APK **Release AOT** signés et les publie sur GitHub Releases.
