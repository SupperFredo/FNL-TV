## FNL TV v{{VERSION}} — Chromecast Universel (IPTV VOD, Séries, vStream, Hors Ligne &amp; Fichiers Locaux) · Refonte Moteur Seek Local (Fini le Retour à 00:00 !)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Chromecast en direct pendant la vidéo sur IPTV VOD, Séries, vStream, Hors ligne &amp; Fichiers Locaux** | Oui | Oui |
| **Serveur HTTP LAN intégré (`LocalCastHttpServer`) avec HTTP 206 Range + Proxy DoH/Referer + Sous-titres `.srt → .vtt`** | Oui | Oui |
| **Refonte Moteur Local (`SeekableLocalDataSource` O(1) + CBR Always + 4 Mo TS + `CLOSEST_SYNC` + 250 ms) : avance rapide fiable** | Oui | Oui |
| **Fix Écran Noir `TextureView` + Téléchargements avec Notification Android &amp; Barre % globale + 14 Catégories vStream** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Correctifs &amp; Nouveautés v{{VERSION}}
- **Chromecast dans TOUS les lecteurs vidéo (`ProVodExoPlayer`, `CastManager`, `LocalCastHttpServer`)** :
  - Bouton **`Cast`** natif directement dans la barre haute du lecteur pour les **Films/Séries IPTV**, **vStream**, **Catch-Up TV**, **Hors ligne** et **Fichiers Locaux**.
  - **Serveur HTTP LAN intégré (`LocalCastHttpServer.kt`)** : diffuse vos fichiers vidéo locaux (`content://` / `file://`, MP4/MKV/TS) avec support **HTTP `206 Partial Content` Range** (avance rapide sur la TV), relaye les flux vStream protégés avec **DNS DoH `1.1.1.1` + `Referer` + `Cookie` + réécriture HLS**, et convertit automatiquement vos sous-titres externes `.srt` en WebVTT pour Chromecast.
  - **Auto-Cast &amp; télécommande intégrée** : connecter votre TV en cours de film lance automatiquement la vidéo à la seconde exacte sur Chromecast, avec panneau de contrôle (`-30s`, `Play/Pause`, `+30s`, `Arrêter Cast &amp; reprendre ici`).
- **Correction définitive du lecteur local (fini le retour à `00:00` en avançant)** :
  - Nouveau **`SeekableLocalDataSource`** utilisant `ParcelFileDescriptor` + `FileChannel.position()` + taille exacte (`statSize` / `channel.size()`), garantissant un accès aléatoire O(1) sur les URI SAF Android 15/16 (`content://`, stockage interne, USB).
  - Activation de `setConstantBitrateSeekingAlwaysEnabled(true)` + fenêtre PCR de **4 Mo** (`setTsExtractorTimestampSearchBytes`) + `SeekParameters.CLOSEST_SYNC` : résout la durée et rend l'avance rapide 100 % fonctionnelle sur tous les MP4, MKV, AVI et flux `AVC · MP4A-LATM` / MPEG-TS.
  - Barre de progression rafraîchie toutes les **250 ms** avec garde anti-rebond (`1,25 s`) et bulle de retour visuel (`⏩ +10s`, `⏪ -10s`, horodatage) ; les vidéos **Hors ligne** utilisent désormais ce même lecteur pro complet.
