# Carte technique de l’Atlas

**Repère ATL-010 · alpha-0.31.0.0**. Le visiteur ouvre directement [index.html](index.html), qui contient le HTML, les styles, les illustrations SVG, les données, le lecteur PDF et le JavaScript. Pour modifier l’Atlas, partir des [sources](_src/).

**Attention à l’ordre des données.** Au démarrage, chaque fiche reçoit son numéro depuis sa position dans le tableau `docs`. Des tableaux parallèles attribuent les universités, les séjours et les scénarios. Trier les données sources pour modifier l’affichage pourrait associer une note, un PDF ou une expérience au mauvais doctorat. Trier une copie destinée à la vue et vérifier la correspondance des quinze identifiants.

## Assemblage

[Le modèle](_src/atlas.html.in) définit l’ordre des inclusions et porte la version. Le script [assembler.py](assembler.py) y insère les fichiers référencés sous `_src/` dans l’ordre du document, en une passe. Les données JSON sont sérialisées de manière déterministe. Aucun JavaScript n’est exécuté pendant la construction. Python 3.10 ou plus récent suffit.

1. Depuis la racine, exécuter `python assembler.py` pour contrôler la copie initiale. En cas d’écart, examiner le diff de `index.html` et reporter dans les sources toute modification à conserver.
2. Modifier les sources concernées. Pour ajouter un bloc, reprendre la syntaxe d’un emplacement voisin dans le modèle. Chaque fichier JS, CSS, JSON ou HTML de ce répertoire doit apparaître une seule fois. L’ordre conserve les déclarations, les écouteurs, la priorité des styles et l’initialisation finale.
3. Exécuter `python assembler.py --write`. La commande prépare la sortie en mémoire et remplace le HTML en une seule opération. Le mode sans option contrôle l’identité exacte sans écrire. L’assembleur ne modifie aucun fichier source.
4. Mettre à jour la documentation et lancer `python tests/catalogue.py --write` puis la [recette](TESTS.md). Versionner ensemble les sources, le HTML reconstruit, le catalogue, la documentation et les tests. Pages sert la racine du dépôt. Le navigateur n’a besoin d’aucun fichier dans `_src`.

| Où intervenir | Responsabilité |
|---|---|
| [Données](_src/donnees/) | Doctorats, index, géographie et catalogue. Conserver l’ordre des DC. |
| [Commun](_src/commun/) | Accueil, illustrations communes, aide, menu, routage, historique, passerelles et styles partagés. |
| [Modules](_src/modules/) | Dossiers par domaine. Plusieurs destinations peuvent partager un même domaine. |
| [PDF.js](_src/pdfjs/) | Moteur déjà embarqué et licence. Conserver les charges encodées intactes. |

### Prévisualisation et dépendances

[Cadre](_src/modules/coulisses/cadre.js) relève au démarrage la structure vide, la feuille de style et le script courant avant les premières lectures. L’image de fréquentation arrive après le script et reste exclue. Ne pas recopier le DOM après rendu. Une seule fenêtre `srcdoc` en bac à sable avec scripts, sans accès à l’origine du parent, reçoit un lien de visite reconstruit avec les identifiants validés. Elle n’embarque ni la carte de stockage du parent ni son URL. Les commandes de régie sont bloquées pour empêcher la récursion.

[Interface](_src/modules/coulisses/apercu.js) vérifie la fenêtre émettrice des messages, relit la taille du menu calculé et affiche l’étape. Les boutons de parcours utilisent `stepTo` et `replay` sans ajouter de navigation à l’historique de l’hôte. Un changement de largeur conserve la fenêtre. Un changement de scénario la remplace. La fermeture détruit fenêtre, observateur et minuterie. [Style](_src/modules/coulisses/apercu.css) et [illustration](_src/modules/coulisses/moniteurs.js) suivent les deux formats.

[Analyse](_src/modules/coulisses/dependances.js) dérive du catalogue les prérequis, les liens facultatifs, les écarts et les passerelles applicables au DC. Les outils suspendus gardent leur réglage. Le lecteur suit automatiquement Mes PDF. Les réparations sont locales au dialogue, avec une pile d’annulation. Le transfert réutilise le brouillon des Coulisses ou du profil. Aucune écriture directe du menu actif. Tester tout nouveau prérequis et vérifier les deux variantes de liens fermés.

