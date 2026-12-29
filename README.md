# HODACE · Atlas doctoral 2027

Guide indépendant en français des 15 projets doctoraux du réseau européen HODACE. Les fiches aident à comparer les questions de recherche, les méthodes, les équipes, les mobilités et les conditions d’admission.

- [Appel officiel et quinze PDF](https://www.hodace-msca-dn.eu/call-applications)
- [Formulaire de candidature](https://www.hodace-msca-dn.eu/call-applications/hodace-doctoral-network-application-form)

Les conditions en vigueur sont celles des établissements et de l’appel officiel. Les sources ont été consultées le 28 décembre 2026.

## Utilisation

Le site statique tient dans `index.html`. Il se consulte avec GitHub Pages (branche `main`, dossier racine) ou directement dans un navigateur. La recherche locale interroge les fiches françaises et le vocabulaire indexé par page des documents anglais. Les documents originaux restent hébergés par HODACE. Les favoris sont propres à chaque navigateur et à chaque adresse du site. Aucun service d’analyse d’audience n’est intégré.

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
