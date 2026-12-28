## FNL TV v{{VERSION}} (Édition Finale 100 % Native — Étapes 1 + 2 + 3) — LibVLC Natif Freebox RTSP · Catch-Up TV &amp; Freebox Replay sans `(0)` · Directs &amp; Replays vStream Réparés avec Logos HD

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Moteur LibVLC Natif intégré pour les 522 chaînes `rtsp://mafreebox.freebox.fr` (MP2T + MP2/AC3, sans compte)** | Oui | Oui |
| **Replays 100 % Natifs réparés (Catch-Up TV france.tv/TF1+/M6+/ARTE + Freebox Replay avec Logos HD, zéro `(0)`)** | Oui | Oui |
| **Directs TV &amp; Replays TV vStream réparés (flux vérifiés, fin de C8 mort, vrais Logos HD + pilule `Replays TV`)** | Oui | Oui |
| **Résumés Foot FR Sans Pub + Hub Dumps Multi-Appareils + Contrôle Vocal Total (Local + Gemini IA) + Sync sélective** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Synthèse des 3 étapes corrigées dans FNL TV v{{VERSION}}
- **Étape 1 (`mafreebox.freebox.fr` + Logos HD + Sport TV 1–6)** :
  - Intégration de **LibVLC 3.6.5** (`LibVlcRtspPlayer.kt`) : tous les flux `rtsp://` de ta Freebox (MPEG-2 TS + audio `audio/mpeg-L2`) sont décodés nativement en matériel avec auto-bascule UDP → TCP sans app externe ni compte.
  - Résolveur universel **`ChannelLogoResolver`** : vrais logos HD automatiques sur les 522 chaînes Freebox (y compris France 3 Régions, BFM Régions, Sports, Cinéma) et suppression des anciens flux morts (`lcp.akamaized.net`, `publicsenat.akamaized.net`).
  - **Pont auto IPTV** : les fiches `Sport TV 1–6`, `RMC Sport`, `beIN SPORTS`, `Canal+ Foot` et `DAZN` récupèrent automatiquement les flux Live de ton abonnement Xtream/M3U connecté.
- **Étape 2 (Catch-Up TV &amp; Freebox Replay 100 % Natifs sans `(0)`)** :
  - **france.tv (`Cash Investigation`, `Complément d'enquête`…)** : taxonomie complète `/taxonomies/<chaine>_<slug>/contents` + secours HTML `/toutes-les-videos/` + extraction `si_id` / `video_id` / `factory_id`.
  - **TF1+ (`Familles Nombreuses`, `Koh-Lanta`…)** : extraction Next.js App Router RSC + liens `/videos/...-<id>.html` + nettoyage de la requête vStream.
  - **M6+ (`Capital`, `Zone Interdite`…)** : en-tête `x-customer-name: m6web` + recherche multi-services (`6play/m6/w9/6ter/gulli`).
  - **Garantie anti-`(0)` sans pub** : si une API officielle renvoie moins de 6 épisodes, complément automatique par replays officiels FR (`yt_vid://`, hors Shorts) lus dans le lecteur intégré sans pub.
  - **Freebox Replay 100 % natif** : aucune redirection vers une app externe, 6 nouveaux dossiers natifs et vrais logos HD sur chaque carte.
- **Étape 3 (vStream Directs TV &amp; Replays TV 100 % fonctionnels avec Logos HD)** :
  - Suppression du vieux script `freebox.py` mort (qui renvoyait **C8** et des liens cassés sans image), remplacé par un bouquet vérifié en tête + **Free-TV / TDTChannels / M3UPT**, filtrage strict des chaînes mortes et vrais logos HD sur une **plaque TV propre** (sans superposition des icônes).
  - Nouvel onglet **`Replays TV`** directement dans **Ciné → vStream** (à côté de `Directs TV`), connecté aux vraies catégories `DOCS` / `ANIMATION` / `SERIES` découvertes sur tes sites actifs.
