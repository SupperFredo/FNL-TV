## FNL TV v{{VERSION}} (Étape 2) — Anti-Disparition 14 Jours (RMC Sport 1 / StreamTest) · Résumés Sport 48h en 1er (Android, TV, Web, iOS &amp; Tesla) · Allègement Android TV 907 Mo

### Nouveautés Étape 2 (`v{{VERSION}}` — cumule toute la v5.9.0)
- **Anti-disparition des chaînes pendant 14 jours (`GlobalIptvUniverseEngine.kt`, `core/build_catalog.py`, `docs/fnl_sync.js`) :**
  - Nouveau **cache disque persistant 14 jours (`fnltv_streamtest_cache_v1.json`)** côté app Android/TV, **fusion 14 jours** dans `core/build_catalog.py` (`streamtest_live.json`) et cache 14 jours (`BurraStore.CommunityCache14d`) côté Web/iOS/Tesla.
  - Les chaînes communautaires qui fonctionnaient (comme **`RMC Sport 1 France`**) ne disparaissent plus dès la rotation suivante de `streamtest.in/logs` et alimentent aussi automatiquement le pont de secours des chaînes **Sports** (`RMC Sport 1`, `beIN SPORTS 1`, `Canal+ Foot`, `Sport TV 1`).
- **Résumés Sport : 48h en 1er partout (`FootHighlightsEngine.kt`, `FootHighlightsScreen.kt`, `docs/fnl_sync.js`, `docs/index.html`, `docs/ios.html`, `docs/tesla.html`) :**
  - **Recherche YouTube 24h–48h (`sp=EgIIAg%3D%3D`) en priorité absolue** (puis complément Semaine uniquement si moins de 4 résultats), tri strict du plus récent au plus ancien.
  - **Filtre `48h` activé par défaut** (au lieu de `14 jours`) avec compteurs en direct sur chaque pilule (`48h (X)`, `7j (Y)`, `14j (Z)`, `30j (W)`) et bouton 1-clic pour élargir si un sport n'a pas joué dans les 48h.
  - **Parité complète sur les Web Apps :** nouvel onglet/mode **Résumés Sport (`48h` en 1er · `Foot · NHL · F1 · NBA · MMA` + bouton `Actualiser`)** sur **`index.html`**, **`ios.html`** et **`tesla.html`**, sans crash (`try/catch` + quota `localStorage` borné) et sans lag (max 3 requêtes simultanées).
- **Allègement Android TV 907 Mo (`BurraApp.kt`) :**
  - Découpage modulaire de `HomeScreen` (`HomeFilterSubBars`) et `SettingsAndSyncDialog` (`SettingsUpdateCard`, `SettingsRefreshScheduleCard`) pour réduire les pics mémoire du compilateur JIT ART sur TV Android 11 faible RAM (Hisense 907 Mo).
- **Cumul Étape 1 (`v5.9.0`) :** zapping & démarrage chaînes 5×–10× plus rapides (O(1) `recentIds`, pont IPTV mis en cache, ouverture directe 0 ms, buffer ExoPlayer `250 ms`), zéro crash OOM/Regex dans Replay & Résumés Sport (`Semaphore(3)`, `ConcurrentHashMap`, parseur linéaire `indexOf`) et Sortie Audio HP / Bluetooth façon BurraTube partout.
