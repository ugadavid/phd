"""Recette de Reviewer 2 sur une copie isolée du seul index.html, via file://."""
import argparse
import os
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require


def visit(browser, url, width, reference=False):
    context = browser.new_context(viewport={"width": width, "height": 830},
                                  reduced_motion="reduce", service_workers="block")
    page = context.new_page()
    page.set_default_timeout(6000)
    errors, requests, images = [], [], {}
    page.on("pageerror", lambda error: errors.append(str(error)))

    def isolate(route):
        if route.request.url.split("#")[0] == url:
            return route.continue_()
        requests.append(route.request.url)
        route.abort()

    context.route("**/*", isolate)
    # Tester l’aperçu de secours sans toucher au presse-papiers de la machine.
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    find = page.locator
    ev = page.evaluate

    def capture(name):
        require(ev("document.documentElement.scrollWidth <= innerWidth"), ("Largeur", width, name))
        if reference:
            images[name] = find(".rvWrap").screenshot(animations="disabled")

    def answer(value):
        choice = find(f'.rvOption[data-id="{value}"]')
        choice.click()
        require(choice.get_attribute("aria-pressed") == "true", "Réponse non sélectionnée")
        find('.rvLetter [data-act="rvPage"].solid').click()

    page.goto(url + "#reviewer2-DC9")
    find("#rvTitle").wait_for()
    require(find("#rvDoc").input_value() == "9", "Lien direct DC9")
    capture("manuscrit")
    find(".rvSql summary").click()
    find('[data-act="rvSql"]').click()
    require("0 plainte" in find(".rvSql [aria-live]").inner_text(), "Comptage corrigé")
    capture("sql")
    find('[data-act="rvSubmit"]').click()
    require(find(".rvLetter .solid").is_disabled(), "Avis obligatoire")
    answer(2)
    require(page.url.endswith("#reviewer2-DC9-2"), "Adresse du rapport 2")
    capture("rapport")
    page.reload()
    find(".rvOption").first.wait_for()
    require(ev("rvFile().picks.join(',')==='2,-1,-1'"), "Brouillon perdu")
    find('#walk [data-act="walkBack"]').click()
    find('.rvOption[data-id="2"][aria-pressed="true"]').wait_for()
    find(".rvLetter .solid").click()
    answer(2)
    answer(0)
    require(find(".rvMy").count() == 3, "Lettre incomplète")
    capture("lettre")
    find('[data-act="rvSend"]').click()
    require(find(".rvDecision h2").inner_text() == "Refus en l’état", "Premier verdict")
    capture("refus")
    find('.rvDecision [data-act="rvRevise"]').click()
    answer(0)
    answer(0)
    require(find('.rvOption[data-id="0"]').get_attribute('aria-pressed') == 'true',
            "Réponse valide perdue")
    find(".rvLetter .solid").click()
    find('[data-act="rvSend"]').click()
    require(find(".rvDecision h2").inner_text() == "Accepté", "Verdict révisé")
    capture("acceptation")
    find('.rvDecision [data-act="rvCopy"]').click()
    report = find("#rvText").input_value()
    require(all(t in report for t in ("Version 1 · Refus en l’état", "Version 2 · Accepté", "DC9")),
            "Versions absentes du bilan")
    find('[data-act="rvDismiss"]').click()
    page.once("dialog", lambda dialog: dialog.dismiss())
    find('[data-act="rvReset"]').click()
    require(ev("rvFile().letters.length===2"), "Effacement malgré annulation")
    find('.vtHead [data-act="rvBook"]').click()
    require(page.url.endswith("#reviewer2-carnet"), "Adresse du carnet")
    require("1/15 avec décision" in find("#rvWork h2").inner_text(), "Doublon dans le carnet")
    capture("carnet")
    # Cas dégradé dans ce profil jetable uniquement.
    ev("localStorage.setItem(rvKey(8), '{')")
    page.reload()
    find("#rvLocal").wait_for()
    require("illisible" in find("#rvLocal").inner_text(), "Erreur de stockage silencieuse")
    require(ev("rvFile(9).letters.length===2"), "Historique d’un autre article perdu")
    require(requests == [PIXEL] * 3 and not errors, (requests, errors))
    context.close()
    return images


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--reference", type=Path, help="Comparer les captures avec cet ancien index.html")
    args = parser.parse_args()
    with TemporaryDirectory() as tmp, sync_playwright() as pw:
        file = Path(tmp) / "index.html"
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        for width in (1440, 390):
            if args.reference:
                file.write_bytes(args.reference.read_bytes())
                previous = visit(browser, file.as_uri(), width, True)
            file.write_bytes((ROOT / "index.html").read_bytes())
            current = visit(browser, file.as_uri(), width, bool(args.reference))
            if args.reference:
                require(previous == current, ("Écart visuel", width,
                        [k for k in previous if previous[k] != current[k]]))
            print(f"{width} px · fichier seul, SQL, Retour, reprise, refus, révision, bilan, "
                  f"annulation et stockage dégradé OK · {len(current)} captures comparées", flush=True)
        browser.close()


if __name__ == "__main__":
    main()
