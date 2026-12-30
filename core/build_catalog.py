#!/usr/bin/env python3
"""
FNL TV v3.0 Multi-Country & European Football Catalog Builder
Agrège et vérifie :
  - 🇪🇸 Espagne : TDTChannels + Free-TV ES + IPTV-org ES
  - 🇵🇹 Portugal : LITUATUI/M3UPT + Free-TV PT + IPTV-org PT
  - 🇫🇷 France : Free-TV FR + IPTV-org FR
  - ⚽ Foot Européen : UCL, Europa League, Conference, Liga Portugal, Premier League/FA Cup, LaLiga, Serie A, Bundesliga
  - 🏒 NHL : DAZN gratuit, TVA Sports, RDS, NHL Officiel, ran NHL
  - 🛡️ Tags Auto-VPN par pays (ES, PT, CH, BE, UK, DE, IE, IT) pour FastestVPN intégré
  - 📅 EPG multi-pays auto-actualisé (ES, PT, FR)
"""

import base64
import json
import re
from urllib.parse import unquote
import unicodedata
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
import xml.etree.ElementTree as ET
import requests

ROOT = Path(__file__).resolve().parent.parent
PRIORITY_FILE = ROOT / "core" / "priority_channels.json"
REPLAYS_FILE = ROOT / "core" / "replays.json"
DOCS_DIR = ROOT / "docs"
DATA_DIR = DOCS_DIR / "data"
ANDROID_FALLBACK = ROOT / "android" / "app" / "src" / "main" / "assets" / "fnltv_fallback.json"

TDT_JSON_URL = "https://www.tdtchannels.com/lists/tv.json"
TDT_M3U_URL = "https://www.tdtchannels.com/lists/tv.m3u8"
FREE_TV_ES_URL = "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_spain.m3u8"
IPTV_ORG_ES_URL = "https://iptv-org.github.io/iptv/countries/es.m3u"

M3UPT_URL = "https://raw.githubusercontent.com/LITUATUI/M3UPT/main/M3U/M3UPT.m3u"
FREE_TV_PT_URL = "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_portugal.m3u8"
IPTV_ORG_PT_URL = "https://iptv-org.github.io/iptv/countries/pt.m3u"

FREE_TV_FR_URL = "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_france.m3u8"
IPTV_ORG_FR_URL = "https://iptv-org.github.io/iptv/countries/fr.m3u"
SCHUMIJO_FR_URL = "https://raw.githubusercontent.com/schumijo/iptv/main/fr.m3u8"

IPTV_ORG_SPORTS_URL = "https://iptv-org.github.io/iptv/categories/sports.m3u"

EPG_URLS = {
    "ES": "https://www.tdtchannels.com/epg/TV.xml.gz",
    "PT": "https://raw.githubusercontent.com/LITUATUI/M3UPT/main/EPG/epg-meo-pt.xml.gz",
    "FR": "https://epg.lat/files/fr.xml.gz",
}

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "fr-FR,fr;q=0.9,es-ES;q=0.8,pt-PT;q=0.8",
}

KNOWN_GEO_ES = [
    "la 1", "la 2", "tdp", "teledeporte", "clan",
    "antena 3", "lasexta", "la sexta", "neox", "nova", "mega", "atreseries",
    "telecinco", "cuatro", "fdf", "energy", "divinity", "boing", "be mad",
    "dmax", "dkiss", "paramount", "gol play", "ten"
]

OPEN_INT_KEYWORDS = [
    "sat", "int", "internacional", "europa", "global", "exterior",
    "cat", "net", "24h", "24 horas", "youtube", "parlamento", "negocios",
    "rtpi", "france 24", "tv5", "euronews", "arte", "red bull", "fifa", "real madrid tv"
]


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFKD", text or "")
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", text.lower()).strip()


def slugify(text: str) -> str:
    s = normalize(text)
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    return s or "channel"


def make_short_code(name: str) -> str:
    words = [w for w in re.split(r"[^A-Za-z0-9]+", name or "") if w]
    if not words:
        return "TV"
    if len(words) == 1:
        return words[0][:4].upper()
    return "".join(w[0] for w in words[:3]).upper()[:4]


def is_likely_geo_blocked(name: str, country: str, explicit_geo: bool = False) -> bool:
    n = normalize(name)
    if any(k in n for k in OPEN_INT_KEYWORDS):
        return False
    if country == "FR":
        return False
    if explicit_geo:
        return True
    if country == "ES":
        for kw in KNOWN_GEO_ES:
            if n == kw or n.startswith(kw + " "):
                return True
    return False


DEAD_STREAM_PATTERNS = (
    "telemadridhls2-live-hls.secure2.footprint.net",
    "telemadrid-23.secure2.footprint.net",
    "rbmn-live.akamaized.net/hls/live/590964/borb-at/master.m3u8",
)


def is_known_dead_url(url: str) -> bool:
    low = (url or "").lower()
    return any(p in low for p in DEAD_STREAM_PATTERNS)


def check_hls_status(url: str, timeout: int = 7) -> str:
    """Retourne 'ALIVE' (HTTP 200+M3U8), 'MAYBE_GEO' (HTTP 403/451 possible blocage IP Azure US) ou 'DEAD' (404/DNS/DRM)."""
    if not url or not url.startswith("http") or is_known_dead_url(url):
        return "DEAD"
    try:
        req_headers = dict(HEADERS)
        low_u = url.lower()
        if "rtp.pt" in low_u:
            req_headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0"
            req_headers["Origin"] = "https://www.rtp.pt"
            req_headers["Referer"] = "https://www.rtp.pt/play/"
        elif "cartv.es" in low_u or "aragontv" in low_u:
            req_headers["Origin"] = "https://www.cartv.es"
            req_headers["Referer"] = "https://www.cartv.es/"
        elif "telemadrid" in low_u and "live.telemadrid.cross-media.es" not in low_u:
            req_headers["Origin"] = "https://www.telemadrid.es"
            req_headers["Referer"] = "https://www.telemadrid.es/emision-en-directo-telemadrid-int/"
        elif "rtve.es" in low_u:
            req_headers["Referer"] = "https://www.rtve.es/play/"
        elif "netplus.ch" in low_u:
            pass
        elif "interactvty.pro" in low_u or "canalsur" in low_u:
            req_headers["Origin"] = "https://www.canalsurmas.es"
            req_headers["Referer"] = "https://www.canalsurmas.es/"

        r = requests.get(url, headers=req_headers, timeout=timeout, stream=True, allow_redirects=True)
        code = r.status_code
        if code in (401, 403, 451):
            r.close()
            return "MAYBE_GEO"
        if code in (404, 410):
            r.close()
            return "DEAD"
        if code not in (200, 206):
            r.close()
            return "TIMEOUT"
        ct = (r.headers.get("Content-Type") or "").lower()
        chunk = next(r.iter_content(chunk_size=2048), b"")
        r.close()
        text = chunk.decode("utf-8", errors="ignore").lstrip("\ufeff \t\r\n")
        if "text/html" in ct or text.startswith("<html") or text.startswith("<!doc"):
            return "DEAD"
        up = text.upper()
        if "SAMPLE-AES" in up or "WIDEVINE" in up:
            return "DEAD"
        if text.startswith("#EXTM3U") or ("<MPD" in text) or ("#EXT-X-" in text):
            return "ALIVE"
        return "DEAD"
    except Exception:
        return "TIMEOUT"


def check_hls_alive(url: str) -> bool:
    return check_hls_status(url) == "ALIVE"


def resolve_youtube_live(
    channel_id: Optional[str],
    handle: Optional[str] = None,
    exclude_keywords: Optional[List[str]] = None
) -> Dict[str, Any]:
    exclude = [normalize(k) for k in (exclude_keywords or [])]
    embed_permanent = (
        f"https://www.youtube.com/embed/live_stream?channel={channel_id}&autoplay=1&playsinline=1"
        if channel_id else None
    )
    fallback_watch = (
        f"https://www.youtube.com/channel/{channel_id}/live"
        if channel_id else (f"https://www.youtube.com/{handle}/live" if handle else None)
    )
    result: Dict[str, Any] = {
        "channel_id": channel_id,
        "video_id": None,
        "watch_url": fallback_watch,
        "embed_url": embed_permanent,
        "is_live": False,
    }

    YT_HEADERS = {
        **HEADERS,
        "Accept-Language": "fr-FR,fr;q=0.9,es;q=0.8,en;q=0.7",
        "Cookie": "CONSENT=YES+cb.20240101-00-p0.fr+FX+999; SOCS=CAI",
    }
    streams_urls = []
    if channel_id:
        streams_urls.append(f"https://www.youtube.com/channel/{channel_id}/live?ucbcb=1")
    if handle:
        streams_urls.append(f"https://www.youtube.com/{handle}/live?ucbcb=1")
        streams_urls.append(f"https://www.youtube.com/{handle}/streams?ucbcb=1")
    if channel_id:
        streams_urls.append(f"https://www.youtube.com/channel/{channel_id}/streams?ucbcb=1")

    for url in streams_urls:
        try:
            resp = requests.get(url, headers=YT_HEADERS, timeout=10)
            if resp.status_code != 200:
                continue
            html = resp.text
            if not result["channel_id"]:
                cid_m = re.search(r'"externalId":"(UC[a-zA-Z0-9_-]{22})"', html)
                if cid_m:
                    result["channel_id"] = cid_m.group(1)
                    result["embed_url"] = (
                        f"https://www.youtube.com/embed/live_stream?channel={result['channel_id']}&autoplay=1&playsinline=1"
                    )
            candidates = re.findall(
                r'"videoId":"([a-zA-Z0-9_-]{11})".{0,1200}?"title":\{"runs":\[\{"text":"([^"]{1,180})".{0,1500}?"LIVE"',
                html
            )
            for vid, title in candidates:
                nt = normalize(title)
                if any(ex in nt for ex in exclude):
                    continue
                result["video_id"] = vid
                result["watch_url"] = f"https://www.youtube.com/watch?v={vid}"
                result["embed_url"] = f"https://www.youtube.com/embed/{vid}?autoplay=1&playsinline=1"
                result["is_live"] = True
                return result
        except Exception:
            pass

    live_urls = []
    if channel_id:
        live_urls.append(f"https://www.youtube.com/channel/{channel_id}/live")
    if handle:
        live_urls.append(f"https://www.youtube.com/{handle}/live")

    for url in live_urls:
        try:
            resp = requests.get(url, headers=HEADERS, timeout=9)
            if resp.status_code == 200:
                html = resp.text
                is_live = '"isLive":true' in html or '"isLiveNow":true' in html
                m = re.search(r'"canonicalUrl":"https://www\.youtube\.com/watch\?v=([a-zA-Z0-9_-]{11})"', html)
                if not m:
                    m = re.search(r'<link rel="canonical" href="https://www\.youtube\.com/watch\?v=([a-zA-Z0-9_-]{11})"', html)
                if m and is_live:
                    vid = m.group(1)
                    result["video_id"] = vid
                    result["watch_url"] = f"https://www.youtube.com/watch?v={vid}"
                    result["embed_url"] = f"https://www.youtube.com/embed/{vid}?autoplay=1&playsinline=1"
                    result["is_live"] = True
                    return result
        except Exception:
            pass

    return result


