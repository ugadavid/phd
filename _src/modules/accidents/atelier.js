// Histoires fictives. Les indices correspondent à un mois, jamais à une recommandation du programme.
const acTopics=[
 ['la parole intérieure','distinguer une pensée silencieuse d’un récit reconstruit après coup','Le journal de bord pousse-t-il à se parler davantage ?'],
 ['l’écoute en italien','repérer le moment où le fil d’une annonce se perd','Est-ce le débit ou le manque de pauses qui gêne l’écoute ?'],
 ['l’apprentissage au fil de l’âge','séparer le plaisir de revenir en cours des résultats aux tests','Les volontaires qui terminent le cours représentent-ils tout le groupe ?'],
 ['langues et émotions','comparer le ressenti dans deux langues sans répéter la même scène','La seconde image émeut-elle moins parce qu’elle est déjà connue ?'],
 ['les rythmes de parole','décrire les pauses dans deux langues à difficulté comparable','Comment distinguer un changement de rythme d’un effet de familiarité ?'],
 ['l’intercompréhension','comparer les mots transparents dans les deux sens','Comment savoir si le mot a déjà été entendu en voyage ?'],
 ['la prononciation et l’écoute','séparer l’effet de la correction orale de celui des écoutes répétées','Comprendra-t-on aussi une voix inconnue un mois plus tard ?'],
 ['l’imitation de sa propre voix','faire varier le timbre tout en conservant la mélodie','Comment isoler le rôle du timbre si l’accent change aussi ?'],
 ['les conversations avec une IA','repérer les malentendus résolus à deux','Un long monologue fluide est-il un dialogue réussi ?'],
 ['la notation automatique','attribuer chaque silence au bon tour de parole','Peut-on donner une note individuelle à un silence partagé ?'],
 ['les aides visuelles en anglais','concevoir la vidéo avec les adultes sourds ou malentendants','Peut-on lire la légende et suivre les gestes au même instant ?'],
 ['la participation plurilingue','suivre une proposition depuis sa formulation jusqu’au vote','Qui a pesé sur la décision sans prendre souvent la parole ?'],
 ['les langues familiales','observer les échanges sans mettre les élèves sur la sellette','Une langue visible sur un mur est-elle utilisée en classe ?'],
 ['l’interprétation en consultation','synchroniser les gestes, les notes et les paroles en simulation','Un symbole rapide à écrire est-il rapide à relire ?'],
 ['le trac à l’oral','relier les pauses aux sensations rapportées par chaque personne','Et si cette pause préparait simplement une belle chute ?']
];
// Chaque option a son coût immédiat et une conséquence racontée dans le journal.
function acEvents(n){
 const [theme,task,question]=acTopics[n-1];
 return [
 ['Le bureau est à toi. Enfin, presque.',
 `Premier matin à ${docs[n-1].city}. Tu étudies ${theme}. Ton défi sera de ${task}. Le chat occupe déjà le fauteuil et trois lignes de ton budget. Par quoi commences-tu ?`,
 'J’ai réservé la salle de réunion pour trois ans. Elle a le chauffage au sol.',
 ['Délimiter la question avec l’équipe','audit','Tu repars avec une question précise et une page couverte de flèches.'],
 ['Écrire les premières pages','rush','Le chapitre prend forme. Deux idées attendent encore leurs références.'],
 ['Inviter le labo à déjeuner','team','Tu connais enfin la personne qui détient la clé de la salle.']],
 ['Un article de trop','Une revue de littérature vient de paraître. Elle couvre presque tout ton sujet. Presque.',
 'Je l’avais classée sous « À ne surtout pas lire un vendredi ». De rien.',
 ['Cartographier ce qui reste à expliquer','work','Un angle plus précis émerge de ta lecture.'],
 ['Éplucher les annexes tout le week-end','sprint','Tu dégages trois limites et rates le dernier train.'],
 ['En discuter à la promenade du labo','break','Une collègue repère une population peu étudiée.']],
 ['Le formulaire à rallonge','Les volontaires du groupe consultatif se perdent en page quatre. La collecte attendra la validation du dossier.',
 'J’ai réduit la police à quatre points. Tout tient sur un timbre.',
 ['Réécrire avec deux lecteurs volontaires','audit','Une phrase ambiguë disparaît. Tu conserves une copie numérotée.'],
 ['Réserver une séance de rédaction accessible','hire','Chaque modèle validé est rangé dans un dossier daté.'],
 ['Reprendre le modèle court déjà validé','pivot','Tu adaptes le protocole au modèle. Il reste à classer les versions.']],
 ['Un disque fait clic','Dix jours de préparation. Un ordinateur qui imite une horloge. Les données de travail sont sur le serveur du labo.',
 'J’ai baptisé les sauvegardes FINAL, FINAL2 et CELLECIJURE.',
 ['Automatiser et tester la restauration','audit','Le test de restauration est concluant.'],
 ['Confier la sauvegarde au service du labo','hire','Un poste de secours est prêt.'],
 ['Archiver les fichiers sources et continuer','rush','Les sources sont à l’abri. Les étapes intermédiaires attendront.']],
 ['Un appel à projets éclair','Il reste quarante-huit heures pour financer ton étude pilote. Un devis manque au dossier.',
 'Je peux facturer ma présence. Je suis presque toujours présent.',
 ['Monter le dossier avec le secrétariat','fund','Le labo obtient une petite enveloppe. Tu connais maintenant six codes comptables.'],
 ['Garder le cap sur le manuscrit','work','Le chapitre avance sans nouvelle ligne de crédit.'],
 ['Profiter du matériel déjà disponible','break','Tu évites la course aux devis. Le stock couvre un premier essai.']],
 ['La répétition générale',`Une première répétition fait surgir une objection. « ${question} » Le groupe attend ta décision.`,
 'J’ai essayé ton questionnaire. À la question « âge », j’ai répondu neuf vies.',
 ['Ajouter un contrôle ciblé','audit','Tu notes précisément ce que ce contrôle permettra de distinguer.'],
 ['Louer une deuxième salle pour un essai comparatif','hire','Les deux versions ont été essayées dans les mêmes conditions.'],
 ['Consigner la limite et avancer','rush','Tu gardes un dispositif simple. La question reste ouverte.']],
 ['Le couloir des affiches','On te propose la dernière place au colloque. Ton affiche a encore la forme très abstraite d’une page blanche.',
 'J’ai posé pour la figure 1. Je reste disponible pour la figure 2.',
 ['Préparer une affiche en une nuit','sprint','Ton affiche attire du monde. Le café aussi.'],
 ['Partager un stand avec une autre équipe','team','Vous repartez avec des retours et une invitation.'],
 ['Envoyer une question et souffler','rest','Une réponse arrive pendant ta journée libre.']],
 ['La salle introuvable','La salle calme promise pour la collecte est devenue un espace de répétition pour une chorale.',
 'Les ténors sont partis. Il reste le ténor de la photocopieuse.',
 ['Réserver le studio insonorisé','hire','Le silence est garanti pendant la collecte.'],
 ['Tester la petite salle du fond','audit','Tu repères les créneaux silencieux et les notes sur la porte.'],
 ['Décaler les séances à la pause déjeuner','pivot','Le planning tient. La cantine voisine sert parfois des frites.']],
 ['La grande rencontre','Une autre doctorante travaille sur des données voisines. Elle propose une première collaboration.',
 'Une autrice de plus ? Il va falloir une deuxième ligne pour mes titres.',
 ['Construire une grille commune','work','Vous vous accordez sur la manière de décrire les cas ambigus.'],
 ['Animer ensemble un atelier rémunéré','teach','L’atelier finance la suite et vous rapproche.'],
 ['Finir ton chapitre en solo','sprint','Le chapitre est envoyé. Les deux approches restent séparées.']],
 ['Le comité de suivi','Une diapositive annonce cinq objectifs. Le comité te donne trois minutes pour en choisir un.',
 'J’ai mis une transition de deux minutes cinquante. Tu me remercieras.',
 ['Défendre le cœur de la question','work','Un objectif principal se détache.'],
 ['Faire une pause et revenir avec un schéma','break','Le schéma tient sur une feuille. Tu respires.'],
 ['Préparer une démonstration complète','sprint','Le comité peut enfin visualiser une séance.']],
 ['Le mystère des biscuits','Objectif de ton étude fictive, 80 volontaires. Il en vient 13, dont deux attirés par les biscuits. Le plateau, lui, est vide.',
 'Je peux fournir onze empreintes différentes. Avec ou sans chocolat.',
 ['Financer de nouveaux créneaux accessibles','hire','Une deuxième vague de recrutement est lancée.'],
 ['Mobiliser les associations partenaires','team','Plusieurs partenaires relaieront ton invitation.'],
 ['Reformuler la question pour une étude pilote','pivot','Le protocole devient exploratoire. Tu limites les conclusions dès maintenant.']],
 ['Un an déjà','Le bilan annuel tombe le jour du départ en vacances. Il faut raconter les avancées, même les chemins abandonnés.',
 'Dans la case « rayonnement », j’ai mis le nombre de fenêtres ensoleillées.',
 ['Documenter les écarts au plan initial','audit','Les décisions sont datées et expliquées.'],
 ['Terminer le bilan et vraiment déconnecter','rest','Le rapport est bref et tes batteries se rechargent.'],
 ['Boucler aussi le premier chapitre','sprint','Deux documents partent avant minuit.']],
 ['Des colonnes jumelles','Deux colonnes ont le même nom. Dans une feuille, « 1 » signifie oui. Dans l’autre, « 1 » signifie non.',
 'J’ai renommé la deuxième colonne « oui_mais_non ». La science avance.',
 ['Rédiger un dictionnaire et vérifier les valeurs','audit','Les codes et les exceptions sont maintenant traçables.'],
 ['Faire relire la conversion par un collègue','team','Il ajoute un test de cohérence automatique.'],
 ['Isoler les colonnes pour avancer ailleurs','rush','Les valeurs sont mises de côté en attendant une vérification.']],
 ['Le casque gauche','Une série de fichiers comporte un souffle intermittent. Est-ce la salle, le casque ou la ventilation ?',
 'J’ai identifié le ronronnement à 14 h 32. Je préfère garder le silence.',
 ['Réécouter un échantillon à deux','work','Vous distinguez les passages exploitables.'],
 ['Payer une expertise acoustique','hire','Le souffle est localisé et les passages incertains balisés.'],
 ['Récupérer et reprendre demain à tête reposée','rest','Le lendemain, une piste jusque-là oubliée devient audible.']],
 ['Une date limite surprise','Le réseau propose une petite bourse de déplacement. La signature doit arriver avant 16 h.',
 'J’ai signé de la patte gauche. La droite est en congé.',
 ['Faire le tour des bureaux','fund','La bourse est accordée dans cette simulation.'],
 ['Proposer une présentation en ligne','break','Le train attendra. La discussion aura lieu quand même.'],
 ['Préparer la communication au lieu du dossier','sprint','La première version est déjà sur le bureau du comité.']],
 ['Le bilan des inscriptions','Le recrutement s’achève. Le moment est venu de confronter le plan aux personnes réellement venues.',
 'Toujours aucune ligne budgétaire pour les biscuits. Je saisis le syndicat.',
 ['Comparer les profils recrutés et visés','audit','Les limites de représentativité sont maintenant écrites.'],
 ['Faire le point avec les partenaires','team','L’équipe explique quels horaires empêchaient de venir.'],
 ['Écrire les résultats descriptifs','work','Les effectifs et les absences sont présentés clairement.']],
 ['La question qui revient',`Le séminaire s’anime. Une main se lève au premier rang. « ${question} » Silence dans la salle.`,
 'J’avais levé la patte pour signaler le buffet. Voilà où mène un malentendu.',
 ['Reprendre les observations une à une','sprint','Tu illustres la difficulté par trois exemples.'],
 ['Solliciter une relecture indépendante','hire','Une personne extérieure distingue ce que tes données permettent de dire.'],
 ['En faire la première limite du chapitre','pivot','Tu resserres la portée de ton affirmation.']],
 ['La panne du lundi','Le disque de travail refuse de démarrer. Les fichiers sources sont intacts sur le serveur. Il faut reconstruire ton analyse.',
 'La dernière fois que ça m’est arrivé, j’ai dormi sur le bouton.',
 ['Restaurer la copie de travail','work','La figure réapparaît après une série de vérifications.'],
 ['Prendre un poste de remplacement équipé','hire','Le travail reprend sur un autre ordinateur.'],
 ['Profiter de la panne pour lever le pied','rest','Le support technique prend le relais pendant ta pause.']],
 ['Les deux juges','Deux personnes codent les mêmes extraits. Leur accord est excellent jusqu’à la ligne 47. Ensuite, elles ne sont plus d’accord sur rien.',
 'J’ai une troisième opinion. Elle coûte une sardine.',
 ['Recoder ensemble les cas difficiles','audit','Les définitions sont plus utilisables et les divergences conservées.'],
 ['Inviter un troisième regard','team','Cette lecture indépendante révèle une consigne à double sens.'],
 ['Avancer sur les cas clairs en signalant le reste','rush','Le tableau progresse, mais les exceptions réclament une annexe.']],

 ['L’effet qui disparaît','Sur la figure du matin, ta différence est spectaculaire. Sur celle de l’après-midi, les marges d’incertitude se chevauchent.',
 'Je recommande la figure du matin. J’y suis mieux éclairé.',
 ['Comparer les deux méthodes de calcul','audit','Les barres décrivaient deux quantités différentes.'],
 ['Rédiger une interprétation prudente','work','Les limites du calcul sont visibles sous la figure.'],
 ['Laisser reposer le graphique','rest','Une nuit plus tard, la légende paraît enfin lisible.']],
 ['Retour à la ligne 47','Le script d’analyse fusionne deux tables. Le nombre de lignes vient de tripler.',
 'Le CROSS JOIN, c’est pour créer du lien social. On m’a mal formé.',
 ['Tester les clés avant chaque jointure','audit','Un doublon est identifié et un test protège la prochaine importation.'],
 ['Réécrire la requête ce soir','sprint','Les lignes sont justes. Le soleil se lève.'],
 ['Faire appel au service de données','hire','Une revue de code aboutit à un script plus robuste.']],
 ['Une invitation à enseigner','Un groupe veut apprendre à visualiser des données. Deux séances à préparer, la semaine même de ta remise.',
 'J’ai déjà écrit l’exercice. SELECT thon FROM placard WHERE porte = ouverte.',
 ['Assurer les séances financées','teach','Les questions des étudiants améliorent une de tes figures.'],
 ['Partager le cours et récupérer une soirée','break','Une collègue reprend la seconde séance.'],
 ['Réserver cette semaine à la thèse','work','Le chapitre illustré part en relecture.']],
 ['La conférence lointaine','On accepte ta communication. Le tarif du train vient de doubler et le diaporama contient 78 diapositives.',
 'Je peux en enlever 77. Il reste mon portrait.',
 ['Financer le déplacement et rencontrer le réseau','hire','Une conversation dans le train débloque la discussion.'],
 ['Demander une aide de mission','fund','Le dossier accepté laisse un reliquat pour la recherche.'],
 ['Présenter à distance et garder dix diapositives','pivot','Ton exposé tient enfin dans le temps imparti.']],
 ['Le mercredi sans fin','Ton calendrier contient trois réunions simultanées. Le ficus a perdu une feuille sur ton clavier.',
 'J’ai accepté les trois invitations. Je voulais voir ce que ça ferait.',
 ['Protéger deux jours sans réunion','rest','Le ficus et toi reprenez des couleurs.'],
 ['Déléguer la présentation au binôme','team','Vous répartissez le travail.'],
 ['Tenir les trois échéances à la suite','sprint','Le dossier avance. La plante attend toujours.']],
 ['Le premier article','L’équipe est prête à soumettre. La revue exige que chaque contribution soit explicitée.',
 'Ma contribution ? J’ai empêché le manuscrit de s’envoler pendant six mois.',
 ['Reconstituer qui a fait quoi','work','Les rôles sont relus et acceptés par les signataires.'],
 ['Organiser une dernière réunion de rédaction','team','Deux objections tombent avant même l’envoi.'],
 ['Reporter de quelques jours pour souffler','break','Tout le monde revient avec un regard neuf.']],
 ['Rapport du relecteur nº 2','« Travail prometteur. Merci de préciser les 38 points ci-dessous. » Le premier porte sur le titre. Le dernier sur le sens de la vie.',
 'Je tiens à nier toute implication. Mes rapports font 39 points minimum.',
 ['Faire un tableau des réponses et des preuves','audit','Chaque critique a sa réponse et un renvoi vers le texte.'],
 ['Préparer une réponse collective','team','Les collègues se répartissent les vérifications.'],
 ['Renvoyer une version courte et argumentée','rush','Le principal est traité. Les détails risquent de revenir.']],
 ['La pile des chapitres','Les fichiers sont impeccables séparément. Ensemble, ils contiennent quatre introductions et aucune transition.',
 'On pourrait les relier avec une ficelle. J’ai une ficelle.',
 ['Écrire le fil conducteur d’une traite','sprint','Un manuscrit complet se dessine enfin.'],
 ['Réorganiser le plan au tableau','work','Les répétitions apparaissent nettement.'],
 ['Faire une retraite de rédaction accompagnée','hire','La nouvelle structure résiste à une lecture extérieure.']],
 ['Un petit message du service des thèses','Ta fenêtre de dépôt dépend d’un calendrier interne. Le document joint porte le nom Calendrier_définitif_v8bis.',
 'La version v9 était trop définitive.',
 ['Bloquer une date et réserver une marge','pivot','Une semaine reste disponible pour un imprévu.'],
 ['Avancer la rédaction des annexes','sprint','Les annexes sont numérotées.'],
 ['Prendre le temps de faire relire le calendrier','break','Un créneau incompatible est repéré.']],
 ['La visite des données','Une collègue tente de reproduire ta figure principale à partir du dossier prévu à cet effet.',
 'Pourquoi la figure s’appelle-t-elle « ne_pas_ouvrir » ?',
 ['Rejouer intégralement le traitement','audit','La procédure est testée du début à la fin.'],
 ['Réserver quelques heures d’assistance','hire','Un environnement de travail reproductible est préparé.'],
 ['Expliquer les étapes en visioconférence','work','Les étapes implicites apparaissent enfin dans les notes.']],
 ['Le résumé impossible','On te demande de raconter trois ans de travail en 250 mots. Ton premier essai en compte 912.',
 'J’ai supprimé tous les espaces. Ça compte pour un mot.',
 ['Écrire pour un lecteur extérieur au domaine','work','La question, le résultat et la limite tiennent sur un écran.'],
 ['Tester ton résumé auprès du public','team','Une question simple fait disparaître deux paragraphes.'],
 ['Changer d’air avant la dernière coupe','rest','À ton retour, tu trouves une phrase pour les trois premières pages.']],
 ['Les légendes migratrices','À la conversion du manuscrit, chaque légende se retrouve sur la page qui suit sa figure.',
 'Ce sont des figures de style.',
 ['Corriger les styles une fois pour toutes','sprint','Tout est enfin à sa place. Tu as rêvé de sauts de page.'],
 ['Confier la mise en page à un atelier','hire','Le fichier est stable et accessible.'],
 ['Simplifier les figures pour les garder lisibles','pivot','L’impression en niveaux de gris fonctionne aussi.']],
 ['Deuxième tour','La revue réclame une dernière clarification avant de se prononcer. Il reste aussi le chapitre de discussion.',
 'J’ai répondu « bien reçu » à moi-même. Ça fait toujours un courriel de moins.',
 ['Réutiliser les arguments dans le chapitre','work','Un même raisonnement éclaire les deux textes.'],
 ['Finir les corrections ce soir','sprint','La nouvelle version est déposée.'],
 ['Ralentir pour vérifier les chiffres','audit','Une erreur de transcription est corrigée à temps.']],
 ['Le dépôt approche','La dernière lecture commence. Sur la table, un manuscrit épais, une pile de post-it et une tasse dangereusement pleine.',
 'Je fais la vérification des marges. La gauche est assez large pour ma patte.',
 ['Organiser une relecture croisée','team','Les coquilles les plus visibles disparaissent.'],
 ['Finir les corrections sans interruption','sprint','Le document est prêt à être relu une dernière fois.'],
 ['Ranger le bureau et récupérer','rest','Le manuscrit est en sécurité, loin de la tasse.']],
 ['Le jury blanc',`À peine assis, ton contradicteur reprend la toute première objection. « ${question} » Cette fois, il attend une réponse en deux phrases.`,
 'J’ai réservé le premier rang pour les questions qui fâchent.',
 ['Expliquer une limite avec un exemple','work','Le jury comprend exactement la portée de ton étude.'],
 ['Répéter avec un public extérieur','hire','Une remarque inattendue améliore la démonstration.'],
 ['Reconstruire les diapositives centrales','sprint','Tu disposes maintenant d’un exemple visuel précis.']],
 ['Le dossier sous le chat','Tu recherches les doubles des formulaires de consentement depuis deux ans. En se levant, le responsable administratif laisse apparaître une chemise cartonnée toute chaude.',
 'Je ne dormais pas dessus. J’assurais la conservation à température constante.',
 ['Comparer les versions au registre sécurisé','audit','Tu vérifies tout le registre et ranges les doubles en lieu sûr.'],
 ['Faire vérifier le classement à deux','team','L’équipe confirme les versions conservées. Le chat rend sa clé.'],
 ['Sécuriser les doubles et confirmer le registre','work','Tu documentes la vérification. La chemise est désormais sous clé.']],
 ['Le jour de la soutenance','La salle se remplit. Le micro fonctionne. Ta première diapositive apparaît et le jury attend. Tu as le temps de faire une dernière chose.',
 'Je suis venu pour te soutenir. Littéralement. Ta chaise a perdu une vis.',
 ['Répéter les trois phrases essentielles','work','Tu ouvres la séance sur ta question de départ.'],
 ['Marcher cinq minutes et respirer','rest','Tu entres dans la salle avec les idées claires.'],
 ['Vérifier la démonstration une dernière fois','sprint','La démonstration est prête. Le projecteur aussi.']]
 ].map(([title,story,cat,...opts],i)=>({month:i+1,title,story,cat,opts}))
}

