## FNL TV v{{VERSION}} — Créateur de Plugins Sites Web Personnalisés (Catégories &amp; Vidéos · 100 % Isolés de vStream et de Tout)

### Nouveautés v{{VERSION}}
- **Créateur de Plugins Sites Web personnalisés (`CustomWebSitePluginEngine.kt`, `CustomWebSitePluginsUi.kt`) :**
  - Nouvel onglet dédié **`Ciné → Mes Sites (N)`** (+ raccourci dans **Plugins → Créer un plugin Site Web perso**).
  - **Isolation totale garantie :** stockage privé séparé (`fnltv_custom_web_plugins_v1`), aucune catégorie ni vidéo de tes sites personnalisés n'apparaît jamais dans **`vStream`**, ni dans **`Tout`**, ni dans **`Films IPTV` / `Séries IPTV`**.
  - **Analyse automatique de n'importe quel site vidéo :** entre simplement un nom et l'URL du site (avec **DNS DoH 1.1.1.1** anti-blocage FAI activé par défaut) ; FNL TV découvre automatiquement ses **catégories** (menu/navigation), détecte sa barre de recherche, extrait les **vidéos** (affiches, durées, badges qualité) et gère la **pagination** (`+ Charger la page suivante`).
  - **Gestion complète des catégories :** ajout manuel d'URLs de catégories supplémentaires (`+ Catégorie`), ré-analyse en 1 clic (`Ré-analyser`), suppression et ouverture directe dans le **Navigateur DoH**.
  - **Lecture 100 % native + Sniffer DoH :** résout directement les flux `.m3u8` / `.mp4` / iframes dans `ProVodExoPlayer` (avec Cast FNL-TV Wi-Fi / Chromecast, téléchargement hors ligne et étiquettes **`Déjà vu ✓` / `En cours`**), et bascule automatiquement sur le **Sniffer invisible DoH** si le site utilise du JavaScript ou un anti-bot.
- **Cumul complet v6.0.7 :** mini-étiquettes **`Déjà vu ✓`** &amp; **`En cours · XX%`** sur tous les films, séries, épisodes (IPTV, vStream, Hors ligne, Local, Mes Sites), appareils liés et non liés, maintien d'écran intelligent uniquement pendant la lecture locale, FNL-TV Wi-Fi et transcodage audio AAC optionnel pour Chromecast.
