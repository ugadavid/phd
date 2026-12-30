"""Contrôle du dossier de reprise, sans navigateur ni accès réseau."""
from html.parser import HTMLParser
import json
from catalogue import verify
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
GUIDES = "README REPRISE AGENTS DECISIONS ARCHITECTURE FONCTIONNALITES ROADMAP CHANGELOG TESTS CATALOGUE"


def require(ok, label):
    if not ok:
        raise AssertionError(label)


class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.matches = []

    def handle_starttag(self, name, attrs):
        data = dict(attrs)
        if name == "img" and "passage.skys.fr" in data.get("src", ""):
            self.matches.append(data)


def main():
    guides = {n: (ROOT / (n + ".md")).read_text(encoding="utf-8")
              for n in GUIDES.split()}
    for name, body in guides.items():
        require(body.startswith("# "), name)
        for link in re.findall(r"\]\(([^)]+)\)", body):
            url = urlsplit(link)
            if not url.scheme and url.path:
                dest = (ROOT / unquote(url.path)).resolve()
                require(ROOT in dest.parents and dest.exists(), (name, link))

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    versions = re.findall(r'\bversion="(alpha-[0-9.]+)"', html)
    require(len(versions) == 1, versions)
    require(versions[0] in guides["REPRISE"] and versions[0] in guides["README"],
            "Version de reprise et guide")
    docs, _ = json.JSONDecoder().raw_decode(html.split("const docs=", 1)[1])
    # Les identifiants sont attribués à l’exécution selon l’ordre du tableau.
    require(len(docs) == 15 and all(
        d["url"].rsplit("/", 1)[-1].startswith(f"{i:02d}_")
        for i, d in enumerate(docs, 1)), "Ordre des 15 sources DC")
    require(sum(len(d["keywords"]) for d in docs) == 79, "Index de 79 pages")
    verify()
    require(re.findall(r"^\| \*\*(ATL-\d{3}) ·", guides["ROADMAP"], re.M)
            == [f"ATL-{i:03d}" for i in range(1, 11)], "Missions ATL-001 à 010")
    changes = re.findall(r"/phd/commit/([a-f0-9]{40})\)", guides["CHANGELOG"])
    require(len(set(changes)) >= 33, "Historique initial incomplet")
    pixel = "https://passage.skys.fr/p.php?p=f329ee7fd180f20cc274ef5cfa2e33b6"
    images = Images()
    images.feed(html)
    require(len(images.matches) == html.count(pixel) == 1, "Pixel unique")
    img = images.matches[0]
    require(img.get("src") == pixel and "hidden" in img and img.get("alt") == ""
            and img.get("referrerpolicy") == "no-referrer"
            and img.get("width") == img.get("height") == "1"
            and pixel in html.rsplit("</script>", 1)[-1], "Attributs et position du pixel")
    print(f"{versions[0]} · {len(guides)} documents, liens locaux, 15 DC, 79 pages, "
          "33 accès, 10 missions, historique et pixel OK")


if __name__ == "__main__":
    main()
