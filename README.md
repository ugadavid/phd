# HODACE · Atlas doctoral 2027

Guide indépendant en français des 15 projets doctoraux du réseau européen HODACE. Les fiches aident à comparer les questions de recherche, les méthodes, les équipes, les mobilités et les conditions d’admission.

- [Appel officiel et quinze PDF](https://www.hodace-msca-dn.eu/call-applications)
- [Formulaire de candidature](https://www.hodace-msca-dn.eu/call-applications/hodace-doctoral-network-application-form)

Les conditions en vigueur sont celles des établissements et de l’appel officiel. Les sources ont été consultées le 28 décembre 2026.

## Reprendre ou maintenir le projet

**[Commencer par REPRISE.md](REPRISE.md)** pour reprendre sans l’historique de conversation. Avec [ATL-010](missions/ATL-010.md), l’Atlas passe en alpha-0.31.0.0. Depuis le site, utiliser **Aide (F1) → Outils → Catalogue des fonctionnalités**.

- [Sources et assemblage](ARCHITECTURE.md#assemblage) pour les contributeurs. Le fichier `index.html` reste autonome. Dans le catalogue, cliquer sur le pilote pour retrouver le fichier qui gère une destination.
- [Les 295 usages de l’Atlas](CATALOGUE.md) et [les 19 interventions du Pr. Miaou](CATALOGUE.md#miaou).

- [Inventaire des 33 accès](FONCTIONNALITES.md) et [carte du code et des données](ARCHITECTURE.md).
- [Consignes de contribution](AGENTS.md), [décisions](DECISIONS.md) et [tests reproductibles](TESTS.md).
- [Historique des versions](CHANGELOG.md) et [dix missions réalisées](ROADMAP.md).

Les sections ci-dessous constituent le guide d’utilisation. Les numéros accolés à une fonctionnalité donnent des repères historiques.

## Utilisation

Le site statique tient dans `index.html`. Sur le Web, un fichier séparé définit les accès de la vitrine. Il se consulte avec GitHub Pages (branche `main`, dossier racine) ou directement dans un navigateur. La recherche locale interroge les fiches françaises et le vocabulaire indexé par page des documents anglais. Les documents originaux restent hébergés par HODACE. Les favoris sont propres à chaque navigateur et à chaque adresse du site. Un pixel de fréquentation est chargé une fois par page. Voir la rubrique Fréquentation.

## La vitrine publique · ATL-010

L’[adresse courte](https://ugadavid.github.io/phd/) présente au départ sept entrées. Les 15 doctorats, Découverte, Carte européenne, Galaxie scientifique, Laboratoire virtuel, Bibliographie et Comparer. L’[Atlas intégral](https://ugadavid.github.io/phd/?profil=integral) ouvre les 33 entrées en visite temporaire vierge. Ce lien peut circuler librement. Les outils masqués restent publics.

### Changer le menu pour tout le monde

1. Ouvre les [Coulisses](https://ugadavid.github.io/phd/#coulisses) depuis la vitrine et ajuste les accès et les passerelles. **Réglage précédent** peut reprendre le dernier menu local s’il diffère de la vitrine.
2. Choisis **Prévisualiser** pour vérifier le résultat. Après une simulation, **Reprendre** transfère le choix au brouillon.
3. Dans **Vitrine publique**, clique sur **Exporter la configuration publique**. Le téléchargement prend le brouillon, même sans cliquer sur **Appliquer**. Le fichier porte le nom `atlas-public.json`. Son libellé est neutre et son départ est l’accueil. Les réponses, fichiers personnels et autorisations ADN sont exclus.
4. Dans [ugadavid/phd](https://github.com/ugadavid/phd), remplace uniquement [atlas-public.json](atlas-public.json) à la racine de `main`. Vérifie le nom si le navigateur ajoute « (1) ». Relis la différence et valide le commit. Aucune reconstruction du HTML pour un changement de menu seul.
5. Après le déploiement Pages, recharge l’adresse courte et vérifie aussi l’intégrale. Pour revenir en arrière, restaure la révision précédente du JSON. Si le fichier est indisponible ou invalide, le site garde le menu universitaire et le signale dans les Coulisses.

**Appliquer** agit dans le navigateur. Au rechargement du site, le menu publié reprend la priorité. Les données de travail locales restent disponibles en rouvrant leurs outils dans ce navigateur. En ouvrant directement le fichier HTML hors ligne, l’Atlas conserve le fonctionnement local. **Exporter en JSON** dans les profils conserve aussi le nom choisi et le départ. Préfère le bouton des Coulisses pour une publication.

## Se repérer dans l’Atlas · alpha-0.7.1.0

Le tableau décrit la version intégrale. Si un lien du guide vise un module fermé, utilise `?profil=integral` avant le fragment de l’adresse, par exemple [Reviewer 2 pour DC9](https://ugadavid.github.io/phd/?profil=integral#reviewer2-DC9).

| Rubrique | Accès |
| --- | --- |
| Explorer | Les 15 doctorats, Découverte, Dans la tête d’un apprenant, Laboratoire des illusions linguistiques, L’évolution d’une langue, Les ponts inattendus, Carte européenne, Machine à voyager dans le temps, La une de demain, Ma vie de doctorant, Galaxie scientifique, Les frontières de la connaissance, Constellation humaine, Chemins de la connaissance |
| S’orienter | Questionnaire d’orientation, Le doctorat à l’aveugle, Laboratoire virtuel, La fabrique d’expériences, Le détective scientifique, Le tribunal scientifique, Reviewer 2, Les accidents de la recherche, L’arbre des connaissances, Mon ADN scientifique, Le seizième doctorat |
| Bibliothèque | L’Encyclopédie de l’Atlas, Bibliographie, Réseau de citations, Mes PDF |
| Ma sélection | Mes favoris, Comparer, Mes lectures, Mon carnet du labo |

Sur petit écran, **Menu** affiche les quatre groupes dans un panneau déroulant. Le logo HODACE retrouve la liste des doctorats. **Candidater** et l’aide restent accessibles dans le bandeau. Par exemple, pour copier le bilan de tes expériences, ouvre **Ma sélection → Mon carnet du labo → Copier mon bilan**.

Au clavier, utilise Tab pour atteindre une rubrique, Entrée ou ↓ pour l’ouvrir, ↑ et ↓ pour parcourir ses entrées, puis Entrée pour choisir. Sur ordinateur, ← et → passent d’une rubrique à l’autre. Échap referme le menu. F1 affiche l’aide. Ouvrir un menu ne crée aucune étape dans l’historique de l’Atlas.

## Le contrôle qualité · alpha-0.31.0.0

**[Bulletin de recette du Pr. Miaou](https://ugadavid.github.io/phd/recette.html)** · Accessible aussi depuis F1 → Outils. Ce rapport indépendant permet de chercher un geste par mot ou par rubrique. Il détaille un scénario par destination à deux largeurs et les suites complémentaires. Le cachet SQL du chat ouvre un exercice fictif. Le site autonome reste utilisable séparément. Comme le bulletin est une page distincte, l’ouvrir peut compter une visite.

Lancer `python tests/recette.py --sortie ../bilan-atlas` pour rejouer la recette depuis une copie Git avec historique et Chromium installé. Consulter [la procédure](TESTS.md) pour les prérequis, le diagnostic et la référence visuelle. Les journaux, les captures de différences et le JSON restent locaux.

## Visite universitaire · alpha-0.30.0.0

**[Visite universitaire](https://ugadavid.github.io/phd/?profil=universite#visite) · environ cinq minutes**. Ouvrir directement cette invitation ou passer par F1 → Visite universitaire. Dans Profils et partage, choisir Présentation universitaire. « Copier l’invitation » reprend toujours le début du parcours guidé. « Copier le lien » conserve la présentation libre avec son propre point de départ.

1. Filtrer les quinze sujets par IA puis IA et prononciation. Cliquer sur une carte pour ouvrir la fiche et revenir.
2. Dans Découverte, passer des villes aux séjours et aux trois axes. Le film complet s’ouvre en pause.
3. Suivre les séjours du DC7 à Grenoble et Lille.
4. Croiser l’IA avec trois méthodes et lire les renvois aux pages.
5. Examiner ce que permet d’affirmer la mention de Mora en 2026 dans le DC8.
6. Comparer les questions, méthodes et résultats visés des deux projets de Barcelone.
7. Aligner les deux contours simulés puis conclure. La superposition ne suffit pas à démontrer l’apprentissage.

Choisir un numéro pour sauter une étape. Après un détour dans un outil complet, utiliser Retour. Le professeur à la toque défend son plan de salle quand on le touche. La conclusion propose un aperçu des Coulisses et une invitation à explorer l’Atlas intégral dans un nouvel onglet.

Les essais restent en mémoire et disparaissent au rechargement. Aucun PDF ni compte à préparer. Le compteur habituel s’applique une fois par page chargée. Les changements d’étape et l’aperçu ne le relancent pas.

## Le troisième écran · alpha-0.29.0.0

Pour [essayer la présentation actuelle](https://ugadavid.github.io/phd/#apercu), ouvre **F1 → Outils → Prévisualiser**. Pour examiner une sélection avant de la valider, choisis **Prévisualiser** directement dans les Coulisses ou dans un profil. Le profil démarre sur la page choisie dans **Ouvrir sur**. Dans les Coulisses, l’onglet **Fiches DC** permet de partir de la fiche en cours.

1. Navigue dans le cadre. Essaie **DC9** dans la liste des pages puis ouvre **Reviewer 2** si ton menu le permet. Bascule de **Ordinateur** à **Mobile**. Les flèches du bandeau bleu permettent de revenir à la fiche et de repartir. **100 %** permet de lire à taille réelle en faisant défiler le cadre. **Ajuster** remet l’ensemble de la page à l’échelle.
2. Sur un petit écran, utilise **Dépendances** puis **Revoir l’aperçu**. Sur un grand écran, la colonne se trouve à droite. Sous les trois moniteurs, examine les prérequis, les compléments facultatifs et les passerelles de la dernière fiche visitée. Clique sur le chat pour lire son ticket SQL.
3. Depuis le menu intégral, choisis **Bibliographie → Simuler la coupure**. Les citations et les lectures sont suspendues. Le menu passe de 33 à 30 entrées. Ouvre « Réseau de citations » dans la liste des pages pour essayer une ancienne adresse. **Rétablir en discret** rend les deux accès disponibles sans rajouter la bibliographie au menu. Il reste 32 entrées. Pour revenir à 33, annule cette réparation et choisis **Rendre visible**.
4. Si tu veux garder la coupure, tu peux aussi désactiver explicitement les outils suspendus. Réactiver le prérequis ne les réactivera plus. **Annuler l’essai** remonte les changements un par un. La croix ferme l’aperçu en abandonnant les simulations.
5. **Reprendre** transfère les réglages au brouillon. Utilise ensuite **Appliquer** dans les Coulisses ou enregistre la variante dans les profils. Le menu précédent reste récupérable depuis les Coulisses après application.

Le cadre part d’une visite vierge. Modifier les accès ou choisir une page dans la liste relance la visite. La bascule entre les deux tailles conserve l’étape. Les liens externes, la régie et les imports personnels sont réservés à l’Atlas hors du cadre. Un cadre aux dimensions d’un téléphone ne reproduit pas tout le matériel ni le système d’un appareil réel.

## Profils et partage · alpha-0.28.0.0

Pour un premier envoi, copie [la présentation universitaire](https://ugadavid.github.io/phd/?profil=universite). Pour ouvrir directement une fiche, essaie par exemple [DC9 dans cette présentation](https://ugadavid.github.io/phd/?profil=universite#DC9).

1. Ouvre [Profils et partage](https://ugadavid.github.io/phd/#profils) via **F1 → Outils** ou les Coulisses. Choisis Université, Recherche, Candidat, Pédagogie, Démonstration, Atlas intégral ou Atelier. Le nombre indique les entrées au menu, accueil compris.
2. **Ouvrir sur** règle le départ de ton lien, parmi les 15 fiches et les écrans disponibles avec une adresse propre. **Essayer le lien** ouvre un nouvel onglet. **Copier le lien** prépare l’adresse publique à coller dans ton message. Si la copie automatique échoue, utilise Ctrl+C ou ⌘ C sur la sélection. Aucun envoi automatique.
3. Pour adapter un modèle, choisis **Modifier les accès**, fais tes changements puis **Reprendre le profil**. Tu peux aussi partir des Coulisses et choisir **Partager cette sélection**. Ces opérations laissent ton menu actuel intact. Un départ fermé par la modification revient à l’accueil.
4. **Créer** part de ton menu actif. **Dupliquer** enregistre une copie indépendante à renommer. **Enregistrer sous…** garde un brouillon. Pour un profil existant, utilise **Renommer / enregistrer** après avoir changé les accès ou le départ. **Utiliser jusqu’au rechargement** sur le site ou **Utiliser comme menu par défaut** en fichier autonome applique le menu au navigateur, en conservant les autorisations du portrait ADN. Pour revenir en arrière, utilise les Coulisses.
5. Pour reprendre sur un autre ordinateur, **Exporter en JSON** conserve les accès, le départ et le **nom**. Vérifie ce nom avant tout échange. **Importer un JSON** prépare une copie dont tu confirmes le nom. Le fichier ne contient aucune réponse. Supprimer un profil laisse intacts les liens déjà envoyés.

Un lien court suit les évolutions du modèle public. Une sélection personnalisée encode les accès dans l’adresse. Toute personne ayant le lien peut le transmettre. L’adresse peut figurer dans l’historique et les journaux de l’hébergeur. Elle ne contient ni le nom personnel du profil, ni les réponses, ni les PDF. Le destinataire commence avec une session vierge. Ses essais temporaires disparaissent au rechargement. Pour retrouver son Atlas habituel, il lui suffit de rouvrir [l’adresse ordinaire](https://ugadavid.github.io/phd/). Le mode Atelier reste public.

## Les Coulisses · alpha-0.27.0.0

Ouvre **Aide → Outils → Les Coulisses** (F1 hors fenêtre modale) ou [entre directement dans la régie](https://ugadavid.github.io/phd/#coulisses). Les modifications restent locales tant que le fichier public n’est pas remplacé sur GitHub.

1. Pour une présentation courte, choisis **Garder 7 entrées**. Relis le menu proposé et l’aperçu des fiches DC. Il reste les 15 doctorats, Découverte, la carte, la galaxie, la bibliographie, le comparateur et le labo. Le logo HODACE retrouve l’accueil.
2. Pour régler un module, cherche son nom ou un usage. **Visible** le place au menu. **Discret** l’en retire ainsi que des raccourcis d’accueil, en conservant les liens, le guide et les passerelles. **Désactivé** ferme aussi ces accès. Les anciens liens et le parcours proposent de revenir à l’accueil ou aux Coulisses.
3. **Sur les fiches** règle les passerelles depuis les fiches des doctorats. Essaie Reviewer 2 en mode Discret, vérifie DC9 dans l’aperçu, puis enlève la coche pour voir la différence. Les boutons natifs comme la candidature restent distincts des passerelles.
4. Si tu désactives la bibliographie, le réseau de citations et les lectures sont suspendus. Leur réglage est conservé. Rétablis le prérequis pour les retrouver. Les effets apparaissent dans le décompte avant application.
5. Dans **ADN**, quatre cases autorisent séparément la reprise locale des réponses au questionnaire, de l’aventure à l’aveugle, des lectures et du carnet du labo par le portrait. Même un outil fermé peut fournir ses données. Les exemples et les bilans que tu colles restent disponibles.
6. **Appliquer** garde le choix local. En ligne, la vitrine revient au rechargement. **Annuler** écarte les changements en attente. **Réglage précédent** rappelle la dernière configuration remplacée, à confirmer avec **Appliquer**. **Atlas intégral** rétablit les accès. Les deux raccourcis de présentation conservent les cases ADN.

Le tableau affiche les 33 entrées possibles, dont 32 réglables et l’accueil permanent. Les neuf outils communs restent hors du menu. Le lecteur suit Mes PDF. Les compteurs du guide reflètent les destinations actives. Une configuration locale ne rend rien confidentiel. Les réponses et favoris déjà présents peuvent rester visibles. Utilise **Essayer le lien** pour lancer une présentation vierge.

En cas d’erreur d’écriture, le réglage actif est conservé. Si un autre onglet a changé la configuration, recharge la page avant de continuer. Un fichier local ouvert directement et le site Pages peuvent avoir des stockages distincts. Le chat au casque tient son propre journal SQL fictif.

## L’Encyclopédie de l’Atlas · alpha-0.26.0.0

Dans **Bibliothèque**, ouvre [L’Encyclopédie de l’Atlas](https://ugadavid.github.io/phd/#encyclopedie). Autre accès par **F1 → Outils**. Cherche « mémoire » ou « évaluation ». Le premier résultat regroupe les outils du guide. Plus bas, le second porte sur les synthèses publiques des quinze doctorats. Le filtre de rubrique agit seulement sur le guide. Échap efface le texte lorsque le curseur est dans la recherche.

- **Les fiches** donnent le premier geste, une démo en trois étapes, les usages, les principes scientifiques et les limites, les connexions, les données et le jalon de référence. Les durées et niveaux sont indicatifs. Le lien technique ouvre le catalogue sur GitHub.
- **[Reviewer 2](https://ugadavid.github.io/phd/#encyclopedie/reviewer/demo)** montre une objection du DC9. Passe à la décision, révise la réponse et vérifie le nouveau verdict. La démo recalcule ce cas fictif sans modifier ta lettre. Dans toutes les démos, tu peux avancer à la main ou lancer la lecture. Le bouton de la fiche ouvre le vrai module, avec ses propres données.
- **Parcours** propose sept itinéraires. Une fois sur une fiche, la suite se trouve en bas. **Surprends-moi** présente un usage choisi au hasard. **Connexions** distingue les raccourcis des exemples de données réutilisées. Choisis un voisin pour recentrer la carte et déplie la liste complète pour tout voir.
- **Chronologie** classe les versions de référence du catalogue. Pour l’historique des corrections, voir le [journal](CHANGELOG.md). **Le coin du chat** réunit ses interventions. Clique sur le bibliothécaire pour vérifier son inventaire.
- **Retour** retrouve la sélection pendant la visite. La recherche disparaît au rechargement. L’adresse publique désigne une vue, une fiche ou un chapitre. Elle ne contient ni texte saisi ni réponse d’atelier. L’animation de la bibliothèque se met en pause en bas à droite. La préférence système de réduction des mouvements est respectée.

## Les ponts inattendus · alpha-0.23.0.0

Dans **Explorer → [Les ponts inattendus](https://ugadavid.github.io/phd/#ponts)**, sélectionne un doctorat sur chaque rive. Le pont d’ouverture relie le DC6 au DC9. Le bouton central inverse les rives et conserve le même pont. Pour retrouver un duo précis, son adresse indique les deux numéros, par exemple [DC7 × DC11](https://ugadavid.github.io/phd/#ponts-7-11).

Chaque pont présente une question commune, un atelier, une observation, une difficulté d’interprétation et des précautions pour chaque projet. **Ces 105 scénarios sont fictifs.** Les encadrés dépliables reprennent les questions et méthodes des fiches de l’Atlas. Le lien entre DC9 et DC10 sur les corpus est signalé séparément de l’expérience proposée.

- **Surprends-moi !** privilégie les ponts encore inexplorés depuis le chargement de la page. Pour garder un seul doctorat et changer son partenaire, utilise le tirage proposé sous sa fiche.
- **[Les 105 ponts](https://ugadavid.github.io/phd/#ponts-catalogue)** permet de rechercher par thème, ville ou code. Essaie « voix », « DC6 DC9 » ou le filtre [autour du DC6](https://ugadavid.github.io/phd/#ponts-catalogue-6). Chaque fiche doctorale propose aussi « Ses 14 ponts ».
- **Vérifier le devis SQL** ouvre la matrice du Pr. Miaou. Compare les trois requêtes illustrées. Les opérations sont simulées dans le navigateur. Les cases bleues ouvrent un duo. Utilise Tab pour atteindre la matrice, les flèches pour changer de case et Entrée pour ouvrir le pont. Retour dans le bandeau de l’Atlas permet de retrouver le devis. Pause suspend les animations. Le paysage respecte la préférence de réduction des mouvements.
- **Garder ce pont** ajoute une étoile. Tu peux la retirer depuis le pont ou le catalogue. **[Mes ponts](https://ugadavid.github.io/phd/#ponts-favoris)** conserve cette sélection dans le stockage local du navigateur, indépendamment des favoris des doctorats. Un message prévient si la sauvegarde échoue.
- **Copier ce pont** prépare le scénario et son lien. Dans Mes ponts, la copie inclut tous les duos favoris, même ceux que le filtre masque. En cas de blocage du presse-papiers, utilise Ctrl+C ou ⌘C sur le texte proposé. Aucun envoi automatique.

## L’évolution d’une langue · alpha-0.22.0.0

Dans **Explorer → [L’évolution d’une langue](https://ugadavid.github.io/phd/#evolution)**, mille habitants parlent le néri en 500. Décide du peuplement de Cime et de Rive, puis choisis une suite par siècle. En 2000, ouvre une malle de six messages à déchiffrer. La carte, la langue et les événements sont fictifs.

- **La vallée** montre les trois villages. Sélectionne un lieu sur la carte pour lire sa phrase avec la traduction. Compare quatre phrases dans les trois parlers. Dès 1500, les graphies imprimées apparaissent sous les transcriptions des sons. Pause suspend les animations. Le paysage respecte la préférence de réduction des mouvements.
- **[Les douze mots](https://ugadavid.github.io/phd/#evolution-lexique)** retrace chaque changement et les éditions du dictionnaire pour le mot choisi. Une date ramène à la carte. Pour revoir les siècles vécus, utilise les boutons de la frise, son curseur ou les flèches du clavier quand il est sélectionné.
- **[Les vols du chat](https://ugadavid.github.io/phd/#evolution-vols)** compare les mêmes décisions avec et sans cinq transports de mots, en 800, 1100, 1400, 1700 et 2000. Le compteur indique combien de formes orales diffèrent à la date affichée. Certains emprunts ont pu disparaître. Basculer entre les deux histoires recalcule tout le parcours et demande confirmation avant d’effacer les réponses du défi.
- **[Le défi de 2000](https://ugadavid.github.io/phd/#evolution-defi)** propose trois traductions par message avec le lexique de départ. Le corrigé devient disponible après les six réponses. On peut refaire le défi en gardant la vallée.

Revenir à une date passée conserve la suite. Refaire le même choix permet de la parcourir. Un choix différent remplace cette partie de l’histoire et efface les réponses du défi après confirmation. **Recommencer** réinitialise toute la simulation après confirmation.

Une seule partie reste dans le stockage local du navigateur. Les liens ne contiennent ni décisions ni réponses. Au rechargement, on retrouve la dernière époque atteinte si le stockage est disponible. **Copier mon voyage** rassemble toutes les décisions, le lexique de la dernière époque atteinte, les écarts entre les deux histoires et les réponses éventuelles. Si la copie automatique échoue, copie le texte sélectionné avec Ctrl+C ou ⌘C.

Les changements de sons, emprunts et choix grammaticaux suivent des règles écrites pour le jeu. Le peuplement sert au récit. Il ne prédit pas les changements linguistiques. La simulation ne mesure pas l’intercompréhension réelle. Les explications intégrées donnent accès aux DC6 et DC12 et à une [lecture sur la reconstruction linguistique](https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/chapter/14-8-reconstructing-the-past/).

## Laboratoire des illusions linguistiques

Dans **Explorer → Laboratoire des illusions linguistiques** ([accès direct](https://ugadavid.github.io/phd/#illusions)), commence par « Changer le décor ». Choisis ensuite une carte ou « Surprends-moi ! », qui privilégie les épreuves sans bilan. Lis la consigne puis lance la série. Chaque débriefing explique le phénomène, donne une référence et propose des pistes vers les doctorats de l’Atlas. Ces jeux originaux sont des démonstrations pédagogiques indépendantes des protocoles HODACE.

| Épreuve | Ce que tu fais |
| --- | --- |
| [Les encres rebelles](https://ugadavid.github.io/phd/#illusions-1) | Choisis la couleur de l’encre pour 16 mots. |
| [Le mot d’avant](https://ugadavid.github.io/phd/#illusions-2) | Décide si la seconde forme de chacune des 24 paires est un mot français. |
| [Trois langues, deux touches](https://ugadavid.github.io/phd/#illusions-3) | Repère la couleur de 24 mots en français, espagnol et anglais. |
| [La valise des mots](https://ugadavid.github.io/phd/#illusions-4) | Reconstitue six séries de trois à cinq mots, avec ou sans calcul intercalé. |
| [Sur le bout de la langue](https://ugadavid.github.io/phd/#illusions-5) | Cherche six mots en silence, demande une amorce si tu veux, puis compare avec la solution. |
| [La voyelle caméléon](https://ugadavid.github.io/phd/#illusions-6) | Classe 14 sons synthétiques. Épreuve facultative, sans micro. Règle le volume très bas avant de lancer les sons ou les deux repères. |

Utilise la souris, le tactile ou les touches **F** et **J** quand elles sont indiquées. Pour les trois premières épreuves, les deux essais guidés ne comptent pas. Conserve le même mode de réponse. Les médianes portent sur les réponses correctes de 150 à 5 000 ms incluses. Les erreurs et les temps écartés sont comptés séparément. Le labo suspend le calcul des écarts si tu changes de mode ou si l’un des deux groupes contient moins de trois temps retenus. Les seuils sont des choix de conception. Les séries courtes, les mots tirés au sort et le matériel limitent l’interprétation. Aucun diagnostic ou classement de niveau.

**Pause**, **Échap** ou la perte de focus de la fenêtre interrompent la série. L’essai en cours est rejoué à la reprise. La série en pause reste dans l’onglet jusqu’au rechargement. Seule une série terminée remplace le dernier bilan de l’épreuve dans le stockage local du navigateur. Les réponses et les temps ne sont pas transmis. Un message signale les problèmes de stockage.

Dans [Mon carnet](https://ugadavid.github.io/phd/#illusions-carnet), consulte ou efface un résultat après confirmation. « Copier mon bilan complet » rassemble les séries terminées, les essais et les références. « Copier mon bilan » se limite à l’épreuve affichée. Si le presse-papiers est indisponible, sélectionne et copie le texte proposé. Le lien vers un bilan ne contient aucune réponse et ouvre la préparation si le bilan manque sur cet appareil.

## Dans la tête d’un apprenant · alpha-0.20.0.0

Dans **Explorer → Dans la tête d’un apprenant**, [ouvre la scène du quai](https://ugadavid.github.io/phd/#cerveau-1). La phrase anglaise est découpée en cinq groupes de mots. Quel détail manque pour retrouver ton train ?

1. Choisis **Figer l’essai A** puis baisse le bruit jusqu’au silence. Compare les deux versions sous « Qu’est-ce qui a changé ? ». Un essai figé concerne uniquement la scène choisie. **Revenir à A** reprend ses réglages et **Retirer A** enlève la comparaison. **Réinitialiser** rétablit les curseurs de départ sans supprimer A.
2. Clique sur un numéro de la coupe ou sur **Percevoir**, **Comprendre**, **Retenir** et **Répondre**. Le jeu présente successivement les groupes perçus en anglais, leur sens en français, les détails gardés en mémoire et une reformulation en anglais. Les points de suspension marquent les absences. **Copier mon bilan** reprend les réglages et les quatre étapes, y compris A si tu l’as figé.
3. Confie **VIDER LE CACHE** au chat. Les deux dernières étapes se vident. **ROLLBACK** recalcule la mémoire et la réponse avec les réglages courants. Ces commandes n’effacent aucune donnée du navigateur. Les scènes et leurs réglages suivent l’historique de l’onglet. Les liens ne portent que le numéro de la scène.
4. Essaie les autres situations avec le menu ou **Surprends-moi !**. Retour retrouve une scène déjà visitée. Tab atteint les commandes, les flèches déplacent un curseur. Pause suspend les animations. La préférence système de réduction des mouvements est respectée.

| Scène | À essayer | Fiches et manips associées |
| --- | --- | --- |
| [Sur le quai](https://ugadavid.github.io/phd/#cerveau-1) | Isoler l’effet du bruit | DC2, DC7, DC11 |
| [Au café](https://ugadavid.github.io/phd/#cerveau-2) | Comparer vocabulaire connu et ressemblance entre langues | DC4, DC6, DC13 |
| [Face au jury](https://ugadavid.github.io/phd/#cerveau-3) | Réduire l’anxiété à l’oral et comparer compréhension et réponse | DC5, DC12, DC15 |
| [En cabine](https://ugadavid.github.io/phd/#cerveau-4) | Observer ce qui reste après l’écoute en jouant sur la fatigue | DC1, DC3, DC14 |
| [En visioconférence](https://ugadavid.github.io/phd/#cerveau-5) | Modifier la familiarité avec l’accent puis le débit | DC8, DC9, DC10 |

**Écouter** lit la phrase originale sur demande si le navigateur dispose d’une voix anglaise locale. Seul le débit agit sur cette lecture. Les sept curseurs modifient la simulation écrite. Le jeu n’ajoute aucun bruit et n’utilise aucun microphone.

La coupe est une métaphore graphique. Les seuils de disparition et les phrases sont inventés pour le jeu. Les nombres comptent des groupes de mots dans une situation fictive. Ils ne mesurent aucune aptitude personnelle et n’indiquent aucune localisation anatomique. La rubrique **Explorer côté recherche** distingue les règles du jeu, les sept références commentées et les liens thématiques vers les doctorats. Les articles n’étalonnent pas la simulation.


## Reviewer 2 · alpha-0.24.0.0

Dans **S’orienter → [Reviewer 2](https://ugadavid.github.io/phd/#reviewer2)**, tu défends un manuscrit devant trois évaluateurs. Les quinze articles, chiffres, rapports, réponses et décisions de cette revue imaginaire sont **entièrement fictifs**. Chaque thème est inspiré du doctorat correspondant. Le jeu ne lit aucun PDF et ne soumet rien à une revue.

- Commence avec [le DC9](https://ugadavid.github.io/phd/#reviewer2-DC9), choisis dans la liste ou ouvre l’atelier depuis une fiche. **Surprends-moi !** privilégie les dossiers encore vierges. **Pause** suspend les animations. Sous le dessin, tu peux examiner le carnet SQL du Pr. Miaou.
- Lis le résumé et la conclusion. Clique sur **Soumettre à la revue**, lis les trois rapports et choisis une réponse par rapport. Tu peux aussi utiliser Tab, Entrée et Espace. Vérifie ta lettre et modifie tes choix avant l’envoi fictif.
- La rédaction commente chaque réponse et propose une reformulation. Dans ce jeu, trois réponses convaincantes donnent une acceptation. Une réponse à préciser entraîne au minimum une révision mineure. Une objection maintenue entraîne une révision majeure, plusieurs un refus en l’état. Le barème est propre à l’atelier.
- **Réviser mes réponses** conserve les réponses convaincantes, qui restent modifiables. Tu peux consulter les échanges précédents avant de répondre et comparer les versions après le verdict. **Copier mon bilan** reprend tous les échanges envoyés de cet article.
- [Mes articles](https://ugadavid.github.io/phd/#reviewer2-carnet) permet de reprendre un brouillon, de copier toutes les décisions ou de recommencer un dossier après confirmation. Les brouillons et les décisions restent dans le stockage local du navigateur. Les liens ne contiennent aucun choix. En cas de stockage indisponible, copie ton bilan avant de fermer la page. Si la copie automatique échoue, utilise Ctrl+C ou ⌘C sur le texte sélectionné.

## Le tribunal scientifique · alpha-0.19.0.0

Dans **S’orienter → Le tribunal scientifique**, quinze procès fictifs invitent à juger une phrase, une par doctorat. [Ouvrir la première audience à Forlì](https://ugadavid.github.io/phd/#tribunal-DC9) ou [consulter le registre](https://ugadavid.github.io/phd/#tribunal-registre). **Surprends-moi !** privilégie les dossiers sans jugement. La liste et les deux flèches permettent de choisir une autre affaire.

1. **Audience** — Lis l’affirmation, l’accusation et la défense. Clique sur la présidence pour un aparté du chat.
2. **Pièces et témoins** — Lis les deux observations et ouvre les références si tu veux vérifier leur portée. Chaque question déroule la réponse d’un témoin fictif.
3. **Délibéré** — Retiens une pièce ou les deux. Choisis entre *Étayée*, *À nuancer*, *Non établie* et *Contredite*. Tu peux ajouter 600 caractères de raisonnement. Valide avec **Rendre mon verdict**.
4. **Jugement** — Compare ta conclusion à celle de l’Atlas. Relis les objections, découvre une reformulation et imagine la prochaine expérience. **Faire appel** rouvre le délibéré. Le verdict précédent reste au registre jusqu’à la validation de son remplacement.

Les trente références et leurs synthèses proviennent des **Frontières de la connaissance**. Elles s’appuient sur les résumés ou les textes disponibles. Les plaidoiries, les répliques et les jugements sont des créations pédagogiques de l’Atlas. Ils n’engagent ni les auteurs ni le réseau. On juge la portée d’une phrase au vu du dossier. Le commentaire libre ne reçoit aucune note.

**Registre** permet de reprendre une affaire et de **Copier mon bilan**. La copie inclut les motivations des verdicts validés et les références. Les brouillons en sont exclus. Chaque affaire est enregistrée dans le stockage local du navigateur sous `hodace.tribunal.1.dcN` où N désigne le numéro du doctorat. Si le stockage est indisponible, copie ton bilan avant de quitter. **Effacer cette affaire** supprime après confirmation le brouillon et le verdict de ce seul dossier.

Les liens `#tribunal-DC9-pieces`, `#tribunal-DC9-delibere` et `#tribunal-DC9-jugement` ne contiennent aucune réponse. Sans verdict local, le dernier ouvre le délibéré. Tab permet d’atteindre les commandes, Entrée ou Espace d’activer un bouton. Retour retrouve une étape. Les animations respectent la préférence de réduction des mouvements.


## Les accidents de la recherche · alpha-0.18.0.0

Dans **S’orienter → [Les accidents de la recherche](https://ugadavid.github.io/phd/#accidents-DC7)**, prends une décision par mois pendant trois années fictives. Les quinze doctorats partagent une trame de 36 événements. Le thème, les objections scientifiques et le paysage du bureau dépendent de ton choix. Les règles, les montants, le calendrier et les verdicts sont des inventions du jeu.

1. Sélectionne un DC. Les trois options annoncent leurs effets directs avant plafonnement des jauges entre 0 et 100. Le budget fictif commence à 2 400 €. Une dépense qui le dépasserait est désactivée. Le chat partage une note différente chaque mois.
2. Surveille la progression du manuscrit, la rigueur, l’énergie et le moral. Dix décisions ont des conséquences différées qui apparaissent à l’ouverture du mois concerné. Avant le mois 36, une énergie ou un moral à zéro déclenche une pause dans le jeu (−7 de manuscrit, +24 d’énergie, +16 de moral).
3. Pour soutenir dans le jeu, termine avec au moins 90 de manuscrit, 65 de rigueur, 10 d’énergie et 15 de moral. Les autres issues indiquent les seuils manquants.
4. **Mon journal** retrace les effets de tes décisions. **Copier mon bilan** fonctionne aussi en cours de partie, avec une sélection manuelle de secours. **Annuler mon choix** revient d’un mois. **Retour** navigue entre les écrans. **Recommencer** demande confirmation pour le seul DC sélectionné. Tab puis Entrée ou Espace activent les commandes. Les animations respectent la réduction des mouvements.

Une partie par doctorat est conservée dans ce navigateur, sous la clé locale `hodace.accidents.1.dcN` où N est le numéro du doctorat. Seuls les choix y sont enregistrés. En cas d’indisponibilité du stockage, copie le bilan avant de quitter. [Le lien du journal](https://ugadavid.github.io/phd/#accidents-DC7-journal) ne contient aucune décision.

## Fréquentation · intégration permanente

Conserver l’unique image invisible de **Y a quelqu’un ?** en fin de document, hors du rendu dynamique et des gestionnaires de navigation. Un chargement du document demande le pixel à `passage.skys.fr` avec la clé fixe de l’Atlas. Le navigateur transmet au serveur les informations habituelles de connexion. L’intégration n’ajoute ni cookie ni identifiant de visiteur. La politique `no-referrer` empêche l’envoi de l’adresse de provenance. Aucun choix, PDF, contenu du journal ou paramètre de navigation n’est ajouté à la requête.

À chaque évolution, intercepter le pixel en test pour éviter de compter les essais. Vérifier un seul appel au chargement, l’absence d’en-tête Referer et de place occupée, aucun nouvel appel en changeant d’écran ou de doctorat, un appel supplémentaire sur rechargement complet et le fonctionnement du site si la requête est bloquée.

## Les frontières de la connaissance · alpha-0.17.0.0

Dans **Explorer → [Les frontières de la connaissance](https://ugadavid.github.io/phd/#frontieres)**, chaque doctorat inspire une question ouverte, une scène fictive et deux pistes parfois complémentaires. Ce sont des formulations pédagogiques indépendantes. Elles ne représentent ni les positions des équipes ni les résultats des projets HODACE.

1. Choisis un débat dans la liste ou avec les flèches. **Surprends-moi !** privilégie les débats sans avis après lecture. Clique sur le paysage pour consulter le guide à moustaches.
2. Indique ton intuition si tu le souhaites, puis ouvre **Les études**. Chaque notice résume une publication à partir du résumé ou du texte disponible. Les liens externes ouvrent les notices ou articles originaux. L’accès intégral peut être restreint. Les 30 références sont une sélection thématique au 29 décembre 2026. Certaines études portent sur des populations, des langues ou des tâches différentes du projet. Les deux notices ne constituent ni une revue systématique ni un vote pour chaque piste.
3. Examine la limite des travaux et l’expérience imaginée par l’Atlas. Tu peux retenir une piste, combiner les deux ou réserver ton avis. Reviens à la fiche, à la fabrique ou à la Gazette pour le même DC.
4. **[Mon carnet](https://ugadavid.github.io/phd/#frontieres-carnet)** compare uniquement les paires complètes pour compter les changements. **Copier mon bilan** réunit questions, pistes, réponses, limites et liens. Si la copie automatique échoue, utilise Ctrl+C ou ⌘C sur le texte sélectionné.

Les deux choix par débat restent modifiables et effaçables dans ce navigateur (clé locale `hodace.frontieres.1`). Sans stockage, copie le bilan avant de quitter. Aucun choix dans les liens tels que [DC7](https://ugadavid.github.io/phd/#frontieres-DC7) et [études du DC10](https://ugadavid.github.io/phd/#frontieres-DC10-etudes). Tab puis Entrée ou Espace permettent de naviguer. L’animation respecte la préférence de réduction des mouvements.


## La une de demain · alpha-0.16.0.0

Dans **Explorer → La une de demain**, feuillette [La Gazette des langues](https://ugadavid.github.io/phd/#une-DC7). Les quinze éditions de 2035 sont des fictions inspirées des questions des quinze doctorats. Les personnages, événements et applications décrits sont imaginaires. Le journal ne rapporte aucun résultat réel de ces projets.

- **Le kiosque** présente [les quinze unes](https://ugadavid.github.io/phd/#une-kiosque). Choisis un numéro, utilise la liste des villes et thématiques ou passe au précédent et au suivant avec les flèches du journal. **Surprends-moi !** propose un autre numéro au hasard.
- Clique sur le chat ou sur **Le titre refusé du chat** pour lire sa proposition écartée par la rédaction. Un deuxième clic la replie.
- **Retour en 2027** met le scénario en regard de la question, de la méthode et de l’objectif décrits dans la fiche de l’Atlas. Consulte par exemple [le dossier du DC7](https://ugadavid.github.io/phd/#une-DC7-sources). Depuis chaque fiche ou depuis la machine à voyager dans le temps, **La une de 2035** ouvre le numéro correspondant.
- **Copier la une** reprend le texte du reportage, la mention de fiction, la question de départ et le lien public. Si le presse-papiers est indisponible, le texte s’affiche pour une copie manuelle. **Imprimer** prépare le journal seul, sans les commandes ni le titre refusé. Pour tenir sur une page, choisir A4 portrait avec des marges de 1 cm.
- Tab parcourt les commandes, Entrée ou Espace les active. **Retour** retrouve la vue précédente. Le lien du numéro ou du dossier ne contient aucune réponse personnelle.


## La fabrique d’expériences · alpha-0.15.0.0

Dans **S’orienter → [La fabrique d’expériences](https://ugadavid.github.io/phd/#fabrique)**, pars du DC7 ou sélectionne un des 15 thèmes. **Créer une expérience** rejoint le thème concerné depuis la fiche, le débriefing du laboratoire ou un parcours individuel dans l’arbre. Les questions et les protocoles sont des variations pédagogiques inventées pour l’Atlas. Aucune valeur ne décrit une étude réelle.

1. **Protocole.** Choisis un public, un effectif total (12 à 120 personnes fictives), une activité témoin A ou une attente sans activité, une variante B, une répartition, un délai, un instrument et une hypothèse. Les groupes sont de même taille. Clique sur le chat pour lire son avis. **Surprends-moi !** change de thème. **Réglages initiaux** réinitialise le formulaire du thème en cours.
2. **Lancer la simulation** crée un nouveau tirage. Chaque personne reçoit une note avant et après sur 100. Le gain est la différence entre ces deux notes. L’écart compare le gain moyen de B à celui de A, avant arrondi. Sur le graphique, la position horizontale indique le gain individuel et le trait foncé marque la moyenne du groupe. La dispersion verticale sert à distinguer les points. Déplie les lignes pour retrouver les scores.
3. **La combine du chat** écarte visuellement le tiers des participants de B ayant le moins progressé et recalcule les moyennes. Compare le résultat biaisé au tirage complet. **Rétablir tout le monde** annule le tri. L’export CSV (UTF-8, séparateur point-virgule), le bilan, le carnet et l’interprétation conservent toujours les groupes complets.
4. **Interprétation.** Choisis une conclusion et confronte-la à ton hypothèse. La marge de 2 points est une convention de jeu. Aucun test de significativité n’est effectué. Les conseils dépendent de tes choix. **Ouvrir le capot de la simulation** présente les effets programmés, le bruit et les limites de l’exercice.
5. Pour comparer à réglages identiques, utilise **Nouveau tirage** ou **Refaire un tirage**. Pour isoler une modification, choisis **Modifier le protocole**, change par exemple le délai, puis **Même échantillon**. Ce bouton reprend les personnes et les variations aléatoires du dernier essai compatible (même thème, population et effectif). Changer la répartition peut changer les groupes. Une nouvelle hypothèse seule ne modifie aucun score.
6. **[Mes essais](https://ugadavid.github.io/phd/#fabrique-carnet)** donne accès aux 20 derniers tirages dans ce navigateur. **Résultats** retrouve le tirage choisi. **Reprendre** remet ses paramètres dans le formulaire. **Copier mon bilan** copie les réglages, les moyennes, ta lecture et les conseils. Si le presse-papiers est bloqué, le texte est proposé pour la copie manuelle.

Tab atteint les contrôles, les flèches changent une liste, Entrée ou Espace active un bouton. **Retour** retrouve les étapes de l’Atlas. Le lien public identifie le thème sans tes paramètres. Aucun résultat n’est envoyé automatiquement. Si le stockage échoue, un avertissement invite à garder une copie du bilan. **Effacer mes essais** supprime uniquement les réglages et les simulations de la fabrique après confirmation.


## L’arbre des connaissances · alpha-0.14.0.0

Dans **S’orienter → [L’arbre des connaissances](https://ugadavid.github.io/phd/#arbre)**, explore l’ensemble du verger ou choisis un doctorat. Depuis une fiche doctorale, **Mes connaissances** ouvre l’arbre correspondant. Les branches pâles ne font pas partie du parcours choisi.

1. Choisis les racines communes ou une des six branches. Les trois fondamentaux et les vingt-quatre autres gestes ont chacun un petit défi. Ouvre son titre, essaie de répondre, puis compare ton raisonnement à la piste proposée. Tu peux aussi retrouver les autres projets concernés. Au clavier, utilise Tab puis Entrée ou Espace.
2. Choisis **À découvrir**, **En cours** (une fleur) ou **Acquis** (un fruit). Un nouveau clic sur le même niveau l’annule. Une feuille sans réponse reste **À situer**. Le chat sur la balançoire a quelques conseils très personnels.
3. **Prochain défi** ouvre le premier geste restant. **Surprends-moi !** tire un défi parmi les gestes sans fruit ou dans toute la sélection si la récolte est complète.
4. Dans **[Mon parcours](https://ugadavid.github.io/phd/#arbre-parcours)**, les racines précèdent les branches. Dans chaque groupe, les exercices en cours passent en premier, suivis des pistes du profil à confirmer, des gestes à découvrir puis de ceux qui restent à situer. En cas d’égalité, priorité aux gestes partagés par le plus de projets, puis à l’ordre des feuilles. Les acquis restent révisables dans **Ma récolte**.
5. Ouvre un parcours, par exemple [celui du DC7](https://ugadavid.github.io/phd/#arbre-DC7-parcours), pour un défi final et des liens vers la simulation, l’enquête, la fiche et la bibliographie. Les liens ne contiennent aucun niveau personnel.

Les rapprochements entre gestes et projets s’appuient sur les méthodes des 15 fiches. Ce sont des propositions pédagogiques indépendantes. Les compteurs indiquent les acquis que tu déclares parmi les gestes retenus. Ils ne mesurent ni un niveau certifié ni une probabilité d’admission. Le questionnaire de l’onglet ou le bilan collé dans Mon ADN scientifique peut signaler des feuilles à confirmer selon les compétences et domaines indiqués. L’exemple fictif est ignoré. Aucune réponse du questionnaire ne valide automatiquement un acquis.

Les niveaux sont partagés entre les parcours et enregistrés dans le stockage local du navigateur pour cette adresse. Un avertissement signale un échec de sauvegarde. **Copier mon bilan** reprend les niveaux et les exercices de la sélection en cours, sans envoi automatique. Si la copie est bloquée, le texte est prêt à sélectionner. **Comment pousse mon arbre ? → Effacer mes niveaux** retire les choix de l’arbre pour les 15 doctorats après confirmation, en préservant les autres rubriques.


## Le détective scientifique · alpha-0.13.0.0

Dans **S’orienter → Le détective scientifique**, ouvre [l’affaire nº 001](https://ugadavid.github.io/phd/#detective-001) ou consulte [les 15 affaires](https://ugadavid.github.io/phd/#detective-archives). Depuis une fiche doctorale ou le débriefing du laboratoire, **Enquêter** mène à l’affaire du même thème. La numérotation des dossiers suit son propre ordre.

1. Lis la question de l’enquête, puis ouvre les trois pièces dans l’ordre de ton choix. Dans le carnet de la première affaire, déplie les trois paires de prises pour examiner les mots transcrits et les scores. Il n’y a pas d’audio à écouter.
2. **Retenir cette pièce** marque l’élément décisif. Tu peux modifier ce choix dans **Mon rapport**. Clique sur le chat ou sur son bouton pour obtenir trois indices progressifs, sans perte de points. **Retour** retrouve les pièces consultées.
3. Une fois les trois pièces ouvertes, sélectionne la preuve, le diagnostic et la vérification à effectuer. Chaque réponse attendue vaut un point. **Remettre mon rapport** classe l’affaire quel que soit le score et ouvre la correction commentée. La fiche du doctorat et sa simulation au laboratoire sont accessibles depuis le débriefing.
4. **Surprends-moi** privilégie les dossiers encore ouverts. **Copier mon bilan** reprend uniquement les affaires classées, les réponses, les indices utilisés sous forme de décompte et les explications. Si le presse-papiers est indisponible, sélectionne le texte proposé.

Les 15 scénarios, 45 pièces et 45 indices sont des créations pédagogiques. Les témoignages et résultats ne décrivent aucune étude réelle ni la conduite des équipes HODACE. Le score concerne uniquement l’exercice. Le chat utilise des répliques écrites à l’avance.

**Reprise et confidentialité.** Les pièces consultées, les indices et les choix sont conservés dans le stockage local du navigateur pour cette adresse. Le lien désigne le dossier sans partager les réponses. Si le stockage est bloqué, un avertissement signale que la progression reste en mémoire dans l’onglet. Dans le débriefing, **Rejouer cette affaire → Confirmer et rejouer** efface uniquement le dossier choisi. Aucun envoi automatique.


## Ma vie de doctorant · alpha-0.12.0.0

Dans **Explorer → Ma vie de doctorant**, découvre le quotidien dans les sept villes d’accueil des quinze doctorats. Les fiches et le volet **Ton fil de recherche** de la machine à voyager dans le temps ouvrent aussi le guide de la ville de rattachement.

- **[Ma journée](https://ugadavid.github.io/phd/#vie)** met en scène quatre moments imaginaires dans chaque ville. Choisis une heure pour changer le paysage, lire la scène et rejoindre une ressource locale. Clique sur le chat à la fenêtre pour connaître son avis. **Surprends-moi** change de ville et choisit un moment au hasard.
- **[Comparer](https://ugadavid.github.io/phd/#vie-barcelone-duo-forli-0)** met deux villes côte à côte. Change les deux listes pour comparer les langues et les doctorats, le logement, les déplacements sans voiture, l’accessibilité, une table végétarienne ou proposant des options végétales et une sortie culturelle. Les liens mènent aux établissements, aux opérateurs et aux lieux cités.
- **[Mon budget](https://ugadavid.github.io/phd/#vie-barcelone-budget-forli-0)** conserve un scénario par ville. Saisis les montants mensuels en euros. Un champ vide est inconnu. Saisis 0 si le poste est déjà compris ailleurs. Avec les cinq postes de dépenses, l’Atlas peut comparer les coûts. Ajoute les deux revenus nets pour comparer les restes mensuels, y compris les déficits.

**Utiliser les repères** renseigne le loyer et l’alimentation encore vides. Les valeurs sont des exemples universitaires, pas des offres de location. L’Atlas prend le milieu de la fourchette, applique 52/12 aux budgets hebdomadaires et arrondit à l’euro. À Venise, le scénario initial utilise le centre historique. À Cluj-Napoca, le loyer concerne un deux-pièces et le prix d’un repas en lei ne permet pas de déduire un panier mensuel. Pense à comparer des logements équivalents, à vérifier les charges et à convertir en euros les prix locaux.

Les sources sont accessibles depuis chaque rubrique. Les prix, les horaires et les conditions d’accès sont à reconfirmer. La [FAQ HODACE](https://www.hodace-msca-dn.eu/call-applications/faq-applicants) explique le financement. Les contributions MSCA ne préremplissent jamais le revenu net. Repères consultés le 29 décembre 2026.

**Confidentialité.** Les montants sont enregistrés dans le stockage de session de l’onglet, si disponible. **Effacer ce budget → Confirmer** retire les six montants d’une seule ville. Le bouton **Copier le lien** partage uniquement les deux villes, la vue et le moment de la journée. Les montants restent hors de l’adresse et de l’historique de navigation de l’Atlas.


## La machine à voyager dans le temps · alpha-0.11.0.0

Dans **Explorer → Machine à voyager dans le temps**, choisis l’un des [15 voyages de 36 mois](https://ugadavid.github.io/phd/#temps). Tu peux aussi partir d’une fiche avec **Mes 36 mois** ou de la carte européenne.

- **Lecture** fait défiler les mois à trois vitesses. La lecture se suspend quand tu quittes l’onglet. Pour te déplacer à ton rythme, clique sur un mois ou déplace le curseur avec les flèches, Début et Fin.
- **Prochain séjour** passe au début de la prochaine mobilité. **Surprends-moi** t’emmène en séjour dans un autre doctorat. Les raccourcis du **Carnet imaginaire** mènent de la formation à l’après-thèse.
- **Qui pourrais-tu croiser ?** conserve la date civile quand tu rejoins un autre projet dans la même ville. Essaie [DC7 à Grenoble en juillet 2029](https://ugadavid.github.io/phd/#temps-DC7-M23-9), passe à DC9 et observe le compteur passer de M23 à M21. **Retour** retrouve le voyage précédent.
- **Copier le lien** reprend uniquement le doctorat, le mois et l’hypothèse de départ. Le calcul se fait dans le navigateur. Les PDF locaux, les annotations et les réponses aux questionnaires restent privés.

### Comment lire les deux calendriers

L’[appel et les fiches HODACE](https://www.hodace-msca-dn.eu/call-applications) indiquent 36 mois de financement. L’Atlas projette les séjours des fiches en prenant M1 comme premier mois de contrat. Le choix de septembre ou novembre 2027 s’applique à tous les départs incertains. Pour DC3, DC9 et DC14, la page 5 fixe le début au 1er novembre 2027 et la fin au 31 octobre 2030. La soutenance peut avoir lieu après M36.

Le [programme de formation](https://www.hodace-msca-dn.eu/hodace-doctoral-network/hodace-doctoral-training-programme) suit son propre calendrier de 48 mois, identifié par R dans **Les rendez-vous du réseau**. Les deux origines temporelles sont distinctes.

Une ville de rattachement ou une période de mobilité ne garantit aucune rencontre. Les scènes du carnet, les essais, les soumissions et les paysages sont imaginés. Trois incertitudes sont signalées sur place. Pour DC5, les trois mois à AIBACOM sans dates restent hors frise. Pour DC11, M35 conserve les deux lieux mentionnés. Pour DC12, le campus de Forlì reste à confirmer. Sources de cette rubrique consultées le 29 décembre 2026.

## Le seizième doctorat · alpha-0.10.0.0

[Composer un projet personnel](https://ugadavid.github.io/phd/#seizieme) depuis **S’orienter → Le seizième doctorat** ou depuis le portrait personnel de **Mon ADN scientifique**. Cette expérience indépendante est fictive et hors appel. Le réseau HODACE propose toujours quinze doctorats.

1. **Composer** — essaie le brouillon A, qui combine la prononciation (DC7), l’anglais avec des adultes sourds ou malentendants (DC11) et le corpus multimodal (DC9). Les listes proposent les quinze sources pour chacun des trois choix. Le sujet fournit une hypothèse, un protocole et un critère. Le public et la méthode apportent des adaptations, une piste de croisement et des questions de faisabilité. Certaines combinaisons nécessitent de revoir la tâche, la langue ou l’équipement.
2. **Personnaliser** — précise ton idée, ce que tu souhaites réaliser toi-même et ton parcours. Tu peux remplacer le titre, la question, l’hypothèse, le protocole et le critère. Les formulations personnelles restent prioritaires quand tu changes de source. Vide le champ pour rétablir la suggestion. Les textes proposés sont rédigés à l’avance et assemblés localement.
3. **Vérifier** — ouvre les fiches d’origine et les notices du catalogue dans l’aperçu. Jusqu’à trois titres par source sont proposés parmi les références identifiées, en privilégiant les lectures sélectionnées, les DOI puis les années récentes. Une simple mention probable est exclue. Les références communes sont dédoublonnées. Si un projet n’a aucun titre exploitable, l’atelier l’indique. Les lectures ne valident pas à elles seules la nouvelle hypothèse. Décoche une référence pour l’écarter du texte.
4. **Relire et copier** — vérifie le texte complet, y compris les éléments personnels, avant de le copier ou de télécharger le même contenu au format Markdown. En cas de refus du presse-papiers, utilise la sélection proposée et Ctrl+C ou ⌘C.

### Partir de mon ADN

Le bouton prévisualise un trio, à appliquer au brouillon choisi. L’éventuel bilan collé dans Mon ADN remplace l’orientation en cours pour cette proposition. L’exemple fictif et les scènes à l’aveugle avant révélation sont exclus. L’ajout des acquis au parcours nécessite de cocher la case correspondante.

Pour chaque choix, la règle exploratoire part du score d’orientation disponible (sinon zéro). Elle ajoute jusqu’à 40 points pour l’affinité avec l’axe actif correspondant, 20 pour « Je signe ! » ou −25 pour « Peu pour moi », 10 pour une première place dans le bilan à l’aveugle et 5 par lecture identifiée, dans la limite de 10. Les sources sont retenues dans l’ordre sujet, public et méthode, avec priorité à une fiche distincte ayant un total positif. Les ex æquo suivent l’ordre du classement d’orientation. Ces points servent seulement à proposer une combinaison. Ils ne mesurent ni sa validité scientifique ni les chances de recrutement. « Surprends-moi » pioche parmi quinze exemples et ne modifie aucun questionnaire.

### Brouillons et confidentialité

Les trois brouillons A, B et C sont indépendants. L’atelier enregistre chaque modification dans le stockage local du navigateur et vérifie la relecture. Le bouton × rétablit l’exemple du brouillon choisi après confirmation. Retour et Suivant parcourent les étapes et les brouillons sans annuler les modifications. Au clavier, utilise Tab puis les flèches dans les listes. La pause arrête la montgolfière. Les préférences de réduction des animations sont respectées.

Les textes personnels restent dans ce profil de navigateur et peuvent être lus par toute personne qui y a accès. Aucun envoi automatique ni insertion dans l’adresse. Le lien ouvre l’atelier sans transmettre le contenu du projet. Si le stockage est bloqué ou avant d’effacer les données du site, conserve une copie du texte. Un fichier Markdown est une copie de lecture, sans réimport automatique.

## La constellation humaine · alpha-0.9.0.0

[Rencontrer les équipes](https://ugadavid.github.io/phd/#constellation) depuis **Explorer → Constellation humaine** ou avec le bouton **Équipe** d’une fiche. L’entrée générale commence par DC7 à Barcelone.

- Choisis un doctorat. Les étoiles indiquent la direction (or), la codirection (bleu) et l’accueil en séjour (turquoise). Le centre ouvre la fiche du projet. Tab puis Entrée permettent de parcourir les personnes au clavier.
- Sélectionne un nom pour découvrir son rôle, le travail prévu, une question à lui poser et, lorsqu’une page a pu être identifiée, un lien institutionnel. Les questions sont des suggestions de l’Atlas. Les liens externes renvoient à un profil, une équipe ou un projet.
- Essaie [Alice Henderson dans DC7](https://ugadavid.github.io/phd/#constellation-DC7-18), puis suis-la vers DC11. Retour retrouve la rencontre précédente. Rencontre surprise choisit une autre personne. La pause arrête la montgolfière. La réduction des animations du système est respectée.
- L’annuaire accepte les accents facultatifs et combine rôle, établissement, nom, thème, code DC et ville. La recherche reste dans la mémoire de l’onglet. L’adresse de la rencontre contient uniquement les identifiants publics du doctorat et de la personne.

### Sources et méthode

Les 15 fiches de [l’appel HODACE](https://www.hodace-msca-dn.eu/call-applications) ont été relues le 29 décembre 2026. Les rubriques de supervision et de mobilité (première page et suite des séjours) donnent 60 rôles pour 45 personnes. Une même étoile représente les deux rôles de Cristiana Cervini dans DC12. Les variantes Andrei C. Miu (DC4) et Andrei Miu (DC12) sont rapprochées à Babeș-Bolyai. Le réseau décrit l’encadrement annoncé, sans identifier les candidats ni anticiper le recrutement.

Les passerelles humaines suivent une personne nommée dans plusieurs fiches. Les affinités scientifiques proposent jusqu’à trois autres équipes en comptant les thèmes et méthodes qu’elles partagent avec le projet dans la galaxie. Une proximité thématique ne prouve aucune collaboration. Les références à vérifier utilisent la correspondance exacte de signatures abrégées du catalogue, avec un risque d’homonymie. Le bouton PDF utilise le lecteur local existant. Les filtres et la navigation dans cette vue ne nécessitent ni PDF ni réponses d’orientation.

## Mon ADN scientifique · alpha-0.8.0.0

[Ouvrir le portrait](https://ugadavid.github.io/phd/#adn) depuis **S’orienter → Mon ADN scientifique**. Des raccourcis figurent aussi dans les résultats du questionnaire, le bilan du jeu et le carnet du laboratoire.

- Choisis un segment numéroté de l’hélice ou son bouton. **Envies** et **Parcours** reprennent les choix du questionnaire. **À l’aveugle** respecte le secret des quatre sujets jusqu’au bilan du jeu dans cet onglet. **Lectures** compte une référence sélectionnée au plus une fois par projet et exclut les associations incertaines. **Labo** retient les avis explicites des manips terminées. Une absence d’avis reste indéterminée.
- **Voir un exemple** ouvre un portrait fictif à part, sans modifier tes réponses. **Coller un bilan** accepte un bilan complet du questionnaire avec compétences, domaines, pondérations et 15 scores compatibles. Les scores et les rangs sont recalculés pour vérification. Seuls les choix scientifiques, le parcours et les poids alimentent temporairement la partie orientation. Le retrait ou le rechargement rétablit le questionnaire courant.
- **Ce que tu ignores encore de toi** donne des pistes à vérifier. Le fil conducteur recherche une notion ou une méthode commune aux projets qui ressortent du questionnaire (jusqu’à trois ex æquo en tête), du jeu (sauf égalité générale), des avis « Je signe ! » ou des références sélectionnées. Il privilégie le plus grand nombre de projets reliés, puis la notion ou méthode la moins répandue. Les pages indiquées renvoient à l’index de la galaxie.
- Lorsqu’au moins deux groupes d’envies sont renseignés et que les envies contribuent au score, la simulation fait varier un seul poids à la fois, jusqu’à 5 ou jusqu’à 1 s’il vaut déjà 5. Chaque essai repart des pondérations initiales. Le tableau des quinze projets conserve le classement du questionnaire. Ouvre une ligne pour examiner les indices et rejoindre la fiche.
- Les cartes proposent des rapprochements descriptifs. Un écart de 20 points entre envies et acquis, avec le plus élevé à 50 % ou plus, peut faire apparaître une piste. Une manip appréciée au-delà du cinquième rang ou peu appréciée parmi les trois premiers rangs (hors égalités de cinq projets ou plus) peut en faire apparaître une autre. Ces seuils sont des choix éditoriaux. Le portrait ne mesure ni les chances d’admission ni l’aptitude à la recherche.
- **Copier mon bilan** copie les quinze fiches résumées, les réglages, les rapprochements et les simulations. Une prévisualisation est disponible en bas du portrait. En cas de refus du presse-papiers, utilise la sélection manuelle. Le calcul se fait localement, sans nouvel enregistrement des réponses ni lecture des notes ou des PDF. Les règles de sauvegarde propres à chaque module restent inchangées.

Tab et Entrée permettent de tout parcourir. Pause arrête l’animation. Les préférences système de réduction des animations sont respectées au démarrage. La forme de la double hélice est une illustration et ne représente aucune mesure biologique.

## Le doctorat à l’aveugle · alpha-0.4.1.0

[Ouvrir le livre dont tu es le chercheur](https://ugadavid.github.io/phd/#aveugle). Cinq chapitres suivent trois années fictives au laboratoire. Les vingt scènes permettent de comparer quatre projets. Les exemples et le lexique s’ouvrent sans voter. Choisir une ou deux activités par scène répartit un point entre elles. « Sans préférence » et « J’ai du mal à me projeter » restent hors score et sont distingués dans le bilan. Les résultats décrivent les préférences exprimées, sans prédiction d’admission.

La reprise utilise le stockage de session de l’onglet. Les réponses à la première édition restent consultables en lecture seule au début et à la fin si elles sont encore présentes dans cet onglet. Le nouveau parcours démarre à zéro. Le bouton « Copier mon bilan » copie les résultats dans le presse-papiers à la demande, sans envoi automatique.

## Découverte · alpha-0.5.1.0

[Lancer « La vie secrète de la parole »](https://ugadavid.github.io/phd/#decouverte). La visite de six minutes à vitesse normale parcourt 22 scènes illustrées en SVG, dont les quinze projets. Les lieux et les mobilités proviennent des données de la carte. Les rapprochements scientifiques reprennent ceux de la galaxie. Les illustrations sont schématiques.

- L’ambiance [Atlas](https://ugadavid.github.io/phd/?ambiance=atlas#decouverte) reprend le paysage de l’accueil et son téléphérique. [Planétarium](https://ugadavid.github.io/phd/?ambiance=planetarium#decouverte) ouvre la visite sous les étoiles.
- Les deux boutons en haut de la visite ou la touche T changent l’ambiance sans relancer la scène ni la narration. Le navigateur mémorise le dernier choix manuel. Atlas est proposé au premier lancement. Un lien avec ambiance impose le décor à l’ouverture sans modifier la préférence enregistrée.
- Espace lance ou suspend la lecture. Les flèches changent de scène. S ouvre le sommaire, F le plein écran et M la narration française facultative, si le navigateur dispose d’une voix locale. Une narration longue peut prolonger la scène.
- Cliquer sur une ville, une équipe ou une notion met le récit en pause. « Reprendre » le poursuit au même instant. Depuis une fiche complète, utiliser Retour puis Lecture.
- Le lecteur respecte la préférence de réduction des animations et démarre alors en pause. La barre de lecture permet de se déplacer dans les six minutes. Chaque étape dispose de son lien, par exemple [la carte des universités](https://ugadavid.github.io/phd/#decouverte-2).
- La visite utilise les contenus publics intégrés à l’Atlas. Elle n’utilise ni les réponses personnelles ni les PDF importés.

## Les chemins de la connaissance · alpha-0.6.0.0

Dans [Chemins](https://ugadavid.github.io/phd/#chemins), relie deux entrées parmi les 22 notions et les 13 méthodes de la galaxie. Les sélecteurs mettent le paysage à jour dès que tu changes de choix. Le bouton central inverse le sens de marche et conserve l’étape. Depuis la galaxie, le bouton Chemins reprend la notion ou la méthode sélectionnée et le croisement éventuel.

- Commence par [le bégaiement et l’intelligence artificielle](https://ugadavid.github.io/phd/#chemins-17-0-0-2). Compare la fluidité et l’analyse acoustique, ou choisis [le détour par Antonio Romano et une citation](https://ugadavid.github.io/phd/#chemins-17-0-3-4).
- Clique sur une étape ou utilise Tab et Entrée. Les flèches sous le paysage parcourent les étapes. « Rejouer » redessine le sentier et disparaît si la réduction des animations est active.
- Ouvre une synthèse, la galaxie, une notice ou un renvoi paginé. La lecture du passage nécessite la fiche PDF locale. Retour retrouve le même trajet. « Copier le lien » donne une adresse publique sans les PDF ni les annotations. Si le presse-papiers est indisponible, sélectionne le lien proposé.
- « Surprends-moi » parcourt une série de 17 questions en ordre aléatoire, sans répétition avant épuisement. Un rechargement relance la série.

### Méthode et limites

Le calcul s’effectue dans le navigateur. Les chemins traversent un à trois projets distincts. Deux fiches peuvent partager une notion, une méthode ou un membre de l’encadrement. Une autre passerelle est une citation vérifiée entre deux publications identifiées dans des fiches différentes. Une identification incertaine ne suffit pas pour construire cette passerelle. Les notices précisent le sens de citation indépendamment du sens de marche.

La sélection présente jusqu’à quatre itinéraires. Les questions préparées disposent d’un chemin de départ. Le calcul favorise ensuite les chemins courts et les types de liens variés. Le tracé est schématique. Les rapprochements et les questions de lecture ne constituent ni des résultats scientifiques ni des preuves de collaboration.

Les liens utilisent la forme `#chemins-départ-arrivée-itinéraire-étape`, avec des indices à partir de zéro. Conserver l’ordre des entrées de la galaxie et des itinéraires pour maintenir les liens partagés. Avec le catalogue de cette version, les 595 paires distinctes sont reliées.

## Le laboratoire virtuel · alpha-0.7.0.0

[Entrer dans le labo](https://ugadavid.github.io/phd/#labo). Les quinze ateliers constituent des simulations pédagogiques originales inspirées des méthodes des fiches. Les dialogues, signaux, scènes et jeux de données sont fictifs. L’Atlas ne recueille aucune mesure clinique et ne prédit pas les chances d’admission.

1. Choisir un atelier, utiliser « Surprends-moi » ou ouvrir « Essayer au labo » depuis une fiche. Les manips qui restent à terminer sont proposées en priorité par le tirage.
2. Effectuer la manip. La zone « Mes observations » indique ce qui reste à faire. Tab parcourt les commandes, les flèches règlent les curseurs. Les étapes déjà atteintes restent accessibles.
3. Passer à l’analyse, choisir une décision de méthode et lire le débrief. La fiche de synthèse, le renvoi au PDF local et la bibliographie permettent de comparer la simulation au vrai sujet.
4. Donner éventuellement son avis. [Mon carnet](https://ugadavid.github.io/phd/#labo-carnet) regroupe les manips terminées par envie de poursuivre. « Copier mon bilan » copie les observations, les choix et les avis à la demande. Si le presse-papiers est indisponible, une zone de copie manuelle apparaît.

### Démonstrations

- [DC5 · Le silence entre les sons](https://ugadavid.github.io/phd/#labo-DC5). Changer le seuil de détection sur la même enveloppe synthétique. À 200 ms, trois pauses totalisent 950 ms. À 400 ms, une seule pause de 410 ms subsiste.
- [DC6 · Les faux amis du café](https://ugadavid.github.io/phd/#labo-DC6). Choisir le sens de trois mots italiens en espagnol, avec ou sans phrase. La distance calculée porte sur les graphies.
- [DC7 · Deux voyelles, deux histoires](https://ugadavid.github.io/phd/#labo-DC7). Sur demande, le navigateur utilise une voix anglaise locale via Web Speech. Chaque mot dispose aussi d’une transcription phonétique.
- [DC14 · Les yeux et le stylo](https://ugadavid.github.io/phd/#labo-DC14). Déplacer le curseur ou lancer la scène de cinq secondes. Marquer l’instant où la note change pendant une fixation simulée.

Le labo fonctionne dans le navigateur sans accès au micro ou à la caméra. Le stockage local conserve les essais et les avis sur cet appareil dans ce profil de navigateur. En cas d’indisponibilité, un avertissement signale que le travail reste dans la page en cours. Modifier une manip rouvre son analyse et conserve l’avis. « Recommencer » au débrief remplace l’essai et son avis après confirmation. Les liens publics vers les ateliers ne contiennent aucune réponse. La lecture des passages sources requiert les PDF locaux.
