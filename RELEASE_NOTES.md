## FNL TV v{{VERSION}} — Guide TV &amp; Matchs Sports Ultra-Compacts (Mobile · Android TV · Web) · Son Activé Par Défaut (Replay · Résumés Sport · BurraTube)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Matchs Sports &amp; Guide TV (`En cours` / `Ce soir 20h+` / `Demain`) ultra-compacts + liens chaînes mini (Mobile, Android TV 2–3 col. &amp; Web)** | Oui | Oui |
| **Son activé par défaut partout (Replay, Résumés Sport, BurraTube, Web/iOS/Tesla — zéro vidéo muette)** | Oui | Oui |
| **Fix 100 % vidéos bloquées (`MergingMediaSource` + `BurraTubeDirectWatchPlayer`) · Résumés Sport (Foot/NHL/F1/NBA/MMA) · Actualisation Auto &amp; Cache individuels** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **Matchs Sports &amp; liens chaînes ultra-compacts (`CineSeriesScreen.kt`, `BurraApp.kt`, `docs/fnl_pro_web.js`, `docs/ios.html`, `docs/tesla.html`) :**
  - **Boutons chaînes beaucoup plus petits** (`9.2 sp`, `6 dp × 3 dp`, noms nettoyés sans tags `|PT|`/`UHD 4K`/`FHD` redondants) : **3 à 4 liens chaînes visibles sur une seule ligne**, avec bordure blanche de focus D-Pad sur Android TV.
  - **Grille adaptative multi-colonnes :** 5–6 matchs visibles sur Mobile, **2 à 3 colonnes côte à côte sur Android TV, Pliables et Web**.
- **Guide TV (`En cours`, `Ce soir 20h+`, `Demain`) ultra-compact (`BurraApp.kt`) :**
  - Passage en **`LazyVerticalGrid`** adaptatif (6–8 chaînes visibles d'un coup sur Mobile, **10–15 chaînes côte à côte sur Android TV**) : logos affinés, prochain programme + bouton discret **`+N`** (déplier le programme complet) et **`Rappel`** regroupés sur une seule ligne compacte.
- **Son activé par défaut partout dans Replay, Résumés Sport &amp; BurraTube (`YouTubeAdFreeEngine.kt`, `YouTubeTvScreen.kt`, `TripleEnginePlayer.kt`, `docs/`) :**
  - Pré-initialisation `yt-player-volume = 100 % / unmuted` à `t = 0 ms`, réactivation automatique du son au démarrage de chaque vidéo et après chaque pub sautée, clic automatique sur les bandeaux *« Réactiver le son / Unmute »* de YouTube Mobile/TV, `volume = 1f` forcé dans `ProVodExoPlayer`, `setVolume(100)` dans `NativeYouTubeLivePlayer` et `mute=0` sur Web / iOS / Tesla.
