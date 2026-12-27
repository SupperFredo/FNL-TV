## FNL TV v{{VERSION}} — Fix Films Locaux (1er Clic + Jauge d'Avancement + Résumés 100 % Français) · Fix Build vStream `data-*` · Vraies Chaînes Catch-Up TV &amp; Replays Officiels

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Fix Films Locaux : ouverture immédiate au 1er clic + Jauge d'avancement fluide + Résumés 100 % Français** | Oui | Oui |
| **Fix compilation `KodiPluginEngine.kt:896` + vStream `data-*` (French-Stream/Coflix) + Téléchargement 1-clic** | Oui | Oui |
| **Catch-Up TV : vraies chaînes Direct TV vérifiées de FNL-TV + 38 Replays officiels par pays** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs majeurs v{{VERSION}}
- **Bug Films Locaux corrigé (ouverture immédiate au 1er clic)** : `DialogsHost` s'ouvre désormais instantanément dès que `localMediaState.selectedItem` (ou un explorateur vStream) est sélectionné — plus besoin de cliquer sur un autre film pour déclencher la fiche !
- **Jauge d'avancement toujours visible &amp; fluide dans `ProVodExoPlayer`** : activation de `DefaultExtractorsFactory().setConstantBitrateSeekingEnabled(true)` (corrige la durée `--:--` sur les MP4/MKV/MP4A-LATM locaux), secours `MediaMetadataRetriever` pour lire la durée exacte des fichiers locaux, mise à jour sur `onTimelineChanged`, glissement fluide sans saut et verrouillage tactile de la barre basse pour ne plus masquer les boutons en cliquant.
- **Résumés 100 % en français (Locaux + Ciné)** : User-Agent Wikimedia conforme pour Wikipédia FR, traduction automatique gratuite vers le français de tout résumé anglais issu de Cinemeta, et ré-enrichissement automatique des fiches locales anglaises déjà enregistrées.
- **Catch-Up TV basé sur les vraies chaînes vérifiées de FNL-TV** : l'onglet **`Directs TV`** de `Replay > Catch-Up TV` affiche maintenant les vraies chaînes Direct TV testées et vérifiées quotidiennement (TF1, France 2/3/5, M6, ARTE, BFM, L'Équipe, RTS 2, RTP 1/Internacional, TVI, SIC, La 1, Canal 24h, Extremadura, TV Galicia, Andalucía TV…) avec bascule multi-sources, séparées clairement des **38 Replays Officiels**.
- **Correction de l'erreur de compilation Kotlin `KodiPluginEngine.kt:896`** (chaîne brute sur la regex `wpEmbedRe`).
