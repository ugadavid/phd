"""ATL-002 · Vérifier le catalogue autonome ou reconstruire ses deux vues Markdown."""
import argparse
from graphlib import TopologicalSorter
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from assembler import SOURCES, verify as verify_build

OUTSIDE = "hors-menu"


def check(ok, where):
    if not ok:
        raise ValueError(where)


def action(m):
    return m["action"] + ("" if m["valeur"] is None else ":" + str(m["valeur"]))


def read_catalogue():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    start, body = html.split("const catalogueAtlas=", 1)
    data, end = json.JSONDecoder().raw_decode(body)
    # Une mention dans le catalogue lui-même ne constitue jamais une preuve.
    source = start + body[end:]
    version, = re.findall(r'\bversion="(alpha-[0-9.]+)"', source)
    check(data["schema"] == 1, "Schéma inconnu")
    groups = {g["id"]: g["titre"] for g in data["groupes"]}
    check(len(groups) == len(data["groupes"]) == 4 and OUTSIDE not in groups, "Groupes")
    groups[OUTSIDE] = "Hors menu"
    items = {d["id"]: d for d in data["destinations"]}
    check(len(items) == len(data["destinations"]), "Identifiants de destination")
    check([sum(d["groupe"] == g for d in items.values()) for g in groups]
          == [14, 11, 4, 4, 6], "Répartition des destinations")
    ids, actions = set(), set()
    for key, m in items.items():
        check(re.fullmatch("[a-z][a-z0-9-]*", key) and m["groupe"] in groups, key)
        check(all(m[f] for f in ("titre", "icone", "resume", "variantes", "repere",
                                  "aide", "essai", "donnees", "nature", "pilote", "fonctions")), key)
        check(m["pilote"] in source and m["action"] in source, key)
        check(action(m) not in actions and (m["action"] or key == "navigation"), key)
        actions.add(action(m))
        for refs in (m["liens"], m["requis"] + m["facultatifs"]):
            check(len(refs) == len(set(refs)) and set(refs) <= items.keys() - {key}, (key, refs))
        for f in m["fonctions"]:
            uid = f["id"]
            check(re.fullmatch(key + r"\.[a-z0-9-]+", uid) and uid not in ids, uid)
            ids.add(uid)
            check(f["usage"] and type(f["chat"]) is bool and f["indices"], uid)
            for marker in f["indices"]:
                check(marker and marker in source, (uid, marker))
    # Les liens de navigation peuvent être réciproques. Seuls les prérequis sont ordonnés.
    TopologicalSorter({k: m["requis"] for k, m in items.items()}).prepare()
    check([action(items[k]) for k in ("citations", "lectures")] == ["bxTab:2", "bxTab:3"],
          "Paramètres de Bibliothèque")
    check(items["lectures"]["fragment"] == items["biblio"]["fragment"] == "#bibliographie",
          "Adresse partagée de Bibliothèque")
    links = items["fiche"]["passerelles"]
    check(len(links) == len({x["vers"] for x in links}) == len({x["action"] for x in links}) == 19,
          "Destinations des passerelles")
    for x in links:
        check(x["vers"] in items["fiche"]["liens"] and
              x["dc"] == ([6, 12] if x["vers"] == "neri" else []), x)
    return version, groups, items


def code(x):
    return f"`{x}`" if x else "—"


def shortcuts(groups, items):
    out = []
    for group, name in groups.items():
        if group == OUTSIDE:
            continue
        out.extend([f"## {name}", "", "| Destination | À quoi sert-elle ? | Action | Fragment initial |",
                    "|---|---|---|---|"])
        for d in items.values():
            if d["groupe"] == group:
                out.append(f"| {d['titre']} | {d['resume']} | {code(action(d))} | {code(d['fragment'])} |")
        out.append("")
    return "\n".join(out) + "\n"


def pilot_paths(items):
    # Le pilote est une déclaration globale en début de ligne, jamais un nom local.
    locations = {}
    pattern = re.compile(r"^(?:async )?(?:function|const|let) (\w+)", re.M)
    for path in sorted(SOURCES.rglob("*.js")):
        for name in pattern.findall(path.read_text(encoding="utf-8")):
            locations.setdefault(name, []).append(path.relative_to(ROOT).as_posix())
    result = {}
    for item in items.values():
        name = item["pilote"]
        paths = locations.get(name, [])
        check(len(paths) == 1, (name, "Pilote absent ou ambigu", paths))
        result[name] = paths[0]
    return result


