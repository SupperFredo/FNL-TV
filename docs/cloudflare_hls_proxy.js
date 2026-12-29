/**
 * FNL-TV x Burra TV v5.3 — Cloudflare Worker Proxy HLS & Xtream IPTV (100 % Gratuit : 100 000 req/jour)
 * Débloque CORS (Access-Control-Allow-Origin: *), les flux HTTP sur HTTPS (Mixed-Content),
 * Xtream Codes (player_api.php, get.php, Live, Films VOD, Séries) et la Traduction IA Web Audio !
 *
 * Déploiement en 1 minute :
 * 1. Ouvre https://dash.cloudflare.com -> Workers & Pages -> Create -> Create Worker
 * 2. Colle ce code et clique sur Deploy
 * 3. Copie ton URL (ex: https://fnltv-proxy.ton-compte.workers.dev) dans Sync / Proxy de FNL-TV Web/iOS/Tesla
 */
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Expose-Headers": "Content-Length, Content-Range, Content-Type, Accept-Ranges",
};

function isXtreamOrIptv(low) {
  return low.includes("player_api.php") || low.includes("get.php") ||
    low.includes("/live/") || low.includes("/movie/") || low.includes("/series/") ||
    low.includes("type=m3u");
}

function pickUpstreamHeaders(targetUrl, incomingRange) {
  const low = targetUrl.toLowerCase();
  const ua = isXtreamOrIptv(low)
    ? "VLC/3.0.20 LibVLC/3.0.20"
    : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
  const h = new Headers({ "User-Agent": ua, "Accept": "*/*" });
  if (incomingRange) h.set("Range", incomingRange);
  if (low.includes("rtp.pt")) { h.set("Origin", "https://www.rtp.pt"); h.set("Referer", "https://www.rtp.pt/play/"); }
  else if (low.includes("cartv.es") || low.includes("aranova.es") || low.includes("aragontv")) { h.set("Origin", "https://www.cartv.es"); h.set("Referer", "https://www.cartv.es/"); }
  else if (low.includes("cross-media.es") || low.includes("telemadrid")) { h.set("Origin", "https://www.telemadrid.es"); h.set("Referer", "https://www.telemadrid.es/"); }
  else if (low.includes("canalsur") || low.includes("interactvty")) { h.set("Origin", "https://www.canalsurmas.es"); h.set("Referer", "https://www.canalsurmas.es/"); }
  else if (low.includes("rtve.es")) { h.set("Origin", "https://www.rtve.es"); h.set("Referer", "https://www.rtve.es/play/"); }
  else if (low.includes("mytvchain")) { h.set("Origin", "https://www.sportenfrance.com"); h.set("Referer", "https://www.sportenfrance.com/"); }
  return h;
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    const reqUrl = new URL(request.url);
    const target = reqUrl.searchParams.get("url");
    if (!target || !/^https?:\/\//i.test(target)) {
      return new Response("FNL-TV Proxy v5.3 OK — passe ?url=https://.../playlist.m3u8", {
        status: 200,
        headers: { ...CORS_HEADERS, "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    try {
      const upstream = await fetch(target, {
        method: request.method,
        headers: pickUpstreamHeaders(target, request.headers.get("Range")),
        redirect: "follow",
      });
      const finalUrl = upstream.url || target;
      const lowFinal = finalUrl.toLowerCase();
      const ct = (upstream.headers.get("content-type") || "").toLowerCase();
      const isRawChannelList = lowFinal.includes("get.php") || (/\.m3u(\?|$)/i.test(lowFinal) && !lowFinal.includes(".m3u8"));
      const maybeHls = !isRawChannelList && (ct.includes("mpegurl") || /\.m3u8(\?|$)/i.test(lowFinal));

      if (maybeHls) {
        const text = await upstream.text();
        const isRealHls = text.includes("#EXT-X-VERSION") || text.includes("#EXT-X-TARGETDURATION") || text.includes("#EXT-X-STREAM-INF") || text.includes("#EXT-X-MEDIA");
        if (isRealHls) {
          const proxyOrigin = `${reqUrl.origin}${reqUrl.pathname}?url=`;
          const wrap = (u) => {
            try {
              const abs = new URL(u.trim(), finalUrl).toString();
              return proxyOrigin + encodeURIComponent(abs);
            } catch { return u; }
          };
          const rewritten = text
            .split(/\r?\n/)
            .map((line) => {
              const t = line.trim();
              if (!t) return line;
              if (t.startsWith("#")) {
                return line.replace(/URI="([^"]+)"/gi, (_, uri) => `URI="${wrap(uri)}"`);
              }
              return wrap(t);
            })
            .join("\n");
          return new Response(rewritten, {
            status: upstream.status,
            headers: { ...CORS_HEADERS, "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8", "Cache-Control": "no-store" },
          });
        }
        return new Response(text, {
          status: upstream.status,
          headers: { ...CORS_HEADERS, "Content-Type": ct || "text/plain; charset=utf-8", "Cache-Control": "no-store" },
        });
      }

      const outHeaders = new Headers(upstream.headers);
      Object.entries(CORS_HEADERS).forEach(([k, v]) => outHeaders.set(k, v));
      return new Response(upstream.body, { status: upstream.status, headers: outHeaders });
    } catch (err) {
      return new Response("Proxy error: " + String(err), { status: 502, headers: CORS_HEADERS });
    }
  },
};
