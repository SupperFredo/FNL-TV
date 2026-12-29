## FNL TV v{{VERSION}} — Pilule « Tous les directs (N) » Sans Mélange IPTV · Hiérarchie Stricte (Nationales en Haut, Régionales &amp; Plages en Bas) · Direct TF1+ / M6+ / France.tv Anti-Pub

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Pilule « Tous les directs (N) » à droite de Pays (séparée de l'IPTV &amp; FAST)** | Oui | Oui |
| **Classement strict : Chaînes Nationales en haut · Régionales (France 3 Lorraine/Alsace, BFM Régions, ES/PT) &amp; Plages/Webcams en bas** | Oui | Oui |
| **TF1+ / M6+ / France.tv Web : redirection directe vers `/direct` + bloqueur de pubs VAST/SSAI compatible Widevine** | Oui | Oui |
| **Guide TV &amp; Matchs Sports ultra-compacts · Son ON par défaut · Résumés Sport (Foot/NHL/F1/NBA/MMA) · BurraTube v7.0.2** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **Bouton « Tous les directs (N) » à droite de Pays (`BurraApp.kt`, `BurraViewModel.kt`) :**
  - Placé juste à droite de **`Pays`** et sélectionné par défaut au démarrage : affiche le compteur exact et **uniquement les chaînes TV Direct** sans les mélanger avec les milliers de chaînes IPTV M3U/Xtream ou FAST (qui restent accessibles en 1 clic via leurs pilules dédiées).
- **Classement strict Nationales en haut / Régionales &amp; Plages en bas (`ChannelHierarchy.kt`, `BurraViewModel.kt`, `priority_channels.json`, `fnltv_fallback.json`) :**
  - **En haut uniquement des chaînes nationales** (TNT FR 1–27, nationales Espagne La 1/La 2/Antena 3/Cuatro/Telecinco/laSexta/24h/TDP, nationales Portugal RTP 1/2/3/SIC/TVI/CNN PT et grandes chaînes Sport).
  - **En bas toutes les chaînes régionales &amp; locales** de chaque pays (`France 3 Lorraine`, `France 3 Alsace`, `BFM Lyon/Alsace/Paris`, `TV Mulhouse`, `Extremadura TV`, `TV Galicia`, `Andalucía TV`, `Telemadrid`, `Aragón TV`, `TV3`, `ETB`, `RTP Açores/Madeira`, `Porto Canal`…).
  - **Tout en bas tous les flux de plages &amp; webcams** (`Plage`, `Playa`, `Praia`, `Beach`, `Webcam`, `Live Cam`, `Surf Cam`…).
- **TF1+ / M6+ / France.tv Web : accès direct à la chaîne + bloqueur de pubs (`AdBlockEngine.kt`, `TripleEnginePlayer.kt`, `TvCursorWebBrowser.kt`, `ChannelHierarchy.kt`) :**
  - Résolution garantie de l'URL `/direct` exacte pour TF1, TMC, TFX, TF1 Séries Films, LCI, M6, W9, 6ter, Gulli, France 2/3/4/5/info et ARTE.
  - **Anti-retour accueil :** si le site TF1+ / M6+ / France.tv tente de renvoyer vers la page d'accueil `/` après connexion ou validation des cookies, FNL TV redirige automatiquement vers la page `/direct` de la chaîne choisie et lance la lecture.
  - **Bloqueur de pubs 2 couches compatible Widevine :** intercepte les requêtes VAST/VMAP/FreeWheel/IMA/SmartAdServer avec une réponse HTTP 200 `<VAST version="3.0"/>` (zéro roue infinie), saute/accélère les pubs SSAI résiduelles, rétablit le son à 100 % sur le direct et masque les bannières cookies &amp; upsell Premium.
