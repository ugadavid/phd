"""Recette complète de l’Atlas. Conserver les rapports locaux hors de la copie Git."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from importlib.metadata import version
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
REFERENCE = 'afcc52eab6f1e26733c0f8fae7edba05f7e72584'
DIGEST = 'a49b38945656043842d152867a85af580c3ee9c4d0c019379a89d8958ea2891d'
SUITES = {
    'reprise': 'Assemblage, guides, catalogue et compteur',
    'assemblage': 'Reconstruction et erreurs simulées',
    'navigation': 'Menu, fiches, passerelles et historique',
    'parcours': 'Gestes et noms accessibles sur les 42 destinations',
    'visuel': 'Accueil, DC9, Reviewer 2, régie, profils et visite',
    'donnees': 'Jeux de données, clavier et PDF fictif',
    'reviewer': 'Reviewer 2, révision, conservation et sept vues',
    'encyclopedie': 'Chapitres, recherche et démonstrations',
    'coulisses': 'Visibilité, coupures et rétablissement',
    'profils': 'Modèles, JSON et liens de partage',
    'apercu': 'Cadre isolé et dépendances',
    'vitrine': 'Menu public, export, repli et intégrale',
    'visite': 'Sept étapes, détours et isolation de l’invitation',
}


def execute(name, out, ref):
    log = out / (name+'.log')
    cmd = [sys.executable, '-B', str(ROOT/'tests'/(name+'.py'))]
    if name == 'visuel':
        cmd.extend([str(ref), str(out)])
    if name == 'reviewer':
        cmd.extend(['--reference', str(ref)])
    start = time.monotonic()
    print('Départ ·', name, flush=True)
    env = dict(os.environ, PYTHONIOENCODING='utf-8', PYTHONUNBUFFERED='1')
    with log.open('wb') as f:
        status = subprocess.run(cmd, cwd=ROOT, env=env, stdout=f, stderr=subprocess.STDOUT).returncode
    result = dict(id=name, titre=SUITES[name], code=status, secondes=round(time.monotonic()-start, 1))
    print('ÉCHEC' if status else 'OK', name, result['secondes'], 's ·', log.name, flush=True)
    if status:
        print(log.read_text(encoding='utf-8', errors='replace')[-950:], flush=True)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reference', type=Path, help='index.html original du jalon ATL-009')
    parser.add_argument('--sortie', type=Path, help='Nouveau dossier local, hors du dépôt')
    parser.add_argument('--jobs', choices=(1, 2), type=int, default=1)
    args = parser.parse_args()
    if args.sortie:
        out = args.sortie.resolve()
        if out == ROOT or ROOT in out.parents or out.exists():
            parser.error('Choisir un nouveau répertoire hors du dépôt.')
        out.mkdir(parents=True)
    else:
        out = Path(tempfile.mkdtemp(prefix='atlas-recette-'))
    print('Dossier local ·', out, flush=True)
    html = (ROOT/'index.html').read_bytes()
    info = dict(version=re.search(rb'\bversion="(alpha-[0-9.]+)"', html)[1].decode(),
                sha256=sha256(html).hexdigest(), reference=REFERENCE, suites=[], statut='incomplet',
                debut=datetime.now(timezone.utc).isoformat(), playwright=version('playwright'))
    result = out/'bilan.json'

    def save():
        result.write_text(json.dumps(info, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    save()
    try:
        raw = args.reference.read_bytes() if args.reference else subprocess.check_output(
            ['git', 'show', REFERENCE+':index.html'], cwd=ROOT)
    except (OSError, subprocess.CalledProcessError):
        parser.error('Référence ATL-009 absente. Fournir son fichier original avec --reference.')
    if sha256(raw).hexdigest() != DIGEST:
        parser.error('Empreinte de référence incorrecte. Aucun lancement de ce fichier.')
    with tempfile.TemporaryDirectory() as tmp:
        ref = Path(tmp)/'index.html'
        ref.write_bytes(raw)
        with ThreadPoolExecutor(max_workers=args.jobs) as pool:
            jobs = [pool.submit(execute, name, out, ref) for name in SUITES]
            for job in jobs:
                info['suites'].append(job.result())
                save()
    lines = (out/'parcours.log').read_text(encoding='utf-8', errors='replace')
    info['parcours'] = {size: re.findall('^OK '+size+r' ([a-z0-9-]+)$', lines, re.M)
                        for size in ['1440', '390']}
    info['fin'] = datetime.now(timezone.utc).isoformat()
    ok = not any(s['code'] for s in info['suites']) and html == (ROOT/'index.html').read_bytes()
    info['statut'] = 'réussi' if ok else 'échec'
    save()
    print(info['version'], info['statut'], result)
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
