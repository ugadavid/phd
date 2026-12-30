"""ATL-008 · parcours universitaire sans données, réseau intercepté."""
import os
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

BASE = (ROOT / 'index.html').as_uri()
INVITE = 'https://ugadavid.github.io/phd/?profil=universite#visite'


def tour(browser, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
    ctx.set_default_timeout(12000)
    calls, errors = [], []

    def isolate(route):
        req = route.request
        if req.url.split('#')[0].split('?')[0] == BASE:
            return route.continue_()
        calls.append((req.url, req.headers))
        route.abort()

    ctx.route('**/*', isolate)
    ctx.add_init_script("""
    window.touched=[];
    if(location.search.includes('profil')||location.hash.startsWith('#visite')){
      for(const name of ['localStorage','sessionStorage','indexedDB'])
        Object.defineProperty(window,name,{get(){window.touched.push(name);throw Error(name)}})
    }
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.sent=text}}});
    """)
    ctx.on('page', lambda p: p.on('pageerror', lambda e: errors.append(str(e))))
    p = ctx.new_page()
    ev, click, loc = p.evaluate, p.click, p.locator
    p.goto(BASE + '?profil=universite#visite')
    require(ev("vuReady()&&prGuest&&coMenu.filter(m=>coShown(m.id)).length===7"), 'Modèle')
    click('.vuProf')
    require('DENSE_RANK' in p.inner_text('#vuAside'), 'Chaires')
    click('.vuProf')
    click('[data-act=vuCopy]')
    require(ev('sent') == INVITE, 'Invitation canonique')
    ev("()=>{navigator.clipboard.writeText=async()=>{throw Error()}}")
    click('[data-act=vuCopy]')
    require(loc('.vuShare input').is_visible() and loc('.vuShare input').input_value() == INVITE, 'Repli')
    require(loc('.vuDeck button').count() == 15, 'Départ')
    for n, count in [(1, 5), (2, 2)]:
        click(f'[data-field=filter][data-vu="{n}"]')
        require(loc('.vuDeck button').count() == count, 'Intersection')
    click('.vuDeck [data-vu="7"]')
    require(ev("modal.open&&current===7"), 'Fiche')
    p.go_back()
    p.wait_for_function('!modal.open&&vu.filter===2')
    tools = ["atlas===''", 'film&&film.i===3&&!film.play', "atlas==='map'&&focusId===7",
             "atlas==='sky'&&topic===0&&intersect===29", "modal.open&&bs.item==='7j'",
             "modal.open&&compare.join()==='7,8'", "atlas==='lab'&&labId===8"]
    for i, tool in enumerate(tools):
        require(ev(f"vu.step==={i}&&atlas==='visite'&&document.documentElement.scrollWidth<=innerWidth"), i)
        if i == 1:
            for j in (1, 2):
                click(f'[data-field=scene][data-vu="{j}"]')
            require(loc('.vuAxes b').count() == 15, 'Trois axes')
        if i == 2:
            click('[data-field=stop][data-vu="2"]')
            require('6 mois prévus' in p.inner_text('#vuBody'), 'Lille')
        if i == 3:
            for j, k in [(33, 2), (27, 3), (29, 1)]:
                click(f'[data-field=method][data-vu="{j}"]')
                require(loc('.vuSky rect').count() == k, 'Galaxie')
        if i == 4:
            for j in range(3):
                click(f'[data-field=answer][data-vu="{j}"]')
                require('reste probable' in p.inner_text('#vuBody'), 'Attribution')
        if i == 5:
            click('[data-field=field][data-vu="1"]')
            require(ev("docs.slice(6,8).every(d=>$('#vuBody').innerText.includes(d.method))"), 'Méthodes')
        if i == 6:
            for k, key, n in [('rate', 'ArrowRight', 5), ('pitch', 'ArrowLeft', 8)]:
                for _ in range(n):
                    loc(f'[data-vocal={k}]').press(key)
            require('coïncident' in p.inner_text('#vuFeedback'), 'Manipulation au clavier')
            click('[data-act=vuReset]')
            require(ev('vu.rate===75&&vu.pitch===24'), 'Essai neuf')
            click('[data-act=vuAlign]')
        click('.vuDive')
        require(ev(tool), ('Outil', i, errors))
        p.go_back()
        p.wait_for_function(f"atlas==='visite'&&vu.step==={i}&&!modal.open")
        require(ev("!touched.length"), ('Stockage', ev('touched')))
        click('.vuNext')
    require(loc('.vuFinal').is_visible(), 'Conclusion')
    click('.vuFinal [data-act=pvHome]')
    loc('#pvDesk iframe').wait_for()
    click('[data-pv=Close]')
    require(loc('.vuFinal a').get_attribute('href') == BASE+'?profil=integral', 'Invitation intégrale')
    click('[data-act=vuRestart]')
    require(ev('JSON.stringify(vu)===JSON.stringify(vuFresh())&&!touched.length'), 'Recommencer')
    p.go_back()
    p.wait_for_function("vu.step===6&&atlas==='visite'")
    p.go_forward()
    p.wait_for_function("vu.step===0&&atlas==='visite'")
    require(len(calls) == 1, ('Pixel unique', calls))
    p.goto(BASE+'#visite-5')
    require(ev('prGuest&&vu.step===4&&!touched.length'), 'Adresse directe')
    p.goto(BASE+'?profil=inconnu#visite')
    require(ev("prGuest&&modal.open&&!vuReady()&&!touched.length"), 'Modèle absent')
    p.goto(BASE+'#profils')
    require(loc('.vuInvite a').get_attribute('href') == BASE+'?profil=universite#visite', 'Invitation')
    click('.vuInvite [data-act=vuCopy]')
    require(ev('sent') == INVITE, 'Copie depuis les profils')
    p.keyboard.press('F1')
    click('dialog [data-act=vuHome]')
    require(ev("!prGuest&&modal.open") and loc('dialog .vuInvite').is_visible(), 'Lancement séparé')
    require(len(calls) == 4 and all(k == PIXEL and not {'cookie', 'referer'}.intersection(h)
                                    for k, h in calls), ('Réseau', calls))
    require(not errors and not ctx.cookies(), errors)
    ctx.close()
    print(f'{width} px · 7 étapes, 7 détours et retours, sources, voix, invitation, isolation et pixel OK', flush=True)


def reload_guest(browser):
    """Même origine que l’Atlas personnel, avec une réponse HTTP locale simulée."""
    ctx = browser.new_context()
    ctx.set_default_timeout(12000)
    home = 'https://atlas.test/'
    hits = []

    def intercept(route):
        url = route.request.url
        if url.split('?')[0].split('#')[0] == home:
            return route.fulfill(path=ROOT / 'index.html', content_type='text/html')
        if url == home + 'atlas-public.json':
            return route.fulfill(path=ROOT / 'atlas-public.json', content_type='application/json')
        hits.append(url)
        route.abort()

    ctx.route('**/*', intercept)
    page = ctx.new_page()
    page.goto(home + '?temoin')
    page.evaluate("localStorage.setItem(key,'[14]')")
    page.goto(home + '#visite-3')
    page.click('.vuDive')
    require(page.url == home + '?profil=universite#carte', page.url)
    page.reload()
    require(page.evaluate("prGuest&&!fav.length&&atlas==='map'"), 'Recharge isolée')
    page.click('#prVisit [data-act=vuHome]')
    require(page.evaluate("atlas==='visite'&&vu.step===0"), 'Reprise vierge')
    page.goto(home + '?temoin')
    require(page.evaluate("!prGuest&&fav.join()==='14'"), 'Témoin intact')
    require(hits == [PIXEL]*4, hits)
    ctx.close()
    print('HTTP simulé · détour, rechargement et favori témoin OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        for size in (1440, 390):
            tour(browser, size)
        reload_guest(browser)
        browser.close()
