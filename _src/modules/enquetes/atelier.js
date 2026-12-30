// Études fictives. Les DC identifient seulement la thématique et les passerelles.
// Les solutions sont en tête dans les données, puis réparties entre les choix à l’écran.
const iqCases=[
[7,'Les apprenants qui progressaient trop vite',
'« Notre IA améliore la prononciation de 47 % en trois semaines. » Le communiqué part à midi. Sur ton bureau, six prises de voix et un café encore chaud. Qui a corrigé ces tests ?',
'Le graphique du communiqué',[['Avant',50],['Après',73.5]],
'Note moyenne sur 100 pour les trois mêmes personnes. Le communiqué parle de gain relatif. Aucune séance sans IA ne sert de comparaison.',
'Six prises · extraits transcrits',
'A01 → A02  ·  « ship » puis « ship »  ·  45 → 68,5\nB01 → B02  ·  « seat » puis « seat »  ·  50 → 73,5\nC01 → C02  ·  « live » puis « live »  ·  55 → 78,5\nLes numéros impairs désignent le premier jour. Les transcriptions indiquent les mots lus, pas la qualité de leur prononciation.',
'La technicienne du studio',
'J’ai envoyé les fichiers 01 à Léon et les 02 à Nora. Chacun a travaillé seul. Aucun fichier commun pour harmoniser leurs barèmes. Nora avait aussi le dossier nommé « après entraînement ».',
2,'Quelle pièce permet de savoir qui a noté chaque série de prises ?',
['Le changement de correcteur se confond avec le passage du temps.','Les 47 % viennent d’une erreur dans le calcul du gain relatif.','Les deux jurés ont nécessairement entendu des mots différents.'],
['Faire renoter les six prises mélangées par les deux juges, sans les dates.','Anonymiser les noms tout en gardant un juge différent pour chaque date.','Doubler le nombre de prises dans les lots actuels de chaque juge.'],
'Effet de juge','Léon a corrigé tout l’avant, Nora tout l’après. Le calcul est juste. On gagne 23,5 points sur une base de 50, soit 47 %. Impossible de séparer la sévérité des juges du progrès réel. Même après une relecture à l’aveugle, il faudrait une comparaison sans IA pour lui attribuer le gain.',
['Si je me pèse sur deux balances différentes, suis-je certain d’avoir maigri ?','Retrouve les étiquettes 01 et 02. À qui chaque lot a-t-il été confié ?','Cherche une prise évaluée par les deux personnes. Sans prise commune, comment comparer leur sévérité ?']],
[9,'Les interlocuteurs disparus',
'La rédaction annonce que le dialogue avec un robot réjouit toute la promotion. Dans le couloir, la boîte à suggestions déborde pourtant de petits papiers froissés.',
'Le registre de la promotion',[['Inscrits',60],['Questionnaires rendus',24],['Avis favorables',22]],
'Une seule réponse possible par personne. Les 22 avis favorables figurent parmi les 24 réponses reçues.',
'Le formulaire de sortie','Dernier écran de la dixième conversation.\n« Souhaitez-vous réutiliser cet outil ? »\nLa réponse est facultative. Aucun formulaire de rattrapage.',
'Un participant','J’ai arrêté au troisième dialogue parce que je manquais de temps. J’ignore pourquoi les autres ont arrêté. Je n’ai jamais vu de questionnaire.',
0,'Quelle pièce donne les trois effectifs nécessaires pour vérifier le pourcentage ?',
['Les répondants peuvent différer des personnes restées silencieuses.','Une majorité des inscrits a explicitement rejeté le robot.','La dixième conversation rend nécessairement les gens plus enthousiastes.'],
['Solliciter aussi les sortants et documenter les réponses manquantes.','Demander une deuxième fois leur avis aux 24 répondants.','Compter chaque absence de réponse comme un avis défavorable.'],
'Biais de non-réponse','22 sur 24, soit environ 92 % des répondants, ont dit oui. Parmi les 60 inscrits, seuls 22 oui sont attestés. Avec 36 avis inconnus, même le sens de la majorité reste indéterminé.',
['Je ne sonde jamais uniquement ceux qui reviennent à ma gamelle.','Combien de personnes ont eu l’occasion de répondre ?','Calcule 22 sur 24 puis 22 sur 60. Que sais-tu des 36 autres ?']],
[8,'L’écho trop familier',
'Une voix de synthèse qui ressemble à la tienne ferait mieux prononcer n’importe quelle phrase. Le premier essai est spectaculaire. Une enveloppe porte deux fois la même référence.',
'Le test final',[['Voix personnalisée',88],['Voix standard',65]],
'Pourcentage de mots jugés intelligibles. Deux groupes tirés au sort, même durée et même épreuve finale.',
'Les listes du studio','Entraînement personnalisé · liste Iris, phrases 01 à 20.\nEntraînement standard · liste Saule, phrases 01 à 20.\nTest commun · liste Iris, phrases 01 à 20.\nAucun doublon entre Iris et Saule.',
'La responsable des écoutes','Nous avons mélangé les fichiers et supprimé les noms des groupes. Nous étions trois à évaluer chaque phrase sans savoir quelle voix avait servi de modèle.',
1,'Quelle pièce permet de retrouver les phrases déjà répétées ?',
['Un seul groupe a déjà travaillé les phrases du test.','Les juges ont reconnu les étiquettes des groupes.','Le groupe standard a reçu moins de minutes de pratique.'],
['Donner le même corpus de travail et réserver des phrases inédites aux deux groupes.','Faire réécouter la liste Iris plus souvent au groupe personnalisé.','Confier les mêmes phrases du test à davantage de juges aveugles.'],
'Familiarité avec les items','La voix change en même temps que la familiarité des phrases. Le score peut refléter la répétition du matériel. Un test inédit commun permet de vérifier le transfert à de nouvelles phrases.',
['J’ai déjà vu cette enveloppe. Ou sa sœur jumelle.','Suis le nom de la liste à chaque étape.','Qui a répété Iris avant de passer le test sur Iris ?']],
[11,'La séance sans sous-titres',
'Un nouveau cours d’anglais l’emporte chez des adultes sourds ou malentendants. Le rapport attribue tout le bénéfice aux exercices de vocabulaire. Une opératrice demande à être entendue.',
'Les résultats du test',[['Cours A',84],['Cours B',61]],
'Score moyen sur 100 à un même test écrit. Les groupes sont tirés au sort. Le cours A utilise les nouveaux exercices, le B les anciens.',
'Le bon de réservation','Deux salles identiques, écrans vérifiés.\nConsignes prévues en vidéo sous-titrée dans les deux salles.\nDurée prévue et réalisée · 45 minutes.',
'L’opératrice de projection','Les sous-titres ont disparu pendant les consignes dans la salle B. J’ai signalé la panne après la séance. Dans la salle A, ils ont fonctionné jusqu’au bout.',
2,'Quelle pièce décrit les conditions réellement vécues pendant les consignes ?',
['L’accès aux consignes diffère aussi entre les deux cours.','Le test écrit mesure directement la compréhension des vidéos.','Les deux groupes ont bénéficié des mêmes conditions de diffusion.'],
['Garantir un accès équivalent aux consignes et le vérifier avec les participants.','Retirer les sous-titres aux deux cours pour uniformiser les conditions.','Allonger seulement les exercices du cours qui a le moins réussi.'],
'Accessibilité et variable confondue','Le matériel prévu et le matériel accessible ont divergé. L’écart ne permet pas d’isoler l’effet des exercices. Il faut rétablir les aménagements nécessaires, en contrôler le fonctionnement et documenter tout incident.',
['Un bon de réservation ne prouve pas qu’un écran a fonctionné.','Compare ce qui était prévu avec ce qui a été diffusé.','Quel groupe a perdu un moyen d’accéder aux consignes ?']],
[6,'Les cousins trop faciles',
'Une équipe annonce qu’on comprend spontanément neuf mots sur dix dans une langue romane inconnue. Le dictionnaire retrouvé sur la table est hérissé de signets.',
'Le palmarès',[['Mots présentés',40],['Sens trouvés',36]],
'Une personne testée, quarante réponses. La manchette généralise le résultat à tout le vocabulaire pour cette personne.',
'Le carnet de sélection','Liste initiale · 400 mots fréquents.\nConserver les mots dont la forme et le sens ressemblent le plus au français.\nÉcarter faux amis et mots opaques. Garder les 40 premiers.',
'La personne testée','Je n’avais jamais étudié cette langue. Pour plusieurs mots, j’ai seulement changé la dernière lettre et tenté ma chance.',
1,'Quelle pièce décrit la règle de constitution du test ?',
['Le test privilégie les ressemblances et sous-représente les autres mots.','Le rapport confond le nombre de réponses et le nombre de mots.','Le témoignage établit un apprentissage antérieur de la langue.'],
['Échantillonner aussi les faux amis et mots opaques, puis distinguer les catégories.','Ajouter quarante autres mots choisis par la même règle de ressemblance.','Représenter les mêmes quarante mots dans un ordre aléatoire.'],
'Biais de sélection des mots','36 sur 40 donne bien 90 % sur cette sélection. La règle favorise précisément ce qui aide à deviner. Pour parler de tout le lexique visé, il faut en représenter les différentes catégories et tenir compte de leur fréquence.',
['Une pêche miraculeuse… dans quel aquarium ?','Combien de mots ont été laissés dans le dictionnaire ?','Les faux amis ont-ils eu la moindre chance d’entrer dans le test ?']],
[10,'Le robot qui connaissait les candidats',
'Un évaluateur automatique de conversations semble infaillible. Une ingénieure pointe deux lignes du registre. Le rédacteur lui répond que chaque fichier a pourtant un nom différent.',
'Prédictions exactes',[['Validation interne',96],['Nouveaux locuteurs',59]],
'Pourcentage de notes prédites à un point près, sur deux séries de 100 extraits. Les enregistrements proviennent du même studio.',
'Le manifeste des fichiers','Apprentissage · P04_a, P08_a, P12_a, P19_a.\nValidation interne · P04_b, P08_b, P12_b, P19_b.\nNouvelle série · P21_a, P22_a, P23_a, P24_a.\nLe code P suivi de deux chiffres désigne la personne, la lettre un extrait distinct.',
'L’ingénieure du son','Nous avons découpé chaque conversation en plusieurs fichiers. Les textes changent à chaque extrait. Les micros et les réglages sont restés les mêmes.',
1,'Quelle pièce prouve que les mêmes personnes réapparaissent dans deux ensembles ?',
['Le découpage permet de retrouver des locuteurs déjà rencontrés.','Le studio a changé de microphones à la seconde session.','Un fichier audio identique a forcément été copié à deux endroits.'],
['Répartir les personnes entre ensembles avant de découper les conversations.','Renommer chaque extrait avec un identifiant sans signification.','Créer plus de fragments des mêmes conversations avant le tirage.'],
'Fuite entre apprentissage et validation','Des voix connues réapparaissent sous des noms de fichiers différents. La validation interne mesure mal la généralisation à une nouvelle personne. Le contraste ne prouve pas à lui seul ce que le modèle reconnaît.',
['Si je change de collier, suis-je un autre chat ?','Lis les caractères qui précèdent le trait de soulignement.','Compare la liste des personnes, pas la liste des fichiers.']],
[1,'L’heure des pensées muettes',
'Un carnet numérique prétend que la parole intérieure en langue seconde s’éteint le soir. Les horloges fonctionnent. Les totaux, eux, racontent deux histoires.',
'Les notifications',[['Matin · réponses',80],['Matin · en langue seconde',40],['Soir · réponses',20],['Soir · en langue seconde',12]],
'100 invitations par plage. Une réponse indique si une pensée en langue seconde vient d’avoir lieu. Le rapport compare 40 à 12.',
'Règle de saisie','Au signal, choisir « oui » ou « non ». Une invitation sans réponse reste vide. La personne peut ignorer le signal.',
'La coordinatrice','Les signaux partaient comme prévu. Plusieurs personnes m’ont dit qu’elles rangeaient le téléphone pendant le dîner.',
0,'Quelle pièce permet de recalculer la proportion de oui parmi les réponses ?',
['Le nombre de réponses disponibles change fortement selon le moment.','Les données montrent une disparition complète de la parole intérieure.','Le téléphone enregistre automatiquement la langue des pensées.'],
['Comparer les proportions parmi les réponses et examiner la non-réponse selon l’heure.','Assimiler tous les signaux ignorés à des réponses négatives.','Comparer les deux nombres de oui sans leurs dénominateurs.'],
'Dénominateurs et données manquantes','On trouve 40/80, soit 50 % le matin, et 12/20, soit 60 % le soir, parmi les réponses. Les absences sont trop nombreuses pour conclure à une hausse ou une baisse chez l’ensemble des personnes.',
['Douze poissons, c’est beaucoup si je n’ai lancé le filet que vingt fois.','Combien de signaux ont réellement obtenu une réponse ?','Divise chaque nombre de oui par le nombre de réponses de sa plage.']],
[2,'Les écouteurs du dernier rang',
'Comprendre un récit avec un accent peu familier paraît presque impossible. Les deux groupes connaissaient pourtant les mêmes mots. Le régisseur a retrouvé le plan de salle.',
'Les questions réussies',[['Accent familier',17],['Accent peu familier',11]],
'Moyenne sur 20, même récit et même questionnaire. Les participants ont été répartis par tirage au sort.',
'La fiche de régie','Le studio fournit deux enregistrements de même niveau sonore. Chaque groupe ne reçoit qu’une version. Tous les casques ont été vérifiés.',
'Le régisseur','Le groupe « familier » portait les casques. Pour le second, j’ai dû passer par les haut-parleurs du fond de salle. Une prise manquait sur le boîtier.',
2,'Quelle pièce décrit les deux modes de diffusion utilisés ?',
['L’accent et le mode de diffusion changent ensemble.','Le niveau des fichiers prouve que tout le monde a entendu le même son.','Le tirage au sort garantit que les équipements étaient équivalents.'],
['Utiliser le même équipement réglé et vérifier l’audibilité pour les deux versions.','Augmenter la taille des deux groupes sans changer la diffusion.','Faire lire le récit uniquement au groupe qui a utilisé les enceintes.'],
'Conditions de passation','Les mêmes niveaux dans les fichiers ne garantissent pas la même intelligibilité dans la salle. Le hasard dans la répartition des gens ne corrige pas une différence systématique de diffusion.',
['J’entends la boîte de croquettes à travers deux portes. Pas forcément toi.','Suis le trajet du son après sa sortie du fichier.','Qu’est-ce qui a changé en même temps que l’accent ?']],

[3,'Le club aux vingt chaises',
'Un cours de langue aurait amélioré la mémoire de tous les membres du club. Le photographe a compté vingt chaises en septembre. En juin, il n’en reste que douze.',
'Les moyennes du club',[['Septembre · 20 membres',60],['Septembre · 12 futurs présents',70],['Juin · ces mêmes 12',70]],
'Score de mémoire sur 100. Le rapport compare les vingt personnes de septembre aux douze de juin. Les huit autres n’ont pas passé le test final.',
'Le calendrier des cours','Vingt inscriptions, dix ateliers par trimestre. Même épreuve de mémoire en septembre et en juin. Aucun autre groupe n’a été suivi.',
'Le photographe','J’ai rangé huit chaises le dernier jour. Je n’ai pas demandé aux absents pourquoi ils avaient arrêté.',
0,'Quelle pièce permet de comparer les mêmes douze personnes à deux dates ?',
['La composition du groupe suffit à expliquer la hausse de moyenne observée.','Chaque personne présente en juin a gagné exactement dix points.','Les absents ont tous arrêté à cause de difficultés de mémoire.'],
['Apparier les mesures et chercher à suivre aussi les personnes qui quittent le cours.','Remplacer chaque résultat manquant par la moyenne finale du groupe.','Comparer les deux photos pour déterminer le niveau des absents.'],
'Attrition','Les douze personnes présentes aux deux dates ont 70 de moyenne au départ comme à la fin. Leur moyenne stable peut cacher des évolutions individuelles. Les résultats des huit absents restent inconnus. Aucun effet causal du cours ne peut être établi ici.',
['Huit chaises vides, huit fins d’histoire manquantes.','Quelle était la moyenne initiale des douze personnes restées ?','Compare 70 à 70 avant de comparer 60 à 70.']],
[4,'Le dernier mot de la liste',
'Chez des bilingues, les mots émotionnels semblent mieux mémorisés que les mots neutres. Les fiches ont été mélangées après l’expérience. Il reste une photo de la table.',
'Les rappels',[['Mots neutres',9],['Mots émotionnels',14]],
'Nombre moyen de mots rappelés sur 20 par catégorie, immédiatement après une liste de 40 mots. Même groupe, même langue.',
'La photo numérotée','Positions 01 à 20 · mots neutres.\nPositions 21 à 40 · mots émotionnels.\nToutes les séances utilisent cet ordre. Le rappel commence dès la fin de la liste.',
'Un participant','Je me souviens très bien du dernier mot. J’ai eu l’impression de l’entendre encore au moment de prendre le stylo.',
1,'Quelle pièce établit l’ordre de présentation pour toutes les séances ?',
['La catégorie émotionnelle est inséparable de la position en fin de liste.','Les mots émotionnels ont été répétés davantage.','La seconde moitié comportait davantage de mots que la première.'],
['Répartir chaque catégorie sur toutes les positions avec plusieurs ordres équilibrés.','Ajouter davantage de mots neutres au début de la même liste.','Faire passer la même séquence à un second groupe indépendant.'],
'Effet d’ordre','Les derniers mots pourraient être plus accessibles au rappel immédiat. La disposition des catégories empêche de distinguer la récence et la charge émotionnelle. Il faut faire varier la position indépendamment du contenu.',
['Le dernier bruit de la cuisine reste parfois dans ma tête.','Regarde le numéro du premier mot émotionnel.','Quel type de mot n’a jamais eu le droit de finir la liste ?']],
[5,'Les douze accrocs',
'La manchette annonce deux fois plus de disfluences en langue seconde. Le compteur affiche bien le double. Une stagiaire propose de regarder combien de mots ont été prononcés.',
'Le compteur de parole',[['Langue première · 100 mots',6],['Langue seconde · 300 mots',12]],
'Nombre de disfluences annotées chez une seule personne, dans deux récits de longueur différente. Les intitulés indiquent le nombre total de mots prononcés.',
'Le cahier de codage','Un seul guide de codage pour les deux langues. Deux personnes ont revu les passages litigieux et arrêté une liste commune.',
'La stagiaire','Le deuxième récit était plus long. La personne racontait son voyage et a choisi de décrire toutes les étapes.',
0,'Quelle pièce donne à la fois les événements et les longueurs exactes ?',
['Le récit le plus long offre davantage d’occasions de compter des événements.','La personne a parlé exactement deux fois plus vite dans la seconde langue.','Deux personnes ont compté chaque événement deux fois en langue seconde.'],
['Calculer un taux pour 100 mots et recueillir des récits comparables.','Comparer les totaux après avoir arrondi tous les nombres à la dizaine.','Déduire la vitesse d’élocution du seul nombre de disfluences.'],
'Exposition inégale','Pour 100 mots on observe 6 événements en langue première et 4 en langue seconde. Ce résultat décrit ces deux extraits. Il ne suffit ni à diagnostiquer un trouble ni à généraliser à une personne ou à une langue.',
['Douze sur combien, voilà la question.','Les mots des intitulés comptent autant que les barres.','Ramène chaque récit à 100 mots. Le classement change-t-il ?']],
[12,'Les micros du silence',
'Un atelier plurilingue aurait donné la parole à toute la classe. L’enseignante est perplexe. Elle a entendu plusieurs fois la même voix.',
'Les tours de parole',[['Avant · 12 élèves',24],['Après · 12 élèves',48]],
'Nombre total de prises de parole pendant deux séances de même durée. Le compteur identifie correctement le début de chaque tour.',
'La règle du compteur','Toute nouvelle prise de parole après intervention d’un autre élève compte pour un tour. Aucune durée minimale. Les adultes sont exclus du total.',
'La transcriptrice',
'J’ai vérifié les étiquettes. Avant, chacun des douze a parlé deux fois. Après, A et B ont eu vingt tours chacun, huit élèves un tour chacun et les deux derniers aucun.',
2,'Quelle pièce contient la répartition des tours entre les élèves ?',
['L’augmentation collective masque une concentration des interventions.','Le doublement du total garantit un doublement pour chaque élève.','Le compteur a nécessairement inclus les interventions des adultes.'],
['Examiner la répartition individuelle, les silences et les possibilités de participer.','Diviser seulement le total par douze à chaque séance.','Supprimer les deux voix les plus fréquentes après avoir vu les résultats.'],
'Du groupe à l’individu','Deux élèves occupent 40 des 48 tours lors de la seconde séance. On passe même de douze à dix voix entendues. Le nombre de tours ne mesure pas à lui seul l’inclusion ni la liberté de prendre la parole.',
['Quand je miaule dix fois, ça fait combien de chats ?','Sais-tu combien de voix différentes le micro a captées ?','Additionne les tours de A et de B. Que reste-t-il aux dix autres ?']],
[13,'Le questionnaire à une seule porte',
'Le rapport conclut que toutes les familles se sentent mieux accueillies à l’école. La boîte aux lettres affiche une belle pile de réponses. La médiatrice en conserve un exemplaire vierge.',
'La consultation',[['Familles invitées',80],['Retours',50],['Réponses favorables',46]],
'Le formulaire demandait si l’accueil s’était amélioré. Une seule réponse par famille. Les langues habituelles des familles sont variées.',
'La circulaire jointe','Formulaire et consignes diffusés uniquement dans la langue scolaire.\nRéponse écrite obligatoire.\nAucune traduction ni aide orale proposée.',
'La médiatrice','Quelques parents ont apporté la feuille à la sortie des classes. Ils voulaient savoir ce que signifiait la première question. Je n’ai pas vu les autres familles.',
1,'Quelle pièce précise les formats et les langues réellement proposés ?',
['Le mode de consultation peut écarter des familles concernées par la question.','Les trente familles silencieuses sont certainement mécontentes.','Les quatre réponses non favorables prouvent que le formulaire est inutilisable.'],
['Proposer des versions traduites et orales vérifiées, puis examiner qui répond.','Envoyer à nouveau la même feuille aux seules familles déjà répondantes.','Attribuer aux trente absences la réponse majoritaire des autres familles.'],
'Biais de couverture','Le résultat porte sur les familles qui ont répondu. Une procédure exclusivement écrite et monolingue peut limiter la participation. On ignore le sens des réponses absentes et les raisons de chaque silence.',
['Une porte ouverte ne sert pas à grand-chose si la poignée est trop haute.','Dans quelles langues pouvait-on lire la première question ?','Cherche le document qui fixe les conditions pour pouvoir répondre.']],
[14,'Les gestes coupés au montage',
'Un film de consultation semble montrer que l’interprète intervient toujours après le geste du médecin. L’équipe prévoit une formation sur ce décalage. Le clap du studio traîne encore dans un tiroir.',
'Le retard apparent',[['Extrait A',820],['Extrait B',850],['Extrait C',790]],
'Millisecondes entre le début visible du geste et la voix enregistrée de l’interprète. Trois extraits consécutifs du même tournage.',
'Le plan de tournage','Le son est capté sur un enregistreur séparé. La caméra cadre les mains. Un clap visible et audible précède chaque consultation.',
'La monteuse','Sur le fichier exporté, on voit le clap se fermer à 00:01,000. Le bruit du même clap arrive à 00:01,800. Le projet de montage n’a pas appliqué le réglage de synchronisation.',
2,'Quelle pièce permet de chiffrer le décalage technique ?',
['Les pistes audio et vidéo sont décalées d’environ huit dixièmes de seconde.','Les trois interprétations ont nécessairement été volontairement retardées.','Les trois extraits montrent des silences de plus de huit secondes.'],
['Recaler les pistes sur le clap et contrôler la dérive avant de remesurer.','Ajouter 800 millisecondes à chacun des trois retards apparents.','Faire juger le fichier exporté par trois personnes sans vérifier le clap.'],
'Synchronisation des mesures','Le son arrive 800 ms après l’image du clap. Si ce décalage est stable, les écarts corrigés seraient de +20, +50 et −10 ms. Leur signe varie et la précision de la mesure compte. Impossible de parler d’une stratégie systématique ici.',
['Le clap a-t-il lui aussi besoin d’un interprète ?','Cherche un seul événement visible et audible.','Soustrais le retard du bruit du clap aux trois décalages apparents.']],
[15,'La vingtième enveloppe',
'Un geste de la main prédirait l’aisance à l’oral. Le résultat vient de franchir le seuil statistique choisi. Dans la corbeille, dix-neuf autres graphiques sont roulés en boule.',
'Les trois plus petites valeurs p',[['Main gauche',0.04],['Regard',0.08],['Épaules',0.12]],
'Seuil par test fixé à 0,05. Les autres valeurs sont supérieures à 0,12. L’équipe ne publie que le graphique de la main gauche.',
'Le plan retrouvé','Vingt indicateurs testés séparément sur les mêmes personnes.\nAucun indicateur prioritaire fixé à l’avance.\nAucun ajustement pour le nombre de comparaisons.',
'Le rédacteur','J’ai écrit le titre après les analyses. La main gauche offrait la plus belle illustration. Nous n’avons pas encore de seconde collecte.',
1,'Quelle pièce établit le nombre de tests et l’absence de priorité initiale ?',
['La sélection après de multiples tests fragilise la conclusion annoncée.','Une valeur p de 0,04 prouve une probabilité de 96 % que l’effet soit réel.','Une main gauche qui bouge provoque forcément une parole plus fluide.'],
['Publier les analyses, tenir compte des tests multiples et répliquer sur de nouvelles données.','Retirer les autres graphiques du dossier et conserver le même seuil.','Répéter le même calcul sur les mêmes personnes jusqu’au même résultat.'],
'Comparaisons multiples','Si l’on applique à titre d’exemple la correction de Bonferroni, le seuil devient 0,05 ÷ 20 = 0,0025. La valeur 0,04 ne le franchit pas. La piste reste exploratoire. Cela ne démontre ni l’existence ni l’absence d’un effet.',
['Vingt enveloppes. Pourquoi n’en voit-on qu’une sur le bureau ?','La main gauche était-elle le premier choix avant l’analyse ?','Divise le seuil de 0,05 par le nombre de tests. Compare le résultat à 0,04.']]
].map(([dc,title,opening,chart,rows,caption,log,record,role,quote,key,question,causes,checks,bias,why,hints],i)=>({dc,title,opening,chart,rows,caption,log,record,role,quote,key,question,causes,checks,bias,why,hints,n:i+1}));



