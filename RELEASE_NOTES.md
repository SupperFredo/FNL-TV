## FNL TV v{{VERSION}} — Année sur Tous les Films &amp; Séries vStream (Comme IPTV) · Résolveur Miroirs Auto WiFlix (`flemmix.mobi`/`bio`) &amp; PurStream (`purstream.py` Live) · Fix Écran Noir Navigateur DoH

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Année affichée sous chaque affiche vStream (`2026 · Coflix · Cpasmieux`, identique aux cartes IPTV)** | Oui | Oui |
| **Résolveur auto WiFlix (`wiflix-nouvelle-adresse.site` + `flemmix.mobi` + `flemmix.bio`) &amp; Fix écran noir Navigateur DoH** | Oui | Oui |
| **Client PurStream dynamique (`purstream.py` officiel + `purstream.wiki` / `purstream.now`)** | Oui | Oui |
| **Box-Office sans séries + Étoile Favori pendant la lecture + Séries vStream avec Saisons/Épisodes** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs &amp; Nouveautés v{{VERSION}}
- **Année affichée sur chaque film &amp; série vStream (`2026 · Coflix`)** : extraction directe depuis le HTML des cartes et le JSON PurStream, complétée sans aucun ralentissement en arrière-plan par Cinemeta HD pour les sites qui omettent l'année sur leurs vignettes — affichage identique à l'IPTV sur la grille vStream, dans *★ Favoris* et dans *Ma Liste*.
- **Déblocage WiFlix (`flemmix.mobi` / `flemmix.bio`) &amp; Fix écran noir dans Navigateur DoH** :
  - `resolveWiFlixCandidateSites` interroge la page officielle `site_info` (`wiflix-nouvelle-adresse.site`) et teste automatiquement les miroirs actifs **`www.flemmix.mobi`** et **`flemmix.bio`** au lieu de rester bloqué sur l'ancien domaine `flemmix.channel`.
  - Dans `TvCursorWebBrowser`, le bloqueur de pubs ne remplace plus jamais la page principale par un document vide (fini l'écran noir après un clic sur une fausse pop-up WiFlix).
- **Client PurStream auto-adaptatif (`fetchLivePurStreamPyEndpoints`)** : lecture en direct des routes `URL_API` du fichier officiel `purstream.py` sur le dépôt Kodi-vStream + suivi automatique du lien *Accédez à Purstream* depuis `purstream.now` / `purstream.wiki`.