def parse_m3u(content: str, country: str, source_name: str, skip_radio: bool = True) -> List[Dict[str, Any]]:
    channels = []
    lines = [line.strip() for line in content.splitlines() if line.strip()]
    current_meta: Optional[Dict[str, Any]] = None

    for line in lines:
        if line.startswith("#EXTINF:"):
            tvg_id = re.search(r'tvg-id="([^"]*)"', line)
            tvg_logo = re.search(r'tvg-logo="([^"]*)"', line)
            group = re.search(r'group-title="([^"]*)"', line)
            raw_name = line.split(",")[-1].strip()
            group_str = group.group(1) if group else country

            if skip_radio and ("radio" in normalize(group_str) or "rádio" in normalize(group_str)):
                current_meta = None
                continue

            geo_hint = "geo-blocked" in raw_name.lower() or "drm" in raw_name.lower()
            clean_name = re.sub(r"\s*\([^)]*p\)", "", raw_name)
            clean_name = re.sub(r"\s*\[[^\]]*\]", "", clean_name)
            clean_name = re.sub(r"\s*\(DRM\)", "", clean_name, flags=re.IGNORECASE).strip()

            current_meta = {
                "country": country,
                "name": clean_name or raw_name,
                "epg_id": tvg_id.group(1) if tvg_id else "",
                "logo": tvg_logo.group(1) if tvg_logo else "",
                "region": group_str,
                "web": "",
                "replay_url": "",
                "geo_hint": geo_hint,
                "source": source_name,
            }
        elif not line.startswith("#") and current_meta:
            url = line.split("|")[0].strip()
            if not url.startswith("http"):
                current_meta = None
                continue
            fmt = "youtube" if ("youtube.com" in url or "youtu.be" in url) else ("dash" if ".mpd" in url else "hls")
            current_meta["streams"] = [{"url": url, "format": fmt, "source": source_name}]
            geo = is_likely_geo_blocked(current_meta["name"], country, current_meta.pop("geo_hint", False))
            current_meta["geo_es"] = geo
            current_meta["required_vpn"] = country if (geo and country in ("ES", "PT", "UK", "CH", "BE", "DE", "IE", "IT")) else None
            channels.append(current_meta)
            current_meta = None
    return channels


def fetch_tdt_spain() -> List[Dict[str, Any]]:
    channels: List[Dict[str, Any]] = []
    try:
        r = requests.get(TDT_JSON_URL, headers=HEADERS, timeout=20)
        r.raise_for_status()
        data = r.json()
        for country in data.get("countries", []):
            if normalize(country.get("name", "")) not in ("spain", "espana", "es"):
                continue
            for ambit in country.get("ambits", []):
                ambit_name = ambit.get("name", "España")
                for ch in ambit.get("channels", []):
                    name = (ch.get("name") or "").strip()
                    if not name:
                        continue
                    streams = []
                    geo_flag = False
                    for opt in ch.get("options", []):
                        url = (opt.get("url") or "").strip()
                        if not url:
                            continue
                        fmt_raw = (opt.get("format") or "").lower()
                        if opt.get("geo2") or opt.get("geo"):
                            geo_flag = True
                        if "youtube" in url or "youtu.be" in url or fmt_raw == "youtube":
                            fmt = "youtube"
                        elif fmt_raw == "mpd" or ".mpd" in url:
                            fmt = "dash"
                        else:
                            fmt = "hls"
                        streams.append({"url": url, "format": fmt, "source": "TDTChannels"})
                    if streams or ch.get("web"):
                        geo = is_likely_geo_blocked(name, "ES", geo_flag)
                        channels.append({
                            "country": "ES",
                            "name": name,
                            "epg_id": ch.get("epg_id") or "",
                            "logo": ch.get("logo") or "",
                            "region": ambit_name,
                            "web": ch.get("web") or "",
                            "replay_url": ch.get("web") or "",
                            "geo_es": geo,
                            "required_vpn": "ES" if geo else None,
                            "streams": streams,
                            "source": "TDTChannels",
                        })
        if channels:
            return channels
    except Exception as e:
        print(f"[ES/TDT] Erreur tv.json: {e}")

    try:
        r = requests.get(TDT_M3U_URL, headers=HEADERS, timeout=20)
        r.raise_for_status()
        return parse_m3u(r.text, "ES", "TDTChannels-M3U")
    except Exception:
        return []


def fetch_m3u_source(url: str, country: str, name: str, limit: int = 0) -> List[Dict[str, Any]]:
    try:
        r = requests.get(url, headers=HEADERS, timeout=20)
        r.raise_for_status()
        parsed = parse_m3u(r.text, country, name)
        items = parsed[:limit] if limit and limit > 0 else parsed
        print(f"[{country}/{name}] {len(items)} entrées chargées (scan complet A-Z)")
        return items
    except Exception as e:
        print(f"[{country}/{name}] Erreur: {e}")
        return []


def map_category(country: str, region: str, geo_blocked: bool) -> str:
    if country == "PT":
        return "🇵🇹 Portugal — Direct FR" if not geo_blocked else "🇵🇹 Portugal (Auto-VPN PT)"
    if country == "FR":
        return "🇫🇷 France — TNT & Infos"
    if country in ("FOOT", "NHL", "SPORT"):
        return "⚽ Sport"
    if country == "NHL":
        return "🏒 NHL — Hockey"
    r = normalize(region)
    if "general" in r or "nacional" in r or "estatal" in r:
        return "🇪🇸 Espagne (Auto-VPN ES)" if geo_blocked else "🇪🇸 Espagne — Direct FR"
    if any(k in r for k in ["deport", "sport"]):
        return "⚽ Sport ES"
    return f"📍 {region}" if region and normalize(region) not in ("undefined", "spain", "espana", "es") else "🇪🇸 Espagne — Direct FR"


def dedupe_streams(streams: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    seen, out = set(), []
    for s in streams:
        u = (s.get("url") or "").strip()
        if u and u not in seen:
            seen.add(u)
            out.append(s)
    return out


from urllib.parse import urlparse

_LOGO_CHECK_CACHE: Dict[str, bool] = {}

def check_logo_alive(url: str) -> bool:
    if not url or not url.startswith("http"):
        return False
    if url in _LOGO_CHECK_CACHE:
        return _LOGO_CHECK_CACHE[url]
    try:
        logo_hdrs = dict(HEADERS)
        if "wikimedia.org" in url.lower():
            logo_hdrs["User-Agent"] = "FNL TV/11.4 (https://github.com/SupperFredo/FNL TV)"
        r = requests.get(url, headers=logo_hdrs, timeout=5, stream=True, allow_redirects=True)
        ctype = (r.headers.get("Content-Type") or "").lower()
        ok = r.status_code == 200 and ("image" in ctype or url.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".svg")))
        r.close()
        _LOGO_CHECK_CACHE[url] = ok
        return ok
    except Exception:
        _LOGO_CHECK_CACHE[url] = False
        return False

def favicon_for_url(web_url: str) -> str:
    if not web_url or not web_url.startswith("http"):
        return ""
    try:
        host = urlparse(web_url).netloc
        if host:
            return f"https://www.google.com/s2/favicons?sz=128&domain={host}"
    except Exception:
        pass
    return ""

def pick_best_verified_logo(candidates: List[str], web_url: str = "") -> str:
    clean = []
    seen = set()
    for c in candidates:
        u = (c or "").strip()
        if u.startswith("http") and u not in seen and "tdtchannels.com/images/tv/" not in u:
            seen.add(u)
            clean.append(u)
    for u in clean:
        if check_logo_alive(u):
            return u
    fav = favicon_for_url(web_url)
    if fav:
        return fav
    return clean[0] if clean else ""

def prefer_logo(current: str, candidate: str) -> str:
    if not candidate or not candidate.startswith("http") or "tdtchannels.com/images/tv/" in candidate:
        return current
    if not current or "tdtchannels.com/images/tv/" in current:
        return candidate
    if "wikimedia.org" in current and "wikimedia.org" not in candidate:
        return candidate
    return current



REPLAY_SOURCES_FILE = ROOT / "core" / "replay_sources.json"

YT_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "fr-FR,fr;q=0.9,es-ES;q=0.8,pt-PT;q=0.8,en;q=0.7",
    "Cookie": "CONSENT=PENDING+987; SOCS=CAESHAgBEhJnd3NfMjAyMzA4MTAtMF9SQzIaAmZyIAEaBgiAo_CmBg",
}


def resolve_yt_channel_id(handle: Optional[str]) -> Optional[str]:
    """Résout de façon fiable un @handle YouTube en ID UC... (contourne l'écran de consentement EU)."""
    if not handle:
        return None
    clean_handle = handle.strip()
    if not clean_handle.startswith("@"):
        clean_handle = "@" + clean_handle

    urls = [
        f"https://www.youtube.com/{clean_handle}?ucbcb=1",
        f"https://www.youtube.com/{clean_handle}/videos?ucbcb=1",
    ]
    patterns = [
        r'"externalId":"(UC[a-zA-Z0-9_-]{22})"',
        r'"channelId":"(UC[a-zA-Z0-9_-]{22})"',
        r'<meta\s+itemprop="identifier"\s+content="(UC[a-zA-Z0-9_-]{22})"',
        r'https://www\.youtube\.com/channel/(UC[a-zA-Z0-9_-]{22})',
        r'"browseId":"(UC[a-zA-Z0-9_-]{22})"',
    ]
    for url in urls:
        try:
            r = requests.get(url, headers=YT_HEADERS, timeout=12, allow_redirects=True)
            if r.status_code != 200:
                continue
            html = r.text
            for pat in patterns:
                m = re.search(pat, html)
                if m:
                    return m.group(1)
        except Exception:
            continue
    return None


