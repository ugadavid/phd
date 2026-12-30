# Décisions et précautions de reprise

Ce relevé rassemble les règles portées par le guide, les choix visibles dans le code et les observations de reprise du 30 décembre 2026. Les décisions ultérieures doivent indiquer la date, le problème, le choix, son effet et le contrôle permettant de le vérifier.

## 1. Le service rendu

L’Atlas est un guide indépendant en français des quinze doctorats HODACE. Il rapproche des fiches, donne accès aux sources et permet d’expérimenter. Les dates, conditions et exigences doivent être revérifiées dans l’appel et auprès des établissements. Ne pas actualiser une date de consultation sans relecture des sources. Séparer faits documentés, synthèses, scénarios pédagogiques et fictions. Le classement d’orientation ne prédit pas l’admission.

**Contrôle** · Sur une fiche, retrouver les sources et les critères. Sur Reviewer 2, vérifier que les manuscrits et verdicts sont décrits comme fictifs. Respecter le secret du jeu à l’aveugle jusqu’au bilan, y compris dans les raccourcis et les portraits.

## 2. Les documents et les choix restent chez le visiteur

Le site public propose des synthèses et un index. Orienter vers la [page de l’appel](https://www.hodace-msca-dn.eu/call-applications). Ne pas republier les PDF, leur traduction ou leurs textes intégraux. Ne pas ajouter de consultation distante automatique des originaux. Les liens source présents dans les données ne constituent pas une autorisation de diffusion.

L’utilisateur choisit ses fichiers, la conservation locale disponible et les copies ou exports qu’il souhaite effectuer. Un lien partagé ne doit jamais contenir ses réponses, ses notes, ses budgets ou ses extraits. Ne pas publier de sauvegarde de profil, d’export, de capture personnelle ou de clé privée. Les simulations se testent avec des données fictives. Les choix de mémorisation varient selon l’outil.

**Contrôle** · Une copie propre doit fonctionner sans bibliothèque importée et sans profil. Quitter une vue, utiliser Retour, puis recharger. Distinguer une session, une conservation demandée et une copie déclenchée par le visiteur.

## 3. Continuité de la navigation et du dessin

Les lecteurs doivent pouvoir revenir à l’étape précédente après plusieurs actions. Les URL, fiches, liens croisés et l’historique font partie de l’expérience. Respecter les décors Atlas et Planétarium, les illustrations originales, la montgolfière, le téléphérique et les interventions du Pr. Miaou. Le trait d’humour ne doit pas masquer les précautions scientifiques. Les commandes de pause et les préférences de réduction des animations restent effectives.

**Contrôle** · Ouvrir un module depuis une fiche, changer de point de vue et remonter le parcours. Comparer les rendus grand et petit écran, ainsi que l’usage sans animation.

## 4. Fréquentation

Conserver un seul pixel « Y a quelqu’un ? » en fin de document avec sa clé fixe d’Atlas, `hidden`, `alt=""` et `referrerpolicy="no-referrer"`. Aucun cookie ni identifiant de visiteur ajouté par l’intégration. Ni les clics, ni les changements de fragment, ni la reconstruction du menu ne doivent relancer la requête. Le site reste utilisable si elle échoue. Le chargement initial transmet au serveur les informations habituelles de connexion.

**Contrôle** · Bloquer la requête pendant les tests et compter les tentatives. Une par chargement complet, aucune supplémentaire pendant le parcours. Vérifier le détail dans [TESTS.md](TESTS.md).

## 5. Continuité du projet

Le code et la documentation publique de maintenance vivent ensemble dans Git. Une personne doit pouvoir repartir de la branche publiée, sans le fil d’origine ni les fichiers d’un poste particulier. Le code distribué tient actuellement dans un HTML. Les sources séparées et l’assemblage reproductible sont décrits ci-dessous. Les anciens jalons du guide et les tests utiles doivent rester identifiables.

**Contrôle** · Reprendre depuis une copie vierge en suivant [REPRISE.md](REPRISE.md). Une évolution de présentation ne doit jamais provoquer l’effacement d’un profil.

## 6. Sources et clôture des missions · 30 décembre 2026

Le fichier autonome de plus de deux millions d’octets compliquait les modifications ciblées. Les [sources](_src/) suivent maintenant les domaines de l’Atlas. L’assembleur local produit le même HTML pour la racine de Pages et la lecture hors ligne. La vérification compare les octets et les essais sur un fichier seul couvrent Reviewer 2. Un découpage plus fin des autres modules pourra accompagner leurs évolutions.

Pour éviter de répéter les demandes d’accord, le GO d’une mission Atlas autorise sa mise en ligne après essais réussis. Dans tous les cas, conserver les livrables par commit et push, y compris un rapport négatif. En cas d’échec, isoler le travail sur une branche séparée. Les critères précis figurent dans [AGENTS.md](AGENTS.md). Vérifier le commit et, lorsqu’il y a publication, le déploiement et le résultat en ligne.

## Régie locale · ATL-005

Le fichier autonome conserve la présentation intégrale par défaut. On modifie les entrées du menu et les passerelles dans son propre navigateur. Les prérequis fermés suspendent leurs dépendants. Les choix de réutilisation par le portrait ADN sont indépendants de la disponibilité des écrans. La régie reste joignable par l’aide et `#coulisses`. Ni mot de passe ni droit de publication dans la page. Pour présenter sans ses données, utiliser le lien de visite d’ATL-006.

**Contrôle** · Tester le DC9 en mode discret puis désactivé et vérifier le rétablissement de la lettre de Reviewer 2. Voir [ATL-005](missions/ATL-005.md).

## Profils et partage · ATL-006

Le lien de visite prime sur tout menu. Depuis ATL-010, le réglage local détermine le démarrage du fichier autonome et le JSON celui du site ordinaire. Un paramètre inconnu, répété ou invalide ouvre une visite intégrale avec avertissement. Les visiteurs peuvent ajuster temporairement leur menu. Le lien expose seulement les accès et le départ. Le JSON contient aussi le nom. Les modèles publics évoluent par commit, les profils nommés restent locaux. Pour une sélection personnalisée, un futur module absent est initialement désactivé. Voir [ATL-006](missions/ATL-006.md). Les profils ne modifient pas les réglages des autres visiteurs.

## Prévisualisation et dépendances · ATL-007

La fenêtre exécute la présentation vierge dans un cadre isolé. Le compteur, les profils nommés, les fichiers et les données de travail restent en dehors. Les deux tailles testent la mise en page. Les essais ne créent aucune étape dans l’historique principal. Ne jamais valider automatiquement un profil ou un menu depuis cette fenêtre. Un complément facultatif indisponible ne doit pas suspendre le module. Une coupure conserve le réglage des dépendants sauf désactivation explicitement demandée. Voir [ATL-007](missions/ATL-007.md).

## Visite universitaire · ATL-008

L’invitation guidée reste distincte du partage libre et des profils modifiés. Elle ouvre le modèle universitaire temporaire en sept étapes, hors menu, avec une sortie explicite vers une nouvelle visite intégrale. Elle ne contient ni brouillon ni sélection, et n’envoie rien automatiquement. Aucun son ne démarre pendant le parcours. La durée est indicative. Les mobilités sont prévisionnelles, la référence commune reste hypothétique et les courbes sont simulées.

## Recette générale · ATL-009

Les résultats publiés décrivent une version identifiée. Rejouer les tests depuis une copie neuve avec la référence graphique validée et des données fictives. Publier uniquement la synthèse vérifiée. Le bulletin est une page indépendante, accessible via F1. Un succès sur un geste ne garantit pas les autres gestes de la destination. Le jeu SQL du chat est séparé des mesures de recette.

## Vitrine publique · ATL-010

Le menu publié est le fichier [atlas-public.json](atlas-public.json) à la racine. Départ avec les sept entrées universitaires. Le bouton des Coulisses produit une sélection explicite du brouillon, une page de départ vide et un nom neutre. Seule la mise à jour du fichier dans Git suivie du déploiement change le site. Une révision antérieure du fichier permet le retour.

Sur le Web, après une invitation explicite ou la visite guidée, qui gardent leur fonctionnement propre, la priorité revient au JSON publié. Si sa lecture échoue, utiliser le modèle universitaire embarqué. Au rechargement, les réglages de menu locaux ne remplacent pas la configuration publique. Les préférences ADN restent privées. Le fichier autonome conserve ses réglages et son fonctionnement sans serveur.

Le [lien intégral](https://ugadavid.github.io/phd/?profil=integral) ouvre toujours une visite vierge avec les 33 entrées. L’adresse longue est une commodité de présentation. Aucun contrôle d’accès privé n’est introduit. L’option OVH reste reportée.
