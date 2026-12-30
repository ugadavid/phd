# Reprendre l’Atlas HODACE

**Point de reprise du 30 décembre 2026 · ATL-002 · alpha-0.25.0.0**

Pour reprendre sans le fil d’origine, lire d’abord le bloc ci-dessous. Le [site](https://ugadavid.github.io/phd/) aide à explorer quinze doctorats et à essayer des activités de recherche. C’est un guide indépendant. Les conditions officielles relèvent des établissements et de l’appel HODACE.

## Message à copier dans un nouveau fil

> Nous reprenons l’Atlas HODACE dans ugadavid/phd. Lis AGENTS.md et REPRISE.md sur la branche main à jour, puis les documents qui y sont indiqués. Vérifie le dernier commit et la version du site. Distingue ce qui fonctionne déjà des idées dans ROADMAP.md. Vérifie le menu et le parcours de reprise avec les tests du dépôt. Résume le dernier jalon, les limites et la prochaine mission proposée. Attends que je précise le travail demandé avant de modifier ou publier quoi que ce soit. Aucun PDF ni bilan personnel n’est nécessaire.

## Où en sommes-nous ?

- **Dernière expérience ajoutée** · [Reviewer 2, d498726b](https://github.com/ugadavid/phd/commit/d498726bc70247df218a43bd6c9e2b4fd71f8c80). [Publication vérifiée](https://github.com/ugadavid/phd/actions/runs/52724474999). Les numéros alpha associés aux rubriques du guide indiquent leur histoire.
- **ATL-001** · Ajout du dossier de reprise, du relevé des accès et de premiers tests. Cette étape documentaire a conservé la version de Reviewer 2. Ce dossier décrit un état précis, à confronter à la tête de branche lors de chaque reprise.
- **ATL-002** · Le [catalogue](CATALOGUE.md) alimente les quatre rubriques du menu. Les 32 entrées et cinq destinations hors menu regroupent 239 usages, dont 14 interventions du chat. Depuis l’aide F1, descendre à Outils. La [recette](TESTS.md) distingue les contrôles du catalogue, les clics testés et les essais manuels.
- **Suite proposée** · ATL-003, organiser le code par étapes et préserver le fichier autonome. L’Encyclopédie et les Coulisses restent à concevoir. Aucune des sept missions suivantes n’est lancée.

## Repartir d’une copie propre

1. Obtenir la branche `main` du [dépôt](https://github.com/ugadavid/phd). Avec Git, vérifier `git status --short --branch` et `git log -1 --oneline`. Sans Git, utiliser une archive de la branche et relever son commit sur GitHub. Ne pas écraser un espace de travail déjà modifié.
2. Depuis la racine, exécuter `python tests/reprise.py`. Pour la vérification en navigateur, suivre [TESTS.md](TESTS.md). Elle bloque les appels externes, dont la mesure de fréquentation.
3. Pour une visite manuelle, ouvrir `index.html` ou lancer `python -m http.server 8000 --bind 127.0.0.1` puis visiter `http://127.0.0.1:8000/#DC9`. Arrêter le serveur avec Ctrl+C. Une ouverture manuelle connectée peut compter une visite. Aucun serveur applicatif ni outil de compilation n’est requis.
4. Sur la fiche DC9, ouvrir **Reviewer 2**, puis **Le carnet SQL du Pr. Miaou**. Le résultat passe de 1 à 0 en essayant `COUNT(p.id)`. Revenir à la fiche via **Fiche DC9**, ouvrir **Ses 14 ponts**, puis utiliser **Retour**. Vérifier la version dans l’aide.
5. Pour comparer à l’état de référence, `git hash-object index.html` donnait `110b68e320032d22a63c39e4f6a445158c715b3c` au jalon ATL-002, avec les fins de ligne du dépôt. Une différence appelle une lecture du diff et de l’historique. Elle ne justifie jamais un retour automatique en arrière.

## Quel document ouvrir ensuite ?

| Besoin | Point d’entrée |
|---|---|
| Utiliser l’Atlas ou présenter une expérience | [Guide utilisateur](README.md) |
| Inventorier les usages, leurs liens et leurs responsables | [Catalogue](CATALOGUE.md) |
| Retrouver un bouton ou un outil transversal | [Fonctionnalités](FONCTIONNALITES.md) |
| Suivre un clic, une sauvegarde ou un Retour | [Architecture](ARCHITECTURE.md) |
| Comprendre les choix et les contraintes | [Décisions](DECISIONS.md) |
| Revoir les idées, les arbitrages ouverts et les neuf missions | [Feuille de route](ROADMAP.md) |
| Situer une évolution dans Git | [Historique](CHANGELOG.md) |
| Tester une copie et interpréter un échec | [Recette](TESTS.md) |
| Préparer une contribution | [Consignes de travail](AGENTS.md) |

## Ce qu’une copie de Git ne restitue pas

Les PDF, notes, réponses, favoris et essais des visiteurs sont absents du dépôt. Les données d’un navigateur dépendent de son profil, de l’origine et parfois de l’onglet. Une copie locale démarre donc normalement vide. Ne pas effacer un profil pour résoudre un problème de reprise. Les documents privés, échanges, brouillons de conception, anciens scripts temporaires et fichiers audio à produire ne font pas partie de cette sauvegarde.

Pour retrouver le contexte utile, partir des décisions écrites et des commits. Si une consigne manque, indiquer ce qui est inconnu. Après chaque livraison, inscrire le nouveau point de départ, les vérifications, les limites et la suite éventuelle ici.
