## FNL TV v{{VERSION}} — Transcodage Audio AC3/EAC3 → AAC Optionnel (Manuel, OFF par Défaut) pour Vrai Chromecast · FNL-TV Wi-Fi · vStream Parallèle Turbo

### Nouveautés v{{VERSION}}
- **Transcodage Audio AC3 / E-AC3 / DTS → AAC en supplément pour le vrai Chromecast d'origine (`CastAudioTranscoder.kt`, `CastManager.kt`, `FnlLanCastDialogs.kt`) :**
  - **Désactivé par défaut (0 CPU / 0 batterie)** et activable **manuellement** à la demande :
    1. Dans la fenêtre **Diffuser sur la TV** (interrupteur **« Transcodage Audio AC3 → AAC (Optionnel) »** sous *Chromecast d'origine*),
    2. Ou en **1 clic dans la télécommande Cast** (**« Activer Transcodage Audio AAC (Chromecast) »**) dès qu'un film Dolby/MKV sort sans son sur la TV.
  - Utilise le moteur **LibVLC déjà intégré** (`0 Mo` ajouté à l'APK) : conserve la vidéo intacte (zéro ré-encodage vidéo) et convertit uniquement l'audio en **AAC stéréo 48 kHz 192 kbps** à la volée avec support du seek précis.
- **Clarté vStream → pont IPTV (`KodiPluginEngine.kt`) :** journalise explicitement dans le diagnostic lorsqu'une fiche vStream bascule sur le pont IPTV de secours faute de lien direct vStream.
- **Cumul complet v6.0.0–v6.0.2 :** choix Dual Diffusion TV (**FNL-TV Wi-Fi 100 % Son AC3/DTS/MKV** ou **Vrai Chromecast d'origine**), télécommande unifiée toujours accessible, vStream 2×–4× plus rapide (parallélisation, cache HTML 0 ms, zéro doublon `French-stream`) et déblocage anti-bot `data:text/html` Sniffer.
