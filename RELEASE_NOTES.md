## FNL TV v{{VERSION}} — vStream Natif V3 (Vraies Affiches HD + Recherche POST/GET + Extraction VF/VOSTFR avec Referer + Fix DNS) · Catch-Up TV dans Replay · Lecteur Vidéo Local Universel &amp; Résumés FR

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **vStream Natif V3 : mur d'affiches HD direct (sans pages genres), recherche DLE POST+GET &amp; extraction VF/VOSTFR + Referer** | Oui | Oui |
| **Catch-Up TV &amp; More 100 % intégré dans `Replay > Catch-Up TV` (FR, BE, CH, PT, ES, CA, EU + Flux directs)** | Oui | Oui |
| **Lecteur Vidéo Local Universel (`Ciné > Fichiers Locaux` + « Ouvrir avec FNL TV ») + Affiches &amp; Résumés Français Auto** | Oui | Oui |
| **Panneau Réglages Pro dans le lecteur (sous-titres .srt/.vtt + taille/couleur, saut 5–60s, vitesse, boucle, boost +12 dB, veille)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés &amp; Correctifs v{{VERSION}}
- **Refonte complète vStream Natif V3 (« Mieux que Kodi »)** :
  - **Correction du bug DNS DoH corrompu** : les URLs non-DNS (comme `api.tv5monde.com/.../resolve`) sont désormais rejetées et réparées automatiquement vers **Cloudflare `1.1.1.1`**.
  - **Vraies affiches Films &amp; Séries (zéro faux menu Action/Comédie/Drame)** : le scraper filtre `<nav>`/`<footer>`/genres et n'affiche que les vraies affiches HD chargées directement en mur Netflix dans `Ciné > vStream / Kodi`.
  - **Recherche DLE POST + GET &amp; Extraction profonde d'hébergeurs** : support natif de la recherche `POST` (`do=search&amp;subaction=search&amp;story=`) de French-Stream/WiFlix/Wawacity, détection des lecteurs inline (`data-url`, `data-link`, `changeIframe`, `loadVideo`, `onclick`, VF/VOSTFR) et transmission du **`Referer`** exact à `ProVodExoPlayer` et au téléchargeur hors ligne (fini les HTTP 403 sur Uqload/Vidmoly/StreamWish !).
- **Catch-Up TV &amp; More 100 % fonctionnel dans `Replay > Catch-Up TV`** : filtres par pays (`Tous`, `Flux Directs`, `FR`, `BE`, `CH`, `PT`, `ES`, `CA`, `EU`, `Monde`), lecture native des flux `.m3u8`/`.mpd` et nettoyage automatique des anciennes entrées M3U `SylvainCecchetto`.
- **Lecteur Vidéo Local Universel (`Ciné > Fichiers Locaux`)** : fichiers unitaires, dossiers/clés USB (détection auto `.srt`/`.vtt`/`.ass`), scan complet de l'appareil, « Ouvrir avec FNL TV », recherche automatique d'affiches HD &amp; résumés en français (Cinemeta + iTunes FR + Wikipédia FR) + panneau Réglages Pro dans le lecteur.
