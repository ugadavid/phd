// Scènes imaginées et pistes de recherche de l’Atlas. Les deux notices renvoient à frPapers, dans le même ordre.
const frDebates=[
['Parole intérieure','Qui choisit la langue de ta petite voix ?',
'Tu prépares un cours en anglais. Tu te dis « don’t forget the slides ». En renversant ton café, tu te grondes en français. Pourquoi ce changement ?',
'La langue de l’enfance','Les mots appris très tôt pourraient revenir spontanément, surtout quand l’émotion monte.',
'La langue du moment','Le contexte réactive le vocabulaire le plus disponible. Après une matinée de travail en anglais, même la liste des courses pourrait suivre.',
'Dans les réponses de 1 454 personnes plurilingues, l’usage intérieur d’une langue est lié entre autres à sa maîtrise déclarée et à son usage social.',
'Cette synthèse rapporte une préférence générale pour la première langue dans des questionnaires. Elle reprend une partie des mêmes travaux.',
'Une préférence déclarée après coup peut masquer les changements de langue au fil de la journée.',
'Interroger les mêmes personnes à des moments aléatoires, au travail et à la maison. Comparer à émotion semblable, puis à contexte semblable.',
'Je pense en français. Sauf à 6 h 02. Là, je pense en ouvre-boîte.'],
['Compréhension orale','Pour mieux comprendre, faut-il ralentir les mots ou allonger les silences ?',
'Tu prépares deux versions d’une annonce de gare en italien. Tu as trois secondes de plus. Où les places-tu pour que les voyageurs retiennent le bon quai ?',
'Étirer les syllabes','Une articulation plus lente pourrait aider à distinguer les sons et à reconnaître les mots qui se suivent.',
'Ménager des pauses','Garder le rythme naturel des mots et espacer les groupes de sens laisserait le temps de relier les informations.',
'Chez des apprenants japonais d’anglais de niveau intermédiaire faible, des pauses de 450 ms ont aidé. Ralentir l’articulation n’a pas toujours aidé.',
'Dans des récits de films, les locuteurs allongent leurs pauses face à un interlocuteur non natif. Ceux qui réussissent l’échange ne changent pas nécessairement leur débit global.',
'Adapter sa parole et faciliter la compréhension sont deux observations distinctes. Les résultats peuvent varier selon le niveau et la langue.',
'Faire écouter plusieurs annonces de durée identique en alternant les versions entre groupes de niveau comparable. Tester les mots reconnus et le trajet retenu.',
'J’ai essayé « croooooquettes ». Le délai de livraison reste scandaleux.'],
['Mémoire et âge','Ce qu’on entraîne en cours de langue sert-il aussi ailleurs ?',
'Après un trimestre, un groupe de retraités retient de mieux en mieux les mots italiens. Une participante demande si cela l’aidera aussi à se souvenir de ses rendez-vous.',
'Un gain qui se transfère','Chercher un mot et écarter ses concurrents pourrait entraîner des mécanismes sollicités dans d’autres tâches.',
'Un gain ciblé','Les stratégies apprises pourraient surtout servir pour le vocabulaire pratiqué. Le plaisir du cours compte aussi.',
'Un essai avec 160 adultes de 65 à 75 ans en bonne santé n’a trouvé aucun avantage substantiel de l’italien sur la relaxation pour la mémoire ou l’intelligence.',
'Un autre essai ne trouve pas de gain global sur les mesures ciblées. Une analyse exploratoire suggère un bénéfice en inhibition chez certains participants aux scores initiaux plus faibles.',
'Cet indice exploratoire demande confirmation. Ces essais ne répondent pas directement à la question de la faisabilité chez des personnes présentant des troubles cognitifs.',
'Comparer deux ateliers aussi stimulants socialement. Prévoir à l’avance les analyses par niveau initial et mesurer séparément assiduité, vocabulaire et mémoire quotidienne.',
'Je retiens « dîner » dans sept langues. Pour la date du vaccin, les résultats restent décevants.'],
['Émotions','Est-ce la langue étrangère qui met l’émotion à distance ?',
'Tu racontes en anglais un exposé qui t’a embarrassé. Tu le vis déjà mieux. Tu remarques aussi que tu as décrit la salle au lieu de parler de ta honte.',
'Le recul vient de la langue','Les mots de la seconde langue pourraient réveiller moins directement les sensations associées au souvenir.',
'Le récit change la donne','Nommer des objets, décrire ses émotions ou réinterpréter un événement pourrait changer l’effet du passage d’une langue à l’autre.',
'Face à un stimulus phobique, une réinterprétation en langue étrangère modifie le ressenti déclaré. L’activité électrique de la peau ne distingue pas les langues.',
'Une autre expérience observe un avantage de la seconde langue quand on nomme le contenu de l’image. Il disparaît quand on nomme l’émotion.',
'Le ressenti et les réactions corporelles peuvent diverger. Reste à comprendre comment ces effets évoluent selon l’âge.',
'Croiser deux langues et deux consignes sur des scènes comparables. Mesurer séparément le ressenti et les réactions corporelles dans plusieurs groupes d’âge.',
'En anglais, « vacuum cleaner » ne me fait aucune peur. Une fois branché, il redevient parfaitement bilingue.'],
['Bégaiement et bilinguisme','Pourquoi le bégaiement varie-t-il d’une langue à l’autre ?',
'Une personne bilingue raconte la même anecdote en italien et en anglais. Le nombre de blocages change. Elle parle aussi beaucoup plus souvent italien.',
'Le poids de la pratique','La facilité à retrouver les mots dans la langue dominante pourrait modifier la fréquence des blocages.',
'La structure des langues','Certains enchaînements de sons ou certaines constructions pourraient poser des difficultés particulières, même à maîtrise comparable.',
'Une revue systématique relève le rôle de la dominance et de la maîtrise. Les données étayent beaucoup moins l’explication par la structure de chaque langue.',
'Une revue de 50 travaux sur des enfants bilingues rapporte des résultats variables sur les liens entre compétence linguistique et sévérité du bégaiement.',
'Les deux pistes ont un appui inégal. Ces travaux ne permettent pas de prédire un transfert d’entraînement chez l’adulte ni de conclure sur le bredouillement.',
'Comparer des bilingues de dominance inversée sur les mêmes tâches, à difficulté contrôlée. Repérer où surviennent les blocages dans chaque langue.',
'J’ai compté toutes les pauses de mon collègue. Il dormait. Je retire mon graphique.'],
['Intercompréhension','Deux langues proches se comprennent-elles aussi bien dans les deux sens ?',
'À Venise, Ana devine le sens de plusieurs mots italiens. Luca peine à reconnaître leurs équivalents espagnols. Pourtant, sur le papier, la paire de mots est la même.',
'Des indices asymétriques','Un son perdu ou une terminaison familière peut rendre la forme d’origine plus facile à deviner dans un sens.',
'Une oreille déjà entraînée','Séries, chansons et voyages ont peut-être donné à Ana une avance dont elle n’a même pas conscience.',
'Sur 70 paires de langues européennes, l’exposition compte beaucoup. Quand elle est faible, la distance entre les vocabulaires explique une part importante des écarts.',
'Dans cette enquête européenne apparentée, certaines asymétries persistent avec peu d’exposition, notamment chez les roumanophones écoutant l’italien ou l’espagnol.',
'Comprendre un texte laisse des indices que le mot isolé ne donne pas. Les deux analyses portent sur des données liées.',
'Tester les mêmes paires dans les deux sens, à exposition comparable, d’abord à l’oral puis à l’écrit avec des listes alternées.',
'En italien, « gatto » me paraît transparent. Pour « interdit de monter sur la table », je réclame davantage de contexte.'],
['Prononciation et écoute','Mieux prononcer aide-t-il à mieux comprendre ?',
'À Barcelone, tu aides une étudiante à faire ressortir les mots importants en anglais. Elle comprend mieux le dialogue travaillé. Et demain, face à une voix inconnue dans le métro ?',
'L’oreille apprend aussi','En produisant les accents de la phrase, elle apprendrait à repérer les mêmes indices chez une personne qu’elle n’a jamais entendue.',
'Le dialogue est devenu familier','À force de répéter, elle anticipe les mots de cet exercice. Le bénéfice pourrait s’arrêter à la porte de la classe.',
'Un groupe entraîné à la prononciation comprend mieux après des séances sur l’accentuation et le découpage des phrases. L’écart disparaît aux tests suivants.',
'Une revue systématique relève des progrès en prononciation après entraînement. Elle évalue la parole produite, ce qui laisse la question de l’écoute ouverte.',
'Un avantage de courte durée peut tenir à l’attention portée aux accents. On ignore encore ce qui persiste avec des phrases et des voix nouvelles.',
'Donner autant d’écoute aux deux groupes. Un seul travaille sa prononciation. Un mois plus tard, croiser phrases connues et inédites avec voix familières et nouvelles.',
'J’ai enfin distingué « ship » de « sheep ». J’attends toujours qu’on m’explique pourquoi le mouton a une cabine.'],
['Voix de synthèse','Progresserais-tu davantage en imitant ta propre voix ?',
'Deux modèles prononcent la même phrase avec la même intonation. Le premier a le timbre de ton professeur. Le second, fabriqué avec ton accord, a le tien.',
'Se reconnaître aide','Une voix proche de la tienne pourrait rendre la cible plus facile à reproduire et te donner envie de recommencer.',
'Le modèle donne le rythme','Si les accents et la mélodie sont aussi nets, une voix différente pourrait offrir les mêmes repères.',
'Chez 35 étudiants polonais, l’entraînement par auto-imitation est associé à une amélioration du débit. Cet indicateur ne couvre qu’une partie de la prononciation.',
'Une étude sur les voix modifiées rapporte une mélodie plus variée après entraînement avec sa propre voix et des lectures mieux évaluées six semaines plus tard.',
'Une phrase lue peut être soigneusement préparée. Reste à isoler le rôle du timbre dans une conversation improvisée.',
'Faire varier le timbre en conservant la même prosodie et le même nombre de répétitions. Faire évaluer à l’aveugle une conversation inédite plusieurs semaines après.',
'J’ai cloné mon miaulement pour réclamer deux dîners. Ils ont reconnu le timbre et divisé la ration par deux.'],
['Dialogue et IA','Parler plus longtemps avec une IA, est-ce mieux dialoguer ?',
'Une étudiante enregistre deux séances en anglais. Avec un agent vocal, ses phrases coulent sans accroc. Avec une camarade, elle s’interrompt souvent, mais toutes les deux finissent par résoudre l’énigme.',
'La fluidité se construit en parlant','Des tours de parole plus longs pourraient aider à enchaîner les idées et à trouver ses mots plus vite.',
'Le dialogue se construit à deux','Couper la parole pour demander une précision, reformuler et réparer un malentendu sont aussi des compétences à exercer.',
'Dans un jeu des différences avec 78 apprenants d’allemand, les tours sont plus longs et plus fluides avec l’IA. Entre humains, la parole est mieux répartie.',
'Une méta-analyse sur l’oral relève que les effets varient selon le système, le mode d’échange et la liberté laissée dans le contenu des réponses.',
'Une conversation réussie avec un agent ne dit pas ce qui se passe ensuite avec une personne qui hésite, contredit ou comprend de travers.',
'Après deux entraînements de même durée, proposer à tous un nouveau partenaire humain. Mesurer le débit, les malentendus résolus et la réussite commune.',
'Mon IA m’a laissé parler quarante minutes sans m’interrompre. Le micro était coupé.'],
['Évaluation de l’oral','À qui appartient le silence entre deux répliques ?',
'Un logiciel attribue huit dixièmes de seconde de silence à Lina et baisse sa note. Son partenaire venait de dire « attends… ». Lina cherchait-elle ses mots ou lui laissait-elle finir sa phrase ?',
'Une hésitation individuelle','À l’intérieur d’une phrase, une pause peut indiquer que le locuteur cherche un mot. Sa position pourrait aider à évaluer l’aisance.',
'Un ajustement à deux','À la frontière des répliques, la même durée peut ménager la place de l’autre. Le débit du partenaire change aussi l’impression produite.',
'Chez les mêmes personnes, plusieurs mesures des pauses en cours de proposition varient selon qu’elles racontent une histoire ou répondent à un entretien.',
'Des intervalles plus longs entre répliques font baisser les notes de fluidité pour une parole lente, mais peuvent les améliorer pour une parole native rapide.',
'Ces mesures portent sur des silences différents. Aucune ne fournit à elle seule une règle pour attribuer un niveau individuel.',
'Faire entendre les mêmes répliques avec différents partenaires. Comparer les notes humaines et automatiques en séparant pauses internes et transitions.',
'J’ai fait une jointure entre les deux répliques. Le silence est revenu deux fois. Qui a oublié la clé primaire ?'],
['Accessibilité visuelle','Quand tout est utile à regarder, où poser les yeux ?',
'Dans une vidéo d’anglais, une personne signe, un sous-titre défile et une flèche indique un détail sur une carte. Tu dois choisir ce qui reste visible au même instant.',
'Tout laisser accessible','Présenter plusieurs indices simultanés laisse à chacun la liberté de choisir sa source et de vérifier un mot.',
'Décaler les indices','Faire apparaître la carte juste après la phrase pourrait éviter de manquer un geste en lisant le sous-titre.',
'Chez des personnes sourdes ou malentendantes utilisant une langue des signes, des vidéos avec interprétation signée ont été mieux comprises avec sous-titres.',
'Une revue des études du regard décrit les déplacements visuels entre texte et image. Suivre une information peut faire manquer une partie de l’autre.',
'Comprendre une vidéo et apprendre à réutiliser un mot anglais sont deux objectifs distincts. Les préférences individuelles comptent.',
'Concevoir les versions avec des adultes sourds ou malentendants. À contenu et durée identiques, comparer compréhension, réemploi différé et confort déclaré.',
'On m’a demandé de suivre trois choses à la fois. Je propose qu’on commence par arrêter le pointeur laser.'],
['Décision collective','Prendre la parole, est-ce peser sur la décision ?',
'Un conseil étudiant autorise chacun à présenter ses idées dans la langue de son choix. Les interventions se multiplient. Le compte rendu final, lui, reste dans une seule langue.',
'Ouvrir la discussion','Pouvoir changer de langue pourrait permettre à davantage de personnes de proposer une solution et de la défendre.',
'Suivre le sort des idées','Si les propositions se perdent au moment de la reformulation, la décision peut rester entre les mains des mêmes personnes.',
'Dans une université chinoise, les étudiants décrivent des attitudes neutres à positives envers le recours à plusieurs langues et des besoins d’aide à la compréhension.',
'Une enquête auprès de 705 étudiants relie les pratiques plurilingues des enseignants à un engagement plus élevé. Une association ne démontre pas la causalité.',
'Ni l’engagement déclaré en cours ni le temps de parole ne disent qui a influencé une décision collective.',
'Alterner les réunions avec et sans reformulation multilingue. Suivre chaque proposition depuis sa première formulation jusqu’au vote, y compris les idées reprises par autrui.',
'Ma proposition figure bien au procès-verbal. « Ouvrir la fenêtre » est devenu « envisager une réflexion sur l’aération ».'],
['Langues familiales','Une langue familiale entre en classe. Qu’est-ce qui change ?',
'Une élève compare un proverbe familial à une expression catalane. Elle prend la parole pour la première fois. Une semaine après, tu veux savoir ce que la classe en a retiré.',
'Une place dans le groupe','La reconnaissance d’un savoir familial pourrait modifier qui ose participer, qui explique et qui se sent légitime.',
'Un outil pour apprendre','Comparer les langues pourrait surtout aider à repérer des régularités que les élèves réutiliseront plus tard.',
'Une synthèse des interventions en cours d’anglais relève des résultats hétérogènes et des limites méthodologiques. Beaucoup de travaux portent sur la lecture ou l’écriture.',
'Dans une école primaire trilingue, 72 élèves ont participé à un dispositif en basque, espagnol et anglais. Les échanges montrent notamment l’intérêt perçu des comparaisons.',
'Une comparaison jugée utile ne garantit ni un apprentissage durable ni une place égale pour les langues peu représentées à l’école.',
'Suivre les prises de parole volontaires et le sentiment d’appartenance. Un mois après, tester le transfert à des expressions inconnues, sans obliger les enfants à exposer leur vie familiale.',
'Ma langue familiale est le carton. La maîtresse me demande de sortir de mon support pédagogique.'],
['Interprétation consécutive','Un symbole fait-il vraiment gagner du temps ?',
'Pendant une consultation simulée, l’interprète note une consigne tout en suivant une démonstration. Un petit dessin remplace quatre mots. Au moment de le relire, le doute s’installe.',
'Économiser le geste','Une notation brève pourrait libérer la main et permettre au regard de revenir plus vite vers la démonstration.',
'Compter aussi le décodage','Choisir puis déchiffrer le symbole pourrait coûter davantage que les secondes gagnées sur le papier.',
'Entre chinois et anglais, la direction de l’interprétation modifie les notes et la charge observée. Dans un sens, la restitution est plus fluide et moins exacte.',
'Le stylo numérique révèle que des symboles plus rapides à tracer peuvent être commencés plus tard après l’écoute. Les liens avec la qualité changent selon le sens de traduction.',
'Une mesure du geste seul laisse de côté l’écoute et la relecture. Une consultation avec du matériel ajoute encore des contraintes.',
'En simulation, synchroniser vidéo, son et stylo. Faire varier la présence du matériel et comparer délais, regards et exactitude de restitution dans les deux sens.',
'Mon symbole pour « rappeler demain » ressemble à celui de « acheter du thon ». J’ai choisi la lecture prudente.'],
['Anxiété et aisance','Une longue pause trahit-elle le trac ?',
'Sur l’enregistrement d’un exposé, un étudiant s’arrête trois secondes avant sa conclusion. Il explique ensuite qu’il cherchait une image assez forte pour finir.',
'Le trac mobilise l’attention','La peur de se tromper pourrait rendre les mots plus difficiles à retrouver et allonger les hésitations.',
'Le discours se prépare','Organiser une idée complexe ou ménager un effet peut également allonger le silence, même lorsqu’on est à l’aise.',
'Chez 38 apprenants d’espagnol en examen, l’anxiété permet de prédire certaines caractéristiques temporelles de la parole.',
'En réécoutant leurs monologues en anglais, des apprenants ont évalué leurs émotions seconde par seconde. L’anxiété est liée à la durée moyenne des pauses, avec des variations individuelles.',
'Un lien statistique ne révèle pas ce que vit une personne à un instant précis. Une hésitation peut aussi susciter l’anxiété.',
'Faire varier la difficulté du discours et le temps de préparation. Avant et après un atelier de voix, confronter les pauses à ce que chacun rapporte en se réécoutant.',
'Mes trois secondes de silence étaient parfaitement intentionnelles. C’est le public qui a applaudi deux secondes trop tôt.']
].map(([topic,q,scene,a,left,b,right,one,two,limit,test,cat],i)=>({id:i+1,topic,q,scene,a,left,b,right,one,two,limit,test,cat}));

