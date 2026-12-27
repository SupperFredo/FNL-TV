## FNL TV v{{VERSION}} — vStream 100 % Fonctionnel : Tunnel DNS-over-HTTPS (dnspython) dans WebView · Explorateur Natif de Sites vStream · Scripts `sites/*.py` &amp; Filtrage Films/Séries FR

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Tunnel DNS-over-HTTPS (1.1.1.1 / 8.8.8.8) dans le navigateur WebView (débloque WiFlix, French-Stream sans VPN)** | Oui | Oui |
| **Explorateur Natif vStream (parcours affiches, recherche multi-sites, extraction 45 hébergeurs + téléchargement)** | Oui | Oui |
| **Lecture des vrais scripts `sites/*.py` + suppression des entrées parasites (`Proxy cloudflare`)** | Oui | Oui |
| **IPTV Films/Séries séparés + Lecteur 100 % icônes + Bouton Chaînes tout à gauche** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs v{{VERSION}}
- **Fin de l'écran noir sur WiFlix / French-Stream (Tunnel DNS-over-HTTPS dans WebView)** : Android WebView utilisait auparavant le DNS bloqué de ton opérateur (Orange/Free/SFR/Bouygues). Désormais, `TvCursorWebBrowser` fait transiter les requêtes via le moteur **DNS-over-HTTPS (1.1.1.1 / 8.8.8.8)** intégré (équivalent natif `dnspython`), avec un bouton **`DNS ON`** directement dans la barre du navigateur.
- **Explorateur Natif vStream dans `Ciné > vStream / Kodi`** : clique sur n'importe quel site (French-Stream, WiFlix, Coflix, Adkami, Anime-Sama…) pour parcourir directement ses affiches, lancer une recherche, extraire les lecteurs vidéo (45 hébergeurs) et lire dans `ProVodExoPlayer` ou **Télécharger hors ligne**.
- **Vrais scripts `resources/sites/*.py` &amp; priorité Films/Séries FR** : suppression automatique des faux sites (`Proxy cloudflare`, `pastebin`…), chargement parallèle des vraies URLs de recherche (`URL_SEARCH_MOVIES`, `URL_SEARCH_SERIES`, `MOVIE_NEWS`), nettoyage des préfixes IPTV (`|FR|`, `IFRI`, `(2026)`) avant recherche, et bouton **`Tester DNS`** dans *Kodi · vStream · DNS*.
