## FNL TV v{{VERSION}} — Bouclier Anti-Faux Clips Pub/NSFW (8s) · Fix Recherche Secours Stricte (Fini les Mauvais Films) · Déblocage Lecteurs WiFlix (`/vd.php`)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Bouclier anti-clips pub/NSFW de 8s (rejet MP4 &lt; 20 Mo, HLS &lt; 3 min &amp; coupure auto &lt; 90s dans le lecteur)** | Oui | Oui |
| **Correspondance stricte de titre en recherche multi-sites (ne lance plus jamais un film sans rapport)** | Oui | Oui |
| **Déblocage lecteurs WiFlix (`/vd.php`, `/go.php`, `xload`) + Cache disque instantané Ciné &amp; vStream** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs majeurs v{{VERSION}} (issus du dump diagnostic)
- **Suppression du faux secours de titre dans `searchVStreamAndResolveStreams`** : lorsqu'un film n'existait pas sur Cpasmieux, l'ancien `.ifEmpty { cards.take(1) }` lançait le 1er film aléatoire de la page (`22787-heretic.html`) à la place d'*Avengers Doomsday* ou *Jumanji*. Seules les fiches dont le titre correspond réellement sont désormais retenues.
- **Double bouclier anti-clips pub/NSFW de 8 secondes (`KodiPluginEngine` + `ProVodExoPlayer`)** :
  - `verifyDirectMediaUrl` rejette désormais avant même l'ouverture tout MP4 de moins de **20 Mo** et toute playlist HLS finie de moins de **3 minutes** (les clips pub/NSFW des hébergeurs expirés font 8s / ~2 Mo).
  - En second filet de sécurité dans `ProVodExoPlayer`, toute vidéo distante prête avec une durée **&lt; 90 secondes** est immédiatement stoppée et bascule automatiquement vers le serveur suivant (ex. Coflix `lecteurvideo.com`).
- **Déblocage des lecteurs WiFlix (`flemmix.mobi`)** : autorisation et dépliage des liens lecteurs internes `/vd.php?`, `/s.php?`, `/go.php?` qui étaient auparavant écartés par `isNonPlayerExternalUrl`.
