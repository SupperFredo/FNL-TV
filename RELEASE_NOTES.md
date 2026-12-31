## FNL TV v{{VERSION}} (Étape 2) — Fix Liens vStream Cassés (Coflix · French-stream · Cpasmieux · Double `http://https://`) · Démarrage Chaînes Accéléré · Cumul Complet Étape 1

### Correctifs Étape 2 (`v{{VERSION}}` — cumule toute la v5.9.3)
- **Réparation du moteur de liens vStream (`KodiPluginEngine.kt`) :**
  - **Nettoyage automatique des doubles protocoles** (`http://https://...`, `https://http://...`) dans `resolveRelativeUrl`, `normHtml` et `isNonPlayerExternalUrl`.
  - **Filtrage strict des fausses URLs** qui faisaient perdre du temps au parseur (`favicon-96x96.png`, `.png`/`.jpg`/`.css`/`.js`, pages catégories `?orden=za` sur Coflix, domaines non vidéo).
  - **Correction de la recherche Cpasmieux (`showMovies...`) :** lorsqu'un site vStream renvoie un nom de fonction Python (`showMovies` / `showSeries`) au lieu d'un chemin de recherche, bascule proprement vers `?s=`.
- **Accélération du chargement des chaînes (`TripleEnginePlayer.kt`, `LiveStreamResolver.kt`) :**
  - Réduction des délais de connexion/lecture réseau (`4 s` / `8 s` sur ExoPlayer, `4 s` / `6 s` sur `LiveStreamResolver`) avec `retryOnConnectionFailure(true)` pour démarrer plus vite et basculer plus tôt sur un lien de secours en cas de serveur lent.
- **Cumul Étape 1 (`v5.9.3`) :** volume physique HP téléphone corrigé (règle le son média de l'app et non les appels), icône Bluetooth rouge épinglée (jamais coupée), buffer `ProVodExoPlayer` anti-microcoupures (`10 Mo` TV 907 Mo / `28 Mo` mobile) et fix WebView vStream Android TV (`isDisposed`, couche logicielle TV 1×1, `onRenderProcessGone`).
