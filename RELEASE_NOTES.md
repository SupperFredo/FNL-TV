## FNL TV v{{VERSION}} — Gestion Intelligente de l'Écran (Veille Normale sur Accueil, Pause &amp; Cast) · Cumul Complet v6.0.4

### Nouveautés v{{VERSION}}
- **Écran allumé uniquement pendant la lecture vidéo locale active (`MainActivity.kt`, `TripleEnginePlayer.kt`, `LibVlcRtspPlayer.kt`, `TvCursorWebBrowser.kt`, `YouTubeTvScreen.kt`, `BurraApp.kt`) :**
  - Suppression du flag permanent `FLAG_KEEP_SCREEN_ON` dans `MainActivity.kt` : l'écran de ton téléphone et de ta TV s'éteint désormais normalement sur l'accueil, dans le Guide, dans Ciné/Replay, dans les réglages et dans la télécommande Cast.
  - **Lecteurs natifs (`ProVodExoPlayer`, `HlsDashExoPlayer`, `LocalOfflinePlayer`, `LibVlcNativePlayer`, `NativeYouTubeLivePlayer`) :** `keepScreenOn` passe automatiquement à `false` dès que la vidéo est **en pause**, en erreur ou en **diffusion Cast** (Chromecast ou FNL-TV Wi-Fi), et reste `true` uniquement en lecture locale active.
  - **Lecteurs Web &amp; BurraTube (`OfficialWebPlayer`, `TvCursorWebBrowser`, `YouTubeTvScreen`) :** pont léger `FnlScreenWake` qui détecte l'état réel des balises `<video>` — l'écran reste allumé pendant la vidéo et s'éteint normalement en pause ou en navigation dans les menus.
  - **Direct TV en Cast :** la lecture locale se met automatiquement en pause lors d'un Cast Direct pour éviter le double flux et laisser l'écran du téléphone se mettre en veille.
- **Cumul complet v6.0.0–v6.0.4 :** transcodage audio `AC3/EAC3 → AAC` manuel (désactivé par défaut) pour le vrai Chromecast d'origine, mode **FNL-TV Wi-Fi** (100 % son AC3/DTS natif), télécommande unifiée, `vStream` parallèle sans doublon et déblocage anti-bot Sniffer.
