"""ATL-007 · simulation isolée, navigation dans le cadre et effets réels des coupures."""
import os
import threading
from functools import partial
from http.server import ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, Quiet, require


def exercise(browser, url, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 904},
                              reduced_motion='reduce')
    ctx.set_default_timeout(25000)
    requests, errors = [], []

    def isolate(route):
        req = route.request
        if req.url.split('#')[0] == url:
            return route.continue_()
        if req.url == url+'atlas-public.json':
            # Pour les six prérequis, partir de la vitrine à 33 entrées.
            return route.fulfill(json={'format':'hodace.presentation.v1', 'nom':'Test',
                                       'depart':'', 'selection':'integral'})
        requests.append((req.url, req.headers.get('referer')))
        route.abort()

    ctx.route('**/*', isolate)
    page = ctx.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""
        window.dbCalls=0;
        const db=indexedDB.open.bind(indexedDB);
        indexedDB.open=(...args)=>{dbCalls++;return db(...args)};
    """)
    ev, click, loc = page.evaluate, page.click, page.locator

    def button(k):
        click('[data-pv=' + k + ']')

    def main(k):
        click('[data-act=' + k + ']')

    def ready():
        page.wait_for_function('pv?.ready')
        require(ev("$('#pvDesk').scrollWidth<=$('#pvDesk').clientWidth+1"), 'Largeur')
        f = page.frames[1]
        require(f.evaluate("!dbCalls && !document.querySelector('#prVisit').hidden && !document.querySelector('.card [aria-label^=Retirer][data-act=fav]')"),
                'Visite sans données ni IndexedDB')
        require(f.locator('.gdLink').count() == ev('prSize(pv.draft)'), 'Menu réel')
        return f

    def target(hash_):
        page.select_option('#pvStart', hash_)
        return ready()

    page.goto(url + '#apercu')
    f = ready()
    require(f.evaluate("window.origin==='null' && !document.querySelector('img[src*=passage]')"),
            'Cadre isolé et pixel absent')
    require(ev("pvParents.map(m=>m.id).sort().join()==='biblio,carte,frontieres,galaxie,labo,pdf'"),
            'Prérequis')
    button('Close')
    require(ev("!pv && atlas==='coulisses'"), 'Fermeture')
    ev("()=>{persist(key,[2]);fav=[2];persist('hodace.temoin','exemple')}")
    before = ev("JSON.stringify(localStorage)")
    main('pvCheck')
    f = ready()
    if width == 390:
        button('Jump')
        button('Top')
    button('Cat')
    require('ORDER BY' in page.inner_text('#pvJoke'), 'Ticket SQL')
    button('Cat')
    require(f.evaluate('innerWidth') == (390 if width == 390 else 1280), 'Écran')
    length = ev('history.length')
    f = target('#DC9')
    require(f.locator('.bridge button:visible').count() == 18, 'Passerelles DC9')
    f.click('.bridge [data-act=rvFrom]')
    page.wait_for_function("$('#pvPage').innerText.includes('Reviewer 2')")
    button('Desktop' if width == 390 else 'Mobile')
    require(f.evaluate('innerWidth') == (1280 if width == 390 else 390), 'Changement de largeur')
    require(f.locator('.rvPaper').is_visible(), 'Transition intacte')
    button('Zoom')
    require(ev("pv.zoom"), 'Échelle réelle')
    button('Zoom')
    button('Back')
    page.wait_for_function("$('#pvPage').innerText.includes('DC9') && !$('#pvDesk [data-pv=Next]').disabled")
    require(f.inner_text('#modalTitle') == 'DC9', 'Retour à la fiche')
    button('Next')
    page.wait_for_function("$('#pvPage').innerText.includes('Reviewer 2')")
    require(ev("history.length") == length, 'Historique principal indépendant')
    f = target('#DC6')
    require(f.locator('.bridge button:visible').count() == 19, 'Passerelles DC6')
    require('19 sur 19' in loc('.pvChanges').last.inner_text(), 'Décompte')
    button('Cut')
    f = ready()
    require(ev("pvBroken().length===2 && prSize(pv.draft)===30 && prSize(coActive)===33"), 'Suspensions')
    require(f.locator('.bridge button:visible').count() == 18, 'Bouton retiré')
    require('Liens facultatifs' in page.inner_text('.pvRelations'), 'Compléments distincts')
    f = target('#citations')
    require('indisponible' in f.inner_text('#modalTitle'), 'Adresse suspendue')
    button('Disable')
    ready()
    require(ev("!pvBroken().length && pv.draft.modes.lectures==='off'"), 'Désactivation explicite')
    button('Undo')
    ready()
    require(ev("pvBroken().length===2"), 'Annulation')
    button('Repair')
    f = ready()
    require(ev("!pvBroken().length && prSize(pv.draft)===32"), 'Réparation discrète')
    require('Réseau de citations' in f.inner_text('.bTabs9 [aria-current]'), 'Citations de nouveau accessibles')
    button('Undo')
    ready()
    button('Show')
    ready()
    require(ev("prSize(pv.draft)===33 && $('#pvTake').disabled"), 'Retour sans changement')
    button('Close')
    require(ev("JSON.stringify(localStorage)") == before, 'Rien écrit')
    require(ev("!coDelta(coDraft,coActive) && !document.querySelector('iframe')"), 'Abandon')
    main('pvCheck')
    ready()
    page.select_option('#pvPick', 'pdf')
    button('Cut')
    f = ready()
    require(not f.locator('#library').count() and not ev("pvEnabled('lecteur')"), 'Lecteur couplé')
    button('Undo')
    ready()
    for key, child in [('labo', 'carnet'), ('carte', 'temps'), ('frontieres', 'tribunal'), ('galaxie', 'chemins')]:
        page.select_option('#pvPick', key)
        button('Cut')
        f = ready()
        require(f.locator('.gdLink[data-act='+ev(f"coBy.get('{child}').action")+']').count() == 0 and ev('pvBroken().length===1'), key)
        if key != 'galaxie':
            button('Undo')
            ready()
    button('Take')
    require(ev("!pv && !coEnabled('chemins',coDraft) && coEnabled('chemins')"), 'Brouillon uniquement')
    require(ev('JSON.stringify(localStorage)') == before, 'Sans application')
    main('coApply')
    require(ev("!coEnabled('chemins')"), 'Application volontaire')
    main('coRestore')
    main('coApply')
    require(ev("coEnabled('chemins') && fav[0]===2"), 'Restauration')
    main('prHome')
    page.select_option('#prStart', '#DC9')
    main('pvProfile')
    f = ready()
    require(f.inner_text('#modalTitle') == 'DC9' and f.locator('.gdLink').count() == 7
            and 'Présentation universitaire' in f.inner_text('#prVisit'),
            'Modèle et départ')
    button('Cut')
    ready()
    button('Take')
    require(ev("prStart==='#DC9' && prSize(prDraft)===6 && prSize(coActive)===33 && !prFiles.length"),
            'Variante sans écrasement')
    require(page.input_value('#prUrl').endswith('~~#DC9'), 'Lien de la variante')
    main('pvProfile')
    ready()
    loc('[data-pv=Close]').press('Escape')
    page.wait_for_function("!pv")
    require(len(requests) == 1 and requests[0] == (PIXEL, None), requests)
    require(not ctx.service_workers, "Aucun service worker")
    require(not errors, errors)
    ctx.close()
    print(f'{width} px · cadre, historique, fiches, 6 prérequis, réparations, profils et pixel OK', flush=True)


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None)
            exercise(browser, f'http://127.0.0.1:{server.server_port}/', 390)
            exercise(browser, (ROOT/'index.html').as_uri(), 1440)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
