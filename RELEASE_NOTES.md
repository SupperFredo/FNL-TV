## FNL TV v{{VERSION}} — Fix French-Stream (`data-*` &amp; Vidzy/Fsvid) · Téléchargement 1-Clic à Côté de Play Partout (Même vStream) · Catch-Up TV 100 % Propre &amp; Nommé

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Fix French-Stream / Coflix (scan universel `data-*`, dépliage `trembed`/`s.php`, unpacker Vidzy/Fsvid &amp; priorité Cpasmieux)** | Oui | Oui |
| **Téléchargement 1-clic à côté de ▶ LIRE partout (IPTV, Ciné et affiches vStream)** | Oui | Oui |
| **Catch-Up TV &amp; More 100 % propre &amp; nommé (12 Directs HD + 35 Portails Replay par pays, zéro flux illisible)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs majeurs v{{VERSION}}
- **Fix French-Stream (`fs11.site`), Coflix &amp; vStream** :
  - Scan universel de **TOUS les attributs `data-*`** (ex. `data-vidzy`, `data-fsvid`, `data-uqload`, `data-vidoza`, `data-filemoon` dans `#film-data` / `#episode-data` de French-Stream) en Kotlin et dans le Sniffer invisible JS.
  - Dépliage automatique des liens intermédiaires WordPress/Coflix (`trembed=`, `/player/`, `/s.php?`), décodeur Dean Edwards Packer compatible guillemets simples &amp; doubles (Vidzy/Fsvid/Filemoon/StreamWish), priorité en tête à **Cpasmieux**, **PurStream** et **Cpasmal**, et télémétrie complète dans le **Dump Diagnostic**.
- **Téléchargement direct 1-clic à côté de ▶ LIRE partout (même sur vStream)** : bouton **`Téléch.`** toujours visible à côté de **`LIRE LE FILM`** dans chaque fiche film/série, icône **`⬇`** de téléchargement automatique sur chaque affiche vStream, et mode `downloadOnly` dans le moteur auto-play / Sniffer DoH.
- **Catch-Up TV &amp; More entièrement nettoyé dans `Replay > Catch-Up TV`** : suppression définitive des URLs brutes illisibles (`29375 107244`, `%s.isml`, `V3n5YY.smil`, `Drm`, `&amp;`), remplacées par **12 chaînes Direct HD nommées** (ARTE, France 24, LCP, TV5MONDE Info, BRUZZ, Léman Bleu, Canal 24h, TV Galicia, Andalucía TV, Extremadura, Euronews FR/PT) et **35 portails Replay officiels** clairement décrits par pays.