### Vitrine publique · ATL-010

[Chargement et export](_src/modules/coulisses/vitrine.js) · Sur HTTP(S) hors invitation, `coLaunch` attend la lecture de [atlas-public.json](atlas-public.json) avant le menu, le rendu et la navigation. Requête relative de même origine, sans identifiants, sans référent, sans redirection et avec `cache: no-store`. Délai de 2,5 s et validation par `prParse` (format v1, 8 Kio, accès et départ). En cas d’échec, repli sur le modèle universitaire embarqué. Aucun changement de page interne ne redemande le fichier. Les caches de diffusion peuvent retarder une mise à jour.

`coActive` reprend les accès publiés et les exclusions ADN du navigateur. Le dernier menu personnel différent est récupérable via `coLast`. Ni la prévisualisation, ni les profils explicites, ni la visite guidée, ni `file:` ne dépendent du JSON public. Un fragment explicite prime sur le départ fourni. L’export des Coulisses utilise `prEncode(coDraft)`, un nom constant et un départ vide. Le téléchargement ne provoque aucune écriture distante.

### Profils et partage

Le [choix du stockage](_src/modules/coulisses/visite.js) précède toute lecture. Une adresse contenant le paramètre `profil` remplace les adaptateurs `atlasLocal` et `atlasSession` par deux mémoires volatiles, y compris si le lien est incorrect. Le lecteur ne démarre pas IndexedDB en visite. Les prochaines fonctionnalités doivent passer par les adaptateurs et isoler tout autre stockage persistant. Une page sans ce paramètre conserve ses clés existantes.

Les [modèles publics](_src/donnees/profils.json) et leur défaut sont assemblés dans la page. [Partage](_src/modules/coulisses/partage.js) valide un identifiant ou `v1~visibles~discrets~passerellesMasquées`, avec le point pour séparer les identifiants. Accueil permanent, autres modules absents désactivés, dépendances calculées comme dans les Coulisses. Les quatre autorisations ADN sont exclues. Le fragment de départ produit par l’éditeur vient d’une liste de destinations publiques. Les liens personnels sont reconstruits depuis une racine fixe. Seul l’essai utilise la racine en cours.

[Éditeur](_src/modules/coulisses/profils.js) et [facteur](_src/modules/coulisses/facteur.js) sont accessibles depuis les Coulisses, le guide, F1 et `#profils`. La clé `hodace.presentation.v1` contient jusqu’à 100 fiches nommées, séparées du menu actif. L’import limite les fichiers à 8 Kio et accepte seulement `format`, `nom`, `selection` et `depart`. Contrôle du schéma, des identifiants, du départ et des changements concurrents avant écriture. Si la configuration des modèles évolue, rejouer les liens et les fichiers existants.

### Coulisses

Le [moteur des réglages](_src/modules/coulisses/reglages.js) lit une seule clé `hodace.coulisses.v1` dans localStorage. L’objet contient `active` et `last` avec les modes différents de Visible, les passerelles masquées et les sources ADN écartées. `coDraft` reste en mémoire. `coCommit` vérifie la valeur précédente et relit son écriture avant d’activer le projet. Un autre onglet doit être rechargé pour adopter le changement. Les choix d’ateliers ne font pas partie de cette clé.

[Tableau et aperçu](_src/modules/coulisses/tableau.js) dérivent du même catalogue que le menu et `bridges`. [Scène](_src/modules/coulisses/scene.js) et [styles](_src/modules/coulisses/style.css) restent embarqués. `coEnabled` suit les prérequis sans réécrire les choix. `coRefresh` actualise les commandes secondaires, le menu et l’index du guide. `coGuard` filtre les clics, `coRouteBlock` vérifie les adresses et `coFrameBlock` les retours. Les onglets de bibliographie et le carnet du labo ont des cas spécifiques. Lors d’un ajout, vérifier les alias d’action dans `coActions`, les clés de vues dans `coAtlas`, les chemins hors menu et l’essai sur configuration réduite. Les filtres locaux sont des réglages de présentation.

### Encyclopédie