def fetch_single_replay_feed(src: Dict[str, Any]) -> Dict[str, Any]:
    cid = src.get("channel_id") or resolve_yt_channel_id(src.get("handle"))
    if not cid:
        print(f"[ReplayRSS] Handle non résolu : {src.get('source_name')} ({src.get('handle')})")
        return {"channel_id": None, "items": []}

    rss_url = f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
    items: List[Dict[str, Any]] = []
    try:
        r = requests.get(rss_url, headers=YT_HEADERS, timeout=12)
        if r.status_code != 200:
            return {"channel_id": cid, "items": []}
        root = ET.fromstring(r.content)
        ns = {
            "atom": "http://www.w3.org/2005/Atom",
            "yt": "http://www.youtube.com/xml/schemas/2015",
            "media": "http://search.yahoo.com/mrss/",
        }
        max_n = int(src.get("max_items", 6))
        verified_logo = pick_best_verified_logo([src.get("logo", "")])
        for entry in root.findall("atom:entry", ns)[:max_n]:
            vid_el = entry.find("yt:videoId", ns)
            title_el = entry.find("atom:title", ns)
            pub_el = entry.find("atom:published", ns)
            if vid_el is None or title_el is None:
                continue
            vid = (vid_el.text or "").strip()
            title = (title_el.text or "").strip()
            if not vid or not title:
                continue
            pub_raw = (pub_el.text or "")[:16].replace("T", " ") if pub_el is not None else ""
            items.append({
                "id": f"rv_{vid}",
                "video_id": vid,
                "stream_url": "",
                "title": title,
                "category": src["category"],
                "source_id": src.get("id", ""),
                "source_name": src["source_name"],
                "source_logo": verified_logo or src.get("logo", ""),
                "thumbnail": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
                "published_at": pub_raw,
                "watch_url": f"https://www.youtube.com/watch?v={vid}",
                "embed_url": f"https://www.youtube.com/embed/{vid}?autoplay=1&playsinline=1",
            })
    except Exception as e:
        print(f"[ReplayRSS] {src.get('source_name')}: {e}")
    return {"channel_id": cid, "items": items}



def fetch_arte_native_replays() -> List[Dict[str, Any]]:
    """Récupère de vrais replays complets ARTE.tv (MP4/HLS directs jouables nativement dans ExoPlayer + hors ligne !)."""
    out: List[Dict[str, Any]] = []
    try:
        r = requests.get("https://api.arte.tv/api/emac/v4/fr/web/zones/MOST_VIEWED/content?limit=15", headers=HEADERS, timeout=12)
        if r.status_code != 200:
            return out
        data = r.json()
        for item in (data.get("value", {}).get("data") or [])[:12]:
            pid = item.get("programId")
            title = (item.get("title") or "").strip()
            if not pid or not title:
                continue
            thumb = ""
            imgs = item.get("mainImage", {}).get("url") or ""
            if imgs:
                thumb = imgs.replace("__SIZE__", "620x350")
            # Résoudre le vrai flux HLS/MP4 via l'API publique ARTE player v2
            stream_url = ""
            try:
                pr = requests.get(f"https://api.arte.tv/api/player/v2/config/fr/{pid}", headers=HEADERS, timeout=8)
                if pr.status_code == 200:
                    streams = pr.json().get("data", {}).get("attributes", {}).get("streams") or []
                    for st in streams:
                        u = st.get("url") or ""
                        if u.startswith("http") and (".m3u8" in u or ".mp4" in u):
                            stream_url = u
                            break
            except Exception:
                pass
            if stream_url:
                out.append({
                    "id": f"arte_{pid}",
                    "video_id": "",
                    "stream_url": stream_url,
                    "title": f"[Complet] {title}",
                    "category": "FR",
                    "source_id": "arte_vod",
                    "source_name": "ARTE.tv Replay Complet",
                    "source_logo": "https://raw.githubusercontent.com/tv-logo/tv-logos/main/countries/france/arte-fr.png",
                    "thumbnail": thumb,
                    "published_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M"),
                    "watch_url": f"https://www.arte.tv/fr/videos/{pid}/",
                    "embed_url": "",
                })
    except Exception as e:
        print(f"[ARTE VOD] {e}")
    print(f"[ARTE VOD] {len(out)} replays complets MP4/HLS natifs ajoutés")
    return out


def fetch_rtve_native_replays() -> List[Dict[str, Any]]:
    """Récupère les derniers replays publics RTVE Play (La 1, La 2, Teledeporte) avec miniatures HD."""
    out: List[Dict[str, Any]] = []
    try:
        r = requests.get("https://www.rtve.es/api/videos.json?size=15", headers=HEADERS, timeout=12)
        if r.status_code != 200:
            return out
        items = (r.json().get("page", {}).get("items") or [])[:12]
        for it in items:
            vid_id = str(it.get("id") or "").strip()
            title = (it.get("longTitle") or it.get("title") or "").strip()
            if not vid_id or not title:
                continue
            thumb = (it.get("thumbnail") or "").strip()
            page_url = (it.get("htmlUrl") or "").strip()
            # Essayer de trouver un flux MP4/HLS public dans qualities si présent
            stream_url = ""
            for q in (it.get("qualities") or []):
                u = (q.get("filePath") or "").strip()
                if u.startswith("http") and (".m3u8" in u or ".mp4" in u):
                    stream_url = u
                    break
            if stream_url:
                out.append({
                    "id": f"rtve_{vid_id}",
                    "video_id": "",
                    "stream_url": stream_url,
                    "title": f"[RTVE] {title}",
                    "category": "ES",
                    "source_id": "rtve_vod",
                    "source_name": "RTVE Play Complet",
                    "source_logo": "https://raw.githubusercontent.com/tv-logo/tv-logos/main/countries/spain/la-1-es.png",
                    "thumbnail": thumb,
                    "published_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M"),
                    "watch_url": page_url,
                    "embed_url": "",
                })
    except Exception as e:
        print(f"[RTVE VOD] {e}")
    print(f"[RTVE VOD] {len(out)} replays directs RTVE ajoutés")
    return out

def fetch_all_native_replays() -> Dict[str, Any]:
    if not REPLAY_SOURCES_FILE.exists():
        return {"videos": [], "resolved_sources": []}
    sources = json.loads(REPLAY_SOURCES_FILE.read_text(encoding="utf-8"))
    all_vids: List[Dict[str, Any]] = []
    resolved_sources: List[Dict[str, Any]] = []

    with ThreadPoolExecutor(max_workers=10) as pool:
        futures = {pool.submit(fetch_single_replay_feed, s): s for s in sources}
        for fut in as_completed(futures):
            src = futures[fut]
            try:
                res = fut.result()
                all_vids.extend(res.get("items", []))
                if res.get("channel_id"):
                    resolved_sources.append({
                        "id": src.get("id", ""),
                        "category": src["category"],
                        "source_name": src["source_name"],
                        "channel_id": res["channel_id"],
                        "logo": src.get("logo", ""),
                    })
            except Exception:
                pass

    all_vids.extend(fetch_arte_native_replays())
    all_vids.extend(fetch_rtve_native_replays())
    seen = set()
    unique = []
    for v in sorted(all_vids, key=lambda x: x.get("published_at", ""), reverse=True):
        dedup_k = v.get("video_id") or v.get("id")
        if dedup_k and dedup_k not in seen:
            seen.add(dedup_k)
            unique.append(v)
    print(f"[ReplayRSS] {len(unique)} vidéos Replay 100% natives chargées depuis {len(resolved_sources)}/{len(sources)} sources")
    return {"videos": unique, "resolved_sources": resolved_sources}



RADIO_EXCLUDE_HINTS = (
    "radio", "rádio", "antena 1", "antena 2", "antena 3", "rfm", "mega hits",
    "cidade fm", "renascença", "renascenca", "m80", "tsf", "smooth fm",
    "france inter", "france culture", "france bleu", "rtl2", "nrj radio", "skyrock", "nostalgie"
)
SPANISH_FORCE_HINTS = (
    "tve", "rtve", "canal 24 horas", "la 1", "la 2", "teledeporte", "tvg", "galicia",
    "extremadura", "canal sur", "andalucia", "andalucía", "aragon", "aragón",
    "telemadrid", "tv3", "3cat", "etb", "eitb", "antena 3", "lasexta", "telecinco",
    "cuatro", "neox", "nova", "atres", "trece", "real madrid", "barca", "barça",
    "sevilla fc", "betis", "espanol", "español", "castilla", "valencia", "murcia",
    "canarias", "asturias", "navarra", "rioja", "cantabria", "baleares", "ib3", "apunt", "à punt"
)
FRENCH_FORCE_HINTS = (
    "tf1", "france 2", "france 3", "france 4", "france 5", "franceinfo", "france 24",
    "m6", "w9", "tmc", "tfx", "cnews", "bfm", "lci", "arte fr", "tv5monde", "gulli", "6ter", "rmc decouverte"
)
PORTUGUESE_FORCE_HINTS = (
    "rtp", "sic", "tvi", "cnn portugal", "cmtv", "porto canal", "canal 11", "sport tv",
    "beira baixa", "kuriakos", "cancao nova", "canção nova", "artv", "a bola", "benfica", "sporting", "noticias ao minuto"
)
SPORT_FORCE_HINTS = (
    "sport", "foot", "futebol", "futbol", "fútbol", "soccer", "nhl", "hockey", "nba",
    "basket", "tennis", "f1", "formula 1", "motogp", "racing", "motorsport", "ufc", "boxe",
    "boxing", "mma", "rugby", "golf", "cycling", "eurosport", "bein", "dazn", "red bull",
    "fifa", "uefa", "teledeporte", "gol play", "real madrid tv", "canal 11", "l'equipe", "lequipe",
    "tva sports", "rds", "sky sports", "premier league", "laliga", "serie a", "bundesliga"
)

def sanitize_strict_country(name: str, group: str, url: str, default_country: str) -> Optional[str]:
    low = f"{name} {group}".lower()
    url_low = url.lower()
    if any(r in low for r in RADIO_EXCLUDE_HINTS) or "radio" in group.lower():
        return None
    if default_country in ("FOOT", "NHL", "SPORT") or any(s in low for s in SPORT_FORCE_HINTS):
        return "SPORT"
    if default_country == "PT":
        if any(es in low for es in SPANISH_FORCE_HINTS) or ".es/" in url_low:
            if not any(pt in low for pt in PORTUGUESE_FORCE_HINTS):
                return "ES"
        if any(fr in low for fr in FRENCH_FORCE_HINTS):
            return "FR"
        foreign_noise = (
            "al jazeera", "cgtn", "nhk", "dw ", "deutsche welle", "euronews en",
            "bbc world", "cnn int", "bloomberg", "cnbc", "sky news", "france 24 en",
            "telesur", "cubavision", "record tv", "globo", "sbt", "band "
        )
        if any(fn in low for fn in foreign_noise):
            return None
    if default_country == "ES":
        if any(pt in low for pt in PORTUGUESE_FORCE_HINTS) and "real madrid" not in low:
            return "PT"
        if any(fr in low for fr in FRENCH_FORCE_HINTS):
            return "FR"
    if default_country == "FR":
        if any(pt in low for pt in PORTUGUESE_FORCE_HINTS):
            return "PT"
        if any(es in low for es in SPANISH_FORCE_HINTS):
            return "ES"
    return default_country