def render(version, groups, items):
    paths = pilot_paths(items)

    def link(k):
        return f"[{items[k]['titre']}](#{k})"

    def links(keys):
        return " · ".join(map(link, keys)) or "—"

    functions = [(k, f) for k, m in items.items() for f in m["fonctions"]]
    cats = [(k, f) for k, f in functions if f["chat"]]
    out = [f"# Catalogue de l’Atlas · {version}", "",
           f"**{len(functions)} usages** dans {len(items)} destinations, dont "
           f"**{len(cats)} [interventions du Pr. Miaou](#miaou)** dans {len(set(k for k, _ in cats))} destinations.",
           "", "[Ouvrir l’Atlas](https://ugadavid.github.io/phd/) · [Menu et adresses](FONCTIONNALITES.md) · "
           "[Passerelles des fiches](#passerelles) · [Guide](README.md)", "",
           "## Sommaire", "", "| Rubrique | Destinations | Usages | Avec le chat |",
           "|---|---:|---:|---:|"]
    for g, label in groups.items():
        subset = [m for m in items.values() if m["groupe"] == g]
        fs = [f for m in subset for f in m["fonctions"]]
        out.append(f"| {label} | {len(subset)} | {len(fs)} | {sum(f['chat'] for f in fs)} |")
    out.extend(["", "### Comment compter ?", "",
                "Une ligne correspond à un objectif dans un outil. Le bouton, le raccourci et l’adresse "
                "qui y mènent comptent ensemble. Les 105 duos des Ponts forment un corpus. Choisir un duo, "
                "le garder en favori et vérifier le devis SQL sont des usages distincts. Les quinze manipulations "
                "du labo et les six épreuves des Illusions demandent chacune une tâche différente.", "",
                "Les variantes, formats d’un même export, dessins, répliques automatiques, opérations en arrière-plan "
                "et projets futurs n’ajoutent aucune ligne. Les interventions du chat sont déjà dans le total. "
                "Le résultat dépend de ce découpage éditorial. Les noms techniques permettent de le vérifier.", "",
                "### Accès par destination", ""])
    for g, label in groups.items():
        out.extend([f"**{label}** · " + " · ".join(
            f"{link(k)} ({len(m['fonctions'])})" for k, m in items.items() if m["groupe"] == g), ""])
    out.extend(["## Miaou", "", "Les interventions du professeur, regroupées pour les amateurs de SQL et de moustaches.",
                "", "| Où le trouver | Ce qu’on peut essayer |", "|---|---|"])
    out.extend(f"| {link(k)} | {f['usage']} |" for k, f in cats)
    out.extend(["", "## Passerelles", "", "Depuis les [fiches](#fiche), dans l’ordre des boutons.", "",
                "| Ouvrir | Action | Fiches concernées |", "|---|---|---|"])
    for x in items["fiche"]["passerelles"]:
        scope = " et ".join(f"DC{n}" for n in x["dc"]) or "Toutes"
        out.append(f"| {link(x['vers'])} | {code(x['action'])} | {scope} |")
    out.extend(["", "## Mode de lecture", "",
                "Chaque fiche indique le pilote avec un lien vers sa source, les principaux chemins directs, "
                "les dépendances et un essai à faire. Les entrées inversent les liens déclarés et incluent le menu. "
                "Les commandes communes restent accessibles selon l’écran. Un lien peut dépendre de l’étape atteinte. "
                "Un prérequis concerne les ressources de la fonction, une option peut enrichir son résultat.", "",
                "La version situe l’outil dans l’histoire du site. Les repères du code aident à retrouver le traitement "
                "ou le contrôle concerné. Le test de leur présence ne valide pas à lui seul le comportement. "
                "Voir la [recette](TESTS.md).", ""])
    for k, m in items.items():
        incoming = [link(i) for i, d in items.items() if k in d["liens"]]
        if m["groupe"] != OUTSIDE:
            incoming.insert(0, "Menu")
        if k == "navigation":
            incoming.append("Bandeau et historique")
        if m["fragment"]:
            incoming.append(code(m["fragment"]) + (" (vue partagée)" if k in ("lectures", "biblio") else ""))
        out.extend([f"## {k}", "", f"**{m['titre']}** · {groups[m['groupe']]} · {m['nature']} · {m['repere']}", "",
                    m["resume"] + ".", "",
                    f"- **Vues** · {m['variantes']}",
                    f"- **Accès** · {' · '.join(incoming)}",
                    f"- **Vers** · {links(m['liens'])}",
                    f"- **Prérequis** · {links(m['requis'])} · **Facultatifs** · {links(m['facultatifs'])}",
                    f"- **Données** · {m['donnees']}",
                    f"- **Clavier** · {m['clavier'] or 'Commandes communes'} · {m['aide']}",
                    f"- **Pilote** · [{code(m['pilote'])}]({paths[m['pilote']]}) · **Action** · {code(action(m))} · **Icône** · {code(m['icone'])}",
                    f"- **Essai** · {m['essai']}", "",
                    "| Identifiant | Usage | Repères du code |", "|---|---|---|"])
        for f in m["fonctions"]:
            cat = "🐾 " if f["chat"] else ""
            out.append(f"| {code(f['id'])} | {cat}{f['usage']} | {' '.join(map(code, f['indices']))} |")
        out.extend(["", "[Retour au sommaire](#sommaire)", ""])
    return "\n".join(out)


def verify(write=False):
    verify_build()
    version, groups, items = read_catalogue()
    path = ROOT / "FONCTIONNALITES.md"
    guide = path.read_text(encoding="utf-8")
    body = guide[:guide.index("## Explorer")] + shortcuts(groups, items) + guide[guide.index("## Ce qu’on ne voit"):]
    for dest, expected in ((ROOT / "CATALOGUE.md", render(version, groups, items)), (path, body)):
        if write:
            dest.write_text(expected, encoding="utf-8")
        check(dest.read_text(encoding="utf-8") == expected, f"{dest.name} à régénérer avec --write")
    fs = [f for m in items.values() for f in m["fonctions"]]
    print(f"{len(items)} destinations · {len(fs)} usages dont {sum(f['chat'] for f in fs)} avec le chat")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Régénérer le catalogue et les tableaux du menu")
    verify(parser.parse_args().write)
