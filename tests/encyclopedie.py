"""ATL-004 · fichier autonome, profils vierges et sorties réseau interceptées."""
import os
from playwright.sync_api import sync_playwright
from navigation import PIXEL, ROOT, require


def run(browser, width):
    ctx = browser.new_context(viewport={"width": width, "height": 860},
                              reduced_motion="reduce" if width < 600 else "no-preference")
    page = ctx.new_page()
    page.set_default_timeout(4000)
    page.set_default_navigation_timeout(15000)  # Chargement du fichier pendant les essais concurrents
    errors, calls = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def isolate(route):
        req = route.request
        if req.url.split("?")[0].split("#")[0] == base:
            return route.continue_()
        calls.append((req.url, req.headers))
        route.abort()

    ctx.route("**/*", isolate)
    base = (ROOT / "index.html").as_uri()
    page.goto(base + "#encyclopedie")
    ev, click = page.evaluate, page.click
    require(ev("enBooks.length===42 && enTotal()===295 && enCats().length===19"), "Catalogue")
    require(ev("""enBooks.every(m=>enNotes[m.id]?.length===8)
        && enCats().every(([m])=>enQuips[m.id])
        && enTours.length===7 && enTours.every(t=>t[3].split(' ').every(k=>enBy.has(k)))
        && enFlows.every(([a,z])=>enBy.has(a)&&enBy.has(z))
        && enGems.every(id=>enBooks.some(m=>m.fonctions.some(f=>f.id===id)))"""), "Renvois")
    require(page.locator(".enCard").count() == 42, "Rayons")
    require(ev("document.documentElement.scrollWidth<=innerWidth"), "Largeur du guide")
    if width > 600:
        click(".enMotion")
        require(ev("enQuiet()"), "Arrêt du décor")
    else:
        require(not page.locator(".enMotion").is_visible(), "Mouvement réduit")
    page.fill("#enQuery", "memoire")
    require(ev("!!$('.enCard') && !!$('.enProjects button')"), "Double recherche")
    page.select_option("#enGroup", "hors-menu")
    require(ev("!!$('.enProjects button')"), "Rubrique indépendante")
    click("[data-act=enClear]")
    page.fill("#enQuery", "SecretPriveTest")
    click(".enNav [data-key=parcours]")
    require(ev("![location.href,JSON.stringify(sessionStorage),JSON.stringify(localStorage)].join('').includes('SecretPriveTest')"), "Recherche privée")
    page.go_back()
    page.wait_for_selector("#enQuery")
    require(page.input_value("#enQuery") == "SecretPriveTest", "Retour natif")
    page.fill("#enQuery", "SQL")
    click(".enCard[data-key=reviewer]")
    click(".enNav [data-key=demo]")
    before = ev("JSON.stringify(localStorage)")
    click("[data-act=enPlay]")
    require(ev("!!enTimer"), "Lecture")
    click("[data-act=enPlay]")
    require(ev("!enTimer"), "Pause")
    click(".enDemo .enMain")
    click(".enDemo .enMain")
    require(page.inner_text(".enPaper h3") == "Révisions majeures", "Décision initiale")
    click("[data-act=enRevise]")
    require(page.inner_text(".enPaper h3") == "Accepté", "Révision")
    require(before == ev("JSON.stringify(localStorage)"), "Indépendance de la démo")
    click(".enHeading [data-act=rvHome]")
    page.wait_for_function("atlas==='reviewer'")
    click("#walk [data-act=walkBack]")
    page.wait_for_selector(".enPaper h3")
    require(page.inner_text(".enPaper h3") == "Accepté", "Retour après atelier")
    click(".enCrumbs [data-act=enShelf]")
    require(page.input_value("#enQuery") == "SQL", "Retour aux résultats")
    click(".enIllustration")
    require(page.locator("#enBody .enLine").count() == 19, "Chat")
    click("[data-act=enDistinct]")
    require("295 usages distincts" in page.inner_text(".enQuery"), "Jointure")
    click(".enNav [data-key=temps]")
    require(page.url.endswith("/chronologie"), "Chronologie")
    click(".enPane [data-key=temps]")
    require(page.url.endswith("/temps/histoire"), "Temps")
    click(".enCrumbs [data-act=enShelf]")
    click(".enNav [data-key=carte]")
    page.select_option("#enCenter", "adn")
    click(".enNodes [data-key=orientation]")
    require(page.url.endswith("carte-liens/orientation"), "Recentrage")
    click(".enNav [data-key=parcours]")
    click(".enChips [data-key=dba]")
    click(".enLine[data-key=ponts]")
    click(".enFoot [data-act=enRead]")
    require(ev("enState.id==='reviewer'"), "Parcours DBA")
    click(".enCrumbs [data-act=enShelf]")
    click(".enHero [data-act=enSurprise]")
    require(ev("enGems.includes(enState.focus) && !!$('.enDemo')"), "Surprise")
    page.keyboard.press("F1")
    click("#modal [data-act=enHome]")
    require(ev("!modal.open && !enState.id && !!$('#enQuery')"), "Aide")
    failures = ev("""()=>{
        const bad=[];
        for(const m of enBooks)for(const tab of Object.keys(enTabs)){
            enRestore({id:m.id,tab});enRender();
            if(document.documentElement.scrollWidth>innerWidth || !$('#enContent').innerText ||
               $('#enContent').innerText.includes('undefined') || !$('.enHeading button'))
                bad.push([m.id,tab]);
        }
        enRestore({});enRender();return bad
    }""")
    require(not failures, failures)
    broken = ev("""()=>enBooks.flatMap(m=>{
        enGo({id:m.id},true);
        const button=$('.enHeading button');
        button.click();
        const opened=m.id==='apercu'?!!document.querySelector('#pvDesk[open] iframe'):
            m.id==='navigation'?!!guideOpen():
            m.id==='encyclopedie'?!enState.id:
            m.action==='bxTab'?bs.tab===m.valeur:
            m.id==='fiche'?current===9:
            m.id==='lecteur'?nowLayer()==='biblio':
            modal.open||atlas!=='encyclopedie';
        if(m.id==='apercu')pvClose();
        guideClose();return opened?[]:[m.id]
    })""")
    require(not broken, ("Ouverture", broken))
    require(len(calls) == 1, ("Appels", calls))
    for url, slug in [("chronologie", "enState.view==='temps' && !enState.id"),
                      ("temps", "enState.id==='temps'"), ("reviewer/demo", "!!$('.enDemo')")]:
        page.goto(base + "?test=" + url + "#encyclopedie/" + url)
        require(ev(slug), url)
    require(len(calls) == 4 and all(k == PIXEL and not {"cookie", "referer"}.intersection(h)
                                     for k, h in calls), "Pixel")
    require(not errors and not ctx.service_workers and not ctx.cookies(), errors)
    ctx.close()
    print(f"{width} px · 42 × 7 chapitres, deux recherches, DBA, verdict, Retour, aide, SQL et pixel OK", flush=True)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        for size in (1440, 390):
            run(browser, size)
        browser.close()
