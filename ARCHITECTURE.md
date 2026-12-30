# Carte technique de l’Atlas

**Repère ATL-002 · alpha-0.25.0.0**. [index.html](index.html) contient le HTML, les styles, les illustrations SVG, les données, le lecteur PDF et le JavaScript. L’application s’ouvre directement dans un navigateur. Les scripts Python dans [tests](tests/) servent à vérifier le site et à produire la documentation. Le dépôt ne contient pas de serveur de données ni de générateur de l’application.

**Attention à l’ordre des données.** Au démarrage, chaque fiche reçoit son numéro depuis sa position dans le tableau `docs`. Des tableaux parallèles attribuent les universités, les séjours et les scénarios. Trier les données sources pour modifier l’affichage pourrait associer une note, un PDF ou une expérience au mauvais doctorat. Trier une copie destinée à la vue et vérifier la correspondance des quinze identifiants.

## Lire le fichier sans se perdre

Chercher les symboles ci-dessous avec la recherche dans le fichier. Éviter de copier l’intégralité d’une ligne qui contient des données compactées. Les numéros de ligne changent à chaque évolution. La valeur de `version` est proche de `const docs=`.

1. **Démarrage** · La fin du script appelle `buildGuide()`, `render()`, `startWalk()` et `bootLibrary()`. La bibliothèque locale arrive de manière asynchrone. Une restauration de la lecture peut nécessiter un second passage.
2. **Menu** · `guideGroups` adapte les quatre groupes issus de `catalogueAtlas` en tuples. Une entrée contient une action, une icône, un titre, une indication et parfois une valeur. `buildGuide` produit le menu et `refreshGuide` ajuste l’état actif et les compteurs. `compactGuide` surveille le seuil de 930 px.
3. **Clic** · `startWalk` affecte `browseClick` à `document.onclick`. Les attributs `data-act`, `data-id` et `data-val` orientent l’action. Des préfixes tels que `rv` ou `pn` aboutissent à des gestionnaires spécialisés. `originalClick` répartit les actions communes. Des écouteurs complémentaires gèrent les changements de sélection et les touches.
4. **Rendu** · `render` affiche les cartes. `detail` ouvre une fiche et `bridges` produit ses raccourcis. `show` et `modal` portent les fenêtres. Les vues principales spécialisées passent par `setAtlas`, `host` et `renderAtlas`. En quittant une expérience, vérifier aussi les animations, minuteries et voix à arrêter.
5. **Adresses** · `route` interprète le fragment initial. `atlasHash` et `address` produisent l’adresse d’une vue. Une même adresse peut correspondre à plusieurs états d’interface. La fenêtre Mes PDF ne se reconstitue pas par simple partage de l’adresse.
6. **Parcours** · `rememberHere` mémorise le départ. `frame` capture l’état, `signature` identifie les changements, `finishWalk` met à jour la pile et l’historique, `stepTo` et `replay` restaurent la vue. Tester aussi les filtres, la position, les fenêtres et la reprise après rechargement. Une simple ouverture du menu ne justifie aucune étape.

## Source du catalogue

Le bloc JSON associé à `const catalogueAtlas=` reste embarqué dans le fichier autonome. Il n’y a aucun téléchargement de données à l’ouverture. Le lien du guide externe se trouve dans `help`. Les identifiants de destination restent stables quand un libellé évolue. Un usage appartient à une seule destination, sous la forme `destination.usage`.

- **groupes** · L’ordre du tableau fixe celui des rubriques. Les couleurs et icônes sont conservées.
- **destinations** · L’ordre à l’intérieur de chaque groupe fixe celui de ses accès. `hors-menu` exclut les cinq destinations transversales de la projection. Le couple `action` et `valeur` distingue les vues. Le fragment indique un exemple d’adresse et peut être vide ou partagé.
- **fonctions** · Chaque ligne décrit un objectif. `indices` donne les chaînes à chercher dans le code ou dans le balisage. `chat` signale une action impliquant le personnage. Le pilote de la destination situe le traitement principal, parfois partagé.
- **liens** · Les entrées inverses sont calculées à partir des liaisons déclarées. `passerelles` consigne l’ordre, l’action et les exceptions par DC dans `bridges`. Un tableau `dc` vide vise tous les doctorats.
- **requis** et **facultatifs** · Les dépendances désignent les données ou services associés à un outil. Elles sont distinctes de ses liens de navigation et des bibliothèques communes. Un cycle de prérequis fait échouer le contrôle.

Après modification, suivre [TESTS.md](TESTS.md). Le catalogue documente les accès indirects. Seul le menu utilise déjà ses entrées pour le rendu. Le routage, les passerelles et la disponibilité des fonctions conservent leurs gestionnaires actuels. Aucun profil de visibilité n’est activé.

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
