"""Assemble l’Atlas autonome sans dépendance, sans réseau et sans exécuter le JavaScript."""
import argparse
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
SOURCES = ROOT / "_src"
MODEL = "atlas.html.in"
TOKEN = re.compile(r"\{\{@([a-z0-9./-]+)\}\}")


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def encode_json(path, text):
    data = json.loads(text)
    if path.name != "catalogue.json":
        return compact(data)
    # Conserver une destination par ligne dans le HTML pour les comparaisons Git.
    destinations = data.pop("destinations")
    if not data or not isinstance(destinations, list):
        raise ValueError("Structure du catalogue invalide")
    rows = ",\n".join(map(compact, destinations))
    return compact(data)[:-1] + ',"destinations":[\n' + rows + '\n]}'


def assemble(folder=SOURCES):
    template = (folder / MODEL).read_text(encoding="utf-8")
    files = {p.relative_to(folder).as_posix(): p for p in folder.rglob("*")
             if p.is_file() and p.suffix in {".css", ".js", ".json", ".html"}}

    def inject(match):
        name = match[1]
        if name not in files:
            raise ValueError(f"Source absente ou répétée dans {MODEL} · {name}")
        path = files.pop(name)
        if not path.resolve().is_relative_to(folder.resolve()):
            raise ValueError(f"Source extérieure · {name}")
        value = path.read_text(encoding="utf-8").removesuffix("\n")
        if not value.strip():
            raise ValueError(f"Source vide · {name}")
        if path.suffix == ".json":
            value = encode_json(path, value)
        if path.suffix != ".html" and re.search(r"</(?:style|script)\b", value, re.I):
            raise ValueError(f"Fermeture de balise inattendue · {name}")
        return value

    result = TOKEN.sub(inject, template)
    if files:
        raise ValueError(f"Sources sans emplacement dans {MODEL} · {', '.join(sorted(files))}")
    if "{{@" in TOKEN.sub("", template):
        raise ValueError("Marqueur non résolu")
    return result.encode("utf-8")


def verify(write=False):
    target = ROOT / "index.html"
    content = assemble()
    if write and (not target.exists() or target.read_bytes() != content):
        with TemporaryDirectory(dir=ROOT) as folder:
            temp = Path(folder) / target.name
            temp.write_bytes(content)
            temp.replace(target)
    if not target.is_file() or target.read_bytes() != content:
        raise ValueError("index.html diffère des sources. Examiner le diff avant python assembler.py --write")
    print(f"index.html · {len(content)} octets identiques aux sources assemblées")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Reconstruire index.html depuis _src")
    try:
        verify(parser.parse_args().write)
    except (OSError, ValueError, KeyError) as error:
        parser.exit(1, f"Assemblage impossible · {error}\n")