// Décor original de l’agence. Le chat et la montgolfière de l’Atlas sont de service.
function iqScene(n){
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','width="58" height="82"');
 const ink='#102a40',gold='#ffd686',copper='#d36c3d';
 const high=rep(20,i=>{
  let w=27,x=i*w,h=40+(37*i+n*11)%76;
  return `<g transform="translate(${x} ${232-h})"><path d="M0 0L13 -12L27 0V${h}H0Z" fill="${i%2?'#164360':'#183550'}"/>${rep(3,j=>rep(2,k=>`<rect x="${5+11*k}" y="${7+j*14}" width="5" height="8" fill="${(i*k+j+i)%4===0?'#ffcd81':'#326180'}"/>`))}</g>`
 });
 return `<svg class="iqArt" aria-hidden="true" viewBox="0 0 530 308">
 <defs>
 <linearGradient id="iqSky" x2="0" y2="1"><stop stop-color="#0e2e4a"/><stop offset=".62" stop-color="#46759b"/><stop offset="1" stop-color="#ffab70"/></linearGradient>
 <radialGradient id="iqHalo"><stop stop-color="#ffe8aa" stop-opacity=".85"/><stop offset="1" stop-color="#ffe8aa" stop-opacity="0"/></radialGradient>
 <linearGradient id="iqShade" x2=".8" y2="1"><stop stop-color="#238983"/><stop offset="1" stop-color="#074f53"/></linearGradient>
 <pattern id="iqTweed" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><rect width="14" height="14" fill="#b46b43"/><path d="M0 2H14M3 0V14" stroke="#673926" stroke-width="3"/><path d="M0 8H14M9 0V14" stroke="#efb87c" stroke-width="1"/></pattern>
 </defs>
 <rect width="530" height="230" fill="url(#iqSky)"/>
 ${rep(38,i=>`<circle cx="${(i*53+29*i*i)%519}" cy="${(i*71)%112}" r="${i%3*.55+.6}" fill="#fbe8c7"/>`)}
 <circle cx="356" cy="65" r="63" opacity=".37" fill="url(#iqHalo)"/><circle cx="356" cy="65" r="30" fill="#ffefc3"/>
 <path d="M0 154L55 120L129 154L168 121L220 149L308 107L367 127L453 90L530 147V223H0Z" fill="#2c536f"/>
 <path d="M61 130Q238 -36 458 107" fill="none" stroke="#efdbb4" stroke-dasharray="3 7"/>
 <g transform="translate(113 34) scale(.8)"><g class="iqAir">${balloon}</g></g>${high}
 <path d="M22 0V227M505 0V227M405 0V227M0 218H530" stroke="#0a243b" stroke-width="14"/><path d="M28 0V215M399 0V216M499 0V212" stroke="#57748b" stroke-width="2"/>
 <path fill="#98513b" d="M0 220H530V308H0Z"/><path d="M0 230H530L530 291H0Z" fill="#c87846"/><path d="M0 291H530V300H0Z" fill="#e69f5e"/>
 <path d="M364 110L452 67L497 240" fill="none" stroke="#382832" stroke-width="12"/><path d="M364 109L452 65L497 237" fill="none" stroke="#cc8c53" stroke-width="5"/>
 <circle cx="451" cy="66" r="11" fill="#f7be76" stroke="#563836" stroke-width="4"/><ellipse cx="474" cy="246" rx="45" ry="9" fill="#155556"/>
 <path d="M313 133L222 262L472 280L402 122Z" fill="#ffdb83" opacity=".24"/>
 <g transform="rotate(-15 362 121)"><circle cx="360" cy="138" r="90" fill="url(#iqHalo)"/>
 <path d="M308 133Q316 77 359 77Q404 77 410 133Z" fill="url(#iqShade)"/>
 <ellipse cx="359" cy="133" rx="52" ry="10" fill="#ffe3a2" stroke="#ecac61" stroke-width="4"/><ellipse cx="359" cy="135" rx="22" ry="9" fill="#fff5cb"/></g>
 <ellipse cx="215" cy="259" rx="150" ry="16" fill="#7b392b" opacity=".6"/>
 <g transform="translate(220 184)">
 <path d="M-39 60Q-111 100-126 31T-150 19" class="iqTail" fill="none" stroke="${ink}" stroke-width="22" stroke-linecap="round"/>
 <path fill="${ink}" d="M-71 69Q-76 25-42-5C-83-24-81-65-74-116L-32-82Q0-91 33-84L73-118Q88-38 44-5Q76 18 74 69Z"/>
 <path d="M-67-104L-48-85L-66-72ZM67-104L50-85L68-72Z" fill="#d77d59"/>
 <path d="M-46-7Q-5 7 44-9L50 5L25 12L43 42L23 50L3 13Q-22 14-50 5Z" fill="#ef693e"/><path d="M15 31l17-9M22 42l17-9" stroke="#ffd277" stroke-width="4"/>
 <circle cx="-4" cy="9" r="8" fill="#fbd284"/>
 <g class="iqEyes"><ellipse cx="-31" cy="-47" rx="17" ry="12" fill="${gold}"/><ellipse cx="-27" cy="-48" rx="5" ry="10" fill="${ink}"/><ellipse cx="28" cy="-47" rx="18" ry="15" fill="${gold}"/><ellipse cx="29" cy="-49" rx="6" ry="12" fill="${ink}"/><circle cx="32" cy="-53" r="3" fill="white"/></g>
 <path d="M-9-33Q-4-37 4-33L-3-26Z" fill="#ffb38b"/><path d="M-4-26Q-11-18-17-25M-4-26Q2-18 9-24M-34-28l-59-9M-34-22l-59 5M33-27l53-11M32-21l52 5" stroke="#eed5af" stroke-width="2.3" stroke-linecap="round" fill="none"/>
 <g transform="rotate(-6 0 -81)"><path d="M-64-77Q-43-139 12-123Q49-117 66-76Z" fill="url(#iqTweed)" stroke="#643a2b" stroke-width="3"/>
 <path d="M-56-78Q-31-89 52-83Q99-68 58-62Q-4-77-56-70Z" fill="#a45735" stroke="#663326" stroke-width="4"/><ellipse cx="-5" cy="-126" rx="10" ry="5" fill="#e49a58"/></g>
 <g transform="translate(30 -46)"><path d="M21 25L67 82" stroke="#643222" stroke-width="16" stroke-linecap="round"/><path d="M21 25L42 51" stroke="#f8c064" stroke-width="9"/>
 <circle r="33" fill="#76def6" fill-opacity=".15" stroke="#693a2d" stroke-width="10"/><circle r="33" fill="none" stroke="#ffd67d" stroke-width="6"/><path d="M-21-10Q-16-22-4-23" stroke="white" opacity=".76" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <circle cx="86" cy="25" r="18" fill="#244961"/><path d="M77 16l-7 6M83 23l-7 6" stroke="#6892a5" stroke-width="2.5"/>
 </g>
 <g transform="translate(88 245) rotate(-5)"><path d="M-6 10V-9H54L66 2H163V46H-6Z" fill="#ebb159" stroke="#935635" stroke-width="2"/><rect x="13" y="6" width="143" height="36" fill="#fff0cb"/>
 <path d="M24 15h65m-65 8h47m-47 8h61" stroke="#a39377" stroke-width="3"/><text x="100" y="31" font-family="monospace" font-size="18" font-weight="bold" fill="#ae4329">№ ${iqNum(n)}</text></g>
 <ellipse cx="180" cy="246" rx="22" ry="13" fill="#25495d"/>
 <g transform="translate(323 250) rotate(9)"><rect width="97" height="47" fill="#fff5d5"/><path d="M10 10h39m-39 8h27m-27 8h36" stroke="#aea58c" stroke-width="3"/><path d="M60 38v-9m10 9v-18m10 18v-29" stroke="#238179" stroke-width="7"/></g>
 <g transform="translate(37 223)"><path d="M43 8Q79 0 62 25L43 32" fill="none" stroke="#ffe0a2" stroke-width="8"/><path fill="#fff1cd" d="M0 0H51L47 44Q25 51 4 44Z"/><ellipse cx="25" rx="25" ry="6" fill="#553126" stroke="#ffebc5" stroke-width="4"/><path class="mvSteam" d="M20-12q-10-12 0-22t0-22M32-14q-7-8 0-17t0-18" fill="none" stroke="#fff9dc" stroke-width="3"/></g>
 <g transform="translate(437 265) rotate(-8)"><rect width="76" height="15" rx="3" fill="#275274"/><path d="M4 7H69" stroke="#ffebbe" stroke-width="8"/><rect y="-16" width="68" height="15" rx="3" fill="#a34831"/><path d="M4-9H60" stroke="#ffebbe" stroke-width="8"/></g>
 </svg>`
}



