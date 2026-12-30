"""Comparaison de deux rendus réels dans le même Chromium, sans réseau."""
from pathlib import Path
import os
import sys
import hashlib
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

SCENES = ('accueil', 'DC9', 'reviewer2-DC9', 'coulisses', 'profils',
          'visite', 'visite-5', 'visite-7')


def capture(browser, file, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce',
                              device_scale_factor=1, locale='fr-FR', timezone_id='Europe/Paris')
    url = file.resolve().as_uri()
    calls, errors, images = [], [], {}

    def isolate(route):
        req = route.request
        if req.url.split('#')[0].split('?')[0] == url:
            return route.continue_()
        calls.append(req.url)
        route.abort()

    ctx.route('**/*', isolate)
    p = ctx.new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    for scene in SCENES:
        query = '?profil=universite' if scene.startswith('visite') else ''
        p.goto(url + query + ('#'+scene if scene != 'accueil' else ''))
        p.wait_for_function('document.fonts.status==="loaded"&&!!document.querySelector("#cards .card")')
        require(p.evaluate('document.documentElement.scrollWidth<=innerWidth'), ('Largeur', scene))
        if scene in ('coulisses', 'profils'):
            # La version est contrôlée séparément. N'uniformiser que sa valeur,
            # dans la copie de test, sans couvrir les pixels voisins.
            tag = p.locator('.coTop .coMini,.prHero .coMini').first
            require(tag.evaluate("""el=>{
                const node=[...el.childNodes].find(n=>n.nodeType===3&&n.data.includes(version));
                if(!node)return false;
                node.data=node.data.replace(version,'alpha-0.30.0.0');return true
            }"""), ('Version affichée', scene))
        # Le nouveau panneau et le compteur d’usages changent sous le bandeau.
        # Le contrôle HTTP de la vitrine couvre le panneau et son export.
        target = p.locator('.coHero') if scene == 'coulisses' else p
        images[scene] = target.screenshot(animations='disabled', caret='hide')
    require(calls == [PIXEL, PIXEL] and not errors, (calls, errors))
    ctx.close()
    return images


def compare(browser, ref, out):
    failures = []
    for width in (1440, 390):
        before = capture(browser, ref, width)
        after = capture(browser, ROOT / 'index.html', width)
        for scene in SCENES:
            name = f'{width}-{scene}'
            if before[scene] != after[scene]:
                failures.append(name)
                for suffix, data in [('avant', before), ('apres', after)]:
                    (out / f'{name}-{suffix}.png').write_bytes(data[scene])
            print('ECHEC' if name in failures else 'OK', name,
                  hashlib.sha256(after[scene]).hexdigest(), flush=True)
    require(not failures, ('Écarts visuels', failures))


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        compare(browser, Path(sys.argv[1]), Path(sys.argv[2]))
        browser.close()
