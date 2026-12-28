## FNL TV v{{VERSION}} — Catégories vStream Réelles · Regroupement Multi-Sources · Sélecteur Saisons/Épisodes Séries · Retour au Résumé · Résumé Hors Ligne · Option Anti-Lag Android TV

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Vraies catégories vStream (découverte dynamique des genres) + Regroupement multi-sources (1 film = 1 carte)** | Oui | Oui |
| **Sélecteur complet Saisons &amp; Épisodes sur les séries vStream (Lire + Télécharger par épisode, 100 % Android TV)** | Oui | Oui |
| **Retour automatique à la fiche résumé en quittant/sur lien mort + Position de défilement conservée** | Oui | Oui |
| **Fiche Résumé Français sur les fichiers téléchargés Hors ligne + Filtrage strict des faux résumés SEO** | Oui | Oui |
| **Option Réglages « Actualisation auto Films IPTV &amp; vStream » (OFF par défaut sur Android TV = zéro lag)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés &amp; Correctifs v{{VERSION}}
- **Catégories vStream réellement distinctes (`discoverSiteGenreLinks`)** : FNL TV découvre dynamiquement les vraies URLs de genres dans le menu de chaque site (`Action`, `Comédie`, `Horreur`, `Sci-Fi`, `Thriller`, `Animation`, `Fantastique`, `Policier`, `Documentaires`, `Populaires`, `Box-Office`, `Séries`) sans jamais retomber silencieusement sur la page d'accueil.
- **Regroupement multi-sources par film** : un même film présent sur Coflix, Cpasmieux et French-Stream n'apparaît plus qu'**une seule fois** dans la grille avec un badge `2 sources` / `3 sources` et des boutons de choix de source directement dans sa fiche résumé (avec bascule automatique si une source échoue).
- **Sélecteur de Saisons &amp; Épisodes sur les séries vStream** : extraction automatique des saisons et épisodes (liens épisodes Coflix/Cpasmieux et blocs inline French-Stream) avec boutons individuels **Lire** et **Télécharger** compatibles télécommande Android TV.
- **Retour au résumé &amp; conservation du défilement** : quitter la vidéo ou fermer un lien mort (`ERROR_CODE_IO_BAD_HTTP_STATUS`) ramène directement sur la fiche résumé du film sans jamais remonter en haut de la grille.
- **Vrais résumés en français (zéro spam SEO) + Fiche résumé sur les fichiers téléchargés** : rejet strict des textes génériques (`en streaming complet vf et vostfr sans inscription`) au profit d'un vrai synopsis français (Cinemeta HD + iTunes FR + Wikipédia FR + traduction FR), et ajout d'une fiche résumé complète (`OfflineItemPreviewDialog`) avant de lire un film téléchargé hors ligne.
- **Option anti-lag Android TV dans Réglages** : interrupteur **Actualisation auto Films IPTV &amp; vStream** (désactivé par défaut sur Android TV pour une navigation instantanée, activé par défaut sur mobile).