Le [guide](_src/modules/encyclopedie/guide.js) utilise les destinations, actions, identifiants, liens et usages du catalogue. Les [notices](_src/modules/encyclopedie/notices.js) complètent chaque identifiant avec une estimation, des termes de recherche, un objectif, une règle et trois scènes. Les parcours, les échanges de données documentés et les répliques sont éditoriaux. [Décor](_src/modules/encyclopedie/illustrations.js) et [styles](_src/modules/encyclopedie/style.css) restent locaux. Pour une nouvelle destination, renseigner la notice, vérifier la démo, les liens, l’ouverture réelle et, si nécessaire, la réplique et le paramètre d’entrée dans `enOpen`.

`enRoute` et `enHash` réservent `#encyclopedie/chronologie` aux jalons et `#encyclopedie/temps` à la machine. `enFrame` et `enRestore` participent à Retour. `keepWalk` vide la recherche avant écriture en session. Le guide ne crée aucune clé persistante. La démo du DC9 utilise `rvArticles` et `rvGrade` sans modifier les lettres. La carte distingue les liens de navigation des exemples de flux édités dans `enFlows`. Le décompte SQL simule une jointure gauche en mémoire en comptant au moins une ligne par usage et autant de lignes que de sorties pour sa fiche.

### Premier module détaillé · Reviewer 2

| Modifier | Fichier |
|---|---|
| Manuscrits fictifs, rapports et répliques | [manuscrits.js](_src/modules/reviewer/manuscrits.js) |
| Chargement, validation et écriture des réponses locales | [stockage.js](_src/modules/reviewer/stockage.js) |
| Décisions, étapes et état d’avancement | [decisions.js](_src/modules/reviewer/decisions.js) |
| Fragments, contrôles d’accès aux étapes et Retour | [navigation.js](_src/modules/reviewer/navigation.js) |
| Texte du bilan | [bilan.js](_src/modules/reviewer/bilan.js) |
| Scène SVG et personnage | [illustration.js](_src/modules/reviewer/illustration.js) |
| Écrans, carnet et exercice SQL | [vues.js](_src/modules/reviewer/vues.js) |
| Interactions et copie | [actions.js](_src/modules/reviewer/actions.js) |
| Présentation et animations | [style.css](_src/modules/reviewer/style.css) |

La séparation est physique. Les fragments restent dans la portée commune du même script. Par exemple, [historique.js](_src/commun/historique.js) conserve la position et [passerelles.js](_src/commun/passerelles.js) relie les fiches à l’atelier. L’ordre et ces dépendances demeurent importants. Pour annuler une modification, restaurer les sources concernées puis réassembler et retester. Pour reconstituer intégralement ATL-002, utiliser sa révision dans une copie séparée suivant [la recette](TESTS.md).

## Lire le fichier sans se perdre

Chercher les symboles ci-dessous avec la recherche dans le fichier. Éviter de copier l’intégralité d’une ligne qui contient des données compactées. Les numéros de ligne changent à chaque évolution. La valeur de `version` est proche de `const docs=`.

1. **Démarrage** · La fin du script appelle `coRefresh()` qui construit le menu, puis `render()`, `startWalk()` et `bootLibrary()`. La bibliothèque locale arrive de manière asynchrone. Une restauration de la lecture peut nécessiter un second passage.
2. **Menu** · `guideGroups` adapte les quatre groupes issus de `catalogueAtlas` en tuples. Une entrée contient une action, une icône, un titre, une indication et parfois une valeur. `buildGuide` produit le menu et `refreshGuide` ajuste l’état actif et les compteurs. `compactGuide` surveille le seuil de 930 px.
3. **Clic** · `startWalk` affecte `browseClick` à `document.onclick`. Les attributs `data-act`, `data-id` et `data-val` orientent l’action. Des préfixes tels que `rv` ou `pn` aboutissent à des gestionnaires spécialisés. `originalClick` répartit les actions communes. Des écouteurs complémentaires gèrent les changements de sélection et les touches.
4. **Rendu** · `render` affiche les cartes. `detail` ouvre une fiche et `bridges` produit ses raccourcis. `show` et `modal` portent les fenêtres. Les vues principales spécialisées passent par `setAtlas`, `host` et `renderAtlas`. En quittant une expérience, vérifier aussi les animations, minuteries et voix à arrêter.
5. **Adresses** · `route` interprète le fragment initial. `atlasHash` et `address` produisent l’adresse d’une vue. Une même adresse peut correspondre à plusieurs états d’interface. La fenêtre Mes PDF ne se reconstitue pas par simple partage de l’adresse.
6. **Parcours** · `rememberHere` mémorise le départ. `frame` capture l’état, `signature` identifie les changements, `finishWalk` met à jour la pile et l’historique, `stepTo` et `replay` restaurent la vue. Tester aussi les filtres, la position, les fenêtres et la reprise après rechargement. Une simple ouverture du menu ne justifie aucune étape.

