## FNL TV v{{VERSION}} — Sécurité Navigateur &amp; Sniffer Renforcée (Anti-APK, Anti-`intent://`, Safe Browsing, Anti-Popups Arnaques &amp; Nettoyage Cache/Cookies)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Bouclier WebView &amp; Sniffer (blocage `.apk`/exécutables, `intent://`, Safe Browsing, zéro accès fichiers/caméra/GPS)** | Oui | Oui |
| **Bouton « Nettoyer cache &amp; cookies navigateur » dans Réglages (préserve chaînes, IPTV, favoris &amp; films locaux)** | Oui | Oui |
| **Fix Auto-HLS Coflix/`lecteurvideo`, Anti-403 Vidzy, Partage cookies DoH (WiFlix), Catégories &amp; Séries vStream** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Renforcements Sécurité v{{VERSION}} (Zéro impact sur les films, séries, IPTV et Replays)
- **Blocage absolu des faux APK et fichiers exécutables (`AdBlockEngine`, `TvCursorWebBrowser`, `HeadlessStreamSniffer`)** : toute tentative de téléchargement ou redirection vers `.apk`, `.xapk`, `.apks`, `.exe`, `.msi`, `.sh`… est interceptée automatiquement, même si le bloqueur de pubs est temporairement désactivé.
- **Blocage des redirections système piégées** : seuls `http://` et `https://` sont autorisés dans le navigateur intégré et le sniffer ; les schémas `intent://`, `market://`, `tel:`, `sms:`, `file://`, `content://` et pop-unders d'ouverture de nouvelles fenêtres sont bloqués.
- **Bac à sable WebView durci &amp; Google Safe Browsing** : `allowFileAccess = false`, `allowContentAccess = false`, `setSupportMultipleWindows(false)`, `javaScriptCanOpenWindowsAutomatically = false`, `setGeolocationEnabled(false)`, `safeBrowsingEnabled = true`, refus des permissions micro/caméra/GPS, et blocage automatique des fausses alertes JS (*« Votre téléphone est infecté »*). Les licences Widevine DRM (`TF1+`, `M6+`, `France.tv`, `Canal+`) et les flux vidéo `.m3u8`/`.mp4` restent 100 % préservés.
- **Nettoyage cache &amp; cookies navigateur en 1 clic** : nouveau bouton **`Nettoyer cache &amp; cookies navigateur (Sécurité)`** dans **Réglages** (n'efface ni tes chaînes, ni ton IPTV, ni tes favoris synchronisés, ni tes films locaux/hors ligne).
