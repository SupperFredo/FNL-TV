## FNL TV v{{VERSION}} — Interface Ciné Plein Écran (80 %+ Affiches) · Bouton ▶ LIRE 1-Clic · Fix Coflix/French-Stream (DNS DoH 1.1.1.1 dans ExoPlayer + Extracteur Universel + Anti-Bot V2 + Full Android TV)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Interface Ciné Plein Écran (1 seule barre fixe, 80 %+ d'espace affiches) + Focus TV 2,5 dp partout** | Oui | Oui |
| **Fix `ERROR_CODE_IO_NETWORK_CONNECTION_FAILED` sur Coflix &amp; hébergeurs (DNS DoH 1.1.1.1 dans ExoPlayer + Téléchargeur)** | Oui | Oui |
| **Bouton ▶ LIRE 1-clic en tête de chaque fiche + Extracteur universel (+26 hébergeurs FR) + Secours multi-sites** | Oui | Oui |
| **Sniffer Invisible Anti-Bot V2 (Stealth JS, clic auto lecteurs VF, suivi iframe &amp; cookies)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs majeurs v{{VERSION}}
- **Correction de `ERROR_CODE_IO_NETWORK_CONNECTION_FAILED` sur Coflix (`Emily in Paris`) et hébergeurs bloqués FAI** : `ProVodExoPlayer` et `OfflineReplayManager` utilisent désormais directement le résolveur **DNS-over-HTTPS (`1.1.1.1`)** + cookies/Referer exacts (fini les blocages DNS opérateur à la lecture).
- **Interface Ciné &amp; vStream Plein Écran** : suppression de l'empilement de 6 barres fixes au-dessus des films (1 seule barre de catégories compacte reste fixe ; les filtres, portails gratuits et *Reprendre la lecture* défilent avec la grille, et suppression de la double barre de recherche dans vStream).
- **Bouton ▶ LIRE 1-clic sur chaque fiche film (`CineTitleDetailDialog`)** : auto-focalisé à la télécommande Android TV, lance directement le meilleur flux IPTV ou déclenche automatiquement la recherche multi-sites vStream + Sniffer invisible (zéro renvoi vers un site web).
- **Extracteur universel vStream + Secours multi-sites + Anti-Bot V2** : accepte tous les nouveaux domaines d'hébergeurs FR (`vidzy`, `fsvid`, `smoothpre`, `mivalyo`, `hglink`, `dhcplay`, `v6embed`…), bascule automatiquement sur les autres sites (Cpasmieux, Coflix, Filmoflix, IPTV) si le 1er site bloque, et utilise un Sniffer invisible furtif (`webdriver` masqué, clic auto sur les onglets lecteurs VF, suivi d'iframe et capture des cookies).
