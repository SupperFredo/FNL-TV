## FNL TV v{{VERSION}} — Fix Dates de Sortie IPTV (Fini 2099/2049) · Moteur de Recherche &amp; Filtres Pro (Année, Note, Tri, Surprends-moi) · Mini-Résumés Français sur les Épisodes de Séries

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Fix dates de sortie IPTV &amp; vStream (`1920..2027` : `Blade Runner 2049 (2017)` affiche bien `2017`)** | Oui | Oui |
| **Barre Filtres Pro (Année de sortie, Note minimale, Tri Année/Note/A-Z, bouton « Surprends-moi »)** | Oui | Oui |
| **Mini-résumés en français sur chaque épisode de série + Cache instantané des fiches &amp; grilles vStream** | Oui | Oui |
| **Notes propres (`7.6` au lieu de `7.559`) + Bouclier anti-clips pub/NSFW 8s + Chromecast Universel** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés &amp; Correctifs v{{VERSION}}
- **Correction des années de sortie IPTV &amp; vStream (`GlobalIptvUniverseEngine.kt`, `CineSeriesScreen.kt`)** : `extractSafeReleaseYear` et `sanitizeDisplayYear` n'extraient plus que les vraies années de sortie (`1920..2027`, priorité aux parenthèses `(2017)` / `[2024]`). Les titres futuristes (*Blade Runner 2049*, *2099*, *2073*, *2067*, *LX 2048*, *2046*) ne faussent plus **Nouv. Films** ni **Nouv. Séries**.
- **Moteur de recherche &amp; Filtres Pro (`CineSeriesScreen.kt`)** : nouvelle barre **`Filtres Pro`** compatible Mobile et Android TV permettant de filtrer par **Année de sortie** (`2026`, `2025`, `2024`, `2020-23`, `2010-19`, `< 2010`), **Note minimale** (`6+`, `7+`, `8+`), **Tri** (`Année ↓`, `Note ↓`, `A→Z`), plus un bouton **`Surprends-moi`** (pioche un bon film au hasard dans tes filtres) et la recherche sur titre, année, genre, acteur et réalisateur.
- **Mini-résumés en français sur les épisodes de séries (`KodiPluginEngine.kt`)** : enrichissement automatique des épisodes vStream avec leurs vrais titres et mini-résumés traduits en français en un seul appel batch rapide, et mise en cache instantanée des fiches (`previewCache`) en plus du cache disque des grilles.
- **Interface affinée** : arrondi propre des notes (`7.6` au lieu de `7.559`) et catégories parfaitement calées.