def enrich_beira_baixa_channel(p: Dict[str, Any], yt_info: Optional[Dict[str, Any]], yt_streams: List[Dict[str, Any]]) -> Tuple[Optional[Dict[str, Any]], List[Dict[str, Any]], str]:
    """Résout le dernier direct / la dernière émission de Beira Baixa TV (@BeiraBaixaTv + WP API beirabaixatv.pt)."""
    web_url = p.get("web_player", "https://www.beirabaixatv.pt/")
    # 1. Chercher le dernier article "EM DIRETO: BEIRA BAIXA TV" sur beirabaixatv.pt
    try:
        r = requests.get("https://www.beirabaixatv.pt/wp-json/wp/v2/posts?search=em+direto&per_page=1", headers=HEADERS, timeout=10)
        if r.status_code == 200:
            posts = r.json()
            if isinstance(posts, list) and posts:
                link = (posts[0].get("link") or "").strip()
                if link.startswith("http"):
                    web_url = link
                # Si l'article embarque une vidéo YouTube, l'extraire !
                content_html = (posts[0].get("content", {}).get("rendered") or "")
                m_yt = re.search(r'(?:youtube\.com/embed/|youtu\.be/|youtube\.com/watch\?v=)([a-zA-Z0-9_-]{11})', content_html)
                if m_yt:
                    vid = m_yt.group(1)
                    yt_info = {
                        "channel_id": (yt_info or {}).get("channel_id"),
                        "video_id": vid,
                        "watch_url": f"https://www.youtube.com/watch?v={vid}",
                        "embed_url": f"https://www.youtube.com/embed/{vid}?autoplay=1&playsinline=1",
                        "is_live": False,
                    }
                    yt_streams = [{"url": yt_info["watch_url"], "format": "youtube", "source": "BeiraBaixa-Direct", "verified": True}]
                    return yt_info, yt_streams, web_url
    except Exception:
        pass

    # 2. Si @BeiraBaixaTv n'est pas en live 24/7, charger la dernière vidéo RSS pour éviter "Vidéo non disponible" !
    if not (yt_info and yt_info.get("video_id")):
        cid = (yt_info or {}).get("channel_id") or resolve_yt_channel_id("@BeiraBaixaTv")
        if cid:
            try:
                rr = requests.get(f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}", headers=YT_HEADERS, timeout=10)
                if rr.status_code == 200:
                    mv = re.search(r"<yt:videoId>([a-zA-Z0-9_-]{11})</yt:videoId>", rr.text)
                    if mv:
                        vid = mv.group(1)
                        yt_info = {
                            "channel_id": cid,
                            "video_id": vid,
                            "watch_url": f"https://www.youtube.com/watch?v={vid}",
                            "embed_url": f"https://www.youtube.com/embed/{vid}?autoplay=1&playsinline=1",
                            "is_live": False,
                        }
                        yt_streams = [{"url": yt_info["watch_url"], "format": "youtube", "source": "BeiraBaixa-YouTube", "verified": True}]
            except Exception:
                pass
    return yt_info, yt_streams, web_url


def _extract_m3u8_urls(html: str) -> List[str]:
    norm = html.replace("\\/", "/").replace("&amp;", "&")
    found = re.findall(r'https?://[^\s"\'<>\\]+\.m3u8(?:\?[^\s"\'<>\\]*)?', norm, flags=re.IGNORECASE)
    out = []
    for u in found:
        u = u.rstrip(",;)]")
        if u not in out and not is_known_dead_url(u):
            out.append(u)
    return out


def fetch_official_page_hls(channel_id: str) -> List[Dict[str, Any]]:
    """Extrait les flux .m3u8 frais depuis les pages officielles RTP Play, CARTV Aragón et Telemadrid INT."""
    rtp_map = {
        "rtp_1": "rtp1",
        "rtp_2": "rtp2",
        "rtp_3": "rtp3",
        "rtp_internacional": "rtpinternacional",
        "rtp_acores": "rtpacores",
        "rtp_madeira": "rtpmadeira",
    }
    urls: List[str] = []
    try:
        if channel_id in rtp_map:
            slug = rtp_map[channel_id]
            rtp_hdrs = {**HEADERS, "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0", "Referer": "https://www.rtp.pt/play/"}
            for page_url in (f"https://www.rtp.pt/play/direto/{slug}", f"https://www.rtp.pt/play/direto/{slug}?mobile=1"):
                r = requests.get(page_url, headers=rtp_hdrs, timeout=10)
                if r.status_code != 200:
                    continue
                html = r.text
                urls.extend(_extract_m3u8_urls(html))
                # Décode les tableaux JS .join("") et .join("/") (URL-encodés, Base64 ou mixtes)
                for m in re.finditer(r'\[\s*((?:["\'][^"\']*["\']\s*,?\s*){2,})\s*\]\s*\.join\s*\(\s*["\']([^"\']*)["\']\s*\)', html):
                    sep = m.group(2)
                    joined = sep.join(re.findall(r'["\']([^"\']*)["\']', m.group(1)))
                    for cand in (joined.replace("\\/", "/"), unquote(joined.replace("\\/", "/"))):
                        if cand.startswith("http") and ".m3u8" in cand.lower():
                            urls.append(cand)
                        try:
                            dec = unquote(base64.b64decode(cand).decode("utf-8", errors="ignore")).strip()
                            if dec.startswith("http") and ".m3u8" in dec.lower():
                                urls.append(dec)
                        except Exception:
                            pass
                for m in re.finditer(r'atob\s*\(\s*(?:decodeURIComponent\s*\(\s*)?["\']([A-Za-z0-9+/=%_-]{24,})["\']', html):
                    raw_b = m.group(1)
                    for cand_b in (raw_b, unquote(raw_b)):
                        try:
                            dec = unquote(base64.b64decode(cand_b).decode("utf-8", errors="ignore")).strip()
                            if dec.startswith("http") and ".m3u8" in dec.lower():
                                urls.append(dec)
                        except Exception:
                            pass
                if urls:
                    break
        elif channel_id == "aragon_tv_int":
            for page in ("https://www.cartv.es/aragonnoticias/directo", "https://www.aragontelevision.es/directo"):
                r = requests.get(page, headers=HEADERS, timeout=10)
                if r.status_code == 200:
                    urls.extend([u for u in _extract_m3u8_urls(r.text) if "netplus.ch" not in u.lower()])
                    if urls:
                        break
        elif channel_id == "telemadrid_int":
            r = requests.get("https://www.telemadrid.es/emision-en-directo-telemadrid-int/", headers=HEADERS, timeout=10)
            if r.status_code == 200:
                urls.extend(_extract_m3u8_urls(r.text))
        elif channel_id in ("sport_teledeporte_es", "la1_rtve_es", "tve_24h"):
            rtve_pages = {
                "sport_teledeporte_es": "https://www.rtve.es/play/videos/directo/deportes/tdp/",
                "la1_rtve_es": "https://www.rtve.es/play/videos/directo/canales-lineales/la-1/",
                "tve_24h": "https://www.rtve.es/play/videos/directo/canales-lineales/24h/",
            }
            r = requests.get(rtve_pages[channel_id], headers={**HEADERS, "Referer": "https://www.rtve.es/play/"}, timeout=10)
            if r.status_code == 200:
                urls.extend(_extract_m3u8_urls(r.text))
    except Exception:
        pass
    seen = set()
    res = []
    for u in urls:
        if u not in seen:
            seen.add(u)
            res.append({"url": u, "format": "hls", "source": "Official-Page"})
    return res

