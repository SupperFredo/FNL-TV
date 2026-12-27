## FNL TV v{{VERSION}} — vStream 100 % Autonome 1-Clic (Sniffer Invisible DoH 1.1.1.1 + 12 Décodeurs Hébergeurs Parallèles + Bascule Auto Multi-Serveurs)

### Quelle édition choisir ?

| Caractéristique | Édition Ultime Release (`FNLTV-latest.apk`) | Édition Light Release (`FNLTV-light-latest.apk`) |
| :--- | :---: | :---: |
| **Mode de compilation** | Release AOT signé (3×–5× plus rapide) | Release AOT signé (ultra-léger TV) |
| **Poids de l'APK** | ~{{FULL_MB}} Mo | ~{{LIGHT_MB}} Mo |
| **Appareils conseillés** | Smartphones, Pliables &amp; TV Sony / Google TV | TV Hisense 907 Mo / Mi Box &amp; Android 9 |
| **vStream 1-Clic Autonome : clic sur une affiche = lecture directe sans passer par un site web** | Oui | Oui |
| **12 Décodeurs spécialisés en parallèle + Sniffer invisible DoH 1.1.1.1 + Bascule auto serveur #2** | Oui | Oui |
| **Catch-Up TV &amp; More dans `Replay > Catch-Up TV` + Lecteur Vidéo Local Universel (tous formats + résumés FR)** | Oui | Oui |
| **Packs IA hors ligne (ML Kit + Piper/Kokoro + ASR Whisper)** | Oui | Non |

### Nouveautés v{{VERSION}}
- **vStream 1-Clic 100 % Autonome (zéro site web affiché)** : clique sur n'importe quelle affiche dans `Ciné > vStream / Kodi` (ou dans la recherche vStream) pour lancer directement le film dans `ProVodExoPlayer` :
  - **Phase 1 ultra-rapide (parallèle)** : 12 décodeurs spécialisés (Uqload, Vidoza, VOE, Vidmoly, Streamtape, Sibnet, Doodstream, Mixdrop, Filemoon, StreamWish, LuluStream, Darkibox…) exécutés simultanément + vérification HTTP 200/206 avec `Referer` exact.
  - **Phase 2 invisible (`HeadlessStreamSniffer`)** : si les hébergeurs nécessitent JavaScript ou une vérification Cloudflare JS, un sniffer invisible (1×1 dp, DoH 1.1.1.1 + AdBlock + Auto-Click JS) capture le `.m3u8`/`.mp4` en arrière-plan et démarre le lecteur natif tout seul (avec bascule automatique vers le serveur #2 si le #1 échoue).
  - Un petit bouton icône discret en haut à droite de chaque affiche (ou le bouton *Sources / Téléch.*) permet toujours de choisir manuellement un hébergeur ou de télécharger le film hors ligne.
