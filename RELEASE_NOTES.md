## FNL TV v{{VERSION}} (Étape 2) — vStream 2×–4× Plus Rapide (Parallélisation + Zéro Doublon + Cache HTML 0 ms) · Déblocage Anti-Bot Sniffer · Cumul Complet FNL-TV Wi-Fi &amp; Chromecast

### Correctifs Étape 2 (`v{{VERSION}}` — cumule toute la v6.0.0)
- **Accélération majeure de la recherche de liens vStream (`KodiPluginEngine.kt`) :**
  - **Extraction parallèle des sources groupées :** `autoPlayVStreamCard` lance désormais jusqu'à 4 sources simultanément (`Cpasmieux`, `Coflix`, `WiFlix`, `French-stream`) au lieu d'une boucle séquentielle, et parallélise aussi les requêtes WordPress AJAX (`doo_player_ajax`) et le dépliage des wrappers (`trembed=`, `/player/`, `/vd.php`).
  - **Zéro doublon `French-stream` / `French-stream (Clone)` :** déduplication stricte par URL et par `newsid=` dans `autoPlayVStreamCard` et dans la recherche secours `searchVStreamAndResolveStreams`.
  - **Cache HTML court (8 min · 24 pages) :** la fiche déjà téléchargée lors de l'aperçu (`openVStreamCardPreview`) est réutilisée en **0 ms** au clic sur *Lire*, et l'extraction d'épisodes est sautée sur les pages films pures.
  - **Timeouts réseau optimisés :** `6 s / 10 s` sur DoH et `3 s / 4 s` sur `verifyDirectMediaUrl` pour écarter vite les miroirs lents.
  - **Extraction French-stream / WiFlix renforcée :** décodage des URLs encodées (`%3A%2F%2F`, `\x2f`, `\x3a`, `\u003a`, `&#58;`), capture étendue des wrappers (`/lecteur.php?`, `/player.php?`, `/embed.php?`) et suivi 1 niveau d'iframe sur les wrappers.
- **Déblocage Anti-Bot &amp; Sniffer 3× plus rapide (`HeadlessStreamSniffer.kt`) :**
  - Autorisation sécurisée des callbacks internes `data:text/html` et `blob:` utilisés par les challenges JS (`lecteurvideo.com`), tout en gardant le blocage strict de `intent://`, `market://`, `javascript:`, `file://`, `content://` et APK.
  - Filtrage des images/polices lourdes (`.jpg`, `.png`, `.webp`, `.woff2`…) dans la WebView cachée 1×1 (3× plus rapide et moins de RAM sur TV Hisense 907 Mo), détection vidéo par **`Content-Type` HTTP** (même sans extension `.m3u8`/`.mp4`) et sondes plus réactives (`500 ms` / `1,8 s` / `3,8 s`, timeout `7 s`).
- **Cumul Étape 1 (`v6.0.0`) :** choix Dual Diffusion TV (**FNL-TV Wi-Fi 100 % Son AC3/DTS/MKV** ou **Vrai Chromecast d'origine**), télécommande unifiée toujours accessible (`Piloter`, `Play/Pause`, `Seek`, `Volume TV`, `Reprise sur téléphone`) et alerte AC3 exacte.
