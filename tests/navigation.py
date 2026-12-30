"""Vérification en navigateur des menus et passerelles de l’Atlas. Voir TESTS.md."""
import os
import re
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PIXEL = "https://passage.skys.fr/p.php?p=f329ee7fd180f20cc274ef5cfa2e33b6"


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def require(ok, label):
    if not ok:
        raise AssertionError(label)


def run(browser, url, width):
    context = browser.new_context(viewport={"width": width, "height": 830},
                                  reduced_motion="reduce", service_workers="block")
    page = context.new_page()
    page.set_default_timeout(6000)
    errors, calls, outside = [], [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def isolate(route):
        req = route.request
        if req.url.startswith(url):
            route.continue_()
            return
        if req.url == PIXEL:
            calls.append((req.resource_type, req.all_headers()))
        else:
            outside.append(req.url)
        route.abort()

    context.route("**/*", isolate)
    ev = page.evaluate
    page.goto(url + "?profil=integral#DC9")
    require(ev("docs.length===15 && docs.every((d,i)=>d.id===i+1 && d.code==='DC'+(i+1))"), "DC1 à DC15")
    require(page.locator(".bridge button").count() == 18, "Raccourcis DC9")
    page.locator('.bridge [data-act="rvFrom"]').click()
    require(ev("rvN===9 && rvStep===0 && rvArticles.length===15 && rvArticles.every(a=>a.reviews.length===3)"), "DC9 / rapports")
    page.locator(".rvSql summary").click()
    result = page.locator(".rvSql [aria-live]")
    require("1 plainte" in result.inner_text(), "COUNT(*)")
    page.locator('[data-act="rvSql"]').click()
    require("0 plainte" in result.inner_text(), "COUNT(p.id)")
    page.locator('.rvPaper [data-act="detail"]').click()
    page.locator('.bridge [data-act="pnFilter"]').click()
    require(ev("pnFilter===9 && pnFiltered().length===14 && pnData.length===105"), "Ponts DC9")
    page.locator('#walk [data-act="walkBack"]').click()
    page.locator('.bridge [data-act="rvFrom"]').wait_for()
    require(ev("current===9 && modal.open"), "Retour à la fiche DC9")
    require(len(calls) == 1, "Comptage pendant la navigation")
    page.reload()
    require(len(calls) == 2, "Comptage après rechargement")
    require(ev("""()=>{const p=document.querySelectorAll('img[src*="passage.skys.fr"]');
        return p.length===1 && p[0].referrerPolicy==='no-referrer' && !p[0].getClientRects().length}"""), "Pixel invisible")

    page.goto(url + "?profil=integral&menu")
    links = ev("""() => docs.map(d => {
        const box = document.createElement('div')
        box.innerHTML = bridges(d)
        return Array.from(box.querySelectorAll('button'), b => b.dataset.act)
    })""")
    bridges = ev("catalogueAtlas.destinations.find(d=>d.id==='fiche').passerelles")
    for n, actual in enumerate(links, 1):
        expected = [x['action'] for x in bridges if not x['dc'] or n in x['dc']]
        require(actual == expected and len(actual) == (19 if n in (6, 12) else 18),
                ("Passerelles", n, actual, expected))
    page.keyboard.press("F1")
    page.locator('a[href="https://github.com/ugadavid/phd/blob/main/CATALOGUE.md"]').wait_for()
    require(page.locator("#modal h3").all_text_contents() ==
            ["Présentation", "Raccourcis", "Version", "Outils"], "Rubriques F1")
    require(ev("version") in page.locator("#modal").inner_text(), "Version de l’aide")
    page.keyboard.press("Escape")
    groups = ev("guideGroups")
    require([len(g[4]) for g in groups] == [14, 11, 4, 4], "Structure du menu")
    guide = (ROOT / "FONCTIONNALITES.md").read_text(encoding="utf-8")
    rows = re.findall(r"^\| ([^|]+) \| [^|]+ \| `([^`]+)` \| (?:`(#[^`]+)`|—) \|$", guide, re.M)
    require(len(rows) == 33, "Inventaire des destinations")
    i = 0
    for group_index, group in enumerate(groups):
        for act, _, name, tip, *value in group[4]:
            expected = rows[i]
            key = act + (":" + str(value[0]) if value else "")
            require((name, key) == expected[:2], (i, name, key, expected))
            page.goto(url + "?profil=integral&menu=" + str(i))
            page.locator(".gdTrigger").nth(0 if width <= 930 else group_index).click()
            item = page.locator(".gdLink").nth(i)
            require(item.get_attribute("data-act") == act and name in item.inner_text(), key)
            item.click()
            require(ev("location.hash") == expected[2], (width, name, page.url))
            require(not page.locator(".gdLink:visible").count(), "Fermeture du menu")
            if act == "manage":
                require(ev("modal.open && frame().pane==='biblio'"), key)
            if act in ("home", "favs"):
                require(ev("mode") == act and ev("!atlas && !modal.open"), key)
            if act == "bxTab" or act == "openB":
                require(ev("bs.tab") == (value[0] if value else 0), key)
            i += 1
    require(len(calls) == 3 + i, (len(calls), "Appels du pixel"))
    require(all(t == "image" and not {"cookie", "referer"}.intersection(h)
                for t, h in calls), "En-têtes du pixel")
    require(not context.cookies(), "Cookies")
    require(not outside and not errors, (outside, errors))
    context.close()
    print(f"{width} px · {i} destinations, DC9, SQL, ponts, Retour et pixel OK", flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
            for width in (1440, 390):
                run(browser, f"http://127.0.0.1:{server.server_port}/", width)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
