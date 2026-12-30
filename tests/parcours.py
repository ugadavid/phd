"""ATL-009 · un résultat observable par destination, en profil jetable."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require

BASE = (ROOT / 'index.html').as_uri()
ITEMS = {d['id']: d for d in json.loads(
    (ROOT / '_src/donnees/catalogue.json').read_text(encoding='utf-8'))['destinations']}

# Le geste précède le contrôle de l'effet. Les sélecteurs courts visent data-act.
def exercise(p, key):
    ev, loc = p.evaluate, p.locator

    def click(name, n=None):
        selector = name if name[0] in '#.[' else f'[data-act="{name}"]'
        if n is not None:
            selector += f'[data-id="{n}"]'
        loc(selector + ':visible').first.click()

    def check(code):
        require(ev(code), (key, code))

    if key == 'accueil':
        p.fill('#q', 'DC9')
        click('list')
        check("view==='list'&&all('#cards .dc').map(x=>x.textContent).join()==='DC9,DC10'")
        click('clear')
        click('grid')
        check("cards.children.length===15")
    elif key == 'decouverte':
        p.keyboard.press('t')
        check("filmTheme==='planetarium'&&!film.play&&!film.voice")
        click('#fhNext')
        p.keyboard.press('t')
        check("film.i===1&&filmTheme==='atlas'&&!film.play")
    elif key == 'apprenant':
        click('cxPin')
        p.press('#cxV0', 'End' if ev('cxV[0]===0') else 'Home')
        check('cxA[0]!==cxV[0]')
        click('cxUndo')
        check('cxA[0]===cxV[0]')
    elif key == 'illusions':
        shape = loc('.ilSign svg').inner_html()
        click('ilTrick')
        require(shape and shape == loc('.ilSign svg').inner_html() and
                '12' in loc('.ilSign').inner_text(), 'Signe invariant')
    elif key == 'neri':
        click('nrDecide')
        check("nrGame.path.length===1&&nrAt===1&&$('#nrDate').value==='1'")
    elif key == 'ponts':
        click('pnSwap')
        check("pnA===9&&pnB===6&&pnPair().key==='6-9'")
        click('pnFav')
        click('pnSaved')
        check("pnFiltered().length===1&&pnFiltered()[0].key==='6-9'")
    elif key == 'carte':
        p.select_option('#cityPick', '1')
        check("town===1&&$('.inspector').innerText.includes('Barcelone')")
    elif key == 'temps':
        click('vtTrip')
        check("vtMonth===22&&$('#vtRange').value==='22'")
    elif key == 'gazette':
        click('uneNext')
        click('uneSources')
        check("uneN===8&&uneView===1&&host.innerText.includes('2027')")
    elif key == 'vie':
        click('mvTab', 2)
        p.fill('#mvIn1x1', 'invalide')
        check("$('#mvIn1x1').getAttribute('aria-invalid')==='true'")
        p.fill('#mvIn1x1', '715')
        check("mvCash[1][1]==='715'&&!location.href.includes('715')&&$('#mvIn1x1').getAttribute('aria-invalid')==='false'")
    elif key == 'galaxie':
        p.select_option('#concept', '0')
        p.select_option('#andTopic', '33')
        check("topic===0&&intersect===33&&$('.inspector').innerText.includes('DC8')")
    elif key == 'frontieres':
        click('frVote', 0)
        click('frStudies')
        click('frVote', 1)
        check("frAnswers[6].join()==='0,1'")
    elif key == 'equipes':
        click('hcVisit', 11)
        check("hcDC===11&&hcMembers(7).includes(hcID)&&hcMembers(11).includes(hcID)")
    elif key == 'chemins':
        pair = ev('[trek.a,trek.z]')
        click('trSwap')
        require(pair[::-1] == ev('[trek.a,trek.z]') and pair[0] != pair[1], 'Inversion')
    elif key == 'orientation':
        click('qPick')
        click('qStep', 6)
        click('.tuneQ summary')
        p.press('[data-weight="0"]', 'End')
        click('#copyReport')
        check("answers.weight[0]===5&&window.copie.includes('Sujets 5')&&docs.every(d=>window.copie.includes(d.code+' ·'))")
    elif key == 'aveugle':
        click('bdVote', 0)
        click('bdNext')
        check("bd.i===1&&!/DC\\d+/.test($('.sheet').innerText)")
        click('bdPrev')
        p.wait_for_function('bd.i===0')
        click('bdVote', 0)
        check("!bd.marks[0]&&!bd.shown")
    elif key == 'labo':
        click('labOpen', 5)
        for choice, ms, count in [(0, 100, 4), (2, 400, 1)]:
            click('labSet', choice)
            check(f"labRun(5).values.ms==={ms}&&host.innerText.includes('{count} pause')")
        click('labPage', 1)
        click('labAnswer', 0)
        click('labFinish')
        click('labVote', 1)
        check("labPage===2&&labRun(5).vote===1")
    elif key == 'fabrique':
        click('fxLaunch')
        click('fxTrim')
        check("fxTrim&&!!$('.fxBias')&&fxArchive.length===1")
        click('fxTrim')
        check("!fxTrim&&!$('.fxBias')&&fxArchive.length===1")
    elif key == 'enquetes':
        click('iqHint')
        check("iqBook[0].h===1&&$('.iqHints').innerText.length>12")
        click('iqPage', 1)
        check("iqPage===1")
    elif key == 'tribunal':
        click('jtStep', 1)
        click('jtAsk')
        check("!!$('[data-act=jtAsk][aria-expanded=true]')")
        click('jtStep', 2)
        click('jtPin')
        check("!!$('[data-act=jtPin][aria-pressed=true]')")
    elif key == 'reviewer':
        click('.rvSql summary')
        click('rvSql')
        check("$('.rvSql').innerText.includes('0 plainte')")
    elif key == 'accidents':
        click('acChoose')
        check("!$('[data-act=acUndo]').disabled")
        click('acUndo')
        check("$('[data-act=acUndo]').disabled")
    elif key == 'arbre':
        mark = loc('[data-act=kgMark][data-level="2"]:visible').first
        i = int(mark.get_attribute('data-id'))
        mark.click()
        check(f'kgBook[{i}]===2')
        mark.click()
        check(f'kgBook[{i}]===0')
    elif key == 'adn':
        click('dnaDemo')
        click('.dnaTabs [data-act=dnaLens]', 2)
        check('dnaDemo&&dnaLens===2')
    elif key == 'seizieme':
        p.select_option('#sxChoice', '1')
        check("sxN===1&&sxDrafts[1].ids.length===3&&sxD().ids.join()==='6,6,11'&&!!host.querySelector('[data-sx-ref]')")
    elif key == 'encyclopedie':
        p.fill('#enQuery', 'Reviewer 2')
        click('.enCard[data-key=reviewer]')
        check("enState.id==='reviewer'&&!!$('.enHeading')")
    elif key == 'biblio':
        click('bxItem')
        click('bxWriter')
        check('!!bs.writer&&!bs.item')
    elif key == 'citations':
        click('bxGraph')
        check("bs.tab===2&&bs.node!=='7j'&&!!shelf[bs.node]")
    elif key == 'pdf':
        loc('.gdTrigger').nth(0 if p.viewport_size['width'] <= 930 else 2).click()
        click('#library')
        check("$('#collection').innerText.includes('0 / 15')&&!savedDocs.size")
    elif key == 'favoris':
        click('.bartop [data-act=fav]')
        check('fav.includes(9)')
        click('.bartop [data-act=fav]')
        check('!fav.length')
    elif key == 'comparaison':
        click('preset')
        click('spot', 0)
        check("$('.plotkeys button').getAttribute('aria-pressed')==='true'")
        click('diff')
        check("diffMode&&compare.length>=2")
    elif key == 'lectures':
        click('bxSave')
        click('[data-act=bxTab][data-val="3"]')
        check("bs.tab===3&&stackB.size===1")
        click('bxSave')
        check('!stackB.size')
    elif key == 'carnet':
        click('labOpen', 5)
        check("labId===5&&labPage===2&&labRun(5).vote===1")
    elif key == 'fiche':
        check("current===9&&all('.bridge button').length===18")
        click('.bridge [data-act=rvFrom]')
        check("rvN===9&&atlas==='reviewer'")
    elif key == 'lecteur':
        click('#modal .sourcebtn')
        check("!!$('#collection')&&originDoc===9&&!reader")
    elif key == 'navigation':
        click('vtTrip')
        click('#walk [data-act=walkBack]')
        p.wait_for_function('vtMonth===1')
    elif key == 'aide':
        p.keyboard.press('F1')
        check("modal.open&&modal.innerText.includes(version)&&!!$('#modal a[href$=\"recette.html\"]')")
        p.keyboard.press('Escape')
        check('!modal.open')
    elif key == 'candidature':
        click('apply')
        check("modal.open&&modal.innerText.includes('8 février 2027')&&!$('#modal form')")
    elif key == 'coulisses':
        click('coSeven')
        check("coCount(coDraft,coShown)===7&&coCount(coActive,coShown)===33")
        click('coReset')
    elif key == 'profils':
        p.select_option('#prStart', '#DC9')
        check("$('#prUrl').value===prRoot+'?profil=universite#DC9'")
    elif key == 'apercu':
        loc('#pvDesk iframe').wait_for()
        click('[data-pv=Close]')
        check("!$('#pvDesk')&&!coDelta(coActive,coBlank())")
    elif key == 'visite':
        click('.vuRail [data-vu="6"]')
        click('vuAlign')
        check("$('#vuFeedback').innerText.includes('coïncident')")
    else:
        raise AssertionError('Nouvelle destination sans scénario · '+key)


def context(browser, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
    ctx.set_default_timeout(12000)
    ctx.set_default_navigation_timeout(18000)
    calls, errors = [], []

    def isolate(route):
        req = route.request
        if req.url.split('#')[0].split('?')[0] == BASE:
            return route.continue_()
        calls.append((req.url, req.headers))
        route.abort()

    ctx.route('**/*', isolate)
    ctx.add_init_script("""Object.defineProperty(navigator,'clipboard',
        {value:{writeText:async s=>{window.copie=s}}});""")
    p = ctx.new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    return ctx, p, calls, errors


def check_net(calls, count):
    require(len(calls) == count and all(url == PIXEL and not {'cookie', 'referer'}.intersection(headers)
                                      for url, headers in calls), ('Appels externes', len(calls), count))


def matrix(browser, width):
    ctx, p, calls, errors = context(browser, width)
    cdp = ctx.new_cdp_session(p)
    p.goto(BASE)
    failures = []
    alternate = dict(lecteur='#DC9', favoris='#DC9', navigation='#temps-DC7-M1-9')
    for key, item in ITEMS.items():
        try:
            if key == 'visite':
                p.goto(BASE + '?profil=universite#visite')
            elif key != 'accueil':
                p.goto(BASE + '#depart-'+key)
                dest = alternate.get(key, item['fragment'])
                if dest:
                    p.goto(BASE + dest)
            require(p.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'Débordement initial')
            exercise(p, key)
            require(p.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'Débordement après action')
            nodes = cdp.send('Accessibility.getFullAXTree')['nodes']
            unnamed = [node['role']['value'] for node in nodes if not node['ignored']
                       and node['role']['value'] in ('button', 'combobox', 'textbox', 'slider', 'link',
                                                    'searchbox', 'checkbox', 'radio', 'spinbutton')
                       and not node.get('name', {}).get('value', '').strip()]
            require(not unnamed, ('Sans nom accessible', unnamed[:6]))
            require(not errors, errors[:2])
            print(f'OK {width} {key}', flush=True)
        except Exception as exc:
            failures.append(key)
            print(f'ECHEC {width} {key} {str(exc)[:390]} {errors[:1]}', flush=True)
        errors.clear()
    check_net(calls, 2)
    require(not ctx.cookies(), 'Cookies')
    ctx.close()
    return failures


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        failed = []
        for width in (1440, 390):
            failed.extend(matrix(browser, width))
        browser.close()
        require(not failed, failed)
