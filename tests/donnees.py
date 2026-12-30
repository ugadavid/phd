"""ATL-009 · cohérence des données publiques, commandes clavier et cycle d’un PDF fictif."""
import os
from playwright.sync_api import sync_playwright
from parcours import BASE, context, check_net
from navigation import require


def coherence(p):
    for name, expr in {
        '22 scènes dont 15 portraits': "filmScenes.length===22&&filmScenes.filter(s=>s[4]==='portrait').length===15",
        '20 situations': "stories.length===20&&stories.every(s=>s[4].length===4)",
        '15 collections par DC': "[labCases,fxCases,jtCases,iqCases,uneStories,frDebates,rvArticles,acTopics,hcTeams,trips].every(a=>a.length===15)",
        '105 ponts uniques et symétriques': """pnBy.size===105&&pnData.length===105&&
            pnData.every(p=>p.a>=1&&p.a<p.b&&p.b<=15&&p.key===p.a+'-'+p.b)&&
            docs.every(d=>pnData.filter(p=>[p.a,p.b].includes(d.id)).length===14)""",
        'Équipes et séjours': """docs.every(d=>origin(d)>=0&&hcMembers(d.id).length>0
            &&hcMembers(d.id).every(i=>!!hcPeople[i])&&trips[d.id-1].every(([c,a,z])=>
            cities[c]&&coords[c]&&a>=1&&z>=a&&z<=36))""",
        'Renvois de la galaxie': """science.every(t=>Object.keys(t.refs).length&&Object.entries(t.refs)
            .every(([n,[page]])=>page>=1&&page<=docs[n-1].keywords.length))""",
        'Provenance bibliographique': """Object.values(shelf).every(r=>r.s.length&&r.s.every(([n,page])=>
            page>=1&&page<=docs[n-1].keywords.length))&&shelf['7j'].s.some(([n,,,guess])=>n===8&&guess)""",
        '7 profils et 15 fiches': """prModels.length===7&&prModels.every(m=>{
            const s=prDecode(m.id);return coSame(s,prDecode(prEncode(s)))&&coConflicts(s).length===0
            &&prDestinations(s).filter(([url])=>/^#DC\\d+$/.test(url)).length===15})""",
    }.items():
        require(p.evaluate(expr), name)
        print('OK', name, flush=True)


def keyboard(p):
    for width in (930, 931):
        p.set_viewport_size({'width': width, 'height': 850})
        p.wait_for_function(f"all('.gdTrigger').length==={1 if width==930 else 4}")
        head = p.locator('.gdTrigger').first
        head.focus()
        p.keyboard.press('ArrowDown')
        require(p.evaluate("document.activeElement===guide.querySelector('.gdLink')"), 'Début du menu')
        p.keyboard.press('End')
        require(p.evaluate("document.activeElement===document.getElementById(guideOpen().getAttribute('aria-controls')).querySelectorAll('button')[document.getElementById(guideOpen().getAttribute('aria-controls')).querySelectorAll('button').length-1]"), 'Fin du menu')
        p.keyboard.press('Escape')
        require(p.evaluate("!guideOpen()&&document.activeElement===$('.gdTrigger')"), 'Retour au bouton')
        p.keyboard.press('Control+k')
        require(p.evaluate('document.activeElement===q'), 'Recherche')
        p.keyboard.type('DC7')
        p.keyboard.press('Escape')
        require(p.evaluate("q.value===''&&cards.children.length===15"), 'Effacer la recherche')
        p.keyboard.press('F1')
        p.keyboard.press('Tab')
        require(p.evaluate('modal.open&&modal.contains(document.activeElement)'), 'Focus de la fenêtre')
        p.keyboard.press('Escape')
        print(f'OK clavier {width} px', flush=True)


def library(p):
    # Le seul texte repris est le titre déjà public, pour passer le contrôle du lecteur.
    scratch = p.context.new_page()
    title = p.evaluate('docs[8].english')
    scratch.set_content('<h1>DC9</h1><p></p><p>Document de test ATL-009</p>')
    scratch.locator('p').first.evaluate('(el,t)=>el.textContent=t', title)
    pdf = scratch.pdf()
    scratch.close()
    p.set_viewport_size({'width': 1440, 'height': 900})
    p.goto(BASE+'#DC9')
    p.click('#modal [data-act=read]')
    files = p.locator('#localFiles')
    files.set_input_files(dict(name='invalide.pdf', mimeType='application/pdf', buffer=b'aucun contenu'))
    p.wait_for_function("!loadingFiles&&$('#fileStatus').innerText.includes('PDF invalide')")
    require(p.evaluate('!savedDocs.size'), 'Aucun ajout après échec')
    p.check('#retain')
    files.set_input_files(dict(name='temoin.pdf', mimeType='application/pdf', buffer=pdf))
    p.wait_for_function('reader?.id===9&&reader.r.keep')
    require('ATL-009' in p.inner_text('#sheets'), 'Texte extrait')
    p.locator('[data-act=jot]').last.click()
    marker = 'Note locale témoin 009'
    p.fill('#thought', marker)
    p.click('[data-act=writeNote]')
    p.wait_for_function("async()=> (await dbOp('get',9))?.notes?.length===1")
    p.reload()
    p.wait_for_function("savedDocs.get(9)?.notes?.length===1")
    require(p.evaluate("savedDocs.get(9).notes[0].body") == marker, 'Note relue après rechargement')
    p.goto(BASE+'?profil=integral#DC9')
    require(p.evaluate("!savedDocs.size&&!reader"), 'Document absent en visite')
    p.goto(BASE+'?retour#DC9')
    p.wait_for_function('savedDocs.size===1')
    p.click('#modal [data-act=read]')
    p.click('[data-act=notebook]')
    with p.expect_download() as downloaded:
        p.click('[data-act=exportNotes]')
    require(marker in downloaded.value.path().read_text(encoding='utf-8'), 'Export du carnet')
    p.keyboard.press('Escape')
    p.wait_for_function("$('.dock').hidden")
    p.keyboard.press('Escape')
    p.wait_for_function('!modal.open')
    p.locator('.gdTrigger').nth(2).click()
    p.click('#library')
    for yes in (False, True):
        p.once('dialog', lambda d: d.accept() if yes else d.dismiss())
        p.click('#collection [data-act=remove]')
        p.wait_for_function(f'savedDocs.size==={int(not yes)}')
        require(p.evaluate("async()=>!!(await dbOp('get',9))") != yes, 'Effacement et annulation')
    print('OK PDF fictif, échec, annotation, persistance, profil, export, annulation et retrait', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        ctx, p, calls, errors = context(browser, 1440)
        p.goto(BASE)
        coherence(p)
        keyboard(p)
        library(p)
        check_net(calls, 4)
        require(not errors and not ctx.cookies(), errors)
        ctx.close()
        browser.close()
