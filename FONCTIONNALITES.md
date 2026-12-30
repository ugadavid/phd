# Repères fonctionnels · alpha-0.31.0.0

Voir aussi le [catalogue des usages](CATALOGUE.md), ses [passerelles](CATALOGUE.md#passerelles) et [le Pr. Miaou](CATALOGUE.md#miaou). Les 33 entrées correspondent aux boutons du menu. Certaines ouvrent des vues du même outil. Chaque ligne indique le résultat du clic depuis un profil vide. Les fragments sont des exemples observés, pas des identifiants de fonctionnalités. La colonne « Action » distingue les variantes d’un même bouton par leur valeur.

Le [Bulletin de recette du Pr. Miaou](https://ugadavid.github.io/phd/recette.html) est un rapport de maintenance séparé accessible depuis F1. Il reste hors du compte des destinations internes.

L’intégrale regroupe 42 fiches et 295 usages. [ATL-010](missions/ATL-010.md) ajoute l’export du menu des Coulisses vers [atlas-public.json](atlas-public.json). L’adresse courte utilise cette sélection, initialement de sept entrées. Ouvrir [l’intégrale](https://ugadavid.github.io/phd/?profil=integral) pour suivre tout le tableau. [ATL-008](missions/ATL-008.md) ajoute la [Visite universitaire](https://ugadavid.github.io/phd/?profil=universite#visite) hors menu, depuis F1 ou les profils. [ATL-007](missions/ATL-007.md) ajoute Le troisième écran dans les Coulisses, les profils et F1. Accès direct par `#apercu`. [ATL-006](missions/ATL-006.md) ouvre Profils et partage depuis les Coulisses, F1 ou `#profils`. [ATL-005](missions/ATL-005.md) ajoute les Coulisses dans les outils communs, via F1 ou `#coulisses`. Les tableaux décrivent le réglage intégral. L’Encyclopédie est elle-même comptée une fois dans cet inventaire.

## Explorer

| Destination | À quoi sert-elle ? | Action | Fragment initial |
|---|---|---|---|
| Les 15 doctorats | Chercher et filtrer les fiches | `home` | — |
| Découverte | Suivre la visite guidée en 22 scènes | `film` | `#decouverte` |
| Dans la tête d’un apprenant | Suivre une phrase de l’écoute à la réponse | `cxHome` | `#cerveau-1` |
| Laboratoire des illusions linguistiques | Passer six épreuves et examiner ses résultats | `ilHome` | `#illusions` |
| L’évolution d’une langue | Traverser quinze siècles dans la vallée de Néri | `nrHome` | `#evolution` |
| Les ponts inattendus | Explorer 105 duos de doctorats | `pnHome` | `#ponts-6-9` |
| Carte européenne | Voir les villes et les séjours | `map` | `#carte` |
| Machine à voyager dans le temps | Vivre les 36 mois d’un doctorat | `vtHome` | `#temps-DC7-M1-9` |
| La une de demain | Feuilleter les 15 journaux fictifs de 2035 | `uneHome` | `#une-DC7` |
| Ma vie de doctorant | Explorer sept villes et comparer les budgets | `mvHome` | `#vie-barcelone-jour-forli-0` |
| Galaxie scientifique | Relier les thèmes et les méthodes | `sky` | `#galaxie` |
| Les frontières de la connaissance | Explorer 15 débats et 30 publications | `frHome` | `#frontieres-DC7` |
| Constellation humaine | Rencontrer les équipes de recherche | `hcHome` | `#constellation-DC7-11` |
| Chemins de la connaissance | Voyager entre deux notions | `trEnter` | `#chemins-17-0-0-2` |

## S’orienter

| Destination | À quoi sert-elle ? | Action | Fragment initial |
|---|---|---|---|
| Questionnaire d’orientation | Classer les projets selon tes affinités | `orientation` | `#orientation` |
| Le doctorat à l’aveugle | Choisir dans 20 situations de recherche | `blind` | `#aveugle` |
| Laboratoire virtuel | Essayer les 15 manips | `labHome` | `#labo` |
| La fabrique d’expériences | Concevoir, simuler et interpréter un protocole | `fxHome` | `#fabrique-DC7` |
| Le détective scientifique | Enquêter sur 15 études fictives avec le chat | `iqHome` | `#detective-001` |
| Le tribunal scientifique | Interroger les témoins et rendre 15 verdicts | `jtHome` | `#tribunal-DC9` |
| Reviewer 2 | Défendre un manuscrit face à trois rapports | `rvHome` | `#reviewer2-DC9` |
| Les accidents de la recherche | Piloter ta thèse en 36 décisions avec le chat | `acHome` | `#accidents-DC7` |
| L’arbre des connaissances | Faire pousser ses acquis et préparer sa formation | `kgHome` | `#arbre` |
| Mon ADN scientifique | Croiser mes envies et mes expériences | `dnaHome` | `#adn` |
| Le seizième doctorat | Composer mon propre sujet de recherche | `sxHome` | `#seizieme` |

## Bibliothèque

| Destination | À quoi sert-elle ? | Action | Fragment initial |
|---|---|---|---|
| L’Encyclopédie de l’Atlas | Trouver un outil et en essayer une démonstration | `enHome` | `#encyclopedie` |
| Bibliographie | Parcourir les références et les auteurs | `openB` | `#bibliographie` |
| Réseau de citations | Explorer les liens entre publications | `bxTab:2` | `#citations` |
| Mes PDF | Importer ou lire tes fiches locales | `manage` | — |

## Ma sélection

| Destination | À quoi sert-elle ? | Action | Fragment initial |
|---|---|---|---|
| Mes favoris | Retrouver tes doctorats préférés | `favs` | — |
| Comparer | Confronter jusqu’à trois doctorats | `compare` | `#comparer` |
| Mes lectures | Retrouver et exporter tes références | `bxTab:3` | `#bibliographie` |
| Mon carnet du labo | Revoir tes essais et copier ton bilan | `labBook` | `#labo-carnet` |

## Ce qu’on ne voit pas en comptant les boutons

- **Accueil et fiches** · Recherche par mots et pages, filtres, liste ou grille, favoris, comparaison de trois doctorats au maximum. Chaque fiche `#DC1` à `#DC15` rassemble le projet, les conditions et les liens vers d’autres expériences. `bridges(d)` propose 18 raccourcis, 19 pour DC6 et DC12 qui ouvrent aussi Néri.
- **Bandeau** · Logo pour l’accueil, Candidater, aide F1, Retour, navigation avant et parcours. À 930 px de large ou moins, le menu compact rassemble les mêmes groupes. Le lien officiel reste la référence pour candidater.
- **Découverte** · Sommaire, vitesse, pause, plein écran, narration locale facultative, deux décors Atlas et Planétarium. Les liens depuis une scène mettent la visite en pause.
- **Orientation** · Réglages des pondérations, parcours, conditions et mobilité, classement, copie du bilan. Le jeu à l’aveugle garde ses quatre sujets secrets jusqu’au bilan. Mon ADN scientifique rapproche ces résultats des essais du labo et des lectures. Le seizième doctorat permet d’imaginer un projet et de conserver des brouillons.
- **Bibliothèque** · La bibliographie propose notices, auteurs, citations, lectures et exports BibTeX et RIS. Mes lectures et Bibliographie partagent le même fragment initial. Mes PDF et Mes favoris n’ont pas de fragment propre depuis l’accueil. Un lien partagé ne transfère aucun contenu personnel.
- **Lecteur** · Import local de plusieurs PDF, recherche, texte anglais et traduction française selon les fonctions du navigateur, repères, notes, export du carnet et lecture vocale si disponible. Distinguer une correspondance dans l’index public de l’ouverture du passage d’un PDF local.
- **Ateliers** · Les carnets, bilans et variantes sont propres à chaque expérience. Par exemple, Reviewer 2 donne trois rapports par article, une lettre et quatre décisions possibles. Le carnet SQL sous le dessin est une interaction complémentaire. Les ponts inattendus disposent d’un catalogue et de favoris distincts des doctorats.

## Parcours utiles pour retrouver une fonction

| Point de départ | Chemin à suivre | Ce qu’on observe |
|---|---|---|
| Fiche DC9 | Reviewer 2 → carnet SQL → Essayer COUNT(p.id) | Une ligne conservée par la jointure peut représenter zéro plainte. |
| Fiche DC6 | Ses 14 ponts → choisir un duo → lire les deux fiches | Le catalogue conserve la contrainte sur le doctorat choisi. |
| Laboratoire virtuel | Réaliser une manipulation → donner son avis → Mon carnet du labo | L’avis peut alimenter le portrait scientifique. |
| Bibliographie | Ajouter une référence → Ma sélection → Mes lectures | Les lectures peuvent être exportées. |
| Menu S’orienter | Mon ADN scientifique → Voir un exemple | Un portrait fictif se consulte sans renseigner le questionnaire. |

La [notice utilisateur](README.md) détaille les expériences. Le [relevé technique](ARCHITECTURE.md) explique leurs liens. Les quatre tableaux sont produits depuis `catalogueAtlas` par `python tests/catalogue.py --write` après [assemblage](ARCHITECTURE.md#assemblage). Aucun filtre de visibilité n’est encore appliqué.