def build() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    priorities = json.loads(PRIORITY_FILE.read_text(encoding="utf-8"))
    replays = json.loads(REPLAYS_FILE.read_text(encoding="utf-8"))
    for rp in replays:
        rp["logo"] = pick_best_verified_logo([rp.get("logo", "")], rp.get("url", ""))

    all_raw: List[Dict[str, Any]] = []
    # Scan COMPLET A-Z de toutes les sources pour ne rater aucune chaîne prioritaire (Telemadrid, TV3, TVG, RTP, SIC, TVI, Teledeporte, Red Bull...)
    all_raw.extend(fetch_tdt_spain())
    all_raw.extend(fetch_m3u_source(FREE_TV_ES_URL, "ES", "Free-TV-ES", limit=0))
    all_raw.extend(fetch_m3u_source(IPTV_ORG_ES_URL, "ES", "IPTV-org-ES", limit=0))

    all_raw.extend(fetch_m3u_source(M3UPT_URL, "PT", "M3UPT", limit=0))
    all_raw.extend(fetch_m3u_source(FREE_TV_PT_URL, "PT", "Free-TV-PT", limit=0))
    all_raw.extend(fetch_m3u_source(IPTV_ORG_PT_URL, "PT", "IPTV-org-PT", limit=0))

    all_raw.extend(fetch_m3u_source(FREE_TV_FR_URL, "FR", "Free-TV-FR", limit=0))
    all_raw.extend(fetch_m3u_source(IPTV_ORG_FR_URL, "FR", "IPTV-org-FR", limit=0))
    all_raw.extend(fetch_m3u_source(SCHUMIJO_FR_URL, "FR", "Schumijo-FR", limit=0))

    sports_raw = fetch_m3u_source(IPTV_ORG_SPORTS_URL, "SPORT", "IPTV-org-Sport", limit=0)
    for sp in sports_raw:
        sp["country"] = "SPORT"
        all_raw.append(sp)

    merged_map: Dict[str, Dict[str, Any]] = {}
    for ch in all_raw:
        first_u = ch["streams"][0]["url"] if ch.get("streams") else ""
        strict_c = sanitize_strict_country(ch.get("name", ""), ch.get("region", ""), first_u, ch["country"])
        if not strict_c:
            continue
        ch["country"] = strict_c
        c = strict_c
        key = f"{c}:{normalize(ch['name'])}"
        if not normalize(ch["name"]):
            continue
        if key not in merged_map:
            merged_map[key] = {
                "id": f"{c.lower()}_{slugify(ch['name'])}",
                "rank": 999,
                "country": c,
                "required_vpn": ch.get("required_vpn"),
                "name": ch["name"],
                "short_code": make_short_code(ch["name"]),
                "category": map_category(c, ch.get("region", ""), ch.get("geo_es", False)),
                "region": ch.get("region", c),
                "epg_id": ch.get("epg_id", ""),
                "logo": ch.get("logo", ""),
                "web_player": ch.get("web", ""),
                "replay_url": ch.get("replay_url", ""),
                "works_in_france": not ch.get("geo_es", False),
                "geo_es": ch.get("geo_es", False),
                "streams": list(ch.get("streams", [])),
                "youtube": None,
                "is_priority": False,
            }
        else:
            ex = merged_map[key]
            ex["streams"].extend(ch.get("streams", []))
            ex["logo"] = prefer_logo(ex["logo"], ch.get("logo", ""))
            if not ex["epg_id"] and ch.get("epg_id"):
                ex["epg_id"] = ch["epg_id"]
            if not ex["web_player"] and ch.get("web"):
                ex["web_player"] = ch["web"]

    final_channels: List[Dict[str, Any]] = []
    consumed_keys = set()

    for p in priorities:
        country = p["country"]
        live_discovered: List[Dict[str, Any]] = []
        logo_candidates: List[str] = []
        if p.get("logo"):
            logo_candidates.append(p["logo"])
        for lfb in p.get("logo_fallbacks", []):
            if lfb:
                logo_candidates.append(lfb)
        found_epg = p.get("epg_id", "")

        excl_kw = [normalize(ek) for ek in p.get("exclude_keywords", []) if ek]
        excl_url_pats = [ep.lower() for ep in p.get("exclude_url_patterns", []) if ep]
        pref_url_pats = [pp.lower() for pp in p.get("prefer_url_patterns", []) if pp]

        for kw in p.get("match_keywords", []):
            nkw = normalize(kw)
            for key, item in merged_map.items():
                item_country, item_nname = key.split(":", 1)
                if item_country != country and country != "SPORT":
                    continue
                if excl_kw and any(ek in item_nname for ek in excl_kw):
                    continue
                if nkw == item_nname or (len(nkw) >= 5 and nkw in item_nname):
                    for st_item in item["streams"]:
                        u_low = (st_item.get("url") or "").lower()
                        if excl_url_pats and any(ep in u_low for ep in excl_url_pats):
                            continue
                        live_discovered.append(st_item)
                    if not found_epg and item["epg_id"]:
                        found_epg = item["epg_id"]
                    if item.get("logo"):
                        logo_candidates.append(item["logo"])
                    if nkw == item_nname and item_country == country:
                        consumed_keys.add(key)

        found_logo = p["logo"] if (p.get("lock_logo") and p.get("logo")) else pick_best_verified_logo(logo_candidates, p.get("web_player", ""))

        fallback_streams = [
            {"url": fb, "format": "hls", "source": "FNL TV-Fallback"}
            for fb in p.get("fallback_hls", [])
        ]

        yt_info = None
        yt_streams: List[Dict[str, Any]] = []
        if p.get("youtube_channel_id") or p.get("youtube_handle"):
            yt_info = resolve_youtube_live(
                p.get("youtube_channel_id"),
                p.get("youtube_handle"),
                p.get("youtube_exclude_keywords")
            )
            if yt_info and yt_info.get("watch_url"):
                yt_streams.append({
                    "url": yt_info["watch_url"],
                    "format": "youtube",
                    "source": "YouTube-Official",
                    "verified": bool(yt_info.get("is_live")),
                })
        resolved_web_player = p.get("web_player", "")
        if p["id"] == "beira_baixa_tv":
            yt_info, yt_streams, resolved_web_player = enrich_beira_baixa_channel(p, yt_info, yt_streams)

        official_scraped = fetch_official_page_hls(p["id"])
        hls_candidates = dedupe_streams(
            [
                s for s in (official_scraped + live_discovered + fallback_streams)
                if s["format"] in ("hls", "dash")
                and not is_known_dead_url(s["url"])
                and not (excl_url_pats and any(ep in (s["url"] or "").lower() for ep in excl_url_pats))
            ]
        )
        yt_discovered = [s for s in live_discovered if s["format"] == "youtube"]
        all_yt = dedupe_streams(yt_streams + yt_discovered)

        verified_hls, maybe_geo_hls = [], []
        if hls_candidates:
            status_by_url: Dict[str, str] = {}
            with ThreadPoolExecutor(max_workers=6) as pool:
                futures = {pool.submit(check_hls_status, s["url"]): s["url"] for s in hls_candidates}
                for fut in as_completed(futures):
                    u_checked = futures[fut]
                    try:
                        status_by_url[u_checked] = fut.result()
                    except Exception:
                        status_by_url[u_checked] = "TIMEOUT"

            for s in hls_candidates:
                st = status_by_url.get(s["url"], "TIMEOUT")
                if st == "ALIVE":
                    s["verified"] = True
                    verified_hls.append(s)
                elif st in ("MAYBE_GEO", "TIMEOUT") and not p.get("strict_alive_hls_only"):
                    s["verified"] = False
                    maybe_geo_hls.append(s)

            def _prio_stream_key(st_obj: Dict[str, Any]) -> Tuple[int, int, int]:
                u_l = (st_obj.get("url") or "").lower()
                src_l = (st_obj.get("source") or "").lower()
                pref_rank = 0
                if pref_url_pats:
                    pref_rank = next((idx for idx, pat in enumerate(pref_url_pats) if pat in u_l), len(pref_url_pats))
                src_rank = 0 if ("tdt" in src_l or "m3upt" in src_l or "free-tv" in src_l or "official" in src_l) else (1 if "fallback" in src_l else 2)
                alive_rank = 0 if st_obj.get("verified") else 1
                return (pref_rank, alive_rank, src_rank)

            verified_hls.sort(key=_prio_stream_key)
            maybe_geo_hls.sort(key=_prio_stream_key)

        all_hls_ordered = sorted(
            verified_hls + maybe_geo_hls,
            key=lambda st_obj: (
                next((idx for idx, pat in enumerate(pref_url_pats) if pat in (st_obj.get("url") or "").lower()), len(pref_url_pats)) if pref_url_pats else 0,
                0 if st_obj.get("verified") else 1,
                0 if any(k in (st_obj.get("source") or "").lower() for k in ("tdt", "m3upt", "free-tv", "official")) else 1,
            ),
        )
        if all_hls_ordered:
            ordered_streams = all_hls_ordered + all_yt
        else:
            live_yt = [s for s in all_yt if s.get("verified")]
            other_yt = [s for s in all_yt if not s.get("verified")]
            ordered_streams = live_yt + other_yt

        final_channels.append({
            "id": p["id"],
            "rank": p["rank"],
            "country": country,
            "required_vpn": p.get("required_vpn"),
            "name": p["name"],
            "short_code": p.get("short_code") or make_short_code(p["name"]),
            "category": p["category"],
            "region": p["region"],
            "epg_id": found_epg,
            "logo": found_logo,
            "web_player": resolved_web_player,
            "replay_url": p.get("replay_url", ""),
            "works_in_france": p.get("works_in_france", True),
            "geo_es": not p.get("works_in_france", True),
            "streams": ordered_streams,
            "youtube": yt_info,
            "is_priority": True,
        })

    # Déblocage ILLIMITÉ de toutes les chaînes secondaires + vérification parallèle rapide des flux (priorité aux flux ALIVE !)
    extra_candidates: List[Dict[str, Any]] = []
    unique_extra_urls = set()
    for key, item in merged_map.items():
        if key in consumed_keys:
            continue
        item["streams"] = dedupe_streams([s for s in item["streams"] if not is_known_dead_url(s.get("url", ""))])
        if not item["streams"] and not item["web_player"]:
            continue
        for s in item["streams"]:
            if s.get("format") in ("hls", "dash") and s.get("url"):
                unique_extra_urls.add(s["url"])
        extra_candidates.append(item)

    print(f"[EXTRA] Vérification parallèle de {len(unique_extra_urls)} flux uniques sur {len(extra_candidates)} chaînes...")
    url_status_cache: Dict[str, str] = {}
    if unique_extra_urls:
        with ThreadPoolExecutor(max_workers=24) as pool:
            futures = {pool.submit(check_hls_status, u, 4): u for u in unique_extra_urls}
            for fut in as_completed(futures):
                u = futures[fut]
                try:
                    url_status_cache[u] = fut.result()
                except Exception:
                    url_status_cache[u] = "TIMEOUT"

    extra_alive_count = 0
    extra_geo_web_count = 0
    extra_dropped_dead = 0
    for item in extra_candidates:
        alive_s: List[Dict[str, Any]] = []
        maybe_geo_s: List[Dict[str, Any]] = []
        yt_s: List[Dict[str, Any]] = []
        for s in item["streams"]:
            fmt = s.get("format")
            if fmt == "youtube":
                yt_s.append(s)
            elif fmt in ("hls", "dash"):
                st = url_status_cache.get(s.get("url", ""), "DEAD")
                if st == "ALIVE":
                    s_ok = dict(s)
                    s_ok["verified"] = True
                    alive_s.append(s_ok)
                elif st == "MAYBE_GEO":
                    s_geo = dict(s)
                    s_geo["verified"] = False
                    maybe_geo_s.append(s_geo)
                # DEAD / TIMEOUT : supprimé automatiquement pour ne garder que des flux fiables !

        ordered_extra_streams = alive_s + yt_s + maybe_geo_s
        if not ordered_extra_streams:
            extra_dropped_dead += 1
            continue

        item["streams"] = ordered_extra_streams
        if alive_s:
            extra_alive_count += 1
        else:
            extra_geo_web_count += 1
        final_channels.append(item)

    print(
        f"[EXTRA] Résultat : {extra_alive_count} chaînes ALIVE (200 OK) | "
        f"{extra_geo_web_count} GEO/YT/Web | {extra_dropped_dead} chaînes mortes supprimées"
    )

    def _stream_health_rank(ch: Dict[str, Any]) -> int:
        streams = ch.get("streams") or []
        if any(s.get("verified") and s.get("format") in ("hls", "dash") for s in streams):
            return 0  # Flux HLS/DASH vérifié fonctionnel (200 OK) en PREMIER !
        if any(s.get("format") == "youtube" for s in streams):
            return 1  # YouTube Live ensuite
        if streams:
            return 2  # Flux MAYBE_GEO (403 depuis US, potentiellement OK en EU/VPN)
        return 3      # Page web uniquement en dernier

    country_order = {"ES": 0, "PT": 1, "FR": 2, "SPORT": 3}
    final_channels.sort(
        key=lambda c: (
            0 if c["is_priority"] else 1,
            c["rank"],
            country_order.get(c["country"], 9),
            _stream_health_rank(c),
            0 if c["works_in_france"] else 1,
            normalize(c["name"]),
        )
    )

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    counts = {
        "total_channels": len(final_channels),
        "verified_live_channels": sum(1 for c in final_channels if _stream_health_rank(c) == 0),
        "works_in_france": sum(1 for c in final_channels if c["works_in_france"]),
        "es": sum(1 for c in final_channels if c["country"] == "ES"),
        "pt": sum(1 for c in final_channels if c["country"] == "PT"),
        "fr": sum(1 for c in final_channels if c["country"] == "FR"),
        "sport": sum(1 for c in final_channels if c["country"] == "SPORT"),
    }

    replay_bundle = fetch_all_native_replays()
    replay_videos = replay_bundle["videos"]
    (DATA_DIR / "replays_feed.json").write_text(
        json.dumps(
            {
                "updated_at": now_iso,
                "videos": replay_videos,
                "sources": replay_bundle["resolved_sources"],
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )

    catalog = {
        "app": "FNL TV",
        "version": "13.12.0",
        "updated_at": now_iso,
        "epg_url": EPG_URLS["ES"],
        "epg_urls": EPG_URLS,
        "stats": counts,
        "replays": replays,
        "replay_videos": replay_videos,
        "channels": final_channels,
    }

    catalog_text = json.dumps(catalog, ensure_ascii=False, indent=2)
    (DATA_DIR / "fnltv_catalog.json").write_text(catalog_text, encoding="utf-8")

    if (ROOT / "android" / "app" / "src" / "main").exists():
        ANDROID_FALLBACK.parent.mkdir(parents=True, exist_ok=True)
        fb = dict(catalog)
        fb["channels"] = [c for c in final_channels if c["is_priority"]][:70]
        ANDROID_FALLBACK.write_text(json.dumps(fb, ensure_ascii=False, indent=2), encoding="utf-8")

    # Fusionner aussi les chaînes personnalisées de docs/data/user_sync.json dans le M3U (TiviMate / Kodi)
    sync_file = DATA_DIR / "user_sync.json"
    m3u_channels = list(final_channels)
    if sync_file.exists():
        try:
            sync_data = json.loads(sync_file.read_text(encoding="utf-8"))
            hidden = set(sync_data.get("hidden_ids", []))
            overrides = sync_data.get("channel_overrides", {})
            custom_list = sync_data.get("custom_channels", [])
            merged_m3u = []
            for ch in m3u_channels:
                if ch["id"] in hidden:
                    continue
                ov = overrides.get(ch["id"])
                if ov:
                    ch = dict(ch)
                    for k in ("name", "logo", "epg_id", "country", "region", "web_player", "replay_url", "required_vpn"):
                        if ov.get(k):
                            ch[k] = ov[k]
                    if ov.get("streams"):
                        ch["streams"] = ov["streams"]
                merged_m3u.append(ch)
            existing_ids = {c["id"] for c in merged_m3u}
            for cc in custom_list:
                if cc.get("id") and cc["id"] not in existing_ids:
                    merged_m3u.insert(0, cc)
            m3u_channels = merged_m3u
        except Exception as e:
            print(f"[Sync] Ignore user_sync.json error: {e}")

    m3u_lines = [f'#EXTM3U x-tvg-url="{EPG_URLS["ES"]},{EPG_URLS["PT"]},{EPG_URLS["FR"]}"']
    for ch in m3u_channels:
        hls_best = next((s["url"] for s in ch["streams"] if s["format"] in ("hls", "dash")), None)
        if not hls_best:
            continue
        vpn_tag = f" [VPN {ch['required_vpn']}]" if ch.get("required_vpn") else ""
        group = ch["category"].replace('"', "")
        name_clean = (ch["name"] + vpn_tag).replace(",", " ")
        m3u_lines.append(
            f'#EXTINF:-1 tvg-id="{ch["epg_id"]}" tvg-name="{name_clean}" '
            f'tvg-logo="{ch["logo"]}" group-title="{group}",{name_clean}'
        )
        m3u_lines.append(hls_best)

    (DOCS_DIR / "fnltv.m3u").write_text("\n".join(m3u_lines) + "\n", encoding="utf-8")
    print(f"[OK] FNL TV v3.0 généré : {counts}")




# ==============================================================================
# FNL TV Daily/6h Autonomous Stream Harvester (streamtest.in/logs + Fresh Mirrors)
# ==============================================================================
def harvest_streamtest_and_enrich_catalog() -> None:
    out_file = DATA_DIR / "streamtest_live.json"
    found = []
    seen = set()
    url_re = re.compile(
        r'https?://[^\s"\'<>\\]+(?:\.m3u8|\.mpd|\.ts|/playlist\.m3u8|/index\.m3u8|/master\.m3u8)[^\s"\'<>\\]*',
        re.IGNORECASE,
    )
    for page in ("https://streamtest.in/logs", "https://streamtest.in/logs?page=2", "https://streamtest.in/logs?page=3", "https://streamtest.in/logs?page=4", "https://streamtest.in/"):
        try:
            r = requests.get(page, headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            html = r.text
            for m in url_re.finditer(html):
                u = m.group(0).replace("&amp;", "&").strip().rstrip(".,;)]}")
                if u in seen or len(u) < 15 or len(u) > 500 or "streamtest.in/assets" in u:
                    continue
                seen.add(u)
                ctx = html[max(0, m.start() - 180):min(len(html), m.end() + 180)]
                res = "4K" if ("2160" in ctx or "4k" in u.lower()) else ("1080p" if "1080" in ctx else ("720p" if "720p" in ctx else ""))
                host = re.sub(r"^https?://(www\.)?", "", u).split("/")[0]
                tail = [p for p in u.split("?")[0].split("/") if p and not p.lower().endswith(".m3u8")]
                name = (tail[-1].replace("-", " ").replace("_", " ").strip()[:28] if tail else host) or host
                found.append({
                    "name": f"{name} ({host.split('.')[0]})"[:40],
                    "url": u,
                    "resolution": res,
                    "category": "INT",
                    "logo": f"https://www.google.com/s2/favicons?sz=128&domain={host}" if not re.match(r"^\d+\.\d+", host) else "",
                })
                if len(found) >= 200:
                    break
        except Exception as exc:
            print(f"[FNL TV] streamtest.in skip ({page}): {exc}")

    now_ts = int(datetime.now(timezone.utc).timestamp())
    cutoff_ts = now_ts - 14 * 86400
    for item in found:
        item["last_seen_ts"] = now_ts
    if out_file.exists():
        try:
            old_data = json.loads(out_file.read_text(encoding="utf-8"))
            for prev in old_data.get("channels", []):
                pu = prev.get("url", "")
                pts = int(prev.get("last_seen_ts", now_ts))
                if pu and pu not in seen and pts >= cutoff_ts and len(found) < 260:
                    seen.add(pu)
                    prev["last_seen_ts"] = pts
                    found.append(prev)
        except Exception:
            pass
    found.sort(key=lambda x: int(x.get("last_seen_ts", 0)), reverse=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    out_file.write_text(json.dumps({
        "source": "https://streamtest.in/logs",
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "count": len(found),
        "channels": found[:260],
    }, ensure_ascii=False, indent=2), encoding="utf-8")

    cat_file = DATA_DIR / "fnltv_catalog.json"
    if cat_file.exists():
        try:
            cat = json.loads(cat_file.read_text(encoding="utf-8"))
            # Fetch additional EU Free-TV & IPTV-org CH/BE/DE/PT/FR mirrors for No-VPN Sports & FTA!
            extra_m3u_pools = [
                ("CH", "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_switzerland.m3u8"),
                ("BE", "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_belgium.m3u8"),
                ("DE", "https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_germany.m3u8"),
                ("CH", "https://iptv-org.github.io/iptv/countries/ch.m3u"),
                ("BE", "https://iptv-org.github.io/iptv/countries/be.m3u"),
                ("DE", "https://iptv-org.github.io/iptv/countries/de.m3u"),
                ("PT", "https://iptv-org.github.io/iptv/countries/pt.m3u"),
                ("SPORT", "https://iptv-org.github.io/iptv/categories/sports.m3u"),
            ]
            eu_pool = []
            for p_cc, p_url in extra_m3u_pools:
                try:
                    rr = requests.get(p_url, headers=HEADERS, timeout=12)
                    if rr.status_code != 200:
                        continue
                    pname = ""
                    for ln in rr.text.splitlines():
                        ln = ln.strip()
                        if ln.startswith("#EXTINF"):
                            pname = ln.split(",")[-1].strip()
                        elif ln.startswith("http") and pname:
                            eu_pool.append((p_cc, pname, ln.split("|")[0].strip()))
                            pname = ""
                except Exception:
                    pass

            for ch in cat.get("channels", []):
                if ch.get("name"):
                    ch["name"] = re.sub(r"\s+", " ", re.sub(r"\s*\[[^\]]*\]", "", re.sub(r"\s*\([^)]*\)", "", ch["name"]))).strip() or ch["name"]
                # Enrich CH/BE/DE/PT/FR sports from eu_pool while strictly blocking RU/AR mix-ups
                ch_name_n = normalize(re.sub(r"\([^)]*\)", " ", ch.get("name", "")))
                want_pt_fr = ch.get("country") in ("FR", "PT") or any(k in ch.get("id", "") for k in ("sporttv", "bein", "rmc", "rts", "rtbf", "zdf", "ard"))
                if len(ch_name_n) >= 3 and eu_pool:
                    ex_u = {s.get("url") for s in ch.get("streams", [])}
                    for _, ename, eurl in eu_pool:
                        if eurl in ex_u:
                            continue
                        if want_pt_fr and (any("\u0400" <= c <= "\u04ff" for c in ename) or ".ru/" in eurl.lower()):
                            continue
                        en_n = normalize(re.sub(r"\([^)]*\)", " ", ename))
                        if en_n == ch_name_n or en_n.startswith(ch_name_n + " "):
                            ch.setdefault("streams", []).append({
                                "url": eurl,
                                "format": "dash" if ".mpd" in eurl.lower() else "hls",
                                "source": "AutoMirror",
                                "verified": False,
                            })
                            ex_u.add(eurl)
                            if len(ch["streams"]) >= 8:
                                break
                yt = ch.get("youtube")
                if isinstance(yt, dict) and (not yt.get("is_live") or not yt.get("video_id")):
                    ch["youtube"] = None
                cname = normalize(re.sub(r"\([^)]*\)", " ", ch.get("name", "")))
                if len(cname) >= 4 and found:
                    existing_urls = {s.get("url") for s in ch.get("streams", [])}
                    for st in found:
                        st_norm = normalize(st["name"])
                        if cname in st_norm and st["url"] not in existing_urls:
                            ch.setdefault("streams", []).append({
                                "url": st["url"],
                                "format": "dash" if ".mpd" in st["url"].lower() else "hls",
                                "source": "CommunityLive",
                                "verified": False,
                            })
                            existing_urls.add(st["url"])
                            if len(ch["streams"]) >= 6:
                                break
            cat_file.write_text(json.dumps(cat, ensure_ascii=False, indent=2), encoding="utf-8")
            if ANDROID_FALLBACK.exists():
                fb = dict(cat)
                fb["channels"] = [c for c in cat.get("channels", []) if c.get("is_priority")][:75]
                ANDROID_FALLBACK.write_text(json.dumps(fb, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"[FNL TV] Daily/6h enrich complete: {len(found)} fresh streams checked, non-live YouTube cleaned.")
        except Exception as exc:
            print(f"[FNL TV] Enrich warning: {exc}")




def fetch_daily_fr_tv_broadcasters() -> Dict[str, List[str]]:
    mapping: Dict[str, List[str]] = {}
    known_tv = [("canal+ foot", "Canal+ Foot"), ("canal+ sport 360", "Canal+ Sport 360"), ("canal+ sport", "Canal+ Sport"), ("canal+", "Canal+"), ("bein sports 1", "beIN SPORTS 1"), ("bein sports 2", "beIN SPORTS 2"), ("bein sports 3", "beIN SPORTS 3"), ("dazn 1", "DAZN 1"), ("dazn", "DAZN 1"), ("rmc sport 1", "RMC Sport 1"), ("sport tv 1", "Sport TV 1"), ("sport tv 2", "Sport TV 2"), ("eurosport 1", "Eurosport 1"), ("l'equipe", "L'Équipe"), ("m6", "M6"), ("w9", "W9"), ("tf1", "TF1"), ("rts 2", "RTS 2"), ("rtl club", "RTL Club")]
    for url in ("https://www.footao.tv/", "https://www.footmercato.net/programme-tv"):
        try:
            r = requests.get(url, headers=HEADERS, timeout=10)
            if r.status_code != 200: continue
            html = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", r.text))
            for m in re.finditer(r"([A-ZÀ-ÿ][A-Za-zÀ-ÿ0-9.'\- ]{2,28})\s+(?:-|vs\.?)\s+([A-ZÀ-ÿ][A-Za-zÀ-ÿ0-9.'\- ]{2,28})", html):
                ctx = normalize(html[m.start():min(len(html), m.end() + 180)])
                fb = [label for tok, label in known_tv if tok in ctx]
                if fb: mapping[f"{normalize(m.group(1))[:6]}_{normalize(m.group(2))[:6]}"] = list(dict.fromkeys(fb))[:4]
            if mapping: break
        except Exception: continue
    return mapping


def harvest_sports_schedule_j8() -> None:
    """Récupère tous les jours/6h à l'avance (J+8) les matchs LDC, Europa, Conference, Top 6 Championnats & NHL."""
    from datetime import timedelta
    now = datetime.now(timezone.utc)
    end = now + timedelta(days=8)
    drange = f"{now.strftime('%Y%m%d')}-{end.strftime('%Y%m%d')}"
    leagues = [
        ("UCL", "Ligue des Champions", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard?dates={drange}",
         ["Canal+ Foot", "RTS 2", "RTL Club", "ZDF", "Sport TV 1"], ["foot_canal_foot", "foot_canal_yt", "foot_rts2_ch", "foot_rtl_club_be", "foot_zdf_rtl_de", "sport_sporttv_pt"]),
        ("UEL", "Europa League", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.europa/scoreboard?dates={drange}",
         ["Canal+ Sport", "RTBF Tipik", "SIC / TVI", "RTS 2", "M6", "W9"], ["foot_canal_foot", "foot_canal_yt", "foot_rtbf_tipik_be", "foot_sic_uel_pt", "foot_rts2_ch", "m6_fr"]),
        ("UECL", "Conference League", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.europa.conf/scoreboard?dates={drange}",
         ["Canal+ Sport", "RTBF Tipik", "Sport TV 2"], ["foot_canal_foot", "foot_canal_yt", "foot_rtbf_tipik_be", "sport_sporttv_2_pt"]),
        ("L1", "Ligue 1", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/fra.1/scoreboard?dates={drange}",
         ["DAZN 1", "beIN SPORTS 1", "Sport TV 2"], ["foot_canal_foot", "sport_dazn_1_fr", "sport_beinsports_fr", "sport_sporttv_2_pt"]),
        ("LIGA", "LaLiga", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/scoreboard?dates={drange}",
         ["beIN SPORTS 1", "beIN SPORTS 2", "Gol Play"], ["sport_beinsports_fr", "sport_beinsports_2_fr", "foot_gol_play_es"]),
        ("PL", "Premier League", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates={drange}",
         ["Canal+ Foot", "DAZN 1", "Sport TV 1"], ["foot_canal_foot", "foot_canal_yt", "sport_dazn_1_fr", "sport_sporttv_pt"]),
        ("SERIEA", "Serie A", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/ita.1/scoreboard?dates={drange}",
         ["beIN SPORTS 2", "DAZN 1", "TV8 Italia"], ["sport_beinsports_2_fr", "sport_dazn_1_fr", "foot_tv8_it"]),
        ("BUNDES", "Bundesliga", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/ger.1/scoreboard?dates={drange}",
         ["beIN SPORTS 2", "ZDF / ARD", "DAZN 1"], ["sport_beinsports_2_fr", "foot_zdf_rtl_de", "ard_de"]),
        ("LIGAPT", "Liga Portugal", "FOOT", f"https://site.api.espn.com/apis/site/v2/sports/soccer/por.1/scoreboard?dates={drange}",
         ["Sport TV 1", "Sport TV 2", "Canal 11"], ["sport_sporttv_pt", "sport_sporttv_2_pt", "foot_canal11_pt"]),
        ("NHL", "NHL Hockey", "NHL", f"https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard?dates={drange}",
         ["beIN SPORTS 1", "DAZN NHL", "TVA Sports", "RDS"], ["sport_beinsports_fr", "nhl_dazn_free", "nhl_tva_sports_fr", "nhl_rds_fr"]),
    ]
    daily_fr_tv = fetch_daily_fr_tv_broadcasters()
    matches = []
    for lcode, lname, sport, url, bnames, rids in leagues:
        try:
            r = requests.get(url, headers=HEADERS, timeout=14)
            if r.status_code != 200:
                continue
            data = r.json()
            for ev in data.get("events", []):
                comps = ev.get("competitions") or []
                if not comps:
                    continue
                comp = comps[0]
                teams = comp.get("competitors") or []
                if len(teams) < 2:
                    continue
                home = next((t for t in teams if t.get("homeAway") == "home"), teams[0])
                away = next((t for t in teams if t.get("homeAway") == "away"), teams[1])
                dt_str = (ev.get("date") or "").replace("Z", "+00:00")
                try:
                    start_ms = int(datetime.fromisoformat(dt_str).timestamp() * 1000)
                except Exception:
                    continue
                st_type = (comp.get("status") or {}).get("type") or {}
                matches.append({
                    "id": f"{lcode}_{ev.get('id', '')}",
                    "league_code": lcode,
                    "league_name": lname,
                    "sport": sport,
                    "home_team": (home.get("team") or {}).get("shortDisplayName") or (home.get("team") or {}).get("displayName", ""),
                    "away_team": (away.get("team") or {}).get("shortDisplayName") or (away.get("team") or {}).get("displayName", ""),
                    "home_logo": (home.get("team") or {}).get("logo", ""),
                    "away_logo": (away.get("team") or {}).get("logo", ""),
                    "home_score": str(home.get("score", "")) if st_type.get("state") in ("in", "post") else "",
                    "away_score": str(away.get("score", "")) if st_type.get("state") in ("in", "post") else "",
                    "start_millis": start_ms,
                    "status_text": st_type.get("shortDetail", ""),
                    "is_live": st_type.get("state") == "in",
                    "is_finished": st_type.get("state") == "post",
                    "broadcast_names": (daily_fr_tv.get(f"{normalize(home_name)[:6]}_{normalize(away_name)[:6]}") or bnames),
                    "recommended_channel_ids": rids,
                })
        except Exception as exc:
            print(f"[FNL TV] Sports schedule skip ({lcode}): {exc}")

    # Compléter avec TheSportsDB (prochains matchs garantis même pendant les trêves!)
    tsdb_leagues = [
        ("UCL", "Ligue des Champions", "FOOT", "4480", ["Canal+ Foot", "RTS 2", "RTL Club", "ZDF", "Sport TV 1"], ["foot_canal_foot", "foot_canal_yt", "foot_rts2_ch", "foot_rtl_club_be", "foot_zdf_rtl_de", "sport_sporttv_pt"]),
        ("UEL", "Europa League", "FOOT", "4481", ["Canal+ Sport", "RTBF Tipik", "SIC / TVI", "RTS 2", "M6", "W9"], ["foot_canal_foot", "foot_canal_yt", "foot_rtbf_tipik_be", "foot_sic_uel_pt", "foot_rts2_ch", "m6_fr"]),
        ("UECL", "Conference League", "FOOT", "5071", ["Canal+ Sport", "RTBF Tipik", "Sport TV 2"], ["foot_canal_foot", "foot_canal_yt", "foot_rtbf_tipik_be", "sport_sporttv_2_pt"]),
        ("L1", "Ligue 1", "FOOT", "4334", ["DAZN 1", "beIN SPORTS 1", "Sport TV 2"], ["foot_canal_foot", "sport_dazn_1_fr", "sport_beinsports_fr", "sport_sporttv_2_pt"]),
        ("LIGA", "LaLiga", "FOOT", "4335", ["beIN SPORTS 1", "beIN SPORTS 2", "Gol Play"], ["sport_beinsports_fr", "sport_beinsports_2_fr", "foot_gol_play_es"]),
        ("PL", "Premier League", "FOOT", "4328", ["Canal+ Foot", "DAZN 1", "Sport TV 1"], ["foot_canal_foot", "foot_canal_yt", "sport_dazn_1_fr", "sport_sporttv_pt"]),
        ("SERIEA", "Serie A", "FOOT", "4332", ["beIN SPORTS 2", "DAZN 1", "TV8 Italia"], ["sport_beinsports_2_fr", "sport_dazn_1_fr", "foot_tv8_it"]),
        ("BUNDES", "Bundesliga", "FOOT", "4331", ["beIN SPORTS 2", "ZDF / ARD", "DAZN 1"], ["sport_beinsports_2_fr", "foot_zdf_rtl_de", "ard_de"]),
        ("LIGAPT", "Liga Portugal", "FOOT", "4344", ["Sport TV 1", "Sport TV 2", "Canal 11"], ["sport_sporttv_pt", "sport_sporttv_2_pt", "foot_canal11_pt"]),
        ("NHL", "NHL Hockey", "NHL", "4380", ["beIN SPORTS 1", "DAZN NHL", "TVA Sports", "RDS"], ["sport_beinsports_fr", "nhl_dazn_free", "nhl_tva_sports_fr", "nhl_rds_fr"]),
    ]
    seen_keys = {(m["league_code"], m["home_team"].lower()[:5], m["away_team"].lower()[:5]) for m in matches}
    for lcode, lname, sport, lid, bnames, rids in tsdb_leagues:
        try:
            rr = requests.get(f"https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id={lid}", headers=HEADERS, timeout=12)
            if rr.status_code != 200:
                continue
            for ev in (rr.json().get("events") or []):
                ht = (ev.get("strHomeTeam") or "").strip()
                at = (ev.get("strAwayTeam") or "").strip()
                if not ht or not at:
                    continue
                k = (lcode, ht.lower()[:5], at.lower()[:5])
                if k in seen_keys:
                    continue
                ts = (ev.get("strTimestamp") or "").strip()
                if not ts:
                    ts = f"{ev.get('dateEvent', '')}T{(ev.get('strTime') or '20:00:00')}Z"
                try:
                    start_ms = int(datetime.fromisoformat(ts.replace("Z", "+00:00").replace(" ", "T")).timestamp() * 1000)
                except Exception:
                    continue
                seen_keys.add(k)
                matches.append({
                    "id": f"{lcode}_tsdb_{ev.get('idEvent', '')}",
                    "league_code": lcode, "league_name": lname, "sport": sport,
                    "home_team": ht, "away_team": at,
                    "home_logo": ev.get("strHomeTeamBadge") or "", "away_logo": ev.get("strAwayTeamBadge") or "",
                    "home_score": "", "away_score": "",
                    "start_millis": start_ms, "status_text": "",
                    "is_live": False, "is_finished": False,
                    "broadcast_names": bnames, "recommended_channel_ids": rids,
                })
        except Exception:
            pass

    matches.sort(key=lambda x: (not x["is_live"], x["start_millis"]))
    out_file = DATA_DIR / "sports_schedule.json"
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    out_file.write_text(json.dumps({
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "matches": matches,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[FNL TV] sports_schedule.json generated: {len(matches)} matches (J+8)")




def discover_github_public_m3u_urls() -> List[Tuple[str, str]]:
    """Découvre automatiquement les playlists .m3u / .m3u8 publiques fraîchement mises à jour sur GitHub (FR, PT, ES, Sports)."""
    import os
    gh_headers = {**HEADERS, "Accept": "application/vnd.github+json"}
    gh_tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if gh_tok:
        gh_headers["Authorization"] = f"Bearer {gh_tok}"

    queries = [
        ("SPORT", "iptv m3u8 sport canal bein rmc"),
        ("PT", "iptv m3u portugal sport tv rtp"),
        ("FR", "iptv m3u france tnt canal"),
        ("ES", "iptv m3u spain tdt teledeporte"),
    ]
    discovered: List[Tuple[str, str]] = []
    seen_urls = set()

    for tag, q in queries:
        try:
            r = requests.get(
                "https://api.github.com/search/repositories",
                params={"q": q, "sort": "updated", "order": "desc", "per_page": 6},
                headers=gh_headers,
                timeout=12,
            )
            if r.status_code != 200:
                continue
            for repo in (r.json().get("items") or [])[:5]:
                full_name = repo.get("full_name")
                branch = repo.get("default_branch") or "main"
                if not full_name:
                    continue
                tr = requests.get(
                    f"https://api.github.com/repos/{full_name}/git/trees/{branch}?recursive=1",
                    headers=gh_headers,
                    timeout=10,
                )
                if tr.status_code != 200:
                    continue
                count_repo = 0
                for node in (tr.json().get("tree") or []):
                    p = (node.get("path") or "").strip()
                    pl = p.lower()
                    if not (pl.endswith(".m3u") or pl.endswith(".m3u8")):
                        continue
                    if any(bad in pl for bad in ("adult", "xxx", "porn", "radio", "ru.m3u", "ar.m3u")):
                        continue
                    raw_u = f"https://raw.githubusercontent.com/{full_name}/{branch}/{p}"
                    if raw_u not in seen_urls:
                        seen_urls.add(raw_u)
                        discovered.append((tag, raw_u))
                        count_repo += 1
                        if count_repo >= 3:
                            break
                if len(discovered) >= 24:
                    break
        except Exception as exc:
            print(f"[WebHarvester] GitHub search skip ({tag}): {exc}")
    print(f"[WebHarvester] {len(discovered)} playlists M3U publiques découvertes sur GitHub")
    return discovered


def harvest_web_mirrors_for_channels(cat_file: Path) -> None:
    """Scanne les playlists publiques découvertes sur le web & GitHub, vérifie les flux en parallèle (HTTP 200 + #EXTM3U)
    et injecte automatiquement les liens actifs dans les cartes (Canal+, beIN, RMC Sport, Sport TV PT, DAZN, Eurosport, RTP, Teledeporte...)."""
    if not cat_file.exists():
        return
    try:
        cat = json.loads(cat_file.read_text(encoding="utf-8"))
        channels = cat.get("channels") or []
        if not channels:
            return

        target_patterns: Dict[str, List[str]] = {
            "foot_canal_foot": ["canal+ foot", "canal plus foot", "canal+foot", "c+ foot"],
            "foot_canal_yt": ["canal+ sport", "canal plus sport", "canal+ sport 360", "canal+ live"],
            "sport_beinsports_fr": ["bein sports 1", "bein sport 1", "bein sports 1 fr", "bein 1 fr"],
            "sport_beinsports_2_fr": ["bein sports 2", "bein sport 2", "bein sports 2 fr"],
            "sport_beinsports_3_fr": ["bein sports 3", "bein sport 3", "bein sports 3 fr"],
            "sport_rmcsport_fr": ["rmc sport 1", "rmc sport 1 fr", "rmc sport live 1"],
            "sport_rmcsport_2_fr": ["rmc sport 2", "rmc sport 2 fr", "rmc sport live 2"],
            "sport_rmcsport_3_fr": ["rmc sport 3", "rmc sport 3 fr", "rmc sport live 3"],
            "sport_sporttv_pt": ["sport tv 1", "sport tv1", "sporttv 1", "sporttv1"],
            "sport_sporttv_2_pt": ["sport tv 2", "sport tv2", "sporttv 2", "sporttv2"],
            "sport_sporttv_3_pt": ["sport tv 3", "sport tv3", "sporttv 3", "sporttv3"],
            "sport_sporttv_4_pt": ["sport tv 4", "sport tv4", "sporttv 4", "sporttv4"],
            "sport_sporttv_5_pt": ["sport tv 5", "sport tv5", "sporttv 5", "sporttv5"],
            "sport_sporttv_6_pt": ["sport tv 6", "sport tv6", "sporttv 6", "sporttv6"],
            "sport_sporttv_plus_pt": ["sport tv+", "sport tv plus", "sporttv+"],
            "sport_dazn_1_fr": ["dazn 1 fr", "dazn 1 france", "dazn ligue 1"],
            "sport_eurosport_fr": ["eurosport 1 fr", "eurosport 1 france", "eurosport 2 fr"],
            "sport_teledeporte_es": ["teledeporte", "tdp hd", "rtve teledeporte"],
            "rtp_internacional": ["rtp internacional", "rtpi", "rtp int"],
            "rtp_1": ["rtp 1", "rtp1"],
            "rtp_2": ["rtp 2", "rtp2"],
            "rtp_3": ["rtp 3", "rtp3"],
        }

        pools = discover_github_public_m3u_urls()
        if not pools:
            return

        candidates_by_cid: Dict[str, List[str]] = {}
        seen_all = set()

        for tag, m3u_url in pools:
            try:
                r = requests.get(m3u_url, headers=HEADERS, timeout=10)
                if r.status_code != 200 or "#EXTINF" not in r.text[:2000]:
                    continue
                pending_name = ""
                for ln in r.text.splitlines():
                    t = ln.strip()
                    if t.startswith("#EXTINF"):
                        pending_name = t.rsplit(",", 1)[-1].strip()
                    elif t.startswith(("http://", "https://")):
                        u = t.split("|", 1)[0].strip()
                        if pending_name and u not in seen_all and not is_known_dead_url(u):
                            n_low = normalize(pending_name)
                            # Filtrage strict : jamais de flux RU/AR/TR dans les chaînes FR/PT
                            is_foreign = any(x in n_low for x in ("(ru)", "(ar)", "mena", "(tr)", "arabic", "russia")) or ".ru/" in u.lower()
                            if not is_foreign:
                                for cid, kws in target_patterns.items():
                                    if any(k in n_low for k in kws):
                                        lst = candidates_by_cid.setdefault(cid, [])
                                        if len(lst) < 6:
                                            lst.append(u)
                                            seen_all.add(u)
                                        break
                        pending_name = ""
            except Exception:
                continue

        if not candidates_by_cid:
            return

        # Vérification parallèle rapide (uniquement les flux réellement ALIVE HTTP 200 + #EXTM3U !)
        to_test = [(cid, u) for cid, urls in candidates_by_cid.items() for u in urls]
        alive_by_cid: Dict[str, List[str]] = {}

        def _probe(item: Tuple[str, str]) -> Tuple[str, str, str]:
            return item[0], item[1], check_hls_status(item[1], timeout=6)

        with ThreadPoolExecutor(max_workers=12) as pool:
            for cid, u, st in pool.map(_probe, to_test):
                if st == "ALIVE":
                    alive_by_cid.setdefault(cid, []).append(u)

        added = 0
        by_id = {ch.get("id"): ch for ch in channels}
        for cid, urls in alive_by_cid.items():
            ch = by_id.get(cid)
            if not ch:
                continue
            existing = {s.get("url") for s in (ch.get("streams") or [])}
            for u in urls[:4]:
                if u not in existing:
                    ch.setdefault("streams", []).append({
                        "url": u,
                        "format": "dash" if ".mpd" in u.lower() else "hls",
                        "source": "Web-Auto",
                        "verified": True,
                    })
                    existing.add(u)
                    added += 1

        if added > 0:
            cat_file.write_text(json.dumps(cat, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"[WebHarvester] {added} flux vérifiés (200 OK) ajoutés au catalogue (Canal+, beIN, RMC, Sport TV PT...)")
    except Exception as exc:
        print(f"[WebHarvester] Warning: {exc}")


if __name__ == "__main__":
    build()
    harvest_streamtest_and_enrich_catalog()
    harvest_web_mirrors_for_channels(DATA_DIR / "fnltv_catalog.json")
    harvest_sports_schedule_j8()
