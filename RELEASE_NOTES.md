## FNL TV v{{VERSION}} (Édition Finale Consolidée — Étapes 1 + 2 + 3) — Catch-Up TV Kodi 3 Niveaux · Fix Crash ARTE Direct HLS · 60+ Directs Catch-Up &amp; vStream · Parité Tesla / iOS / Web

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Fix crash ARTE Direct HLS (lecteur Live TV) + Journal crash persistant (`fnltv_last_crash.txt`)** | Oui | Oui |
| **Vrai Catch-Up TV Kodi à 3 niveaux (Chaînes → 65+ Émissions → Épisodes complets sans page web)** | Oui | Oui |
| **60+ Directs Catch-Up (TNT complète FR, BE, CH, PT, ES, EU, Monde) + Directs TV vStream (`freebox.py`)** | Oui | Oui |
| **Filtre IPTV dédié Direct + Guide TV &amp; Matchs Sports 120 FPS (16 chaînes/match) + Recherche Mondiale** | Oui | Oui |
| **Tesla 15" (`tesla.html`), iOS (`ios.html`) &amp; Web (`index.html`) — Xtream VOD/Séries, Filtres Pro &amp; Catch-Up HLS ouverts** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Synthèse des 3 étapes incluses dans v{{VERSION}}
- **Étape 1 (Stabilité, Directs Catch-Up &amp; Directs vStream)** : routage de tous les Directs Catch-Up et vStream vers le lecteur Live TV persistant `TripleEnginePlayer` (fini le crash ARTE Direct HLS), garde `isCurrentMediaItemLive` dans `ProVodExoPlayer`, journal de crash persistant, 60+ Directs Catch-Up (TF1, M6, France 2/3/4/5, TNT complète, BE/CH/PT/ES/EU/Monde) et extraction des **Directs TV vStream (`sites/freebox.py`)** accessibles dans **Ciné → vStream → Directs TV** et **Replay → Catch-Up → Directs vStream**.
- **Étape 2 (Vrai Catch-Up TV Kodi à 3 niveaux + Recherche d'émissions)** : navigation **Chaînes → Émissions → Épisodes complets** sans page web sur **M6+** (*L'Amour est dans le pré*, *Capital*, *Zone Interdite*, *Top Chef*, *Pékin Express*…), **TF1+** (*Familles Nombreuses XXL*, *Koh-Lanta*, *Star Academy*, *Quotidien*…), **france.tv**, **ARTE**, **RMC/BFM**, **Canal+**, **Play RTS/SRF/RSI**, **RTP Play**, **RTVE**, **3Cat** et **ARD**, avec enrichissement parallèle sans DRM via **vStream** et recherche globale d'émissions en 1 clic.
- **Étape 3 (Parité propre Tesla 15", iOS &amp; Web sans boutons morts)** : **Filtres Pro VOD** (Note 7+, Tri Année/Note, *Surprends-moi*) et onglet **`Catch-Up HLS`** (21+ directs HLS ouverts) dans `docs/tesla.html` ; 34+ directs HLS ouverts, chargeur 1-clic de **Directs Publics M3U** et APIs Catch-Up web-compatibles (**Play RTS**, **3Cat**, plus **ARTE HD** et **RTVE** auto-débloqués si le Proxy Cloudflare Worker est configuré) dans `docs/fnl_pro_web.js` pour `ios.html` et `index.html`.
