# Reprendre l’Atlas HODACE

**Point de reprise du 30 décembre 2026 · ATL-010 · alpha-0.31.0.0**

Pour reprendre sans le fil d’origine, lire d’abord le bloc ci-dessous. Le [site](https://ugadavid.github.io/phd/) aide à explorer quinze doctorats et à essayer des activités de recherche. C’est un guide indépendant. Les conditions officielles relèvent des établissements et de l’appel HODACE.

## Message à copier dans un nouveau fil

> Nous reprenons l’Atlas HODACE dans ugadavid/phd. Lis AGENTS.md et REPRISE.md sur la branche main à jour, puis les documents qui y sont indiqués. Vérifie le dernier commit et la version du site. Distingue ce qui fonctionne déjà des idées dans ROADMAP.md. Vérifie le menu et le parcours de reprise avec les tests du dépôt. Résume le dernier jalon, les limites et la prochaine mission proposée. Attends ma demande avant de modifier quoi que ce soit. Pour une mission autorisée, applique la règle de clôture et de publication d’AGENTS.md. Aucun PDF ni bilan personnel n’est nécessaire.

## Où en sommes-nous ?

- **Avant le guide** · [Reviewer 2, d498726b](https://github.com/ugadavid/phd/commit/d498726bc70247df218a43bd6c9e2b4fd71f8c80). [Publication vérifiée](https://github.com/ugadavid/phd/actions/runs/52724474999). Les numéros alpha associés aux rubriques du guide indiquent leur histoire.
- **ATL-001** · Ajout du dossier de reprise, du relevé des accès et de premiers tests. Cette étape documentaire a conservé la version de Reviewer 2. Ce dossier décrit un état précis, à confronter à la tête de branche lors de chaque reprise.
- **ATL-002** · Le [catalogue](CATALOGUE.md) alimente les quatre rubriques du menu. À ce jalon, les 32 entrées et cinq destinations hors menu regroupaient 239 usages, dont 14 interventions du chat. Depuis l’aide F1, descendre à Outils. La [recette](TESTS.md) distingue les contrôles du catalogue, les clics testés et les essais manuels.
- **[ATL-003](missions/ATL-003.md)** · Sources séparées, pilote Reviewer 2 et assemblage reproductible. Éditer [_src](_src/) et reconstruire [index.html](index.html). Les 37 destinations de ce jalon renvoyaient à leur code. Les contrôles de [TESTS.md](TESTS.md) couvrent aussi le fichier autonome.
- **[ATL-004](missions/ATL-004.md)** · [Encyclopédie interactive](https://ugadavid.github.io/phd/#encyclopedie) dans Bibliothèque et F1. 33 entrées et cinq outils hors menu, 250 usages dont 15 interventions du chat. Compléter les notices à chaque ajout et rejouer `python tests/encyclopedie.py`.
- **[ATL-005](missions/ATL-005.md)** · [Régie locale](https://ugadavid.github.io/phd/#coulisses) dans F1. 33 entrées et six destinations hors menu, 260 usages dont 16 interventions du chat. Réglages par navigateur. Rejouer `python tests/coulisses.py` et vérifier les accès depuis un profil vierge puis restreint.
- **[ATL-006](missions/ATL-006.md)** · [Profils et partage](https://ugadavid.github.io/phd/#profils) depuis F1 et les Coulisses. Sept modèles, sept outils communs hors menu et 33 entrées possibles, 270 usages dont 17 avec le chat. Rejouer `python tests/profils.py`. Une URL avec `profil` doit démarrer sans données personnelles, même avec un lien inconnu.
- **[ATL-007](missions/ATL-007.md)** · [Le troisième écran](https://ugadavid.github.io/phd/#apercu) depuis les Coulisses, les profils et F1. Fenêtre de visite isolée, état des dépendances et corrections réversibles. 41 fiches dont huit hors menu, 282 usages dont 18 avec le chat. Rejouer `python tests/apercu.py` en interceptant le compteur.
- **[ATL-008](missions/ATL-008.md)** · [Visite universitaire](https://ugadavid.github.io/phd/?profil=universite#visite) depuis F1 et Profils et partage. Sept étapes, DC7 et DC8, essai de voix et sortie facultative. 42 fiches dont neuf hors menu, 294 usages dont 19 avec le chat. Rejouer `python tests/visite.py`.
- **[ATL-009](missions/ATL-009.md)** · [Bulletin de recette du Pr. Miaou](https://ugadavid.github.io/phd/recette.html) dans F1. Douze suites, 42 scénarios à deux largeurs, images de référence, noms accessibles et PDF fictif. Voir [TESTS.md](TESTS.md) avant de rejouer ou de mettre à jour le bulletin.
- **[ATL-010](missions/ATL-010.md)** · La [vitrine](https://ugadavid.github.io/phd/) charge [atlas-public.json](atlas-public.json). Pour en changer, exporter le brouillon depuis les Coulisses et remplacer ce seul fichier. [Lien intégral](https://ugadavid.github.io/phd/?profil=integral) indépendant et temporaire. Vérifier les deux adresses après déploiement.
- **Règle de clôture** · Chaque GO Atlas inclut la publication sur Pages après essais réussis. En cas d’échec, commit et push sur une branche séparée. Voir [AGENTS.md](AGENTS.md).
- **Suite proposée** · Les dix missions sont terminées. Choisir la prochaine piste dans [ROADMAP.md](ROADMAP.md) et attendre son GO.

## Repartir d’une copie propre

1. Obtenir la branche `main` du [dépôt](https://github.com/ugadavid/phd). Avec Git, vérifier `git status --short --branch` et `git log -1 --oneline`. Sans Git, utiliser une archive de la branche et relever son commit sur GitHub. Ne pas écraser un espace de travail déjà modifié.
2. Depuis la racine, exécuter `python tests/reprise.py`. Pour la vérification en navigateur, suivre [TESTS.md](TESTS.md). Elle bloque les appels externes, dont la mesure de fréquentation.
3. Pour une visite manuelle, ouvrir `index.html` ou lancer `python -m http.server 8000 --bind 127.0.0.1` puis visiter `http://127.0.0.1:8000/?profil=integral#DC9`. Arrêter le serveur avec Ctrl+C. Une ouverture manuelle connectée peut compter une visite. La consultation ne demande ni serveur applicatif ni outil de compilation. Pour modifier et réassembler le site, consulter [Architecture](ARCHITECTURE.md#assemblage).
4. Sur la fiche DC9, ouvrir **Reviewer 2**, puis **Le carnet SQL du Pr. Miaou**. Le résultat passe de 1 à 0 en essayant `COUNT(p.id)`. Revenir à la fiche via **Fiche DC9**, ouvrir **Ses 14 ponts**, puis utiliser **Retour**. Vérifier la version dans l’aide.
5. Pour comparer à l’état de référence, `git hash-object index.html` donnait `05d10d3d7c7bb411f6f434b9b340d191f7506326` au jalon ATL-010, avec les fins de ligne du dépôt. Une différence appelle une lecture du diff et de l’historique. Elle ne justifie jamais un retour automatique en arrière.

## Quel document ouvrir ensuite ?

| Besoin | Point d’entrée |
|---|---|
| Utiliser l’Atlas ou présenter une expérience | [Guide utilisateur](README.md) |
| Inventorier les usages, leurs liens et leurs responsables | [Catalogue](CATALOGUE.md) |
| Retrouver un bouton ou un outil transversal | [Fonctionnalités](FONCTIONNALITES.md) |
| Suivre un clic, une sauvegarde ou un Retour | [Architecture](ARCHITECTURE.md) |
| Comprendre les choix et les contraintes | [Décisions](DECISIONS.md) |
| Revoir les idées, les arbitrages ouverts et les dix missions | [Feuille de route](ROADMAP.md) |
| Situer une évolution dans Git | [Historique](CHANGELOG.md) |
| Tester une copie et interpréter un échec | [Recette](TESTS.md) |
| Préparer une contribution | [Consignes de travail](AGENTS.md) |

## Ce qu’une copie de Git ne restitue pas

Les PDF, notes, réponses, favoris et essais des visiteurs sont absents du dépôt. Les données d’un navigateur dépendent de son profil, de l’origine et parfois de l’onglet. Une copie locale démarre donc normalement vide. Ne pas effacer un profil pour résoudre un problème de reprise. Les documents privés, échanges, brouillons de conception, anciens scripts temporaires et fichiers audio à produire ne font pas partie de cette sauvegarde.

Pour retrouver le contexte utile, partir des décisions écrites et des commits. Si une consigne manque, indiquer ce qui est inconnu. Après chaque livraison, inscrire le nouveau point de départ, les vérifications, les limites et la suite éventuelle ici.
