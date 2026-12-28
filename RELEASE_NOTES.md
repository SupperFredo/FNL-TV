## FNL TV v{{VERSION}} — Onglet `Résumés Foot` FR Récents &amp; Sans Pub · Hub Dumps Multi-Appareils · Contrôle Vocal Total (Local + Gemini IA) · Favoris IPTV &amp; Emplacement Synchronisés

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids estimé de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; Sony / Google TV | TV Hisense (907 Mo RAM), Mi Box &amp; Android 9 |
| **Onglet dédié `Résumés Foot` FR récents &amp; Sans Pub (LDC, Europa, Premier League, Mondial / Euro / Nations)** | Oui | Oui |
| **Hub Dumps Multi-Appareils (consulter, copier, partager `.txt` les dumps de TOUS tes appareils sur Mobile &amp; TV)** | Oui | Oui |
| **Contrôle Vocal Total (Local + Gemini IA : zapping, déplacer/échanger chaînes, lier appareils, favoris, sync)** | Oui | Oui |
| **Favoris IPTV &amp; Films/Séries + Emplacement chaînes Direct synchronisés + Freebox Replay (55 services)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}} (cumule intégralement la v4.8.0)
- **Onglet dédié `Résumés Foot` dans Replay (`FootHighlightsEngine.kt`, `FootHighlightsScreen.kt`, `TripleEnginePlayer.kt`)** :
  - **Compétitions couvertes en français :** **Ligue des Champions (UCL)**, **Europa League &amp; Conférence (UEL)**, **Premier League (PL)**, **Coupe du Monde / Euro / Ligue des Nations / Équipe de France (INT)** et **Ligue 1 &amp; France**.
  - **Fraîcheur stricte (zéro vieux match) :** filtre réglable **`48h`**, **`7 jours`**, **`14 jours`** (par défaut) ou **`30 jours`** basé sur la date réelle de publication ; combine les flux Atom RSS des diffuseurs français officiels (*Canal+ Sport FR, Canal+ Foot, beIN SPORTS France, RMC Sport, TF1/Téléfoot, Équipe de France FFF, L'Équipe, DAZN FR*) + recherche YouTube filtrée *« Cette semaine »* en français, avec exclusion des Shorts et des autres sports.
  - **Lecture Sans Pub (`NativeYouTubeLivePlayer`) :** blocage réseau des domaines publicitaires YouTube (`doubleclick`, `googlesyndication`, `pagead`, `ad_break`) + script JS auto-skip/mute/masquage des bannières injecté dans le lecteur intégré.
- **Hub Dumps Multi-Appareils (`GitHubSyncManager.kt`, `ChannelModels.kt`, `BurraApp.kt`, `BurraDiagnostics.kt`)** :
  - Chaque appareil envoie désormais son dump dans **`docs/data/device_dumps.json`** (jusqu'à **16 dumps** conservés, 2 par appareil, commit `sync:` sans build APK) avec son **Nom d'appareil**, son **Profil**, sa **version**, l'**heure** et un badge rouge **`CRASH`** automatique en cas de plantage enregistré (`last_dump.txt` reste maintenu en parallèle).
  - Dans **Réglages → Dump Logs &amp; Diagnostic**, nouvel onglet **`Tous appareils (N)`** pour parcourir, **Ouvrir**, **Copier**, **Partager en `.txt`** (nommé `fnltv_dump_<appareil>.txt`) ou **Supprimer** le dump de n'importe quel appareil directement depuis ton téléphone ou ta TV.
- **Inclut aussi toute la v4.8.0** : **Contrôle Vocal Total** (Moteur Local 0 ms + Routeur **Gemini IA** multi-actions pour zapping, déplacement/échange de chaînes, favoris, liaison d'appareils &amp; synchro), **Favoris IPTV &amp; Ciné synchronisés** (`★` sur chaque affiche + sous-filtre `★ Favoris` dans Direct → IPTV + parité Tesla/iOS/Web) et **synchro horodatée de l'emplacement des chaînes Direct**.
