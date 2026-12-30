"""Publier uniquement les constats contrôlés d’une recette complète, sans aucun journal local."""
import argparse
import json
from hashlib import sha256
from html import escape
import os
from pathlib import Path
import re
from string import Template
from playwright.sync_api import sync_playwright
from navigation import PIXEL, require
from parcours import ITEMS
from recette import ROOT, REFERENCE, SUITES

STEPS = {
    'accueil': 'Chercher DC9, retrouver aussi le renvoi du DC10, effacer la recherche et rétablir la grille.',
    'decouverte': 'Basculer du décor Atlas au Planétarium puis revenir sur la scène suivante, en pause.',
    'apprenant': 'Figer un essai, faire varier le bruit et restaurer la valeur de départ.',
    'illusions': 'Changer les lettres en nombres autour du même tracé.',
    'neri': 'Prendre une décision et vérifier l’avancée d’un siècle.',
    'ponts': 'Inverser DC6 et DC9 puis retrouver leur unique pont en favori.',
    'carte': 'Choisir Barcelone et vérifier le panneau de la ville.',
    'temps': 'Rejoindre le premier séjour du DC7, au mois 22.',
    'gazette': 'Passer au DC8 et retrouver les sources de 2027.',
    'vie': 'Refuser un montant invalide, corriger la saisie et vérifier que le budget reste hors du lien.',
    'galaxie': 'Croiser intelligence artificielle et répétition simultanée, puis retrouver DC8.',
    'frontieres': 'Enregistrer deux avis différents, avant et après lecture des études.',
    'equipes': 'Suivre une personne qui travaille sur DC7 et DC11.',
    'chemins': 'Inverser le départ et l’arrivée d’un chemin.',
    'orientation': 'Modifier le poids des sujets et retrouver les quinze projets dans la copie du bilan.',
    'aveugle': 'Avancer sans révéler les projets dans la scène, revenir et retirer le premier choix.',
    'labo': 'Faire passer le seuil de 100 à 400 ms, compter quatre pauses puis une, répondre et noter la manipulation.',
    'fabrique': 'Appliquer puis retirer le tri biaisé sans créer de deuxième essai.',
    'enquetes': 'Obtenir un indice et ouvrir la première pièce.',
    'tribunal': 'Interroger un témoin et épingler une pièce.',
    'reviewer': 'Corriger le comptage des plaintes contre NULL.',
    'accidents': 'Prendre une décision puis annuler le mois.',
    'arbre': 'Marquer un geste en cours, puis retirer le niveau.',
    'adn': 'Ouvrir l’exemple et changer la dimension de l’hélice.',
    'seizieme': 'Ouvrir le brouillon B et contrôler ses trois choix et la présence de références.',
    'encyclopedie': 'Chercher Reviewer 2 et ouvrir sa notice.',
    'biblio': 'Passer de la première notice à un auteur.',
    'citations': 'Changer le centre du réseau de citations.',
    'pdf': 'Ouvrir une bibliothèque vide et contrôler son compteur.',
    'favoris': 'Ajouter et retirer le DC9 depuis sa fiche.',
    'comparaison': 'Isoler une courbe et ne montrer que les différences.',
    'lectures': 'Ajouter une notice, ouvrir la sélection et la retirer.',
    'carnet': 'Retrouver l’essai sur les pauses et l’avis enregistré.',
    'fiche': 'Vérifier les 18 passerelles du DC9 et ouvrir son article fictif.',
    'lecteur': 'Sans copie locale, demander une page et obtenir la proposition d’import du bon sujet.',
    'navigation': 'Revenir au premier mois après un saut dans le temps.',
    'aide': 'Vérifier la version et le lien du bulletin avec F1 puis fermer avec Échap.',
    'candidature': 'Vérifier la clôture affichée sans envoyer de dossier.',
    'coulisses': 'Préparer un menu à sept entrées sans modifier les 33 accès actifs.',
    'profils': 'Démarrer sur le DC9 avec le lien universitaire.',
    'apercu': 'Ouvrir puis fermer la prévisualisation sans modifier le menu.',
    'visite': 'Atteindre le labo et aligner la copie orange sur le modèle.',
}


def render(data):
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    version = re.search(r'\bversion="(alpha-[0-9.]+)"', html)[1]
    require(data['statut'] == 'réussi' and data['reference'] == REFERENCE and
            data['version'] == version and data['sha256'] == sha256(html.encode()).hexdigest(),
            'Recette incomplète ou version différente')
    require([s['id'] for s in data['suites']] == list(SUITES) and
            all(s['code'] == 0 for s in data['suites']), 'Suites incomplètes')
    require(STEPS.keys() == ITEMS.keys() and len(STEPS) == 42 and
            all(data['parcours'][k] == list(ITEMS) for k in ('390', '1440')), 'Matrice incomplète')
    groups = {g['id']: g['titre'] for g in json.loads(
        (ROOT / '_src/donnees/catalogue.json').read_text(encoding='utf-8'))['groupes']}
    groups['hors-menu'] = 'Hors menu'
    def row(i, key):
        d = ITEMS[key]
        return (f'<tr data-group="{d["groupe"]}"><th scope="row"><small>{i:02} · '
                f'{escape(groups[d["groupe"]])}</small>{escape(d["titre"])}</th>'
                f'<td>{escape(STEPS[key])}</td><td>✓ <span>OK</span></td><td>✓ <span>OK</span></td></tr>')
    pixel, = re.findall(r'<img hidden [^>]+passage\.skys\.fr[^>]+>', html)
    return Template((ROOT/'tests/bulletin.html.in').read_text(encoding='utf-8')).substitute(
        version=version, digest=data['sha256'], pixel=pixel,
        groups=''.join(f'<option value="{g}">{escape(t)}</option>' for g, t in groups.items()),
        rows='\n'.join(row(i, key) for i, key in enumerate(ITEMS, 1)),
        tests=''.join(f'<li>{escape(label)}</li>' for label in SUITES.values()))


def verify(content):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        for width in (1440, 390):
            ctx = browser.new_context(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
            errors, calls = [], []
            def isolate(route):
                req = route.request
                if req.url == 'https://atlas.test/recette.html':
                    return route.fulfill(content_type='text/html', body=content)
                calls.append((req.url, req.headers.get('referer')))
                route.abort()
            ctx.route('**/*', isolate)
            p = ctx.new_page()
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.goto('https://atlas.test/recette.html')
            p.select_option('#groupe', 'hors-menu')
            require(p.locator('tbody tr:visible').count() == 9, 'Hors menu')
            p.fill('#mot', 'épreuve introuvable')
            require(p.locator('#zero').is_visible(), 'Aucun résultat')
            p.click('#efface')
            p.fill('#mot', 'seizieme')
            require(p.locator('tbody tr:visible').count() == 1, 'Recherche sans accents')
            p.click('#efface')
            p.press('#chat', 'Enter')
            p.click('#corriger')
            require('2 anomalies' in p.inner_text('#verdict'), 'Correction SQL')
            require(p.locator('tbody tr:visible').count() == 42 and
                    p.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'Bulletin')
            require(not errors and calls == [(PIXEL, None)], (errors, calls))
            ctx.close()
        browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bilan', type=Path)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    output = render(json.loads(args.bilan.read_text(encoding='utf-8')))
    # Contrôle des interactions avant écriture.
    verify(output)
    target = ROOT/'recette.html'
    if args.write:
        target.write_bytes(output.encode())
    require(target.read_bytes() == output.encode(), 'Bulletin à actualiser')
    print('Bulletin · 42 lignes, recherche, clavier, SQL et pixel à 1 440 et 390 px OK')