// Une partie par DC. Seuls les choix sont conservés. Le journal est recalculé dans l’ordre.
const acMoves={
 // manuscrit, rigueur, énergie, moral, crédits fictifs
 work:[3,1,-4,-1,0],audit:[2,5,-5,-2,0],rush:[4,-5,-3,-2,0],
 sprint:[5,-1,-12,-8,0],team:[2,2,-2,6,-150],break:[1,-1,7,5,0],
 hire:[3,2,3,2,-350],rest:[1,0,17,8,0],pivot:[2,-1,3,-2,0],
 teach:[3,0,-6,5,200],fund:[1,1,-4,-3,450]
};
const acLabels=['Manuscrit','Rigueur','Énergie','Moral','Budget'];
const acInitial=[0,40,75,55,2400];
const acMoney=n=>n.toLocaleString('fr-FR')+' €';
function acShift(values,delta){
 return values.map((v,i)=>Math.max(0,Math.min(i===4?Infinity:100,v+delta[i])))
}
const acDiff=(a,b)=>a.map((v,i)=>b[i]-v);
const acAmount=(x,i)=>i===4?acMoney(x):x;
const acDelta=delta=>delta.map((v,i)=>v?acLabels[i]+' '+(v>0?'+':'−')+acAmount(Math.abs(v),i):'').filter(Boolean).join(' · ')||'Aucune variation';
// Les retombées arrivent à l’ouverture du mois, y compris si la sauvegarde est rechargée.
function acEcho(m,path){
 let source,story,change;
 const past=k=>path[k-1];
 switch(m){
 case 7:source=1;
 [story,change]=past(1)===2?['Ton déjeuner du premier mois paie. Une collègue t’offre un accès au colloque.',[0,0,0,3,150]]:
 past(1)===0?['Ta question bien délimitée tient déjà dans le titre de l’affiche.',[2,0,0,0,0]]:['Les deux références manquantes réclament une soirée.',[0,0,-5,0,0]];break;
 case 14:source=8;
 [story,change]=past(8)===2?['La ventilation de la cantine a couvert quelques extraits. Il faut les isoler.',[-2,0,-4,0,0]]:['Tes précautions acoustiques ont épargné presque toutes les séances.',[2,0,0,3,0]];break;
 case 16:source=11;
 [story,change]=[
 ['Les nouveaux horaires portent le groupe à 81. Ta collecte est complète.',[4,0,0,4,0]],
 ['Les associations ont réuni 67 volontaires. Tu documentes les absences.',[2,2,0,1,0]],
 ['Ton étude pilote à 13 éclaire les difficultés du protocole. Tu renonces à généraliser.',[0,4,2,0,0]]][past(11)];break;
 case 17:source=6;
 [story,change]=past(6)===2?['L’objection du pilote attend toujours sa vérification.',[-2,-3,0,0,0]]:['Le contrôle prévu au pilote donne un point de comparaison.',[2,3,0,0,0]];break;
 case 18:source=4;
 [story,change]=past(4)===2?['Seules les sources sont disponibles. Quatre étapes sont à refaire.',[-5,0,-6,-3,0]]:['La sauvegarde complète évite des jours de reconstruction.',[2,0,2,3,0]];break;
 case 19:source=9;
 [story,change]=past(9)===2?['Sans vocabulaire commun, les deux équipes doivent reprendre les consignes.',[-2,0,0,-2,0]]:['Ta collègue a gardé les exemples de votre collaboration.',[2,2,0,0,0]];break;
 case 21:source=13;
 [story,change]=past(13)===2?['Les colonnes mises de côté compliquent la fusion. Tu reprends le codage.',[-3,-2,-4,0,0]]:['Les définitions vérifiées réduisent le nombre de vérifications manuelles.',[2,0,3,0,0]];break;
 case 29:source=21;
 [story,change]=past(21)===1?['La requête écrite à l’aube fonctionne. Il reste à expliquer chaque étape.',[-2,0,-3,0,0]]:['La vérification de la jointure peut être rejouée.',[3,2,0,0,0]];break;
 case 32:source=26;
 [story,change]=past(26)===2?['Six objections laissées de côté refont surface.',[-3,0,-4,-3,0]]:['La première réponse détaillée épargne une nouvelle série de corrections.',[3,0,2,2,0]];break;
 case 35:source=3;
 [story,change]=past(3)===2?['Le classement des versions reste à faire. La journée sera longue.',[-2,0,-4,0,0]]:['Les numéros de version coïncident. Le registre est impeccable.',[1,2,0,3,0]];break;
 default:return null
 }
 return {source,story,change}
}
function acSim(n,path){
 const events=acEvents(n),log=[];
 let v=acInitial.slice(),echo=null;
 for(const scene of events){
 const before=v,m=scene.month;
 echo=acEcho(m,path);
 if(echo){
 v=acShift(v,echo.change);
 echo.delta=acDiff(before,v)
 }
 const choice=path[m-1];if(!Number.isInteger(choice))break;const item=scene.opts[choice];
 if(!item||v[4]+acMoves[item[1]][4]<0)break;
 const [label,move,note]=item,old=v;
 v=acShift(v,acMoves[move]);
 const tired=m<36&&(v[2]===0||v[3]===0);
 if(tired)v=acShift(v,[-7,0,24,16,0]);
 log.push({m,title:scene.title,choice,label,note:note+(tired?' Pause imposée dans le jeu. Tu récupères de l’énergie et du moral, mais sept points de manuscrit s’envolent.':''),delta:acDiff(old,v),echo,tired});
 echo=null
 }
 const done=log.length===36;
 const goals=[90,65,10,15],gaps=goals.map((goal,i)=>goal>v[i]?acLabels[i]+' · '+v[i]+'/'+goal:null).filter(Boolean);
 return {n,v,log,echo,scene:events[Math.min(log.length,35)],done,won:done&&!gaps.length,gaps,goals}
}
const acKey=n=>'hodace.accidents.1.dc'+n,acGames=new Map();
let acN=7,acPage=0,acMemory=false;
function acLoad(n){
 if(!acGames.has(n)){
 let a=[];
 try{a=JSON.parse(localStorage.getItem(acKey(n))||'[]')}catch{acMemory=true}
 acGames.set(n,Array.isArray(a)?acSim(n,a.slice(0,36)).log.map(x=>x.choice):[])
 }
 return acGames.get(n)
}
function acSave(path){
 acGames.set(acN,path);
 try{
 const key=acKey(acN),json=JSON.stringify(path);
 if(path.length)localStorage.setItem(key,json);else localStorage.removeItem(key);
 acMemory=localStorage.getItem(key)!==(path.length?json:null)
 }catch{acMemory=true}
}
window.addEventListener('storage',e=>{
 if(e.key&&!e.key.startsWith('hodace.accidents.1.dc'))return;
 for(let n=1;n<=15;n++)if(!e.key||e.key===acKey(n))acGames.delete(n);
 if(atlas==='accidents'&&!modal.open&&(!e.key||e.key===acKey(acN)))acRender()
});

