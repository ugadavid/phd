"""ATL-006 · partage entre deux navigateurs jetables, sans requête vers le compteur."""
import json
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

BASE = (ROOT / 'index.html').as_uri()
PUBLIC = 'https://ugadavid.github.io/phd/?profil='
MODELS = {'universite': 7, 'recherche': 10, 'candidat': 12, 'pedagogie': 10,
          'demonstration': 9, 'integral': 33, 'atelier': 9}


def exercise(browser, width):
    requests, errors = [], []

    def isolate(route):
        req = route.request
        if req.url.split('#')[0].split('?')[0] == BASE:
            return route.continue_()
        requests.append((req.url, req.headers.get('referer')))
        route.abort()

    def prepare():
        ctx = browser.new_context(viewport={'width': width, 'height': 850},
                                  reduced_motion='reduce', service_workers='block')
        ctx.route('**/*', isolate)
        ctx.add_init_script("""
        window.dbCalls=0;
        const openDB=indexedDB.open.bind(indexedDB);
        indexedDB.open=(...args)=>{dbCalls++;return openDB(...args)};
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copied=v}}})
        """)
        ctx.set_default_timeout(15000)
        ctx.on("page", lambda p: p.on("pageerror", lambda e: errors.append(str(e))))
        return ctx

    ctx = prepare()
    page = ctx.new_page()
    ev, click, loc = page.evaluate, page.click, page.locator

    def button(k):
        click('[data-act=pr'+k+']')

    def name(text):
        page.fill('#prName', text)
        click('#prForm button[type=submit]')

    def upload(data):
        page.set_input_files('#prFile', dict(name='test.json', mimeType='application/json', buffer=data))

    page.goto(BASE + '?exemple=prive#coulisses')
    button('Home')
    require(ev("atlas==='profils' && !prGuest && !prFiles.length"), 'Ouverture')
    require(ev("document.documentElement.scrollWidth<=innerWidth"), 'Largeur')
    require(loc('.prChoice').count() == 7, 'Modèles')
    for key, n in MODELS.items():
        click(f'.prChoice[data-key="{key}"]')
        require(loc('#prUrl').input_value() == PUBLIC + key, key)
        require(ev(f"prSize(prDraft)==={n} && !coConflicts(prDraft).length"), key)
    button('Cat')
    require('DISTINCT' in page.inner_text('#prJoke'), 'Facteur')
    click('.prChoice[data-key=universite]')
    button('Copy')
    require(ev('copied') == PUBLIC+'universite', 'Adresse courte')
    button('Duplicate')
    name('Séminaire privé')
    require(ev("prFiles[0].nom==='Séminaire privé'"), 'Renommage')
    button('Edit')
    require(ev("prEditing && prSize(coActive)===33 && prSize(coDraft)===7"), 'Brouillon')
    page.fill('#coQ', 'reviewer')
    click('[data-module=reviewer] [data-mode=quiet]')
    page.uncheck('[data-bridge=reviewer]')
    click('.coBar [data-act=prDraft]')
    page.select_option('#prStart', '#DC9')
    button('Name')
    name('Séminaire privé')
    button('Copy')
    url = ev("copied")
    require(url.startswith(PUBLIC+'v1~') and url.endswith('~reviewer~reviewer#DC9'), url)
    require(ev('prSize(coActive)===33 && prFiles[0].depart==="#DC9"'), 'Sans application')
    require(len(requests) == 1, 'Compteur unique en navigation interne')
    with page.expect_download() as downloaded:
        button('Export')
    data = downloaded.value.path().read_bytes()
    obj = json.loads(data)
    require(set(obj) == {'format', 'nom', 'selection', 'depart'} and obj['nom'] == 'Séminaire privé'
            and url == PUBLIC + obj['selection'] + obj['depart'], 'Export minimal')
    upload(data)
    page.wait_for_selector('#prName')
    require(ev("prFiles.length===1 && prTitle==='Séminaire privé 2'"), 'Import à confirmer')
    button('Cancel')
    require(ev("prFiles.length===1"), 'Annulation')
    upload(data)
    name('Séminaire privé')
    require(ev('prError && prFiles.length===1'), 'Doublon')
    name('Copie importée')
    require(ev('prFiles.length===2 && prFiles[0].selection===prFiles[1].selection'), 'Copie')
    page.once('dialog', lambda d: d.accept())
    button('Delete')
    for bad in [b'{', b'X'*8200, json.dumps(dict(obj, notes='non')).encode(),
                json.dumps(dict(obj, depart='#adn')).encode(),
                json.dumps(dict(obj, selection='v1~inconnu~~')).encode()]:
        ev("prMessage('')")
        upload(bad)
        page.wait_for_function('prError')
        require(ev('prFiles.length===1 && prSelected==="universite"'), 'Import rejeté')
    button('New')
    page.fill('#prName', 'Autre')
    button('Edit')
    page.go_back()
    page.wait_for_selector('#prName')
    require(loc('#prName').input_value() == 'Autre', 'Retour au nom en cours')
    name('Autre')
    require(ev("prFiles.length===2"), 'Création')
    click('.prChoice[data-key=recherche]')
    button('Apply')
    require(ev("prSize(coActive)===10"), 'Menu enregistré')
    ev("localStorage.setItem(key,'[9]')")
    page.reload()
    require(ev('prSize(coActive)===10 && fav[0]===9 && prFiles.length===2'), 'Reprise locale')
    click('.prChoice[data-key=local-0]')
    ev("() => { navigator.clipboard.writeText=()=>Promise.reject(Error()) }")
    button('Copy')
    require(ev("prError && $('#prUrl').selectionEnd===$('#prUrl').value.length"), 'Copie manuelle')
    with ctx.expect_page() as preview:
        click('#prTest')
    opened = preview.value
    opened.wait_for_load_state()
    require(opened.evaluate('prGuest && current===9 && !dbCalls && !fav.length'), 'Vrai lien essayé')
    opened.close()
    original = ev("JSON.stringify(localStorage)")
    fresh = prepare()
    for guest in [ctx, fresh]:
        other = guest.new_page()
        check = other.evaluate
        link = urlsplit(url)
        other.goto(BASE + '?' + link.query + '#' + link.fragment)
        require(check("prGuest && prSize(coActive)===7 && current===9 && modal.open"), 'DC9')
        require(check("!dbCalls && !fav.length && !prFiles.length && !savedDocs.size"), 'Visite isolée')
        require(check("coMode('reviewer')==='quiet' && !coInDetail('reviewer')"), 'Passerelle')
        require(not other.locator('.bridge [data-act=rvFrom]').is_visible(), 'Fiche')
        other.keyboard.press('Escape')
        other.keyboard.press('F1')
        other.click('#modal [data-act=prHome]')
        other.click('[data-act=prDuplicate]')
        require(check("!modal.open && prFiles.length===1"), 'Copie temporaire')
        other.reload()
        require(check("!prFiles.length && !dbCalls"), 'Rechargement')
        other.goto(BASE + '?profil=universite')
        require(check("prSize(coActive)===7 && !fav.length && !dbCalls && !prFiles.length"
                      " && guideGroups.reduce((n,g)=>n+g[4].length,0)===7"), 'Université')
        require(check('document.documentElement.scrollWidth<=innerWidth'), 'Largeur en visite')
        other.close()
    require(original == ev("JSON.stringify(localStorage)"), 'Aucune écriture du visiteur')
    fresh.close()
    ev("localStorage.setItem(prKey,'[]')")
    button('Duplicate')
    require(ev("prError && prNotice.includes('autre onglet')"), 'Conflit de stockage')
    page.goto(BASE+'?profil=inconnu')
    require(ev("prGuest && prSize(coActive)===33 && !dbCalls && !fav.length && prVisit.includes('inconnu')"), 'Repli')
    page.goto(BASE+'?profil=integral#profils')
    ev('manage()')
    require(ev("!dbCalls && $('#retain').disabled"), 'PDF temporaires')
    page.add_init_script("""Object.defineProperty(window,'localStorage',{get:()=>{throw Error('refus')}})""")
    page.goto(BASE+'#profils')
    button('Duplicate')
    require(ev("prBlocked && prError && !prFiles.length"), 'Refus du stockage')
    button('Copy')
    require(ev('copied') == PUBLIC+'universite', 'Partage disponible')
    require(not errors, errors)
    require(all(req == (PIXEL, None) for req in requests), requests)
    ctx.close()
    print(f'{width} px · modèles, sélection, partage DC9, deux navigateurs, isolation, JSON et secours OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None)
        for width in (1440, 390):
            exercise(browser, width)
        browser.close()