const frPapers=[
 [
  [
   "From obscure echo to language of the heart: Multilinguals’ language choices for (emotional) inner speech",
   "https://doi.org/10.1016/j.pragma.2015.06.014",
   "Dewaele · 2015"
  ],
  [
   "Going covert: Inner and private speech in language learning",
   "https://www.cambridge.org/core/journals/language-teaching/article/going-covert-inner-and-private-speech-in-language-learning/75DB302B89C25A27C387CC5A292CE4EF",
   "de Guerrero · 2018"
  ]
 ],
 [
  [
   "The Time Domain Factors Affecting EFL Learners’ Listening Comprehension: a Study on Japanese EFL Learners",
   "https://doi.org/10.20581/arele.27.0_97",
   "Sugai et al. · 2016"
  ],
  [
   "Speech Rate Is No Simple Matter: Rate Adjustment and NS–NNS Communicative Success",
   "https://doi.org/10.1017/S0272263100009189",
   "Derwing · 1990"
  ]
 ],
 [
  [
   "Foreign language learning in older age does not improve memory or intelligence: Evidence from a randomized controlled study",
   "https://doi.org/10.1037/pag0000439",
   "Berggren et al. · 2020"
  ],
  [
   "Foreign language learning can improve response inhibition in individuals with lower baseline cognition: Results from a randomized controlled superiority trial",
   "https://doi.org/10.3389/fnagi.2023.1123185",
   "Grossmann et al. · 2023"
  ]
 ],
 [
  [
   "The effect of a foreign language on cognitive reappraisal during exposure to a phobic stimulus",
   "https://doi.org/10.1017/S1366728923000810",
   "Ortigosa et al. · 2024"
  ],
  [
   "Second Language Use Facilitates Implicit Emotion Regulation via Content Labeling",
   "https://pmc.ncbi.nlm.nih.gov/articles/PMC5352656/",
   "Morawetz et al. · 2017"
  ]
 ],
 [
  [
   "A systematic review on the role of language-related factors in the manifestation of stuttering in bilinguals",
   "https://doi.org/10.1016/j.jfludis.2021.105829",
   "Chaudhary et al. · 2021"
  ],
  [
   "Bilingual children who stutter: Convergence, gaps and directions for research",
   "https://doi.org/10.1016/j.jfludis.2019.105741",
   "Choo et Smith · 2020"
  ]
 ],
 [
  [
   "How well can intelligibility of closely related languages in Europe be predicted by linguistic and non-linguistic variables?",
   "https://doi.org/10.1075/lab.17084.goo",
   "Gooskens et van Heuven · 2020"
  ],
  [
   "Mutual intelligibility between closely related languages in Europe",
   "https://doi.org/10.1080/14790718.2017.1350185",
   "Gooskens et al. · 2018"
  ]
 ],
 [
  [
   "Effect of pronunciation instruction on L2 learners’ listening comprehension",
   "https://doi.org/10.1075/jslp.19012.dao",
   "Dao et al. · 2021"
  ],
  [
   "The effectiveness of L2 pronunciation instruction: A critical systematic review of the intervention studies",
   "https://dergipark.org.tr/en/pub/literacytrek/article/1487243",
   "Yağız et al. · 2024"
  ]
 ],
 [
  [
   "Effects of imitation and self-imitation practice on L2 pronunciation progress",
   "https://doi.org/10.2478/topling-2022-0008",
   "Kusz · 2022"
  ],
  [
   "Training of English prosody with acoustically modified voices",
   "https://doi.org/10.1075/jslp.24041.ska",
   "Skarnitzl et Bořil · 2024"
  ]
 ],
 [
  [
   "What Changes When the Interlocutor Is an AI? Interactional Fluency and Linguistic Uptake in L2 Spoken Dialogue",
   "https://educationaldatamining.org/edm2026/proceedings/2026.EDM.full-papers.210/index.html",
   "Scheinberg et al. · 2026"
  ],
  [
   "Dialogue-based computer-assisted language learning systems for second language speaking development: A three-level meta-analysis",
   "https://doi.org/10.1017/S0958344025100268",
   "Hou et Min · 2026"
  ]
 ],
 [
  [
   "Effects of speaking task and proficiency on the midclause pausing characteristics of L1 and L2 speech from the same speakers",
   "https://doi.org/10.1017/S0272263123000323",
   "Huensch · 2023"
  ],
  [
   "Fluency in Dialogue: Turn-Taking Behavior Shapes Perceived Fluency in Native and Nonnative Speech",
   "https://doi.org/10.1111/lang.12416",
   "van Os et al. · 2020"
  ]
 ],
 [
  [
   "A Comparison of Comprehension Processes in Sign Language Interpreter Videos with or without Captions",
   "https://doi.org/10.1371/journal.pone.0127577",
   "Debevc et al. · 2015"
  ],
  [
   "I See What You're Saying: A Literature Review of Eye Tracking Research in Communication of Deaf or Hard of Hearing Users",
   "https://doi.org/10.1145/3441852.3471209",
   "Agrawal et Peiris · 2021"
  ]
 ],
 [
  [
   "‘Using all English is not always meaningful’: Stakeholders’ perspectives on the use of and attitudes towards translanguaging at a Chinese university",
   "https://doi.org/10.1016/j.lingua.2020.102959",
   "Fang et Liu · 2020"
  ],
  [
   "Translanguaging, motivation, learning, and intercultural citizenship among EMI students: A structural equation modelling analysis",
   "https://doi.org/10.1016/j.ijintrel.2024.101983",
   "Gu et al. · 2024"
  ]
 ],
 [
  [
   "Implementation and Effects of Pedagogical Translanguaging in EFL Classrooms: A Systematic Review",
   "https://www.mdpi.com/2226-471X/8/3/194",
   "Huang et Chalmers · 2023"
  ],
  [
   "The Case of a Pedagogical Translanguaging Intervention in a Trilingual Primary School: The Students' Voice",
   "https://eric.ed.gov/?ff1=subStudent+Attitudes&id=EJ1446520&q=translanguaging",
   "Leonet et Saragueta · 2024"
  ]
 ],
 [
  [
   "The impact of directionality on the process and product in consecutive interpreting between Chinese and English: Evidence from pen recording and eye tracking",
   "https://doi.org/10.26034/cm.jostrans.2020.139",
   "Chen · 2020"
  ],
  [
   "The process of note-taking in consecutive interpreting: A digital pen recording approach",
   "https://doi.org/10.1075/intp.00036.che",
   "Chen · 2020"
  ]
 ],
 [
  [
   "The role of foreign language anxiety on L2 utterance fluency during a final exam",
   "https://doi.org/10.1177/0265532218777783",
   "Pérez Castillejo · 2019"
  ],
  [
   "The relationship between anxiety, enjoyment, and breakdown fluency during second language speaking tasks: An idiodynamic investigation",
   "https://doi.org/10.3389/fpsyg.2022.968946",
   "Aubrey · 2022"
  ]
 ]
];

