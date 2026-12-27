## FNL TV v{{VERSION}} — Ultra-Fluide & Anti-Crash TV 907 Mo RAM (Fix Telemadrid / Aragón · Release AOT · 0 Gel GC) · Pliable & Tesla Pro · Traduction IA Toutes API Gemini

### Quelle édition choisir ?

| Caractéristique | Édition **Ultime Release** (`FNLTV-latest.apk`) | Édition **Light Release** (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | **Release AOT signé** *(3×–5× plus rapide)* | **Release AOT signé** *(ultra-léger TV)* |
| **Poids de l'APK** | **~{{FULL_MB}} Mo** | **~{{LIGHT_MB}} Mo** |
| **Appareils conseillés** | Smartphones, Pliables & TV Sony / Google TV | **TV Hisense 907 Mo / Mi Box** & Android 9 |
| **Fix crash TV Telemadrid & Aragón (`OMX.MS.AVC.Decoder` cap 720p/30fps/4 Mo + scan TDTChannels linéaire + 0 OOM)** | Oui | Oui |
| **Zéro gel GC (`DerivedChannelsSnapshot`, 0 `by lazy`) + `TranslationSettingsDialog` allégé (-8,7 Mo JIT)** | Oui | Oui |
| **Anti-crash WebView (`onRenderProcessGone` + `RENDERER_PRIORITY_BOUND` + H.264 MSE Android 8/9)** | Oui | Oui |
| **Priorité absolue `Défaut ★` + Blocage Web strict + Fast-Fail 404/DNS + `REC Direct` HLS** | Oui | Oui |
| **Web Pliable 2 colonnes (`ios.html`) + Tesla Éditeur/Sources (`tesla.html`) + Traduction IA Toutes API Gemini** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non *(exclus pour RAM & fluidité TV)* |

### Correctifs majeurs v{{VERSION}}
- **Fix crash TV Hisense 907 Mo / Sony BRAVIA sur Telemadrid INT & Aragón TV INT** :
  - Détection automatique TV faible RAM (`<= 1,5 Go`) : plafond `720p / 30 fps / 3,5 Mbps` + tampon strict `4 Mo` (`2,5 s–7,5 s`) + `clearMediaItems()` avant chaque chaîne + secours auto `540p` sur erreur décodeur matériel (`OMX.MS.AVC.Decoder -1010 / -22`).
  - `LiveStreamResolver` anti-OOM : scan linéaire `indexOf` de TDTChannels (zéro regex backtracking sur 3 Mo), cache persistant 45 min, et restriction des miroirs M3U au seul pays de la chaîne (au lieu de 15 pays en RAM).
  - Extraction des packs hors ligne hors de `TranslationSettingsDialog` (supprime le pic JIT de 8,7 Mo et la pause GC de 467 ms sur l'édition Light).
- **Zéro gel GC, WebView Anti-Crash, Priorité `Défaut ★`, Blocage Web Strict, `REC Direct` HLS, Backup TV Autonome & Canal+ Foot**.
- **Pliable (`ios.html` 2 colonnes adaptatives), Tesla 15" (toutes sources + Éditeur `Modifier`) & Traduction IA Web avec toutes les API Gemini (`3.8 Flash`, `3.5 Lite`, `3.1 Lite`, `3.6 Flash`, `4 Hydrogen`, `3 Flash`, `2.5 Lite`, `2.5 Flash`, Scanner API & Testeur)**.
