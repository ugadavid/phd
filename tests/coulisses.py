"""ATL-005 · réglages locaux, accès indirects et reprise sans perdre la lettre."""
import os
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

BASE = (ROOT / 'index.html').as_uri()


def exercise(browser, width):
    context = browser.new_context(viewport={"width": width, "height": 850},
                                  reduced_motion="reduce", service_workers="block")
    errors, requests = [], []

    def isolate(route):
        req = route.request
        if req.url.split('#')[0].split('?')[0] == BASE:
            return route.continue_()
        requests.append(req.url)
        route.abort()

    context.route("**/*", isolate)
    page = context.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(7000)
    ev, click, loc = page.evaluate, page.click, page.locator

    def button(k):
        click('[data-act=co' + k + ']')

    def switch(k, state):
        page.fill('#coQ', k)
        click(f'[data-module={k}] [data-mode={state}]')

    def help_regie():
        page.keyboard.press('F1')
        click('#modal [data-act=coHome]')
        require(ev("!modal.open && atlas==='coulisses'"), 'F1 et régie')

    page.goto(BASE + '#DC9')
    click('.bridge [data-act=rvFrom]')
    click('[data-act=rvSubmit]')
    for answer in (0, 2, 0):
        click(f'.rvOption[data-id="{answer}"]')
        click('.rvLetter [data-act=rvPage].solid')
    click("[data-act=rvSend]")
    require(ev("rvFile().letters.length===1"), 'Lettre fictive')
    before = ev("localStorage.getItem(rvKey(9))")
    help_regie()
    require(ev("document.documentElement.scrollWidth<=innerWidth && !localStorage.getItem(coKey)"), 'Largeur et départ vierge')
    button('Cat')
    require('GRANT' in page.inner_text('.coJoke'), 'Régisseur')
    switch('reviewer', 'quiet')
    require(loc('.gdLink[data-act=rvHome]').count() == 1, 'Aucun effet avant application')
    click('[data-act=coPreview][data-key=dc]')
    require('Reviewer 2' in page.inner_text('.coLinks'), 'Aperçu DC9')
    button('Apply')
    require(loc('.gdLink[data-act=rvHome]').count() == 0, 'Discrétion')
    page.goto(BASE + '#DC9')
    click('.bridge [data-act=rvFrom]')
    require(ev("atlas==='reviewer'"), 'Accès discret')
    help_regie()
    switch('reviewer', 'on')
    click('[data-bridge=reviewer]')
    button('Apply')
    require(loc('.gdLink[data-act=rvHome]').count() == 1, 'Menu indépendant')
    require(ev("!bridges(docs[8]).includes('rvFrom')"), 'Fiche seule')
    switch('reviewer', 'off')
    button('Apply')
    page.go_back()
    page.wait_for_selector('#modal [data-act=coHome]')
    require('indisponible' in page.inner_text('#modalTitle'), 'Retour vers un module fermé')
    button('Home')
    page.goto(BASE + '#reviewer2-DC9-2')
    page.wait_for_selector('#modal [data-act=coHome]')
    require(ev("!atlas && !bridges(docs[8]).includes('rvFrom')"), 'Adresse fermée')
    button('Home')
    page.goto(BASE + '#encyclopedie')
    page.fill('#enQuery', 'reviewer')
    require(not loc('.enCard[data-key=reviewer]').count(), 'Recherche')
    require(ev("!enGems.some(k=>k.startsWith('reviewer.'))&&!enTours.some(t=>t[3].includes('reviewer'))"), 'Surprises et parcours')
    require(requests == [PIXEL], ('Pixel interne', requests))
    page.goto(BASE + '?ouverture#reviewer2-DC9')
    require('indisponible' in page.inner_text('#modalTitle'), 'Persistance au chargement')
    button('Home')
    button('Restore')
    button('Apply')
    require(ev("coEnabled('reviewer') && !coInDetail('reviewer')"), 'Retour au réglage précédent')
    button('Reset')
    button('Apply')
    page.goto(BASE + '?ouverture#DC9')
    click('.bridge [data-act=rvFrom]')
    require(ev("rvFile().letters[0].join(',')==='0,2,0' && localStorage.getItem(rvKey(9))") == before, 'Lettre intacte')
    help_regie()
    switch('biblio', 'off')
    require('prérequis' in page.inner_text('.coAlert.coWarn'), 'Conflits')
    button('Apply')
    require(ev("!coEnabled('lectures')&&!coEnabled('citations')"), 'Suspension')
    switch('biblio', 'on')
    switch('citations', 'off')
    switch('lectures', 'off')
    click('[data-act=coPreview][data-key=dna]')
    click('[data-source=orientation]')
    button('Apply')
    require(ev("coEnabled('biblio') && !coUse('orientation') && !coEnabled('citations')"), 'Choix indépendants')
    require(ev("(()=>{answers.picks[0]=[0];return !dnaData().wishes.length && answers.picks[0].length===1})()"), 'Portrait sans effacement')
    page.goto(BASE + '?ouverture#bibliographie')
    page.wait_for_selector('#bQuery')
    require(loc('#modal [data-act=bxTab]:visible').count() == 2, 'Onglets bibliographiques')
    page.keyboard.press('Escape')
    page.wait_for_function("!modal.open")
    help_regie()
    button('Seven')
    button('Discard')
    require(ev('!coDelta(coDraft,coActive)'), 'Annulation')
    button('Seven')
    button('Apply')
    require(ev("guideGroups.flatMap(g=>g[4]).length===7 && coSeven.every(k=>coShown(k))"), 'Sept entrées')
    require(ev("docs.every(d=>!bridges(d).includes('rvFrom') && bridges(d).includes('labOpen'))"), 'Quinze fiches')
    page.goto(BASE + '?ouverture#DC9')
    require(loc('.bridge button:visible').count() == 4, 'Passerelles de présentation')
    page.keyboard.press('Escape')
    page.wait_for_function("!modal.open")
    help_regie()
    failures = ev("""()=>{
        const broken=[];
        for(const m of coModules){
            if(!m.fragment||coEnabled(m.id)||m.id==='lectures')continue;
            history.replaceState(history.state,'',m.fragment);
            route();
            if($('#modalTitle')?.textContent!=='Module indisponible'||!modal.open||atlas)broken.push(m.id);
            hideLayer()
        }
        history.replaceState(history.state,'','#coulisses');setAtlas('coulisses');return broken
    }""")
    require(not failures, ('Liens', failures))
    button('Reset')
    ev("() => {Storage.prototype.setItem=function(){throw new Error('test')}}")
    button('Apply')
    require('Échec' in page.inner_text('.coWrap [role=alert]') and ev("coCount(coActive,coShown)===7"), 'Erreur locale')
    require(requests == [PIXEL]*2 and not context.cookies() and not errors, (requests, errors))
    context.close()
    print(f'{width} px · DC9, lettre, modes, accès, retour, ADN, dépendances, stockage et pixel OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        for size in (1440, 390):
            exercise(browser, size)
        browser.close()