// Bureau du responsable administratif. La fenêtre reprend le paysage de la ville de rattachement.
function acOffice(g){
 const m=g.scene.month,date=vtDate(g.n,m,9),ink='#182f3d',paper='#fff1ce',red='#bc402b';
 const outside=vtArt({places:[origin(docs[g.n-1])],date,m}).replace('class="vtArt"','x="80" y="12" width="575" height="252"').replaceAll('vtLight','acLight');
 const wilt=g.v[2]<30||[12,24,33,34,35].includes(m),pile=2+Math.floor(m/4);
 const stamp=g.done?(g.won?'SOUTENUE':'À REVOIR'):m===35?'RETROUVÉ !':'VISA DU CHAT';
 return `<button type="button" class="acOffice" data-act="acCat" aria-label="Lire la note du chat pour le mois ${m}" aria-controls="acMemo" aria-expanded="false">
 <svg viewBox="0 0 720 458" aria-hidden="true">
 <defs>
 <linearGradient id="acWall" x2="0" y2="1"><stop stop-color="#f8d697"/><stop offset="1" stop-color="#c88153"/></linearGradient>
 <linearGradient id="acDesk" x2="0" y2="1"><stop stop-color="#d99356"/><stop offset="1" stop-color="#995438"/></linearGradient>
 <pattern id="acStripes" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(35)"><path d="M1 0V8" stroke="#6b8eb2" opacity=".4" stroke-width="2"/></pattern>
 </defs>
 <rect width="720" height="458" fill="url(#acWall)"/>
 ${rep(27,i=>`<path d="M${i*28} 0v304" stroke="#9e6843" stroke-width="2" opacity=".13"/>`)}
 <rect x="69" y="-10" width="598" height="283" fill="#995e3f"/>
 <rect x="75" y="5" width="586" height="265" fill="#ffefc2"/>
 ${outside}
 <path d="M389 12v252M80 53h575" stroke="#fff0cb" stroke-width="9"/>
 <path d="M394 12v252M80 57h575" stroke="#b48b60" stroke-width="2"/>
 <path d="M63 260h609v20H63z" fill="#9d593c"/><path d="M63 260h609v9H63z" fill="#fff3d4"/>
 <path d="M670 0H628Q650 103 673 160Q629 263 641 300H720V0Z" fill="#275565"/>
 <path d="M657 0Q662 109 693 154Q676 215 679 295" fill="none" stroke="#1b414f" stroke-width="16"/>
 <path d="M662 148L720 143V165L667 169Z" fill="#daa354"/>
 <g transform="translate(22 29) rotate(-5 61 48)">
 <rect x="2" y="5" width="128" height="108" rx="8" fill="#945631" opacity=".5"/>
 <rect width="128" height="108" rx="8" fill="#fff6da"/>
 <path d="M0 32V7Q0 0 7 0H121Q128 0 128 7V32Z" fill="${red}"/>
 <path d="M18 -6V9M110 -6V9" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
 <text x="64" y="24" font-size="21" font-weight="700" fill="white" text-anchor="middle">MOIS</text>
 <text x="64" y="91" fill="${ink}" font-family="Georgia" font-size="66" text-anchor="middle">${String(m).padStart(2,'0')}</text></g>
 <g transform="translate(108 269)">
 <g transform="rotate(${wilt?-27:0} 0 0)"><path d="M0 0Q-15 -85 17 -117M-5 -27Q-47 -95-75 -83M-6 -46Q30 -80 55 -55" stroke="#296456" stroke-width="5" fill="none"/>
 ${[[-61,-81,wilt?135:207],[-7,-73,wilt?162:221],[13,-111,wilt?48:-27],[39,-61,wilt?78:-14],[-7,-18,wilt?38:4]].map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q25-34 61-5Q28 22 0 0" fill="${i%2?'#12685a':'#398363'}"/><path d="M2 0L42 -7" stroke="#b4cc7f" stroke-width="2"/></g>`).join('')}</g>
 <path d="M-45 -10H45L31 54H-31Z" fill="#b6432b"/><path d="M-50 -19H50V-3H-50Z" fill="#eb7044"/><path d="M-31 6H-5L-9 49H-24Z" fill="#ff9766"/></g>
 <path d="M225 308V228Q225 194 268 194H447Q489 194 489 226V308" fill="#815039" stroke="#643e32" stroke-width="9"/>
 <path d="M-10 302H730V458H-10Z" fill="url(#acDesk)"/>
 <path d="M0 306H720M0 363H720M0 443H720" stroke="#824533" stroke-width="3"/>
 <ellipse cx="355" cy="362" rx="324" ry="38" fill="#582c28" opacity=".26"/>
 <path d="M150 343H530L593 441H105Z" fill="#22575a" stroke="#f3c383" stroke-width="4"/>
 <g transform="translate(347 72)" stroke-linecap="round" stroke-linejoin="round">
 <path class="acTail" d="M-78 224C-201 255-151 147-199 147Q-237 147-215 184" stroke="${ink}" stroke-width="24" fill="none"/>
 <path d="M-115 248Q-124 158-51 148H48Q112 149 124 248Z" fill="#244773" stroke="${ink}" stroke-width="6"/>
 <path d="M-115 248Q-124 158-51 148H48Q112 149 124 248Z" fill="url(#acStripes)"/>
 <path d="M-58 150L0 246 62 148" fill="${paper}"/>
 <path d="M-61 151L-81 173-51 185-66 202-2 246ZM63 152L86 177 55 185 72 201 2 246Z" stroke="#112f49" stroke-width="4" fill="#436386"/>
 <path d="M-22 174L0 195 20 174ZM0 181L-15 225 0 244 15 225Z" fill="#dd5834"/>
 <g class="acHead">
 <path d="M-101 89L-111 10Q-111-1-96 6L-53 40Q-5 24 55 40L100 6Q113-1 110 21L101 90C130 211-131 211-101 89Z" fill="${ink}"/>
 <path d="M-94 67L-101 22-65 47M66 47L99 22 94 67" fill="#dc8069"/>
 <path d="M-83 128L-135 119M-84 136L-138 147M80 130L134 117M82 140L136 148" stroke="${ink}" stroke-width="4"/>
 <g class="acEyes">${[-44,44].map(x=>`<ellipse cx="${x}" cy="95" rx="23" ry="26" fill="#ffd46a"/><ellipse cx="${x+4}" cy="96" rx="9" ry="23" fill="${ink}"/><circle cx="${x+9}" cy="85" r="5" fill="white"/>`).join('')}</g>
 <g transform="rotate(-5 0 118)" fill="#c4e6ed" fill-opacity=".12" stroke="#ffdda0" stroke-width="5">
 <rect x="-89" y="103" width="75" height="42" rx="18"/><rect x="14" y="103" width="75" height="42" rx="18"/><path d="M-14 114Q0 107 14 114M-89 112L-101 106M89 112L102 106M-73 115l-6 10M33 115l-6 10"/></g>
 <path d="M-10 130Q0 126 10 130L0 140Z" fill="#efa085"/><path d="M-15 145Q-7 153 0 140Q8 154 18 143" stroke="${paper}" fill="none" stroke-width="3"/>
 ${g.won?'<path d="M-118 29L-8-6 118 26 1 61Z" fill="#17283c" stroke="#ffc357" stroke-width="4"/><path d="M0 26L114 31V77" stroke="#ffbf40" stroke-width="5" fill="none"/><circle cx="114" cy="84" r="9" fill="#fcb241"/>':''}
 </g>
 <g transform="translate(-53 214) rotate(6)"><rect x="-52" width="110" height="41" rx="6" fill="#ffedbf" stroke="${ink}" stroke-width="3"/>
 <text x="3" y="27" text-anchor="middle" fill="#1a3444" font-size="19" font-weight="bold">ADMIN.</text></g>
 <ellipse cx="-104" cy="262" rx="36" ry="22" fill="${ink}"/><path d="M-119 275v-9M-105 279v-11" stroke="#5c7480" stroke-width="3"/>
 </g>
 <g transform="translate(577 341)">
 ${rep(pile,i=>`<g transform="translate(${(i*7)%27} ${-i*19}) rotate(${i%3-1})"><rect width="132" height="21" rx="4" fill="${['#953e32','#1c5269','#d49b34','#438673'][i%4]}"/><path d="M9 5H132V17H9Z" fill="#ffedc4"/><path d="M18 10H121" stroke="#c59d76" stroke-width="2"/></g>`)}
 </g>
 <g transform="translate(142 381) rotate(-5)">
 ${rep(2+Math.floor(g.v[0]/10),i=>`<path d="M${i%4*3} ${-i*4}h128l16 30H-6Z" fill="#fff3d2" stroke="#b49772" stroke-width="2"/>`)}
 <path d="M-10 -${g.v[0]*.4}H130L153 31H-14Z" fill="#e1a938"/>
 <text x="66" y="20" font-size="19" fill="#453121" text-anchor="middle" font-weight="700">DC${g.n}</text></g>
 <path d="M343 325L508 312 555 407 374 429Z" fill="${paper}" stroke="#c48b51" stroke-width="2"/>
 <g transform="translate(451 382) rotate(-9)" fill="${red}"><rect x="-74" y="-17" width="148" height="35" rx="4" stroke="${red}" stroke-width="3" fill="none"/><text y="7" text-anchor="middle" font-size="18" font-weight="bold">${stamp}</text></g>
 <g class="acStamp"><path d="M421 305H456L465 335H412Z" fill="#9f4827"/><rect x="390" y="327" width="99" height="20" fill="#603626" rx="5"/><path d="M390 345H489" stroke="${red}" stroke-width="5"/>
 <ellipse cx="438" cy="299" rx="23" ry="28" fill="#9c3924" stroke="#692f24" stroke-width="3"/><path d="M437 281q-10 0-11 12" stroke="#ef9b6d" stroke-width="5" fill="none"/>
 <path d="M459 278Q510 274 483 305Q448 328 439 306Q430 285 459 278Z" fill="${ink}"/></g>
 <g transform="translate(69 345)"><path d="M43 13C86 5 80 46 44 43" fill="none" stroke="#fff1d2" stroke-width="10"/>
 <rect x="-19" y="0" width="70" height="62" rx="13" fill="#fff1d2"/><ellipse cx="16" cy="4" rx="34" ry="7" fill="#442520"/><text x="16" y="43" fill="#90312a" font-size="19" text-anchor="middle" font-weight="700">SQL</text></g>
 </svg><span>Note du chat <b>+</b></span></button>`
}

paths.acCase='M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M11 13v3h2v-3';
const acBtn=(act,t,id=0,c='outline',x='')=>b('ac'+act,t,c,tagAttr(id)+' '+x);
const acLink=n=>acBtn('From',icon('acCase')+' Les accidents de la recherche',n);
const acHash=()=>'#accidents-DC'+acN+(acPage?'-journal':'');
function acRestore(n,j){
 acN=Number.isInteger(n)&&docs[n-1]?n:7;acPage=j===1?1:0
}
function acRoute(){
 const m=location.hash.match(/^#accidents(?:-DC([1-9]|1[0-5])(-journal)?)?$/i);
 if(!m)return false;
 acRestore(+m[1],m[2]?1:0);setAtlas('accidents');return true
}
function acGo(n,j=0){
 rememberHere();acRestore(n,j);setAtlas('accidents');finishWalk();$('#acTitle')?.focus({preventScroll:true})
}
function acStats(g){
 return `<div class="acStats">${g.v.map((v,i)=>`<div class="acStat ${i<4&&v<g.goals[i]&&(i>1||g.done)?'acWarn':''}"><div><strong>${acLabels[i]}</strong><b>${acAmount(v,i)}${i===4?'':'<small> / 100</small>'}</b></div><div class="acMeter"><span style="width:${i===4?Math.min(100,v/24):v}%"></span>${i<4?'<i style="left:'+g.goals[i]+'%"></i>':''}</div></div>`).join('')}</div>`
}
const acEnding=g=>g.won?'Thèse soutenue !':g.v[0]<90?'Dépôt reporté':g.v[1]<65?'Révisions demandées':'Une pause avant de soutenir';
function acOutcome(g){
 const rests=g.log.filter(r=>r.tired).length;
 return `<div class="trKicker">Mois 36 · Verdict du jeu</div><h2 tabindex="-1" id="acEvent">${acEnding(g)}</h2>
 <p>${g.won?'Le jury applaudit. Tu viens de défendre ton travail sur '+acTopics[g.n-1][0]+'. Au fond, le chat cherche où faire signer ton diplôme.':'Le jury fictif te laisse du temps pour reprendre la suite. Seuils manquants dans ta partie : '+g.gaps.join(' · ')+'.'}</p>
 <p>${g.won?'Tu peux relire ton parcours et tenter un autre doctorat.':g.v[0]<90?'Essaie de réserver des mois à la rédaction ou de financer une aide ponctuelle.':g.v[1]<65?'Pour une nouvelle tentative, donne plus de place aux contrôles et aux relectures.':'Préserve une réserve de moral et d’énergie pour le dernier mois.'}</p>
 <p><b>${rests}</b> pause${rests===1?'':'s'} imposée${rests===1?'':'s'} · <b>${g.log.filter(r=>r.echo).length}</b> décisions revenues dans l’histoire.</p>
 <div class="vtRow">${acBtn('Copy',icon('note')+' Copier mon bilan',0,'solid')+acBtn('Journal','Relire mes choix')+acBtn('Reset','Rejouer')}</div>`
}
function acMonth(g){
 const s=g.scene;
 return `<div class="trKicker">Mois ${s.month} sur 36 · Année ${Math.ceil(s.month/12)}</div>
 <h2 tabindex="-1" id="acEvent">${s.title}</h2><p>${s.story}</p>
 ${g.echo?`<aside class="acEcho"><b>Suite du mois ${g.echo.source}</b> · ${g.echo.story}<small>Déjà appliqué · ${acDelta(g.echo.delta)}</small></aside>`:''}
 <div class="acChoices">${s.opts.map(([text,move],i)=>{
 const effect=acMoves[move],blocked=g.v[4]+effect[4]<0;
 return acBtn('Choose',`<span>${'ABC'[i]}</span><span><strong>${text}</strong><small>${blocked?'Budget insuffisant · ':''}${acDelta(effect)}</small></span>`,i,'acOption','data-month="'+s.month+'" '+(blocked?'disabled':''))
 }).join('')}</div>`
}
function acLast(row){
 return row?`<div class="acLast"><b>Mois ${row.m} · ${row.label}</b><p>${row.note}</p><small>${acDelta(row.delta)}</small></div>`:''
}
function acPlay(g){
 const m=g.scene.month;
 return `<div class="acPlay">
 <div class="acDesk">${acOffice(g)}
 <div class="acMemo" id="acMemo" hidden role="status">${g.won?'J’ai signé le diplôme. C’est moi le docteur, du coup ?':g.done?'J’ai demandé une prolongation. Le fauteuil est déjà réservé.':g.scene.cat}</div>
 <div class="acCalendar"><div><strong>${esc(docs[g.n-1].city)} · ${vtDate(g.n,m,9).name}</strong><span>${g.log.length} / 36 décisions</span></div>
 <div class="acMonths" aria-hidden="true">${rep(3,y=>`<div>${rep(12,j=>'<i class="'+(y*12+j<g.log.length?'past':y*12+j===g.log.length?'now':'')+'"></i>')}</div>`)}</div></div>
 ${g.log.length?acLast(g.log.at(-1)):`<div class="acLast"><b>Ta mission</b><p>Une décision par mois. Tiens jusqu’à la soutenance en gardant un manuscrit solide et de l’énergie. Clique sur le chat à tes risques et périls.</p></div>`}</div>
 <section class="acPanel" aria-live="polite">${g.done?acOutcome(g):acMonth(g)}</section>
 </div>`
}
function acJournal(g){
 return `<section class="acJournal"><div class="acLine"><h2>Mon journal · DC${g.n}</h2><div class="vtRow">${acBtn('Copy',icon('note')+' Copier mon bilan')+acBtn('Back',g.done?'Voir le verdict':'Reprendre au mois '+g.scene.month,0,'solid')}</div></div>
 ${g.log.length?'':'<p>Ton premier choix apparaîtra ici, avec ses conséquences.</p>'}
 ${g.echo?`<aside class="acEcho">À l’ouverture du mois ${g.scene.month} · ${g.echo.story} <small>${acDelta(g.echo.delta)}</small></aside>`:''}
 <div class="acEntries">${g.log.slice().reverse().map(r=>`<article><h3>${r.title}</h3>${r.echo?`<p>Suite du mois ${r.echo.source} · ${r.echo.story}</p><small>${acDelta(r.echo.delta)}</small>`:''}${acLast(r)}</article>`).join('')}</div></section>`
}
function acText(g){
 return ['Atlas HODACE · Les accidents de la recherche · '+version,'Jeu de fiction · DC'+g.n+' · '+docs[g.n-1].title,g.done?acEnding(g):'En cours · mois '+g.scene.month,acLabels.map((t,i)=>t+' '+acAmount(g.v[i],i)).join(' · '),'Seuils fictifs · manuscrit 90, rigueur 65, énergie 10, moral 15.',
 ...g.log.map(r=>['','Mois '+r.m+' · '+r.title,...(r.echo?['Suite du mois '+r.echo.source+' · '+r.echo.story+' '+acDelta(r.echo.delta)]:[]),r.label+' — '+r.note,acDelta(r.delta)].join('\n')),g.echo?'À l’ouverture du mois '+g.scene.month+' · '+g.echo.story+' '+acDelta(g.echo.delta):''].join('\n')
}
function acRender(){
 const g=acSim(acN,acLoad(acN)),d=docs[acN-1];
 host.className='acHost';
 host.innerHTML=`<div class="vtWrap acWrap">
 <div class="vtHead"><div><div class="trKicker">S’orienter · Jeu de gestion · Fiction</div><h1 id="acTitle" tabindex="-1">Les accidents de la recherche</h1></div>
 <div class="vtRow">${acBtn('Undo',icon('west')+' Annuler mon choix',0,'outline',g.log.length?'':'disabled')+(acPage?acBtn('Back','Retour au bureau',0,'solid'):acBtn('Journal',icon('book')+' Mon journal',0,'solid'))}</div></div>
 <div class="vtDeck acBoard"><div class="acLine acBar"><select aria-label="Choisir le doctorat de la partie" id="acSelect">${options(docs.map(z=>[z.id,hcTitle(z.id)+' · '+z.city]),acN)}</select>
 <details id="acRules"><summary>Règles du jeu</summary>
 <p>Ton but est de soutenir en 36 décisions. À la fin du mois 36, atteins au moins 90 de manuscrit, 65 de rigueur, 10 d’énergie et 15 de moral. Les traits sur les jauges indiquent les seuils.</p>
 <p>Chaque option annonce ses effets directs avant plafonnement des quatre jauges entre 0 et 100. Le budget de départ de 2 400 € est fictif. Une dépense trop élevée est indisponible. Des choix ont des effets différés, annoncés au début du mois concerné.</p>
 <p>Avant le dernier mois, tomber à zéro d’énergie ou de moral impose une pause dans le jeu (−7 de manuscrit, +24 d’énergie, +16 de moral). Annuler mon choix remonte d’une décision, conséquences comprises. Chaque DC garde sa partie.</p></details></div>
 ${acStats(g)}
 <div class="acGoal">Objectif au mois 36 · Manuscrit ≥ 90 · Rigueur ≥ 65 · Énergie ≥ 10 · Moral ≥ 15</div>
 ${acPage?acJournal(g):acPlay(g)}</div>
 <div role="status" id="acMsg"></div><textarea hidden readonly id="acCopy" rows="7" aria-label="Bilan à copier"></textarea>
 <div class="acLine acFooter"><small role="status">${acMemory?'Stockage indisponible. Copie ton bilan avant de quitter.':'Sauvegarde automatique dans ce navigateur · Une partie par doctorat'}</small>
 ${g.log.length?acBtn('Reset','Recommencer le DC'+acN,0,'acClear'):''}</div>
 <div class="vtRow">${b('detail','Fiche DC'+acN,'outline',tagAttr(acN))+vtButton('Home',icon('vtClock')+' Mes 36 mois',acN)+frLink(acN)}</div>
 <p class="acFine">Scénario commun aux 15 doctorats, avec des questions propres à chacun. Calendrier illustratif, seuils et budgets inventés pour le jeu. Les conditions réelles de soutenance dépendent de l’établissement.</p></div>`;
 $('#acSelect').onchange=e=>{acGo(+e.target.value,acPage);$('#acSelect').focus({preventScroll:true})};
}
function acRefresh(){
 const rules=$('#acRules').open;
 acRender();$('#acRules').open=rules;
 const t=$('#acEvent')||$('#acTitle');t.focus({preventScroll:true});
 const board=$('.acBoard'),mobile=matchMedia('(max-width:820px)').matches;
 if(mobile&&!acPage){
 const panel=$('.acLast')||$('.acPanel');
 panel.scrollIntoView({block:'start'})
 }else if(board.getBoundingClientRect().top<80)board.scrollIntoView({block:'start'})
}
async function acAction(a,el){
 const id=+el.dataset.id;
 if(a==='acHome')return acGo(acN);
 if(a==='acFrom')return acGo(id);
 if(a==='acJournal')return acGo(acN,1);
 if(a==='acBack')return acGo(acN);
 const path=acLoad(acN),g=acSim(acN,path);
 if(a==='acChoose'){
 if(g.done||+el.dataset.month!==g.scene.month||!host.contains(el)||el.disabled)return;
 acSave([...path,id]);acRefresh();return
 }
 if(a==='acUndo'&&path.length){acSave(path.slice(0,-1));acRefresh();return}
 if(a==='acReset'&&confirm('Effacer les décisions du DC'+acN+' et revenir au premier mois ?')){
 acSave([]);acPage=0;acRender();finishWalk(false);window.scrollTo(0,0);$('#acTitle').focus({preventScroll:true});return
 }
 if(a==='acCat'){
 const out=$('#acMemo');out.hidden=!out.hidden;
 el.setAttribute('aria-expanded',String(!out.hidden));el.querySelector('b').textContent=out.hidden?'+':'−';
 if(!out.hidden)out.scrollIntoView({block:'nearest'});return
 }
 if(a==='acCopy'){
 const txt=acText(g),msg=$('#acMsg'),out=$('#acCopy');el.parentElement.after(msg,out);out.hidden=true;
 try{await navigator.clipboard.writeText(txt);msg.textContent='Bilan copié · '+path.length+' décisions.'}
 catch{out.value=txt;out.hidden=false;out.focus();out.select();msg.textContent='Texte prêt à copier avec Ctrl+C ou ⌘C.'}
 msg.scrollIntoView({block:'nearest'})
 }
}
