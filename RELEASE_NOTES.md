## FNL TV v{{VERSION}} — Onglet Chaînes Gauche Réparé TV · Moteur Natif Kodi/vStream (45 Hébergeurs + Pont Optionnel) · IPTV FR Illimité · Lecteur VOD Pro · Reprise Multi-Appareils · Multi-Clés Gemini

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **Onglet Chaînes à gauche dans le lecteur réparé sur Android TV (filtres + recherche + EPG)** | Oui | Oui |
| **Moteur Natif Kodi / vStream (45 hébergeurs + DoH 1.1.1.1) + Pont JSON-RPC optionnel** | Oui | Oui |
| **Reprise multi-appareils façon Netflix (`watch_progress`) + Lecteur VOD Pro** | Oui | Oui |
| **IPTV Xtream &amp; International illimités (Priorité FR, Derniers Ajouts, résumés complets)** | Oui | Oui |
| **Traduction IA Multi-Clés API Gemini + Session Gemini Pro Web + Guide Matchs 100 % fiable** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés &amp; Correctifs v{{VERSION}}
- **Onglet « Chaînes » à gauche dans le lecteur (Bug Android TV corrigé)** : placé au premier plan (`zIndex 40`) sur la gauche avec focus D-Pad isolé (fini le zapping involontaire en arrière-plan), bordure blanche nette `2,5 dp`, recherche intégrée, filtres (`Tout`, `★ Favoris`, `Récents`, `FR`, `PT`, `ES`, `Sports`, `FAST`, `Perso`), liste illimitée et programme EPG en direct.
- **Moteur Natif Plugins Kodi / vStream / DNS + Pont JSON-RPC optionnel (`KodiPluginEngine.kt`)** : parse nativement `addon.xml`, `sites.json` et `resources/sites/*.py`, débloque les sites FAI par DNS-over-HTTPS (`1.1.1.1`, `8.8.8.8`, `AdGuard`, `Quad9`, personnalisé), résout nativement **45 domaines d'hébergeurs vidéo** avec décodeur JS Packer + Base64, et propose le pont Kodi JSON-RPC en option.
- **Reprise multi-appareils façon Netflix &amp; Lecteur VOD Pro (`ProVodExoPlayer`)** : progression synchronisée via GitHub (`watch_progress`), bandeau *Reprendre la lecture*, seekbar, `-10s/+10s/+30s`, pistes Audio (VF/VO), Sous-titres, vitesse `0.75x–2.0x` et Boost Audio `+4/+8 dB`.
- **IPTV Xtream &amp; International illimités (Priorité FR)** : fin des limites (International A→Z, Xtream illimité), priorité FR/MULTI/VOSTFR + Derniers Ajouts, catégories complètes et résumés écrits complets (`get_vod_info`).
- **Multi-Clés API Gemini &amp; Session Gemini Pro Web** : support de plusieurs clés API Gemini (1 par ligne) avec rotation automatique sur `HTTP 429` (Android + Live + Web) + bouton d'ouverture directe de ta session `gemini.google.com` dans l'app.
- **Guide Matchs 100 % vérifié, EPG instantané en cache, Reset recherche auto &amp; Mini Résumé Nouveautés auto-fermant en 12 s**.