// Une passerelle entre les deux pistes
function frScene(n){
 const [sky,air,snow,ridge,pine]=[
 ['#669ac5','#ffe6bc','#fff8e9','#587da3','#195264'],
 ['#243f70','#ed9b83','#ffe7cd','#635988','#243c56'],
 ['#4badd0','#fff2c5','#f8ffff','#4f80a0','#0b565e']
 ][(n+1)%3];
 const ink='#182f3d',balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','width="58" height="82"');
 const flag=(x,y,k,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0V-64" stroke="#1b4051" stroke-width="4"/><circle cy="-64" r="4" fill="#ffda80"/>
 <path d="M1 -61H61L47 -42 61 -24H1Z" fill="${c}"/><text x="24" y="-32" font-family="Georgia" font-weight="bold" font-size="29" fill="white" text-anchor="middle">${k}</text></g>`;
 return `<button type="button" class="frScene" data-act="frCat" aria-expanded="false" aria-controls="frJoke" aria-label="Lire le mot du guide à moustaches du DC${n}">
 <svg viewBox="0 0 660 300" aria-hidden="true">
 <defs>
 <linearGradient id="frSky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".62" stop-color="${air}"/></linearGradient>
 <g id="frFir"><path d="M0 -90L-13 -50H-7L-19 -28H-12L-25 0H25L12 -28H19L7 -50H13Z"/></g>
 </defs>
 <path fill="url(#frSky)" d="M0 0H660V300H0Z"/>
 <circle cx="374" cy="93" r="62" fill="#fff4c4" opacity=".22"/><circle cx="374" cy="93" r="47" fill="#fff5c3"/>
 <path d="M-20 87Q30 66 66 78Q98 48 137 77L236 87M410 114Q462 103 472 107Q508 89 524 104L670 114M224 48L249 44Q274 23 303 43L359 48" fill="white" opacity=".48"/>
 <path d="M319 78q9 -5 16 3 6 -10 15 -7M290 93q6 -4 12 3 4 -8 12 -5" fill="none" stroke="#214964" stroke-width="2.5"/>
 <path d="M0 195L97 118 188 166 294 95 352 139 399 104 515 174 630 98 660 120V300H0Z" fill="${ridge}" opacity=".57"/>
 <path d="M238 134L294 95 352 139 309 122 313 139 288 116 274 137 278 123ZM362 133L399 104 446 132 401 118 391 129 384 122Z" fill="${snow}"/>
 <g transform="translate(${235+n*13%55} 6)"><g class="frAir">${balloon}</g></g>
 ${flag(155,89,'A','#006658')+flag(497,91,'B','#b04520')}
 <path fill="${ridge}" d="M0 201L67 158 89 127 120 118 155 79 208 136 230 144 242 166 348 272 415 175 445 167 497 82 524 112 549 117 600 181 660 195V300H0Z"/>
 <path fill="${snow}" d="M0 201L67 158 89 127 120 118 155 79 208 136 230 144 242 166 195 141 185 147 169 120 151 131 149 108 101 164 93 149 59 186 52 174ZM415 175L445 167 497 82 524 112 549 117 600 181 541 140 550 160 508 126 513 144 493 119 465 161 469 144 448 173Z"/>
 <path fill="#123d59" opacity=".41" d="M155 79L208 136 230 144 242 166 348 272 242 205 214 173 189 169 181 134ZM497 82L524 112 549 117 600 181 660 195V300H525L465 220 508 148Z"/>
 <path d="M0 209Q195 172 298 251L453 204 660 179V300H0" fill="#73a5a9"/>
 <path d="M199 171Q323 246 449 171M199 200Q323 275 449 200" stroke="#34384a" fill="none" stroke-width="4"/>
 ${rep(13,i=>`<path d="M${204+i*20} ${174+37*(1-((i-6)/6)**2)}v29" stroke="#394357" stroke-width="2"/>`)}
 <path d="M199 200Q323 275 449 200" stroke="#f6c288" fill="none" stroke-width="5" stroke-dasharray="9 3"/>
 <path d="M199 163V218M449 163V218" stroke="#674130" stroke-width="7"/>
 <path d="M0 199L98 207 161 181 215 198 263 300H0ZM420 199L482 179 586 224 660 159V300H374Z" fill="${pine}"/>
 ${rep(24,i=>`<use href="#frFir" fill="${i%2?pine:'#103d4e'}" transform="translate(${i<12?i*18:660-(i-12)*18} ${222+i*21%52}) scale(${.37+(i*7%11)/13})"/>`)}
 <path d="M0 255L137 225 238 263 334 293 503 245 660 225V300H0" fill="${snow}"/>
 <path d="M0 277L134 246 281 289 392 296 660 254V300H0" fill="#9dc5d6"/>
 <g transform="translate(537 125) scale(.62)" stroke-linejoin="round" stroke-linecap="round">
 <path d="M71 244C196 306 182 151 141 196" stroke="${ink}" stroke-width="24" fill="none"/>
 <rect x="-112" y="145" width="109" height="116" rx="26" fill="#147974" stroke="${ink}" stroke-width="5"/>
 <path d="M-87 275V216Q-75 145 0 151Q85 146 86 274Z" fill="#ed943a" stroke="${ink}" stroke-width="6"/>
 <path d="M0 181V274M-76 242H79M-75 218H72" stroke="#9d471f" stroke-width="4"/>
 <path d="M-55 167Q-100 143-174 182L-148 192-156 212Q-94 176-57 195Z" fill="#be3926" stroke="${ink}" stroke-width="5"/>
 <path d="M-76 145Q-100 178-61 188Q6 207 66 184Q88 177 77 146Z" fill="#dd4931" stroke="${ink}" stroke-width="5"/>
 <g class="frGuide">
 <path d="M-92 83L-98 17Q-96 7-86 12L-48 47Q-8 32 51 46L92 13Q104 8 100 37L93 96C113 202-110 209-92 83Z" fill="${ink}"/>
 <path d="M-86 71L-91 26-61 52M65 52L91 27 86 69" fill="#de866b"/>
 <path d="M-76 130L-119 126M-76 139L-121 149M72 131L120 119M74 139L125 145" stroke="${ink}" stroke-width="4"/>
 ${[-39,43].map(x=>`<circle cx="${x}" cy="108" r="31" stroke="#ffc476" stroke-width="5" fill="#22485b"/><ellipse cx="${x}" cy="108" rx="19" ry="22" fill="#ffda75"/><ellipse cx="${x-6}" cy="108" rx="8" ry="20" fill="${ink}"/><circle cx="${x}" cy="99" r="5" fill="#fff"/>`).join('')}
 <path d="M-8 106H12" stroke="#ffc476" stroke-width="5"/>
 <path d="M-9 135Q1 131 12 135L2 144Z" fill="#f1a885"/><path d="M-11 147Q-2 152 2 144Q8 154 18 143" stroke="#ffedd1" stroke-width="2.6" fill="none"/>
 <g transform="rotate(-8 0 51)" stroke="${ink}" stroke-width="4">
 <path d="M-79 58Q-72 -19-9 -16Q64 -20 78 59Z" fill="#d53e2b"/><circle cy="-20" r="20" fill="#ffefa6"/>
 <path d="M-62 19L-42 32-27 14-9 32 9 14 28 32 46 14 62 28" stroke="#ffce88" fill="none" stroke-width="7"/>
 <rect x="-86" y="43" width="174" height="30" rx="13" fill="#f35b37"/>
 ${rep(15,i=>`<path d="M${-71+10*i} 49v17" stroke="#b03122"/>`)}</g></g>
 <path d="M-60 191L-35 232H39L61 191" stroke="${ink}" stroke-width="6" fill="none"/>
 ${[-1,1].map(x=>`<g transform="translate(${x*35} 243)"><rect x="-24" y="-38" width="48" height="46" rx="12" fill="${ink}"/><circle r="30" stroke="${ink}" stroke-width="7" fill="#40859b"/><path d="M-15 0Q-11-15 0-15" stroke="#bfe7df" stroke-width="6" fill="none"/></g>`).join('')}
 </g></svg><span>Le mot du guide <b>+</b></span></button>`
}

paths.frPeak='M2 19 10 5l5 8 3-5 5 11H2ZM7 11l3 2 3-2M15 13l-3 6';
const frBtn=(a,t,id=0,c='outline',x='')=>b('fr'+a,t,c,tagAttr(id)+' '+x);
const frLink=n=>frBtn('Read',icon('frPeak')+' Le débat',n);
const frKey='hodace.frontieres.1',frChoices=['Piste A','Piste B','Les deux','Je réserve mon avis'];
let frN=7,frView=0,frLocal=true;
function frLoad(){
 let data;
 try{data=JSON.parse(localStorage.getItem(frKey))}catch{frLocal=false}
 return frDebates.map((_,i)=>[0,1].map(j=>{
 const v=data?.[i]?.[j];return Number.isInteger(v)&&frChoices[v]?v:null
 }))
}
const frAnswers=frLoad();
window.addEventListener('storage',e=>{
 if(e.key!==frKey||!frLocal)return;
 frAnswers.splice(0,frAnswers.length,...frLoad());
 if(atlas==='frontiers'&&!modal.open)frRender()
});
function frRestore(n,v){
 frN=Number.isInteger(n)&&docs[n-1]?n:7;frView=[0,1,2].includes(v)?v:0
}
function frRoute(){
 const m=location.hash.match(/^#frontieres(?:-(carnet|DC(?:[1-9]|1[0-5])(?:-etudes)?))?$/i);
 if(!m)return false;
 const a=(m[1]||'').toLowerCase();
 frRestore(parseInt(a.slice(2),10),a==='carnet'?2:a.endsWith('-etudes')?1:0);
 setAtlas('frontiers');return true
}
const frHash=()=>frView===2?'#frontieres-carnet':'#frontieres-DC'+frN+(frView?'-etudes':'');
function frGo(n,v=0,target='frTitle'){
 rememberHere();frRestore(n,v);setAtlas('frontiers');finishWalk();
 document.getElementById(target)?.focus({preventScroll:true})
}
const frDone=()=>frAnswers.filter(r=>r[1]!==null).length;
const frChanged=([a,b])=>a!==null&&b!==null&&a!==b;
const frLabel=(s,i)=>i===0?'A · '+s.a:i===1?'B · '+s.b:frChoices[i]||'Sans réponse';
const frReview=s=>frAnswers[s.id-1].map(i=>frChoices[i]||'—').join(' → ');
const frWarning=()=>frLocal?'Tes choix restent dans ce navigateur.':'Stockage indisponible. Copie ton bilan avant de quitter cette page.';
function frVote(s){
 const pair=frAnswers[s.id-1];
 return `<section class="vtCard frPoll"><div class="frLine"><div><strong>${frView?'Après lecture':'Ton intuition'}</strong>
 <small>${frView?'Avant · '+(frChoices[pair[0]]||'Sans réponse'):'Choix facultatif'}</small></div>
 <div class="vtRow" role="group" aria-label="${frView?'Ton avis après lecture':'Ton intuition'}">${frChoices.map((l,i)=>frBtn('Vote',l,i,'outline','aria-pressed="'+(pair[frView]===i)+'"')).join('')}</div>
 ${frView?frBtn('Book','Mon carnet '+icon('east'),0,'solid'):frBtn('Studies','Examiner les études '+icon('east'),s.id,'solid')}</div>
 <div id="frResult" role="status">${frFeedback(s)}</div></section>`
}
function frFeedback(s){
 const r=frAnswers[s.id-1];
 if(r[frView]===null)return '';
 if(!frView)return 'Intuition · '+frLabel(s,r[0])+'. Tu peux encore la modifier.';
 return (frChanged(r)?'Ton avis a évolué. ':r[0]===null?'Avis enregistré. ':'Tu gardes ton intuition. ')+frReview(s)+' · '+frDone()+' / 15 avis après lecture.'
}
function frIntro(s,d){
 return `<section class="vtCard frHero"><div class="frWords"><div class="trKicker">DC${d.id} · ${esc(d.city)} · Scène fictive</div>
 <h2>${s.q}</h2><p>${s.scene}</p></div>${frScene(d.id)}</section>
 <aside id="frJoke" hidden role="status"><strong>Le guide à moustaches</strong> « ${s.cat} »</aside>
 <div class="frGrid">${[s.a,s.b].map((t,i)=>`<article class="vtCard frSide"><div class="frLetter">${'AB'[i]}</div><div><h3>${t}</h3><p>${i?s.right:s.left}</p></div></article>`).join('')}</div>
 ${frVote(s)}
 <p class="frNote">Les deux pistes peuvent se compléter. L’Atlas imagine ce débat à partir de la littérature scientifique. Les équipes HODACE ne prennent pas position ici.</p>`
}
function frStudies(s,d){
 return `<section class="vtCard frWords"><div class="trKicker">DC${s.id} · ${esc(d.city)} · Regards croisés</div><h2>${s.q}</h2>
 <div class="frRecall"><strong>A · ${s.a}</strong><strong>B · ${s.b}</strong></div>
 <details><summary>Relire la scène et les deux pistes</summary><p>${s.scene}</p><p><b>A</b> · ${s.left}</p><p><b>B</b> · ${s.right}</p></details></section>
 <div class="frGrid">${frPapers[s.id-1].map(([title,url,author],i)=>`<article class="vtCard frStudy"><div class="trKicker">Lecture 0${i+1} · ${esc(author)}</div><p>${i?s.two:s.one}</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" lang="en">${esc(title)} ↗</a></article>`).join('')}</div>
 <section class="vtCard frGrid frBeyond"><div><h3>La question reste ouverte</h3><p>${s.limit}</p></div><div><h3>Une expérience à tenter</h3><p>${s.test}</p></div></section>
 ${frVote(s)}
 <p class="frNote">Synthèses de l’Atlas d’après les résumés et textes accessibles. Les deux lectures éclairent le débat à des degrés différents. L’expérience proposée est une idée de l’Atlas. L’accès au texte intégral peut être restreint.</p>`
}
function frBook(){
 const count=frAnswers.filter(r=>!r.includes(null)).length;
 return `<section class="vtCard frWords"><div class="frLine"><div><h2>Mon carnet de débats</h2><p>${frDone()} avis après lecture · ${frAnswers.filter(frChanged).length} changements sur ${count} paires complètes.</p></div>
 <div class="vtRow">${frBtn('Read','Reprendre le DC'+frN,frN)+frBtn('Copy',icon('note')+' Copier mon bilan',0,'solid')}</div></div>
 <p class="frNote">Intuition → Après lecture · Un tiret indique une réponse laissée en blanc. Sélectionne une question pour la retrouver.</p>
 <div id="frMsg" role="status"></div><textarea hidden readonly id="frCopy" aria-label="Bilan à copier" rows="7"></textarea></section>
 <div class="frList">${frDebates.map(s=>{
 const r=frAnswers[s.id-1];
 return frBtn('Read',`<span class="trKicker">DC${s.id} · ${s.topic}</span><strong>${s.q}</strong><span>${frReview(s)}</span>${frChanged(r)?'<b>Avis modifié</b>':''}`,s.id,'frEntry')}).join('')}</div>`
}
function frText(){
 return ['HODACE 2027 · Les frontières de la connaissance · '+version,'Mon carnet · '+frDone()+'/15 avis après lecture · '+frAnswers.filter(frChanged).length+' changements sur '+frAnswers.filter(r=>!r.includes(null)).length+' paires complètes','Débats pédagogiques proposés par l’Atlas. Choix personnels, sans notation.',...frDebates.map((s,i)=>['','DC'+s.id+' · '+s.q,'A · '+s.a,'B · '+s.b,'Intuition — '+frLabel(s,frAnswers[i][0]),'Après lecture — '+frLabel(s,frAnswers[i][1]),'À explorer — '+s.limit,...frPapers[i].map(([t,u,author])=>author+' · '+t+' · '+u)].join('\n'))].join('\n')
}
function frRender(){
 const d=docs[frN-1],s=frDebates[frN-1];
 host.className='frHost';
 host.innerHTML=`<div class="vtWrap frWrap">
 <div class="vtHead"><div><div class="trKicker">Explorer · 15 débats scientifiques</div><h1 id="frTitle" tabindex="-1">Les frontières de la connaissance</h1></div>
 <div class="vtRow">${frView===2?'':frBtn('Book',icon('book')+' Mon carnet <span id="frCount">'+frDone()+'/15</span>') }${frBtn('Random',icon('magic')+' Surprends-moi !',0,'solid')}</div></div>
 ${frView===2?frBook():`<div class="frLine frTools"><div class="vtRow">
 ${frBtn('Prev',icon('west'),0,'outline','id="frPrev" aria-label="Débat précédent"')}
 <select id="frDC" aria-label="Choisir un débat">${options(frDebates.map(x=>[x.id,'DC'+x.id+' · '+x.topic]),frN)}</select>
 ${frBtn('Next',icon('east'),0,'outline','id="frNext" aria-label="Débat suivant"')}</div>
 <div class="vtRow">${frBtn('Read','1 · Le débat',frN,frView?'outline':'solid',frView?'':'aria-current="step"')+frBtn('Studies','2 · Les études',frN,frView?'solid':'outline',frView?'aria-current="step"':'')}</div></div>
 ${frView?frStudies(s,d):frIntro(s,d)}
 <section class="vtCard frDoc"><div class="trKicker">La question du projet · DC${s.id}</div><h3>${esc(d.question)}</h3>
 <div class="vtRow">${b('detail','Fiche DC'+s.id,'outline',tagAttr(s.id))+fxLink(s.id)+uneLink(s.id)+jtLink(s.id)+frBtn('Next','Débat suivant '+icon('east'))}</div></section>`}
 <div class="frLine frFoot"><small id="frWarning" role="status">${frWarning()}</small>${frView===2?'':frBtn('Clear','Effacer mes deux choix du DC'+frN,frN,'frClear')}</div></div>`;
 if($('#frDC'))$('#frDC').onchange=e=>frGo(+e.target.value,frView,'frDC')
}
async function frAction(a,el){
 const id=+el.dataset.id;
 if(a==='frHome')return frGo(frN);
 if(a==='frRead')return frGo(id);
 if(a==='frBook')return frGo(frN,2);
 if(a==='frStudies')return frGo(id,1);
 if(a==='frPrev'||a==='frNext')return frGo(1+(frN+(a==='frNext'?0:13))%15,frView,a);
 if(a==='frRandom'){
 let pool=frDebates.filter(s=>s.id!==frN&&frAnswers[s.id-1][1]===null);
 if(!pool.length)pool=frDebates.filter(s=>s.id!==frN);
 return frGo(pool[Math.floor(Math.random()*pool.length)].id)
 }
 if(a==='frCat'){
 const out=$('#frJoke');out.hidden=!out.hidden;
 el.setAttribute('aria-expanded',String(!out.hidden));el.querySelector('b').textContent=out.hidden?'+':'−';
 if(!out.hidden)out.scrollIntoView({block:'nearest'});return
 }
 if(a==='frVote'||a==='frClear'){
 const r=frAnswers[frN-1];
 if(a==='frClear'){
 if(!confirm('Effacer ton intuition et ton avis pour le DC'+frN+' ?'))return;
 r.fill(null)
 }else r[frView]=id;
 try{localStorage.setItem(frKey,JSON.stringify(frAnswers));frLocal=true}catch{frLocal=false}
 for(const btn of all('[data-act=frVote]'))btn.setAttribute('aria-pressed',String(+btn.dataset.id===r[frView]));
 $('#frCount').textContent=frDone()+'/15';$('#frWarning').textContent=frWarning();
 $('#frResult').textContent=a==='frClear'?'Les deux choix ont été effacés.':frFeedback(frDebates[frN-1]);
 if(frView)$('#frResult').closest('.frPoll').querySelector('small').textContent='Avant · '+(frChoices[r[0]]||'Sans réponse');
 return
 }
 if(a==='frCopy'){
 const txt=frText(),out=$('#frCopy'),msg=$('#frMsg');out.hidden=true;
 try{await navigator.clipboard.writeText(txt);msg.textContent='Bilan copié avec les 30 références.'}
 catch{out.value=txt;out.hidden=false;out.focus();out.select();msg.textContent='Bilan prêt à copier avec Ctrl+C ou ⌘C.'}
 }
}
