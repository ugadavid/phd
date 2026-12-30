"""ATL-010 · les fichiers servis sont réels, la publication et le compteur sont simulés."""
import json
import os
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

SITE = 'https://atlas.test/phd/'
CONFIG = 'atlas-public.json'
SEVEN = 'v1~decouverte.carte.galaxie.labo.biblio.comparaison~~'


def run(browser, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
    p = ctx.new_page()
    p.set_default_timeout(12000)
    pixels, requests, errors = [], [], []
    raw = (ROOT / CONFIG).read_bytes()
    p.on('pageerror', lambda e: errors.append(str(e)))

    def serve(route):
        req = route.request
        if req.url.split('?')[0].split('#')[0] == SITE:
            return route.fulfill(path=ROOT/'index.html', content_type='text/html')
        if req.url == SITE+CONFIG:
            requests.append(req.all_headers())
            if raw is None:
                return route.fulfill(status=404)
            return route.fulfill(body=raw, content_type='application/json')
        if req.url == PIXEL:
            pixels.append(req.all_headers())
        else:
            errors.append(req.url)
        route.abort()

    ctx.route('**/*', serve)
    ev = p.evaluate

    def visit(path='', n=None, fetch=True, fallback=False):
        a, b = len(pixels), len(requests)
        if path is None:
            p.reload()
        else:
            p.goto(SITE+path)
        p.wait_for_function('window.document.querySelector("#gdList .gdLink") && !document.body.inert')
        total = p.locator('#gdList .gdLink').count()
        require(n is None or total == n, (path, total, n))
        require(ev('coPublicFallback') == fallback and not errors, (path, fallback, errors))
        require((len(pixels)-a, len(requests)-b) == (1, int(fetch)), (path, len(pixels), len(requests)))
        return total

    def export():
        btn = p.get_by_role('button', name='Exporter la configuration publique')
        with p.expect_download() as dl:
            btn.press('Enter')
        require(dl.value.suggested_filename == CONFIG, 'Nom de fichier')
        return dl.value.path().read_bytes()

    total = visit()
    require(ev('prEncode(coActive)') == ev('s=>prParse(JSON.parse(s)).selection', raw.decode()), 'Profil livré')
    print(width, 'menu livré', total, flush=True)
    ev("""() => {
        const s=coBlank();s.mute=['orientation'];
        localStorage.setItem(coKey,JSON.stringify({active:s,last:coBlank()}));
        localStorage.setItem(key,'[14]');
    }""")
    raw = json.dumps(dict(format='hodace.presentation.v1', nom='Vitrine publique',
                          depart='', selection=SEVEN)).encode()
    visit(None, 7)
    require(ev("!coUse('orientation') && fav.join()==='14' && coSeven.every(k=>coShown(k))"), 'Priorité')
    p.keyboard.press('F1')
    p.click('#modal [data-act=coHome]')
    require(ev('document.documentElement.scrollWidth<=innerWidth'), 'Largeur régie')
    require(json.loads(export()) == json.loads(raw), 'Sept entrées sans sources ADN')
    p.fill('#coQ','reviewer')
    p.click('[data-module=reviewer] [data-mode=on]')
    p.uncheck('[data-bridge=reviewer]')
    changed = export()
    require(json.loads(changed) == {**json.loads(raw), 'selection':ev('prEncode(coDraft)')}, 'Export minimal')
    require(ev('prSize(coActive)===7 && prSize(coDraft)===8'), 'Brouillon non appliqué')
    require(len(pixels)==len(requests)==2, 'Aucun appel interne')
    raw = changed
    visit('?test=fiche#DC9', 8)
    require(ev("current===9 && !coInDetail('reviewer') && coShown('reviewer')"), 'Fiche et JSON modifié')
    visit('?profil=integral#DC9', 33, False)
    require(ev('prGuest && !fav.length && current===9'), 'Intégrale isolée')
    p.locator('.bridge [data-act=rvFrom]').click()
    p.click('#walk [data-act=walkBack]')
    p.wait_for_selector('.bridge [data-act=rvFrom]')
    visit('?profil=universite#visite', 7, False)
    visit('?profil=recherche', 10, False)
    visit('?retour', 8)
    require(ev("fav.join()==='14' && !coUse('orientation') && !Object.keys(coSaved.active.modes).length"),
            'Données locales intactes')
    for raw in [None, b'{', b'{}', b' ' * 8193, changed.replace(b'reviewer',b'inconnu')]:
        visit(None, 7, fallback=True)
    require(not errors and all('referer' not in h and 'cookie' not in h for h in requests+pixels), errors)
    ctx.close()
    print(width, 'export et réimport, liens, fiche, Retour, 5 replis, données et pixel OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        for width in (1440,390):
            run(browser,width)
        browser.close()
