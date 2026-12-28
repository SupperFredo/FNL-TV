## FNL TV v{{VERSION}} — Fix Build (`DisposableEffect`) · Résumé Français avant Lecture/Téléchargement sur vStream · Coflix (`coflix.red`) Prioritaire · Téléchargements Blindés (Cookie + Referer + HLS Auto)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Fiche Résumé Français sur chaque film/série/animé vStream avant de Lire, Télécharger ou mettre en Favori** | Oui | Oui |
| **Téléchargements blindés (Cookie + Referer + détection HLS automatique + rejet pages HTML + Notification Android)** | Oui | Oui |
| **Coflix (`coflix.red` + `lecteurvideo`) prioritaire + Jaquettes Cpasmieux DoH + Favoris vStream synchronisés** | Oui | Oui |
| **Chromecast Universel (IPTV VOD, vStream, Local) + Lecteur Local sans retour à 00:00** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs &amp; Nouveautés v{{VERSION}}
- **Fix erreur de compilation `BurraApp.kt:585`** : ajout de `import androidx.compose.runtime.DisposableEffect` (et vérification automatique de tous les effets Compose dans l'auditeur de build).
- **Fiche Résumé en Français sur CHAQUE film/série/animé vStream (`VStreamCardPreviewDialog`)** : cliquer sur une affiche vStream ouvre désormais une fiche cinéma complète (affiche HD, année, note, genre, durée, réalisateur, casting et **résumé en français** extrait de la fiche + iTunes FR / Wikipédia FR / traduction FR) avec les gros boutons **`LIRE`**, **`Télécharger`**, **`Favori Sync`** et **`Sources`** (100 % télécommande Android TV).
- **Coflix (`coflix.red`) prioritaire &amp; décodeur `lecteurvideo`** : `Coflix` passe en #2 juste derrière `Cpasmieux`, avec bascule automatique sur `https://coflix.red/` si un autre miroir ne répond pas et décodeur dédié pour `lecteurvideo.com`.
- **Téléchargements 100 % fiabilisés (`OfflineReplayManager.kt`)** : transmission des cookies + `Referer` + `Origin`, détection automatique des flux HLS par `Content-Type` / `#EXTM3U`, rejet immédiat des fausses réponses HTML (avec message d'erreur clair), notification système Android en direct et bandeau flottant global cliquable.
