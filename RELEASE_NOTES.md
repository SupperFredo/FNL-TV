## FNL TV v{{VERSION}} — Fix Critique French-Stream (`do=xfsearch`), Coflix AJAX/DooPlay &amp; PurStream API JSON · 14 Catégories vStream (Populaires, Box-Office, Genres) + Pagination Infinie

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Fix critique French-Stream (`pickBestMovieHrefFromBlock` : vrai lien film `.html`, plus jamais `do=xfsearch&amp;xf=HD`)** | Oui | Oui |
| **Client JSON REST Natif PurStream + Extracteur AJAX Coflix/DooPlay (`admin-ajax.php`) + Décodeur Vidzy/Fsvid** | Oui | Oui |
| **14 Catégories vStream (Nouveautés, Populaires, Box-Office, Mieux Notés, Séries, Genres) + `+ Charger plus` (Pages 2, 3…)** | Oui | Oui |
| **Films Locaux (1er clic + Jauge fluide + Résumés FR) + Catch-Up TV Vérifié + Téléchargement 1-clic** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs majeurs v{{VERSION}}
- **Bug critique identifié grâce au dump sur French-Stream (`fs11.site` / `french-stream.net`)** : chaque carte film ouvrait le 1er lien de la carte (`index.php?do=xfsearch&amp;xfname=qualit&amp;xf=HD` ou `date-de-sortie&amp;xf=2026`, c'est-à-dire les badges *HD* / *2026*) au lieu du vrai lien `.html` du film ! Le nouveau sélecteur **`pickBestMovieHrefFromBlock`** filtre tous les liens `do=xfsearch`/`xfname=` et cible systématiquement la vraie page fiche du film + décodeur dédié **Vidzy / Fsvid**.
- **Client API JSON Natif pour PurStream (`purstream.now`)** : PurStream étant une application React SPA sans affiches HTML, FNL TV interroge désormais directement son API JSON REST (`/api/v1/movies`, `/popular`, `/series`, `/search`, `/sources`) pour afficher les affiches HD et résoudre les flux directs.
- **Extracteur WordPress AJAX / DooPlay &amp; JSON pour Coflix (`coflix.red`)** : envoie les requêtes `POST /wp-admin/admin-ajax.php` (`action=doo_player_ajax`) et scanne les clés JSON (`embed_url`, `iframe_url`, `player_url`), avec journalisation exacte des URLs d'embeds dans le Dump Diagnostic.
- **14 Catégories dédiées vStream + Pagination multi-pages (`+ Charger plus`)** : `Nouveautés`, `Populaires`, `Box-Office`, `Mieux Notés`, `Séries`, `Action`, `Comédie`, `Horreur`, `Sci-Fi`, `Thriller`, `Animation`, `Fantastique`, `Policier`, `Documentaires`, chargement automatique multi-pages (jusqu'à 60+ titres par site) et bouton **`+ Charger plus de films &amp; séries (Page 2, 3…)`** 100 % compatible télécommande Android TV.
