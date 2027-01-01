## FNL TV v{{VERSION}} — Mini-Étiquettes « Déjà vu ✓ » &amp; « En cours · XX% » (IPTV · vStream · Séries/Épisodes · Hors Ligne · Local) · Synchro Appareils Liés &amp; Autonomie Non Liés

### Nouveautés v{{VERSION}}
- **Mini-étiquettes unifiées sur toutes les affiches &amp; épisodes (`WatchStatusHelper.kt`, `CineSeriesScreen.kt`, `BurraApp.kt`) :**
  - **`Déjà vu ✓` (pastille verte)** : s'affiche automatiquement dès **90 %** de visionnage (ou via le bouton manuel **Marquer vu / Déjà vu**) sur les affiches **IPTV**, **vStream**, **Ma Liste**, **Hors ligne** et **Locaux**.
  - **`En cours · XX%` (pastille ambre + fine barre rouge)** : indique immédiatement l'avancement d'un film ou le dernier épisode en cours d'une série (ex. **`S01E04 · 42%`**), ainsi que le compteur d'épisodes vus (**`3 vus`**).
  - **Clé unifiée multi-sources :** un film ou épisode commencé ou fini dans **vStream** affiche aussi son statut dans **Films IPTV** / **Séries IPTV** / **Hors ligne** / **Local** (et inversement), avec index mémoire O(1) **0 lag** sur 73 000+ films sur TV 907 Mo.
  - **Contrôle manuel sur fiches &amp; épisodes :** bouton **Marquer vu / Déjà vu ✓** sur les fiches Ciné/IPTV, vStream et Hors ligne, coche 1-clic sur chaque épisode, et filtre **« Masquer déjà vus »** dans *Filtres Pro*.
- **Fonctionnement garanti entre appareils liés ET non liés (`ChannelModels.kt`, `GitHubSyncManager.kt`, `BurraViewModel.kt`) :**
  - **Appareils liés (`SELECTED` / `PROFILE` / `ALL` + synchro progression active) :** fusion intelligente *Last-Write-Wins* par horodatage signé (`+ts` = vu, `-ts` = marqué non vu) : marquer ou démarquer un film sur le téléphone se répercute fidèlement sur la TV sans jamais ressusciter un ancien statut ni laisser de doublon dans *Reprendre*.
  - **Appareils non liés (`LOCAL`, sans token GitHub ou synchro progression désactivée) :** sauvegarde locale immédiate dans `user_sync_local.json` (jamais écrasée par un `pullFromGitHub()` distant) et incluse automatiquement dans les sauvegardes `.zip` locales.
