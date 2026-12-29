## FNL TV v{{VERSION}} — Cache Disque IPTV 100 % Intégral en GZIP Streaming (0 Troncature : 77 700+ Films &amp; Séries Dès l'Ouverture) · Tous les Directs (N) · Nationales en Haut · Direct TF1+/M6+/France.tv Anti-Pub

### Correctif clé v{{VERSION}} (cumule toute la v5.7.0 / v5.7.1)
- **Fin de la limite à 8 187 titres à l'ouverture de Ciné (`GlobalIptvUniverseEngine.kt`, `BurraViewModel.kt`) :**
  - L'ancien cache disque `fnltv_iptv_cache_v1.json` tronquait volontairement la sauvegarde à `5 000` films + `3 000` séries (`+ 187` titres Web = `8 187`).
  - Remplacé par un **cache disque streaming GZIP NDJSON (`fnltv_iptv_cache_v2.ndjson.gz`)** sans aucune limite artificielle : sauvegarde atomique et lecture ligne par ligne en ~250 ms sans pic mémoire, conservant **100 % de tes films, séries et chaînes IPTV** (ex. **77 706 titres immédiatement à l'ouverture** sans jamais avoir besoin d'actualiser manuellement).
  - Migration automatique au premier lancement : si seul l'ancien cache tronqué `v1` est présent, l'app lance une seule mise à jour silencieuse en fond pour bâtir le cache complet `v2` puis supprime l'ancien fichier.
- **Inclut l'intégralité des v5.7.0 / v5.7.1 :** pilule **« Tous les directs (N) »** à droite de *Pays* (séparée de l'IPTV), classement strict **Nationales en haut / Régionales &amp; Plages en bas**, redirection directe **`/direct`** + bloqueur de pubs VAST/SSAI sur **TF1+ / M6+ / France.tv**, Guide TV &amp; Matchs Sports ultra-compacts, son ON par défaut partout et **Résumés Sport** (Foot · NHL · F1 · NBA · MMA).