## Visite universitaire

Le [parcours](_src/modules/visite/atelier.js) suit `coSeven`. Les vues puisent dans `docs`, `filmScenes`, `geo`, `trips`, `science` et `shelf`. Le dernier écran réemploie `labCurve`. Conserver les indices des méthodes et contrôler la notice `7j` si les sources évoluent. [Les dessins](_src/modules/visite/scene.js) et [les styles](_src/modules/visite/style.css) restent autonomes.

Le fragment `#visite` ou `#visite-2` à `#visite-7` sans modèle initialise le profil universitaire avant la lecture des espaces personnels. L’invitation explicite contient `?profil=universite` pour que le profil survive aux détours. Hors de ce modèle, `vuHome` propose une ouverture séparée. L’historique retient le numéro de l’étape, les manipulations restent en mémoire. L’invitation ne sérialise rien de cet état.

## Recette et bulletin

[Le lanceur](tests/recette.py) regroupe les scripts en sous-processus depuis la racine. [La matrice](tests/parcours.py) parcourt les identifiants du catalogue et observe les commandes dans l’arbre d’accessibilité Chromium. [Données et clavier](tests/donnees.py) vérifie les renvois et ouvre un PDF de test produit en mémoire. [Comparaison](tests/visuel.py) reçoit deux fichiers et utilise les mêmes conditions d’affichage.

Le [générateur](tests/bulletin.py) vérifie la réussite des treize suites, la référence, les deux listes ordonnées et l’empreinte du HTML. Il assemble [le modèle](tests/bulletin.html.in) et les descriptions relues des gestes dans `recette.html`. Il vérifie le rendu avant écriture. Aucun journal, chemin local, brouillon ou document de test n’entre dans cette page publique. F1 pointe vers l’adresse Pages pour que la copie autonome continue de fonctionner seule. Le bulletin conserve le même pixel unique par chargement et ne relance aucun appel sur filtrage.

## Source du catalogue

Le [catalogue source](_src/donnees/catalogue.json) associé à `const catalogueAtlas=` reste embarqué dans le fichier autonome. Le catalogue ne nécessite aucun téléchargement séparé. Le lien du guide externe se trouve dans `help`. Les identifiants de destination restent stables quand un libellé évolue. Un usage appartient à une seule destination, sous la forme `destination.usage`.

- **groupes** · L’ordre du tableau fixe celui des rubriques. Les couleurs et icônes sont conservées.
- **destinations** · L’ordre à l’intérieur de chaque groupe fixe celui de ses accès. `hors-menu` exclut les neuf destinations transversales de la projection. Le couple `action` et `valeur` distingue les vues. Le fragment indique un exemple d’adresse et peut être vide ou partagé.
- **fonctions** · Chaque ligne décrit un objectif. `indices` donne les chaînes à chercher dans le code ou dans le balisage. `chat` signale une action impliquant le personnage. Le pilote de la destination situe le traitement principal, parfois partagé.
- **liens** · Les entrées inverses sont calculées à partir des liaisons déclarées. `passerelles` consigne l’ordre, l’action et les exceptions par DC dans `bridges`. Un tableau `dc` vide vise tous les doctorats.
- **requis** et **facultatifs** · Les dépendances désignent les données ou services associés à un outil. Elles sont distinctes de ses liens de navigation et des bibliothèques communes. Un cycle de prérequis fait échouer le contrôle.

Après modification, suivre [TESTS.md](TESTS.md). Le catalogue documente les accès indirects. Le menu, le guide et la régie utilisent ses entrées. Tester les routes spécifiques avec un profil restreint.

## Qui fait quoi dans le code ?

