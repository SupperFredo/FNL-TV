## FNL TV v{{VERSION}} — Cache Disque Instantané Ciné &amp; vStream (Delta Nouveautés) · Fix Décalage WiFlix &amp; `"> épisode"` · WiFlix dans Nouveautés 2026 · Jaquettes HD En Cours de Lecture

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Cache disque persistant Ciné &amp; vStream (ouverture instantanée &lt; 10 ms + mise à jour delta des nouveautés uniquement)** | Oui | Oui |
| **Fix noms d'épisodes (`Épisode 1` propre sans `">`) + Fix décalage -1 des jaquettes WiFlix** | Oui | Oui |
| **WiFlix intégré dans `Nouveautés` / `Multi-Sites FR` + Tri 2026 en tête + Extracteur `onclick`/`xload`** | Oui | Oui |
| **Jaquettes HD sur TOUS les films en cours de lecture (`Reprendre la lecture`) + Bandeau dans `vStream` &amp; `Nouv. Films`** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs &amp; Nouveautés v{{VERSION}}
- **Cache disque persistant + Actualisation incrémentale (delta) sur Ciné &amp; vStream (`KodiPluginEngine.kt`, `CineSeriesEngine.kt`)** : les films, séries et années déjà chargés restent enregistrés sur l'appareil (`fnltv_vstream_cache_v1.json` &amp; `fnltv_cine_web_cache_v1.json`) pour un affichage instantané au démarrage et sur Android TV. Seules les dernières nouveautés (Page 1) sont vérifiées et ajoutées en tête sans effacer le catalogue en cache.
- **Fix des guillemets parasites sur les épisodes (`"> épisode 1` → `Épisode 1`)** : extraction propre du texte situé après la fermeture `>` de la balise `<a>` avec nettoyage des caractères parasites et majuscule initiale.
- **Fix du décalage de jaquettes et liens sur WiFlix** : utilisation de frontières exactes de classes CSS `(?<=[\s"'])mov(?=[\s"'])` pour ne plus découper sur `.mov-t` / `.mov-i` ; chaque affiche WiFlix correspond désormais exactement à son titre et à son lien.
- **WiFlix activé dans `Nouveautés` &amp; `Multi-Sites FR` + Dernières sorties 2026 en tête** : entrelacement round-robin WiFlix + Coflix + Cpasmieux + French-Stream, priorité aux sorties 2026, extracteur WiFlix `onclick`/`xload` et parseur JSON récursif PurStream.
- **Jaquettes HD sur tous les films en cours de lecture (`Reprendre la lecture`)** : sauvegarde systématique de la jaquette dans `playVodStream` et `saveWatchProgressCrossDevice`, rattrapage automatique au démarrage pour les films déjà en cours, et affichage du bandeau dans **vStream** et **Nouv. Films**.