// Les seules données persistantes sont les choix locaux, indépendants du parcours de navigation.
const iqKey='hodace.enquetes.v1',iqNum=n=>String(n).padStart(3,'0');
const iqBlank=()=>({read:0,h:0,pin:-1,cause:-1,check:-1,done:false});
const iqValid=r=>[r.pin,r.cause,r.check].every(x=>[0,1,2].includes(x))&&r.read===7;
let iqOK=true,iqN=1,iqPage=0;
const iqBook=(()=>{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(iqKey))}catch{iqOK=false}
 return iqCases.map((c,i)=>{
  const raw=saved?.[i],r=iqBlank();
  if(raw&&typeof raw==='object'){
   if(Number.isInteger(raw.read)&&raw.read>=0&&raw.read<=7)r.read=raw.read;
   if([1,2,3].includes(raw.h))r.h=raw.h;
   for(const k of ['pin','cause','check'])if([0,1,2].includes(raw[k]))r[k]=raw[k];
   if(r.pin>=0&&!(r.read&(1<<r.pin)))r.pin=-1;
   r.done=raw.done===true&&iqValid(r)
  }return r
 })
})();
const iqAll=()=>iqBook.filter(x=>x.done).length;
const iqCount=r=>[1,2,4].filter(x=>r.read&x).length;
const iqPages=['Bureau','Graphique','Carnet','Témoignage','Rapport','Débriefing'];
const iqFiles=['Graphique','Carnet','Témoignage'];
const iqFlags=r=>r.done?'Affaire classée':r.read||r.h?'En cours':'À ouvrir';
const iqScore=(c,r)=>+(r.pin===c.key)+ +(r.cause===0)+ +(r.check===0);
const iqHash=()=>iqN?'#detective-'+iqNum(iqN):'#detective-archives';
const iqBtn=(a,t,id=0,cls='outline',x='')=>b('iq'+a,t,cls,tagAttr(id)+' '+x);
paths.iqGlass='M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10a3 3 0 0 1 3-3';
paths.iqFolder='M2 7V4h7l3 3h10v13H2ZM2 10h20';
paths.iqPin='M14 3l7 7-3 1-4 5-1 4-9-9 4-1 5-4zM8 16l-6 6';
function iqSave(){
 try{const j=JSON.stringify(iqBook);localStorage.setItem(iqKey,j);iqOK=localStorage.getItem(iqKey)===j}catch{iqOK=false}
 const note=$('#iqSave');if(note)note.hidden=iqOK
}
function iqRoute(){
 const m=location.hash.match(/^#detective(?:-(archives|\d{1,3}))?$/);
 if(!m)return false;
 iqN=m[1]==='archives'?0:iqCases[+m[1]-1]?+m[1]:1;
 iqPage=0;setAtlas('detective');return true
}
function iqRestore(n,p){
 iqN=n===0||iqCases[n-1]?n:1;
 const r=iqBook[iqN-1];
 iqPage=!r||p<0||p>5||!Number.isInteger(p)||p===5&&!r.done||p===4&&r.read!==7||p>0&&p<4&&!(r.read&(1<<(p-1)))?0:p
}
function iqGo(n,p=0){
 rememberHere();
 if(n&&p>=1&&p<=3){iqBook[n-1].read|=1<<(p-1);iqSave()}
 iqRestore(n,p);
 if(atlas!=='detective'||modal.open||!p||n===0)setAtlas('detective');else iqRender();
 finishWalk();
 const t=$(p?'#iqWork':'#iqTitle');
 t?.focus({preventScroll:true});if(p)t?.scrollIntoView({block:'start'})
}
function iqArchive(){
 return `<section class="vtDeck iqArchive"><div class="iqLine"><h2>Les 15 affaires</h2><strong>${iqAll()} / 15 classées</strong></div>
 <p>Choisis une affaire. Tu peux reprendre les pièces déjà consultées et retrouver tes conclusions ici.</p>
 <div class="iqShelf">${iqCases.map((c,i)=>{
  const r=iqBook[i];
  return iqBtn('Open',`<span class="iqLine"><b>№ ${iqNum(c.n)} · DC${c.dc}</b>${icon('iqFolder')}</span><strong>${c.title}</strong><span>${iqFlags(r)} · ${r.done?iqScore(c,r)+'/3 au rapport':iqCount(r)+'/3 pièces'}</span>`,c.n,'iqFolder '+(r.done?'iqSolved':''))
 }).join('')}</div></section>`
}
const iqFirst=r=>[1,2,3].find(p=>!(r.read&(1<<(p-1))))||4;
function iqHints(c,r){
 const names=['Un indice du chat','Deuxième indice','Dernier indice'];
 return `<aside class="iqHints"><div class="iqLine"><b>Le mot du chat</b><span>${r.h}/3 indices</span></div>
 <div aria-live="polite">${!r.h?`<p>« ${c.n===1?'J’aurais commencé par vérifier qui a corrigé les tests. Mais bon, c’est toi le chercheur.':'Un indice ? J’accepte les gratouilles derrière les oreilles.'} »</p>`:`<ol>${c.hints.slice(0,r.h).map(t=>`<li>${t}</li>`).join('')}</ol>`}</div>
 ${r.done?'<small>Rapport remis · indices enregistrés.</small>':r.h===3?'<small>À toi de jouer, collègue.</small>':iqBtn('Hint',names[r.h]+' →',0,'outline')}
 </aside>`
}
function iqCard(c,r){
 let next=r.done?5:iqFirst(r);
 return `<section class="iqCover vtDeck"><div class="iqIntro">
 <div class="iqLine"><div class="trKicker">Affaire nº ${iqNum(c.n)} · DC${c.dc}</div><span class="iqStamp">${r.done?'Classée':'Confidentiel'}</span></div>
 <h2>${c.title}</h2><p>${c.opening}</p>
 <div class="vtRow">${iqBtn('Page',r.done?'Relire le débriefing →':next===4?'Rédiger mon rapport →':r.read?'Poursuivre l’enquête →':'Ouvrir le dossier →',next,'solid')}
 <span class="iqFiction">Étude fictive · ${iqCount(r)}/3 pièces</span></div>
 </div><button class="iqPicture" data-act="iqCat" aria-label="${r.done||r.h===3?'Relire le mot du chat':'Demander un indice au chat'}" title="Un coup de patte ?">${iqScene(c.n)}</button></section>`
}
function iqFile(c,r,j){
 const axis=[100,60,100,100,40,100,100,20,100,20,12,48,80,1000,0.15][c.n-1];
 const chart=()=>`<div class="iqPlot">${c.rows.map(([label,n])=>`<div><div class="iqLine"><span>${label}</span><b>${n.toLocaleString('fr-FR')}</b></div><div class="iqRail"><div style="width:${100*n/axis}%"></div></div></div>`).join('')}<small>Échelle de 0 à ${axis.toLocaleString('fr-FR')}</small></div><p>${c.caption}</p>`;
 const title=[c.chart,c.log,c.role][j];
 const notebook=()=>c.n===1?`<div class="iqTakes">${c.record.split('\n').slice(0,3).map((line,i)=>{
  const [files,words,marks]=line.split('  ·  ');
  return `<details><summary>${files}</summary><div>${words}<b>${marks} / 100</b></div></details>`
 }).join('')}</div><p>${c.record.split('\n')[3]}</p>`:`<div class="iqLog">${c.record.split('\n').map(l=>`<p>${l}</p>`).join('')}</div>`;
 let next=iqFirst(r);if(r.done)next=5;
 return `<article class="iqEvidence"><div class="trKicker">Pièce ${'ABC'[j]} · ${iqFiles[j]}</div>
 <h2>${title}</h2>
 ${j===0?chart():j===1?notebook():`<blockquote>« ${c.quote} »</blockquote>`}
 <div class="iqLine iqBottom">${iqBtn('Pin',icon('iqPin')+(r.pin===j?'Pièce retenue':'Retenir cette pièce'),j,'outline',`aria-pressed="${r.pin===j}" ${r.done?'disabled':''}`)}
 ${iqBtn('Page',next===5?'Débriefing →':next===4?'Mon rapport →':'Pièce '+('ABC'[next-1])+' →',next,'solid')}</div></article>`
}
const iqOrder=(c,k)=>k==='pin'?[0,1,2]:[[0,2,1],[1,2,0],[1,0,2],[2,0,1],[0,1,2],[2,1,0]][(c.n*5+(k==='cause'?3:Math.floor(c.n/3)))%6];
function iqForm(c,r){
 const set=(k,title,items)=>`<fieldset><legend>${title}</legend>${iqOrder(c,k).map((id,j)=>iqBtn('Pick',`<b>${'ABC'[j]}</b><span>${items[id]}</span>`,id,'iqPick',`data-part="${k}" aria-pressed="${r[k]===id}" ${r.done?'disabled':''}`)).join('')}</fieldset>`;
 return `<div class="iqEvidence"><div class="trKicker">Rapport d’enquête · nº ${iqNum(c.n)}</div>
 <h2>${r.done?'Ton rapport remis':'Quelle est ta conclusion ?'}</h2>
 ${set('pin',c.question,iqFiles)}${set('cause','Quel constat les pièces étayent-elles ?',c.causes)}
 ${set('check','Quelle vérification proposes-tu ?',c.checks)}
 <div class="iqLine iqBottom">${r.done?iqBtn('Page','Revoir le débriefing →',5,'solid'):iqBtn('Finish','Remettre mon rapport →',0,'solid',iqValid(r)?'':'disabled')}<span role="status" id="iqReady">${iqReady(r)}</span></div></div>`
}
function iqReady(r){return [r.pin,r.cause,r.check].filter(x=>x>=0).length+' / 3 réponses'}
const iqVerdict=(c,r)=>[['Pièce décisive',iqFiles,r.pin,c.key],['Diagnostic',c.causes,r.cause,0],['Vérification',c.checks,r.check,0]];
function iqDebrief(c,r){
 const s=iqScore(c,r);
 return `<article class="iqEvidence"><div class="trKicker">Débriefing · ${s}/3 · ${r.h} indice${r.h===1?'':'s'}</div>
 <h2>${c.bias}</h2><p>${c.why}</p>
 ${iqVerdict(c,r).map(([name,arr,x,y])=>`<section class="iqResult ${x===y?'':'iqMiss'}"><b>${name} · ${x===y?'Juste':'À revoir'}</b><p>${x!==y?'Ton choix · '+arr[x]+'</p><p><strong>Piste retenue</strong> · ':''}${arr[y]}</p></section>`).join('')}
 <div class="iqLine iqBottom">${iqBtn('Next',iqAll()===15?'Voir les 15 affaires →':'Affaire suivante →',0,'solid') }${iqBtn('Copy','Copier mon bilan')}</div>
 <details><summary>Rejouer cette affaire</summary><p>Les choix, les indices et le rapport de cette affaire seront effacés dans ce navigateur.</p>${iqBtn('Reset','Confirmer et rejouer')}</details>
 </article>`
}
function iqDesk(c,r){
 const p=iqPage,done=r.done;
 const page=p===0?`<article class="iqEvidence"><div class="trKicker">Ta mission</div><h2>À toi d’examiner les pièces</h2>
 <p>Ouvre les trois pièces dans l’ordre de ton choix. Retiens celle qui répond à cette question.</p><blockquote>${c.question}</blockquote>
 <p>Dans ton rapport, identifie la limite de l’étude et propose une vérification. Les indices ne coûtent aucun point.</p></article>`:
 p<4?iqFile(c,r,p-1):p===5?iqDebrief(c,r):iqForm(c,r);
 return `<div class="iqBody" id="iqWork" tabindex="-1">
 <div class="iqTabs" role="group" aria-label="Pièces et rapport">
 ${iqFiles.map((s,i)=>iqBtn('Page',`<b>${'ABC'[i]}</b><span>${s}</span><small>${r.pin===i?'Retenue':r.read&(1<<i)?'Lue':'À ouvrir'}</small>`,i+1,'iqTab',`aria-pressed="${p===i+1}"`)).join('')}
 ${iqBtn('Page',icon('iqFolder')+'<span>'+(done?'Débriefing':'Mon rapport')+'</span><small>'+(r.read!==7?iqCount(r)+'/3 pièces':done?iqScore(c,r)+'/3':'Prêt')+'</small>',done?5:4,'iqTab',`aria-pressed="${p>=4}" ${r.read!==7?'disabled':''}`)}
 </div>
 <div class="iqSplit">${page}<div class="iqSide">
 ${iqHints(c,r)}
 ${p>0?`<div class="iqMemo"><b>Question de l’enquête</b><p>${c.question}</p><small>${r.pin<0?'Aucune pièce retenue':'Pièce retenue · '+iqFiles[r.pin]}</small></div>`:''}
 ${done?`<section class="iqMemo"><b>Le vrai doctorat · DC${c.dc}</b><p>${esc(docs[c.dc-1].title)}</p><div class="vtRow">${b('detail','Fiche DC'+c.dc,'outline',tagAttr(c.dc))}${labBtn('Open','Essayer au labo',c.dc)}</div></section>`:''}
 </div></div></div>`
}
function iqRender(){
 const c=iqCases[iqN-1],r=iqBook[iqN-1];
 host.className='iqHost';
 host.innerHTML=`<div class="vtWrap iqWrap">
 <div class="vtHead"><div><div class="trKicker">S’orienter · ${iqAll()}/15 affaires classées</div><h1 id="iqTitle" tabindex="-1">Le détective scientifique</h1></div>
 <div class="vtRow">${iqN?iqBtn('Open',icon('iqFolder')+' Les 15 affaires',0):''}${iqBtn('Random',icon('magic')+' Surprends-moi') }${!iqN&&iqAll()?iqBtn('Copy','Copier mon bilan'):''}</div></div>
 <p class="iqAlert" id="iqSave" role="status" ${iqOK?'hidden':''}>Sauvegarde locale indisponible. Les derniers choix restent en mémoire dans cet onglet. Copie ton bilan avant de partir.</p>
 ${c?iqCard(c,r)+iqDesk(c,r):iqArchive()}
 <div id="iqMsg" role="status"></div>
 <p class="iqFoot">Exercices de fiction inspirés des thèmes des doctorats. Les chiffres, les personnages et les incidents sont inventés. Le bilan ne mesure ni ton aptitude à la recherche ni tes chances d’admission. Ta progression reste dans ce navigateur.</p></div>`
}
function iqCopyText(){
 return ['Atlas HODACE · Le détective scientifique · '+version,'Études fictives · '+iqAll()+'/15 affaires classées',
 ...iqCases.flatMap((c,i)=>{
  const r=iqBook[i];if(!r.done)return [];
  return ['','Nº '+iqNum(c.n)+' · DC'+c.dc+' · '+c.title,'Rapport · '+iqScore(c,r)+'/3 · Indices utilisés · '+r.h,
  ...iqVerdict(c,r).map(([name,arr,x,y])=>name+' — '+arr[x]+(x===y?' (juste)':' (à revoir, piste retenue · '+arr[y]+')')),c.bias+' — '+c.why]
 })].join('\n')
}
function iqAction(a,el){
 const id=+el.dataset.id,c=iqCases[iqN-1],r=iqBook[iqN-1];
 if(a==='iqHome')return iqGo(1);
 if(a==='iqFrom')return iqGo(iqCases.find(z=>z.dc===id).n);
 if(a==='iqOpen')return iqGo(id);
 if(a==='iqRandom'||a==='iqNext'){
  const pool=iqCases.filter(t=>t.n!==iqN),left=pool.filter(t=>!iqBook[t.n-1].done);
  if(a==='iqNext'&&!left.length)return iqGo(0);
  const list=left.length?left:pool;
  return iqGo(a==='iqNext'?(list.find(t=>t.n>iqN)||list[0]).n:list[Math.floor(Math.random()*list.length)].n)
 }
 if(a==='iqCopy'){
  const text=iqCopyText(),out=$('#iqMsg');
  (async()=>{try{await navigator.clipboard.writeText(text);out.textContent='Bilan des affaires classées copié. Tu peux le coller dans notre conversation.'}
  catch{out.innerHTML='<label>Copie le bilan à la main<textarea readonly></textarea></label>';const t=out.querySelector('textarea');t.value=text;t.select()}
   out.scrollIntoView({block:'nearest'})})();return
 }
 if(!r)return;
 if(a==='iqPage'){
  if(id===4&&r.read!==7||id===5&&!r.done)return;
  return iqGo(c.n,id)
 }
 if(a==='iqCat'||a==='iqHint'){
  if(!r.done){r.h=Math.min(3,r.h+1);iqSave()}
  $('.iqHints').outerHTML=iqHints(c,r);
  if(r.h===3)$('.iqPicture').setAttribute('aria-label','Relire le mot du chat');
  const h=$('.iqHints');h.tabIndex=-1;(h.querySelector('button')||h).focus({preventScroll:true});h.scrollIntoView({block:'nearest'});return
 }
 if(a==='iqReset'&&r.done){iqBook[iqN-1]=iqBlank();iqSave();return iqGo(iqN)}
 if(r.done)return;
 if(a==='iqPin'){
  const opened=all('.iqTakes details').map(t=>t.open);r.pin=id;iqSave();iqRender();all('.iqTakes details').forEach((t,i)=>t.open=opened[i]);
  const pin=$('[data-act=iqPin]');pin.focus({preventScroll:true});pin.scrollIntoView({block:'nearest'});return
 }
 if(a==='iqPick'){
  const k=el.dataset.part;r[k]=id;iqSave();
  all('.iqPick[data-part="'+k+'"]').forEach(t=>t.setAttribute('aria-pressed',String(t===el)));
  $('#iqReady').textContent=iqReady(r);$('[data-act=iqFinish]').disabled=!iqValid(r);
  if(k==='pin'){$('.iqMemo small').textContent='Pièce retenue · '+iqFiles[id];all('.iqTab small').slice(0,3).forEach((t,i)=>t.textContent=i===id?'Retenue':'Lue')}
  return
 }
 if(a==='iqFinish'&&iqValid(r)){r.done=true;iqSave();iqGo(iqN,5)}
}
