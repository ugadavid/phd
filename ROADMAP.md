# Feuille de route de l’Atlas

**30 décembre 2026 · référence alpha-0.31.0.0**. ATL-001, ATL-002, [ATL-003](missions/ATL-003.md), [ATL-004](missions/ATL-004.md), [ATL-005](missions/ATL-005.md), [ATL-006](missions/ATL-006.md), [ATL-007](missions/ATL-007.md), [ATL-008](missions/ATL-008.md), [ATL-009](missions/ATL-009.md) et [ATL-010](missions/ATL-010.md) sont réalisées. Chaque GO Atlas inclut désormais le déploiement après essais réussis selon [AGENTS.md](AGENTS.md).

## Les dix missions

| Mission | But et livrable | Critère de fin envisagé |
|---|---|---|
| **ATL-001 · Continuité** | Réunir le point de reprise, les consignes, les décisions, une carte du code, un relevé des fonctions, l’historique, cette feuille de route et des tests de départ. | Une copie propre permet de retrouver la version, de vérifier les accès et de rejouer un parcours sans l’ancienne conversation. |
| **ATL-002 · Inventaire et catalogue central** | Relever toutes les fonctions, y compris les sous-écrans, réglages, raccourcis, exports et passerelles. Étendre ou remplacer `guideGroups` par un catalogue commun. | Chaque destination a un identifiant unique. Les 32 entrées et les outils hors menu ont un propriétaire. Les liens entrants et dépendances sont vérifiables. |
| **ATL-003 · Organisation du code** | Séparer progressivement données, illustrations, styles, navigation, persistance et expériences. Documenter l’assemblage si nécessaire. | Démontrer sur un premier module la conservation du rendu, des adresses, de Retour et de l’usage local. Étendre par étapes réversibles. Voir [l’assemblage retenu](ARCHITECTURE.md#assemblage). |
| **ATL-004 · Encyclopédie interactive** | Produire les fiches et les vues de consultation à partir du catalogue. | Retrouver un outil par mot, usage et profil, comprendre ses données et ouvrir une démonstration. |
| **ATL-005 · Les Coulisses** | Construire le tableau de bord, les commandes par module et la vérification des accès indirects. | Un réglage modifie toutes les surfaces concernées. Le rétablissement du module retrouve les données locales. |
| **ATL-006 · Profils et partage** | Créer, dupliquer, nommer, exporter et importer des profils. Définir les liens de présentation et la configuration par défaut. | Un même lien partagé donne le parcours attendu sur un navigateur vierge, sans transférer un seul choix personnel. |
| **ATL-007 · Prévisualisation et dépendances** | Prévisualiser le menu, les fiches et les transitions sur ordinateur et mobile. Expliquer les conflits avant application. | Une destination indisponible est signalée, ses entrées sont traitées et la configuration précédente reste récupérable. |
| **ATL-008 · Démonstration universitaire** | Préparer une visite courte, progressive et reproductible avec sept expériences. | Une personne extérieure peut suivre les sept étapes sans préparation de ses données, puis explorer le reste sur invitation. |
| **ATL-009 · Recette générale** | Étendre les contrôles d’ATL-001 à toutes les expériences, aux profils, aux données, à l’accessibilité et aux régressions visuelles. | Relancer la recette depuis une copie neuve, identifier le parcours en échec et conserver le bilan de version. |
| **ATL-010 · La vitrine publique** | Piloter l’adresse courte avec le JSON exporté des Coulisses. | Sept entrées initiales, intégrale sur invitation, repli et changement du fichier seul. |

## Une source commune pour le guide et les commandes

Le [catalogue ATL-002](CATALOGUE.md) recense les usages et produit les [tables du menu](FONCTIONNALITES.md). Pour chaque entrée, relever identifiant stable, titre, famille, icône, résumé, responsable dans le code, action et paramètres, adresses et variantes, points d’entrée, dépendances requises ou facultatives, données lues et écrites, durée de conservation, réglages, aide, exemples, version et tests. Séparer contenu public, simulation, données de visite et réglages éditoriaux.

Le catalogue pilote le menu, la documentation technique, l’Encyclopédie, les Coulisses et des contrôles. Vérifier notamment `bxTab` avec les valeurs 2 et 3, les deux usages de `#bibliographie`, et les 18 ou 19 boutons de chaque fiche. Le profil de présentation concerne également les chemins qui n’ont pas d’URL propre.

## L’Encyclopédie de l’Atlas

Un compagnon interactif dans la charte du site, avec le Pr. Miaou bibliothécaire, lunettes, escabeau et dossiers. Le [guide livré](missions/ATL-004.md) comptait à sa sortie 38 fiches et 250 usages.

- **Fiche type** · Rubrique, version de référence, public, objectif, durée et difficulté indicatives, nature des contenus, sauvegarde et place de la mascotte. Onglets pour la présentation, la démonstration animée, le mode d’emploi, l’intérêt scientifique, les calculs, les connexions, les données personnelles et l’historique. Bouton d’accès direct et notes humoristiques du professeur.
- **Exemple** · Reviewer 2, évaluation par les pairs. Quinze manuscrits fictifs, 45 rapports et 135 réponses possibles. Montrer comment une objection se traduit dans la lettre, la décision et une révision. Une durée de cinq à dix minutes par article reste à mesurer.
- **Recherche transversale** · Par mots et par besoins, par exemple « oral », « statistiques », « mémoire », « accessibilité » ou « évaluation ». Distinguer une correspondance dans l’aide d’une occurrence dans un projet.
- **Carte interactive** · Éclairer les relations lorsqu’on sélectionne un module. Exemple autour du questionnaire, du jeu à l’aveugle, du labo, des lectures, de l’ADN et du seizième doctorat. Distinguer l’ouverture d’un écran et le partage effectif de données.
- **Parcours par profil** · Candidat, enseignant-chercheur, responsable pédagogique, étudiant de master, visiteur curieux, développeur qui reprend le projet et DBA qui surveille le chat.
- **Chronologie et surprises** · La chronologie montre les versions de référence et les objectifs. « Surprends-moi » propose une fonction méconnue avec une courte démonstration.

## Les Coulisses de l’Atlas

[Régie locale livrée](missions/ATL-005.md). F1 → Outils ou `#coulisses`. Compteurs, recherche par usage, menu, passerelles, accès directs, Retour, repli sur prérequis manquant, sources ADN, sélection de sept entrées et restauration du réglage précédent. Le catalogue actuel ne distingue pas de statut expérimental.

| État | Effet attendu |
|---|---|
| Visible | Accès normal sur les surfaces choisies. |
| Discret | Hors du menu général, avec des accès intentionnels depuis certaines fiches ou par lien direct. |
| Désactivé | Aucun accès interne involontaire. Définir un écran de repli explicite pour les anciennes URL et l’historique. Conserver les données. |

Contrôles distincts livrés pour activation, présence dans le menu et présence sur les fiches. Examiner également l’aide, les suggestions, les carnets, les recherches, les raccourcis clavier, les tirages au sort et Retour. Exemple de recette, retirer Reviewer 2 du menu, le garder accessible depuis DC9, puis le désactiver et vérifier la fiche, l’accès direct, la navigation et la réactivation. Pour l’ADN, distinguer la faculté d’ouvrir un module de l’autorisation d’exploiter ses résultats.

**Réglages éditoriaux à étudier** · Animations complètes, discrètes ou arrêtées, ambiance Atlas ou Planétarium, mascotte bavarde, discrète ou absente, humour complice ou sobre, explications synthétiques ou détaillées, outils expérimentaux et boutons de copie. Respecter les préférences d’accessibilité. Conserver le clin d’œil des trois positions « Activée » de la montgolfière sans neutraliser l’arrêt des animations.

### Profils de présentation disponibles

| Profil | Sélection de départ |
|---|---|
| Présentation universitaire | Les sept étapes détaillées ci-dessous |
| Recherche scientifique | Bibliographie, citations, équipes, méthodes et débats |
| Candidat | Orientation, comparaison, mobilité et vie quotidienne |
| Pédagogie | Laboratoires, simulations et enquêtes |
| Démonstration | Visite guidée et expériences visuelles |
| Atlas intégral | Toutes les fonctions livrées |
| Atelier | Outils publics de conception, de vérification et de simulation |

**[Diffusion livrée](missions/ATL-006.md)** · Les modèles, les sélections et l’ouverture temporaire sont accessibles dans [Profils et partage](https://ugadavid.github.io/phd/#profils). La visite sur invitation part d’un état vierge. Le lien explicite prime sur la vitrine. La démonstration guidée a été livrée avec ATL-008.

**[Vitrine livrée](missions/ATL-010.md)** · Le fichier statique exporté par les Coulisses pilote l’adresse courte. L’administration OVH reste reportée, sans mission ouverte. Une API PHP hébergée séparément reste une option si une administration commune en temps réel devient nécessaire. Une URL non annoncée ou un contenu masqué sur le site public reste accessible. Décider séparément de l’hébergement et de l’authentification de toute commande privilégiée. Ne jamais embarquer de jeton d’écriture dans le navigateur public.

## Les sept étapes de la visite universitaire

1. **Les 15 doctorats** · Partir de la difficulté à comparer quinze documents.
2. **Découverte** · Situer le réseau en quelques scènes.
3. **Carte européenne** · Suivre les mobilités d’un doctorat.
4. **Galaxie scientifique** · Relier une notion et une méthode.
5. **Bibliographie** · Retrouver une référence et sa provenance.
6. **Comparateur** · Examiner les différences entre deux projets.
7. **Laboratoire virtuel** · Faire essayer une manipulation.

Final facultatif, ouvrir la prévisualisation des Coulisses et passer à l’Atlas intégral. Vérifier qu’aucune réponse, annotation, sélection ou donnée budgétaire personnelle n’apparaît pendant la démonstration.

## Contrôles de livraison

[Recette générale](missions/ATL-009.md) · [Procédure](TESTS.md) · [Bulletin de recette du Pr. Miaou](https://ugadavid.github.io/phd/recette.html). Les dix missions sont closes. Une nouvelle destination demande désormais un geste vérifié et un libellé de bulletin. Les autres pistes n’ont pas de GO.

## Autres pistes conservées

- **Narration documentaire de Découverte** · Produire et contrôler une voix pour les 22 scènes, avec sous-titres ou texte accessible, synchronisation, pause et reprise. Retrouver le brief de production avant d’enregistrer. L’Atlas actuel utilise la voix locale disponible.
- **Athéna, bibliothécaire intelligente** · Piste distincte autour de questions documentaires, de réponses vérifiables à la page et d’une évaluation sur 50 questions. Maintenir une séparation entre les ressources publiques et une bibliothèque locale personnelle. L’Encyclopédie explique les fonctionnalités. Athéna aiderait à explorer les documents.
- **[Prévisualisation livrée](missions/ATL-007.md)** · Fenêtre interactive, transitions, prérequis et réparations. La [Visite universitaire](https://ugadavid.github.io/phd/?profil=universite#visite) est livrée dans [ATL-008](missions/ATL-008.md).
