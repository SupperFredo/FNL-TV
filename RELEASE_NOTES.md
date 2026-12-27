## FNL TV v{{VERSION}} — Compilation 100 % Corrigée · Bandeau Programme Live Transparent · Guide TV Ultra-Complet par Mots-Clés · README Épuré

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Bandeau programme EPG transparent dans le lecteur (OK / Tap, disparaît avec la barre)** | Oui | Oui |
| **Guide TV complet (FR, PT, ES, Sports) + Matching automatique par mots-clés (TF1, M6…)** | Oui | Oui |
| **Fix compilation Release AOT + Anti-Crash TV 907 Mo + Teledeporte / RTP / Aragón / Telemadrid** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs &amp; Nouveautés v{{VERSION}}
- **Correctifs de compilation Kotlin** :
  - Ajout des 4 `Regex` top-level `CM_*_RE` dans `ChannelModels.kt`.
  - Ajout de `import android.view.View` et correction de `buildAutoFillJs()` dans `TripleEnginePlayer.kt`.
  - Ajout de `import androidx.compose.foundation.layout.widthIn` et passage de `offlineState` à `PlayerScreen` dans `BurraApp.kt`.
  - Restauration de `allNativeReplays` / `filteredReplayVideos` sur `BurraUiState` et correction de `return@updateAndAutoSync` dans `BurraViewModel.kt`.
- **Bandeau Live EPG transparent dans le lecteur** : s'affiche uniquement avec la barre horizontale (appui sur OK ou toucher écran) pour montrer en un coup d'œil le programme en cours (`EN COURS`, horaire, barre de progression, court résumé) et `À suivre`, puis disparaît automatiquement avec la barre.
- **Guide TV ultra-complet par mots-clés (`CatalogRepository.kt` + `BurraViewModel.kt`)** : ajout des grilles XMLTV complètes FR (TNT + Canal+ + beIN + RMC Sport + Eurosport), PT (MEO + Sport TV 1–6), ES (TDT + Sports) et CH/BE/DE (parsing séquentiel 8 Ko anti-OOM), avec détection automatique par mots-clés (`TF1`, `M6`, `W9`, `Canal+ Foot`, `beIN`, `Sport TV`, `RTP`, `SIC`, `TVI`, `La 1`, `Teledeporte`…).
- **README.md modernisé** : suppression complète de tous les anciens emojis pour une présentation sobre et moderne.