| Fonction | Symboles à chercher | Relations à surveiller |
|---|---|---|
| Fiches et recherche | `docs`, `terms`, `hits`, `card`, `detail`, `bridges` | Identifiants DC1 à DC15, vocabulaire par page, filtres, favoris et comparateur |
| Orientation | `quiz`, `scoreProject`, `ranking`, `compareView` | Pondérations et acquis, conditions hors du score, sélection de trois fiches |
| Jeu à l’aveugle | `blind`, `dayAction`, `blindReport` | Réponses de l’onglet, résultats masqués avant la fin |
| PDF et carnet | `database`, `bootLibrary`, `manage`, `pdfLibrary`, `parseLocal`, `initStudy`, `remember`, `exportNotes` | Moteur et worker compactés dans le fichier, traduction facultative via `Translator`, voix locale |
| Carte et galaxie | `cities`, `trips`, `science`, `renderAtlas`, `atlasActions` | Projets, lieux, notions, méthodes et séjours |
| Bibliographie et citations | `shelf`, `bs`, `bAction`, `bHash`, `bRestore` | Notices et renvois aux pages, sélection locale, onglets 2 et 3 |
| Visite et chemins | `filmOpen`, `filmAction`, `trailRoutes`, `trailRender` | Décors, lecture, notions, réseau, reprise après consultation |
| Labo, portrait, projet idéal | `labRender`, `dnaSource`, `dnaRender`, `sxRender` | Avis, réponses et lectures, portrait, brouillons |
| Équipes, temps et villes | `hcRender`, `vtRender`, `mvRender` | Séparer sources publiques, projections fictives et budget local |
| Enquêtes, arbre et fabrique | `iqRender`, `kgRender`, `fxRender` | Parcours, acquis, simulation et bilans |
| Gazette, débats, accidents | `uneRender`, `frRender`, `acRender` | Fictions, références, choix et décisions |
| Tribunal et apprenant | `jtRender`, `cxRender` | Affaires fictives et simulation pédagogique |
| Illusions et évolution | `ilRender`, `nrRender` | Sessions, historique, monde fictif et animation |
| Ponts et Reviewer 2 | `pnRender`, `pnFiltered`, `rvRender`, `rvGrade`, `rvReport` | 105 paires distinctes, 14 par fiche, 15 dossiers de relecture et 45 avis |

## Exemple à suivre de bout en bout

Depuis la fiche DC9, `bridges` appelle `rvLink`. Le bouton `rvFrom` passe par `browseClick` puis `rvAction`. `rvGo` prépare la navigation, `rvRestore` valide le dossier et l’étape, puis `setAtlas` déclenche le rendu. Le menu utilise `rvHome` et l’accès direct utilise `rvRoute`. Les trois portes conduisent à la même expérience. `rvFile` lit l’état, `rvSave` le conserve et `rvReport` prépare la copie. Le carnet SQL montre une simulation prédéfinie, sans connexion à une base SQL.

Pour modifier les accès, examiner aussi `refreshGuide`, `help`, les boutons de résultats, les carnets et `replay`. Retirer une entrée du menu laisse les autres chemins intacts.

## Où les données vivent-elles ?

| Support | Exemples et symboles | Conséquence pour la reprise |
|---|---|---|
| Code public | `docs`, `science`, `shelf`, scénarios, SVG | Reproductible depuis Git, sans données personnelles de visite |
| Mémoire de la page | `compare`, `savedDocs`, état courant | Une sélection active peut disparaître au rechargement. Les fichiers conservés sont relus séparément. |
| `sessionStorage` | `blindKey`, `walkKey`, `mvKey` | Jeu, parcours et budget dépendent de la session de l’onglet |
| `localStorage` | `key`, `rankStore` si mémorisation choisie, `bibKey`, `filmThemeKey`, `labKey`, `sxKey`, `iqKey`, `kgKey`, `fxKey`, `frKey`, `acKey`, `jtKey`, `ilKey`, `nrKey`, `pnKey`, `rvKey` | Préférences et carnets selon les modules. Prévoir le refus d’écriture et ne pas changer les clés à la légère. |
| IndexedDB | `ugadavid.phd.hodace.files.v1`, collection `docs` | Contient les documents que le lecteur choisit de conserver et leurs annotations. `storeCopy` vérifie la relecture. |
| Services facultatifs | Traduction et voix proposées par le navigateur, pixel de fréquentation en fin de page | Vérifier le comportement sans ces fonctions. Intercepter le pixel dans les tests. |

Le stockage est lié au contexte de navigation. Un chemin de fichier, un serveur local et GitHub Pages n’offrent pas les mêmes garanties de persistance. Ne pas utiliser un autre déploiement sur la même origine pour tester avec des données personnelles. Le [guide de recette](TESTS.md) explique comment isoler les essais.
