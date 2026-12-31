## FNL TV v{{VERSION}} — Télécommande Cast Complète Toujours Accessible · Déblocage Audio Cast &amp; Diagnostic MKV/AC3 · Cumul Complet v5.9.5 / v5.9.6

### Nouveautés v{{VERSION}}
- **Télécommande Cast accessible à tout moment depuis l'accueil (`BurraApp.kt`, `CastManager.kt`) :**
  - Le bandeau Cast en haut de l'écran est désormais **entièrement cliquable** avec accès direct **Play/Pause**, **`Piloter`** et **`Stop`** : quitter le lecteur ne bloque plus jamais l'accès à la télécommande !
  - Nouvelle fenêtre **`CastRemoteDialog`** complète : barre de progression interactive (seek précis), boutons **`-30s · -10s · Play/Pause · +10s · +30s`**, curseur **Volume TV Cast** + **Couper / Activer le son**, sélecteur de **pistes audio Chromecast**, bouton **« Reprendre la lecture sur le téléphone »** et **« Arrêter la diffusion »**.
- **Gestion audio Chromecast améliorée (`CastManager.kt`) :**
  - Réveil automatique du son du récepteur Cast au lancement (`isMute = false` + volume minimal assuré à 70 %).
  - Détection automatique des fichiers **`.mkv` (`video/x-matroska`)** avec alerte claire si la piste audio **AC3 / Dolby Digital** n'est pas décodée par le récepteur Chromecast standard de la TV (avec possibilité de changer de piste audio Cast si une piste AAC existe).
- **Cumul complet v5.9.5 + v5.9.6 :** `vStream` à droite de `Tout`, fix `S96E96`, fix clavier TV bloqué, barre lecteur Android TV + toutes les touches télécommande, `SurfaceView` matériel + 0 recomposition/s anti-micro-lags et extraction `French-stream` / `WiFlix` / `lecteurvideo.com` réparée.
