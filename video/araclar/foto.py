"""Wikimedia Commons'ta ticari kullanıma açık fotoğraf arar ve indirir.

  python3 araclar/foto.py ara "Eccles Building Federal Reserve"
  python3 araclar/foto.py kategori "Treasury Building (Washington, D.C.)"
  python3 araclar/foto.py indir "File:....jpg" <video> <ad>

İndirilen fotoğraf public/<video>/foto/<ad>.jpg olur, lisans ve sahibi
videolar/<video>/fotograflar.json içine yazılır.
"""
import html
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
API = "https://commons.wikimedia.org/w/api.php"
BASLIK = {"User-Agent": "video-photo-tool/1.0"}
# NC (ticari olmaz), ND (değiştirilemez) ve SA (videoyu da aynı lisansa bağlar) elenir
SERBEST = re.compile(r"^(public domain|pd|cc0|no restrictions)", re.I)
ATIF = re.compile(r"^cc by \d", re.I)


def getir(url):
    # Ortak adresten çıkıldığı için site bazen "çok istek" der; aralığı açarak bekle
    for bekle in (3, 6, 12, 24, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=BASLIK), timeout=30).read()
        except urllib.error.HTTPError as h:
            if h.code != 429 or bekle is None:
                sys.exit(f"Site yanıt vermedi ({h.code}), biraz sonra yeniden dene.")
            time.sleep(bekle)


def sorgu(**p):
    p |= {"action": "query", "format": "json", "prop": "imageinfo",
          "iiprop": "url|size|mime|extmetadata", "iiextmetadatafilter": "LicenseShortName|LicenseUrl|Artist|ImageDescription"}
    yanit = json.loads(getir(API + "?" + urllib.parse.urlencode(p)))
    if "error" in yanit:
        sys.exit(f"Site hata verdi: {yanit['error'].get('code')} {yanit['error'].get('info', '')[:200]}")
    sayfalar = yanit.get("query", {}).get("pages", {})
    for s in sorted(sayfalar.values(), key=lambda s: s.get("index", 0)):
        if "imageinfo" not in s:
            continue
        i = s["imageinfo"][0]
        m = {k: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", str(v["value"])))).strip() for k, v in i.get("extmetadata", {}).items()}
        lisans = m.get("LicenseShortName", "")
        yield {"dosya": s["title"], "en": i["width"], "boy": i["height"], "tur": i["mime"], "lisans": lisans,
               "lisans_url": m.get("LicenseUrl", ""), "sahip": m.get("Artist", ""), "aciklama": m.get("ImageDescription", "")[:140],
               "sayfa": i["descriptionurl"], "indir": i["url"],
               "uygun": bool(SERBEST.match(lisans) or ATIF.match(lisans)), "atif_gerekli": not SERBEST.match(lisans)}


def yaz(sonuclar):
    for f in sonuclar:
        if f["uygun"] and f["en"] >= 1200:
            print(f"{f['dosya']}\n   {f['en']}x{f['boy']}  {f['lisans']}  {f['sahip'][:60]}\n   {f['aciklama']}")


def ara(soz):
    yaz(sorgu(generator="search", gsrsearch=f"{soz} filetype:bitmap", gsrnamespace=6, gsrlimit=40))


def kategori(ad):
    """Arama meşgulken: Commons kategorisindeki dosyaları listeler."""
    yaz(sorgu(generator="categorymembers", gcmtitle=f"Category:{ad}", gcmtype="file", gcmlimit=60))


def indir(dosya, video, ad):
    f = next(sorgu(titles=dosya), None)
    if not f or not f["uygun"]:
        sys.exit(f"Kullanılamaz: {dosya} ({f['lisans'] if f else 'bulunamadı'})")
    hedef = KOK / "public" / video / "foto" / f"{ad}.jpg"
    hedef.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "-", "-vf", "scale='min(2400,iw)':-2", "-q:v", "3", "-frames:v", "1", str(hedef)],
                   input=getir(f["indir"]), check=True)
    kayit = KOK / "videolar" / video / "fotograflar.json"
    hepsi = json.loads(kayit.read_text()) if kayit.exists() else {}
    hepsi[hedef.name] = {k: f[k] for k in ("dosya", "lisans", "lisans_url", "sahip", "atif_gerekli", "sayfa")}
    kayit.write_text(json.dumps(hepsi, ensure_ascii=False, indent=1) + "\n")
    print(hedef.relative_to(KOK), f["lisans"])


if __name__ == "__main__":
    {"ara": ara, "kategori": kategori, "indir": indir}[sys.argv[1]](*sys.argv[2:])
