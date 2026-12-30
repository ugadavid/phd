// Temps relatif. La numérotation des séjours est celle des fiches de l’appel.
const vtBologna=d=>[3,9,14].includes(d);
const vtStart=(d,s)=>vtBologna(d)?11:s;
const vtMonths='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
const vtShort='jan fév mar avr mai juin juil août sep oct nov déc'.split(' ');
const vtSeason=['Hiver','Printemps','Été','Automne'];
const vtHost=[null,[[8]],[[27]],[[28],[29]],[[30,31]],[[2,32],[33,34]],[[0]],[[17,31],[35]],[[31],[36,37]],[[38],[15]],[[13]],[[39],[39],[40],[40],[40]],[[19]],[[41]],[[43,44],[42]],[[2,31]]];
const vtPages=[null,[1],[1],[1,1],[1],[1,1],[1],[1,2],[1,2],[1,1],[1],[1,1,2,2,2],[1],[1],[1,2],[1]];
const vtLocations=['France','Espagne','Italie','Italie','Italie','Italie','Roumanie','Suède','Italie','Suisse','France','Belgique','Italie','France'];
const vtNetwork=[[2,'Venise','Lancement du réseau'],[11,'Grenoble','Journée d’accueil'],[15,'Bologne','École de printemps et journée de la voix'],[22,'Barcelone','Conférence doctorale et atelier'],[27,'Turin','École de printemps et atelier de médiation scientifique'],[34,'En ligne','Atelier pour les enseignants'],[35,'Grenoble','École d’automne et forum de l’emploi'],[43,'Cluj-Napoca','Conférence finale et atelier pour les enseignants'],[48,'Grenoble','Préparation de la clôture']];
const vtScenes=[null,
 ['Deux langues dans la tête','Tu notes la langue de tes pensées avant même de défaire tes cartons. Tu viens déjà de modifier ce que tu voulais observer.','Une personne dit penser en images. Ta grille ne prévoit que des mots. Comment lui faire une place ?','Tu confrontes les entretiens aux images cérébrales. Quel indice permet vraiment de parler de voix intérieure ?'],
 ['Le mot de trop','Dans un enregistrement italien, tu comprends chaque mot et tu perds pourtant le fil. Tu marques la seconde précise.','La pupille se dilate juste avant une erreur. Et si la luminosité de l’écran avait changé ?','Tu superposes la courbe EEG au signal de parole. Il te reste à expliquer ce que l’on peut conclure sur ce passage.'],
 ['Une leçon qui tient la distance','Dans ton cahier, tu réduis un cours de langue à dix minutes. Quel exercice vaut le temps et l’énergie demandés ?','Une personne fait des progrès mais manque plusieurs séances. Tu retraces son parcours au lieu de la faire disparaître de la moyenne.','Tu relis les commentaires sur le plaisir du cours. Comment montrer sa faisabilité sans promettre un bénéfice clinique ?'],
 ['Souvenirs en deux langues','Tu réécris une scène dans deux langues. Un seul adjectif la rend plus triste dans la seconde version.','Une personne se sent moins touchée par le récit en langue seconde. Tu reviens à ce qu’elle en a compris.','Tu rapproches les résultats par âge et par niveau. Un effet pourrait bien en cacher un autre.'],
 ['Une autre cadence','Tu frappes la mesure sur un extrait de parole. Où placer la frontière entre une hésitation et une pause volontaire ?','Tu alignes une syllabe et le mouvement de la langue. Les deux repères ne coïncident pas tout à fait.','Tu écoutes les récits italiens avant et après l’entraînement. Qu’est-ce qui a traversé la frontière des langues ?'],
 ['Des mots presque transparents','Tu choisis un mot que tu crois évident entre deux langues romanes. Ferme les yeux et écoute-le. L’est-il encore ?','La liste de mots fonctionne dans un sens, beaucoup moins dans l’autre. Tu vérifies l’exposition des participants aux deux langues.','Le signal EEG et le récit des participants semblent raconter deux histoires. Tu prépares une figure qui laisse voir les deux.'],
 ['La bouche et l’oreille','Tu enregistres deux mots anglais qui se ressemblent. Si tu aides quelqu’un à mieux les prononcer, les reconnaîtra-t-il dans le bruit d’un café ?','L’exercice fonctionne avec la voix du cours. Tu fais entrer une voix inconnue dans le test. Le résultat tiendra-t-il ?','Le système propose une correction avec hésitation. Tu dessines une interface qui permet à l’élève de contester son conseil.'],
 ['Une voix familière','Tu entends ta voix dire une phrase anglaise que tu n’as jamais prononcée ainsi. À quel détail l’as-tu reconnue ?','Tu écoutes une imitation immédiate puis un récit improvisé. Le progrès a-t-il survécu à la disparition du modèle ?','Tu compares les phrases nouvelles à celles répétées des semaines plus tôt. Il faut mesurer ce qui reste après l’entraînement.'],
 ['Quand la machine prend son tour','Tu poses la même question à un agent vocal et à une personne. La réponse t’intéresse moins que le silence juste avant.','Un étudiant répète trois fois le même mot. Cherche-t-il ses mots ou attend-il simplement la réponse de l’agent ?','Tu relis les reformulations. Une correction parfaite a coupé la conversation. Comment en rendre compte dans tes recommandations ?'],
 ['Deux voix pour une note','Tu changes le partenaire de conversation et le même locuteur paraît soudain plus fluide. Qui le système est-il en train de noter ?','Deux évaluateurs divergent sur une interruption. Sur la vidéo, un sourire change le sens de toute la scène.','Tu retires les dialogues déjà connus du modèle. Tu vas enfin voir comment il se comporte avec de nouvelles voix.'],
 ['L’anglais à portée de regard','Sur ton premier croquis, il y a une vidéo, un sous-titre et une courbe. Où poser les yeux quand tout bouge à la fois ?','Tu donnes la main aux apprenants. Une personne désactive une aide que tu pensais indispensable. Que lui demandes-tu ?','Tu compares les usages du prototype. Deux parcours très différents conduisent à la même réussite. Comment laisser ce choix ouvert ?'],
 ['La décision silencieuse','Une réunion se termine sur un accord unanime. Tu rembobines. Trois personnes n’ont jamais pris la parole.','Un participant raconte qu’il voulait intervenir. Tu retrouves le moment où la conversation a changé de langue.','Tu dessines les tours de parole et les propositions reprises. La personne qui parle le plus influence-t-elle la décision ?'],
 ['Les mots de la maison','Tu imagines une leçon où chaque élève apporte un mot de chez lui. Qui décide ensuite quelle langue a droit de cité ?','Un projet d’école célèbre le plurilinguisme. Tu comptes les occasions réelles de s’en servir pendant une activité.','Deux classes ont pris des chemins différents. Tu prépares un exemple transférable en précisant ce qui dépend du contexte.'],
 ['Les mains de l’interprète','Tu essaies de noter une phrase tout en suivant un geste. En relevant les yeux, tu as déjà manqué la suite.','Dans la consultation simulée, la pointe du stylo s’arrête. Tu alignes l’image sur le regard et le son.','Tu choisis dix secondes de vidéo pour une formation. Quel geste faudrait-il revoir au ralenti ?'],
 ['Avant le premier mot','Tu prononces la même phrase assis puis en mouvement. Que faudrait-il mesurer pour décrire ce qui a changé ?','Un cœur qui accélère peut signaler le trac ou simplement l’effort. Tu ajoutes une mesure de repos.','Tu confrontes les pauses au ressenti déclaré. Parler plus vite veut-il vraiment dire se sentir plus à l’aise ?']
];
// Carnet fictif, une scène par mois. Les séjours restent affichés indépendamment.
const vtStory=[
 ['Première page',''],
 ['Ta carte des lectures','Deux articles emploient le même mot dans des sens différents. Tu écris ta propre définition et tu cherches une situation qui la mettrait en défaut.'],
 ['Trois minutes au tableau','Tu présentes ta question sans diapositive. Une collègue te demande quel résultat te ferait changer d’avis. Tu gardes la question en haut du tableau.'],
 ['À rebours','Tu pars de la figure que tu aimerais pouvoir montrer dans trois ans. Chaque axe doit correspondre à une donnée que tu sauras réellement recueillir.'],
 ['Une formation à choisir','Tu as une journée pour te former. Quel geste de recherche dois-tu maîtriser avant de lancer ton premier essai ?'],
 ['Le droit de dire non','Tu relis ta notice de participation. Il faut pouvoir comprendre ce qui sera conservé et comment se retirer, même sans connaître ton domaine.'],
 ['Essai à blanc','Tu fais lire tes consignes à une personne extérieure au projet. Elle réussit la tâche en empruntant un raccourci que tu n’avais pas prévu.'],
 ['Le premier imprévu','Une séance dure deux fois plus longtemps que prévu. Tu dois enlever une étape sans perdre la comparaison essentielle.'],
 ['Le carnet de terrain','Tu écris tout ce que le tableau de résultats ne montrera jamais. Une interruption, un changement de salle, un mot mal compris.'],
 ['Une deuxième paire d’yeux','Tu confies un même extrait à deux collègues. Les désaccords te montrent exactement où préciser les règles d’analyse.'],
 ['Ton premier poster','Tu ne peux emporter qu’une figure et cent mots. Comment donner envie de discuter de ton protocole avant même d’avoir les résultats ?'],
 ['Un an déjà','Tu relis ta question du premier jour. Qu’as-tu appris à formuler plus précisément ? Tu conserves les deux versions.'],
 ['Une question tenace',''],
 ['Le jeu des différences','Tu compares deux séances supposées identiques. Une différence minuscule dans les consignes pourrait déplacer toute l’interprétation.'],
 ['Les cas invisibles','Tu fais la liste des personnes qui pourraient avoir du mal à participer. Une adaptation du matériel suffit-elle pour les inclure ?'],
 ['Un dossier à partager','Ton collègue ouvre le dossier de données sans tes explications. Au premier fichier mystérieux, tu reprends la documentation.'],
 ['La valeur qui dérange','Un point très éloigné attire ton regard. Avant de le retirer, tu retournes aux conditions exactes de la séance.'],
 ['À mi-chemin','Dix-huit mois. Tu expliques en une minute ce que tu sais déjà, ce qui résiste et ce que tu ferais avec six mois de plus.'],
 ['Les limites du premier regard','Tu fais varier un seul choix de codage. Si l’interprétation change, il faudra expliquer pourquoi dans le manuscrit.'],
 ['À la place du lecteur','Tu construis une figure sans légende et la montres à une collègue. Ce qu’elle y voit te donne le titre de la figure.'],
 ['La réunion qui déplace tout','Quelqu’un propose une explication concurrente. Tu fouilles tes données pour trouver le cas qui pourrait départager les deux idées.'],
 ['Une communication possible','Tu rédiges un résumé pour un colloque. Tu distingues ce que montrent les premiers résultats de ce qui reste une hypothèse.'],
 ['Le contre-exemple','Tu consacres une séance entière au cas qui s’écarte le plus de la tendance. C’est peut-être le passage le plus intéressant de ton article.'],
 ['Deux ans, deux pages','Sur la première page, tes conclusions provisoires. Sur la seconde, tout ce qui pourrait encore les fragiliser. Laquelle est la plus longue ?'],
 ['Le dernier virage',''],
 ['Les résultats sans adjectifs','Tu reprends chaque phrase de résultat. Peux-tu la rattacher à une observation, une mesure ou un extrait précis ?'],
 ['Changer de public','Tu expliques ta recherche à une classe. Un exemple concret fait en trente secondes ce que tes cinq premières diapositives n’arrivaient pas à faire.'],
 ['L’article prend forme','Tu rédiges les méthodes comme si une autre équipe devait refaire le travail demain. À quel endroit sera-t-elle obligée de t’écrire ?'],
 ['Un essai de soumission','Tu prépares un article pour une revue et vérifies ses consignes. Un premier lecteur repère une conclusion trop ambitieuse. Tu reprends le texte.'],
 ['Le chapitre des limites','Que reste-t-il vrai si l’on change de population, de tâche ou de langue ? Tu traces la frontière de tes conclusions.'],
 ['À la recherche du fil rouge','Tu alignes les titres de tes chapitres. Tu veux qu’on puisse y lire une seule histoire, de la première question à la dernière observation.'],
 ['La relève','Tu prépares un exemple que le prochain doctorant pourra réutiliser. Tu vérifies ce que les autorisations permettent réellement de partager.'],
 ['Un regard extérieur','Tu reçois deux avis contradictoires sur un chapitre. Il faut expliquer quelle modification tu retiens et pourquoi.'],
 ['La répétition générale','Tu prépares un exposé court. Une personne du public te pose une question sur le choix du terrain. Tu retournes à ton premier carnet.'],
 ['À transmettre','Tu prépares une synthèse pour celles et ceux qui ont participé. Comment leur rendre justice sans les rendre identifiables ?'],
 ['Et après ?','Tu arrives au terme des 36 mois financés. Tu relis la première question, tu fermes le carnet et tu prépares la suite avec ton équipe. La soutenance peut avoir lieu plus tard.']
];
let vtDoc=7,vtMonth=1,vtBase=9,vtTick=null,vtDelay=3400,vtFlying=false,vtMotion=false;
const vtPad=n=>String(n).padStart(2,'0');
const vtDate=(d,m,s=vtBase)=>{const n=vtStart(d,s)+m-2;return {month:n%12,year:2027+Math.floor(n/12),season:Math.floor(((n+1)%12)/3),name:vtMonths[n%12]+' '+(2027+Math.floor(n/12))}};
const vtVisits=d=>trips[d-1].map(([city,from,to],j)=>({city,from,to,hosts:vtHost[d][j],page:vtPages[d][j]})).sort((a,b)=>a.from-b.from);
function vtPoint(d,m,s=vtBase){
 const doc=docs[d-1],visits=vtVisits(d).filter(t=>t.from<=m&&t.to>=m);
 const places=visits.length?visits.map(t=>t.city):[origin(doc)];
 return {d,m,doc,visits,places,city:places.map(v=>cities[v]).join(' + '),date:vtDate(d,m,s),year:Math.ceil(m/12)}
}
const vtSpan=t=>'M'+t.from+(t.from===t.to?'':'–'+t.to);
const vtButton=(a,t,id=0,c='outline',extra='')=>b('vt'+a,t,c,tagAttr(id)+' '+extra);
const vtHash=()=>`#temps-DC${vtDoc}-M${vtMonth}-${vtBase}`;
function vtRoute(){
 const m=location.hash.match(/^#temps(?:-DC(\d{1,2})(?:-M(\d{1,2})(?:-(9|11))?)?)?$/);
 if(!m)return false;
 vtDoc=docs[+m[1]-1]?+m[1]:7;vtMonth=+m[2]>=1&&+m[2]<=36?+m[2]:1;vtBase=+m[3]||9;
 setAtlas('time');return true
}


// Petites vues de voyage stylisées. Les éléments du décor ne localisent pas les laboratoires.
function vtArt(x){
 const city=x.places[0],season=x.date.season;
 const evening=x.light===3;
 const [sky,haze,sun,far,mid,tree,base,roof]=(x.light==null?null:[
 ['#96d8ec','#fff1cb','#ffc35b','#8cbac6','#5388a5','#207665','#82ad74','#c46240'],
 ['#6fbce5','#fff5dc','#ffdf81','#88b7c8','#548da5','#246b56','#a1b76e','#aa4b31'],
 ['#ae98c5','#ffc17f','#ffecad','#b3808d','#916078','#225360','#c78854','#9f4e4b'],
 ['#112848','#456396','#fff4be','#354275','#233b62','#133854','#386968','#233352']
 ][x.light])||[
 ['#bad9ed','#ffe7ce','#f7a675','#9ebbd0','#6c93ae','#32637b','#e2f0f3','#f7fbff'],
 ['#b4ddea','#fff3d4','#ffbf6b','#a1bdc6','#628da0','#377e75','#91b393','#b55640'],
 ['#9ad6ed','#ffefc3','#ffbd5b','#9dbcc1','#50899d','#12665c','#74a47a','#bc5540'],
 ['#b8d5e7','#ffdfb6','#ee8d5d','#b59995','#906f70','#ae5936','#e4ab66','#934535']
 ][season];
 const alpine=[0,2,9,12].includes(city),water=[0,1,5,7,9,11].includes(city);
 const g=(dx,dy,content,scale=1)=>`<g transform="translate(${dx} ${dy}) scale(${scale})">${content}</g>`;
 const path=(p,c)=>`<path fill="${c}" d="${p}"/>`;
 const box=(a,b,w,h,c)=>`<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${c}"/>`;
 const dot=(a,b,r,c)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`;
 const ink='#214763',gold='#ffd68d',walls=evening?['#516084','#686b93','#93677b','#6179a2','#524872','#8d667e']:['#f1bf80','#fff2cc','#dc8462','#ffdda3','#efb88e','#f6e5bb'];
 const homes=(u,y,num,size)=>g(u,y,rep(num,i=>{
  const h=35+(i*53+city*17)%47;
  return g(i*34,-h,box(0,0,34,h,walls[(i+city)%6])+box(26,0,8,h,'#8e564a45')+path('M-3 0L8 -10H26L37 0Z',i%3?roof:ink)+rep(Math.floor(h/16),j=>rep(3,k=>box(4+k*10,5+j*15,4,8,(i*k+j)%4?ink:gold))))
 }),size);
 const tower=(x,y,w,h,top,c)=>g(x,y,box(-w/2,-h,w,h,c)+box(0,-h,w/2,h,'#80594655')+path(`M${-w*.65} ${-h}L0 ${-h-top}L${w*.65} ${-h}Z`,ink)+rep(3,i=>box(-w*.26,-h+6+i*19,w*.19,12,ink))+box(-w*.6,-h-2,w*1.2,5,roof));
 const dome=(x,y,r,c)=>g(x,y,path(`M${-r} 0a${r} ${r} 0 0 1 ${2*r} 0Z`,c)+box(-2,-r-10,4,13,c)+dot(0,-r-10,3,gold));
 const crane=(x,y)=>g(x,y,`<path d="M0 0V-88L70-51H-21M0-88L-21-51H70M0 -51L70-39M55 -50v25" stroke="${ink}" stroke-width="3" fill="none"/>`);
 const arch=(x,y)=>g(x,y,box(0,-42,219,8,ink)+path('M0 0V-38H219V0H211Q182-64 151 0H142Q110-64 78 0H69Q36-64 8 0Z','#916451'));
 const mark=[
 ()=>`<path d="M212 135Q436 120 742 25" stroke="${ink}" stroke-width="2" fill="none"/>`+g(422,114,rep(4,i=>g(i*27,-i*6,box(-1,-9,2,16,ink)+dot(0,12,13,ink)+dot(0,11,10,'#b3dae4')+box(-10,13,20,4,'#ed7349')+box(-1,1,2,20,ink)))),
 ()=>g(530,250,rep(6,i=>{
  let h=[84,106,144,122,98,79][i];
  return g(i*18,0,path(`M-10 0L-6 ${-h*.82}L0 ${-h}L6 ${-h*.82}L10 0Z`,i%2?'#b56b49':'#d18a53')+dot(0,-h,4,gold)+rep(4,j=>box(-2,-h*.7+j*13,4,9,ink)))
 })+path('M-9 0L21-52L38-27L65-58L98 0Z','#e7b577')+dot(40,-13,9,ink)),
 ()=>g(570,251,box(-30,-54,60,54,'#c4855e')+path('M-39-54Q-7-74 -9-100H9Q7-74 39-54Z',ink)+box(-9,-115,18,16,'#f6d29a')+path('M-9-115L0-185L9-115Z',ink)+dot(0,-185,3,gold)),
 ()=>tower(534,250,30,134,9,'#bc674c')+`<g transform="rotate(-5 583 250)">${tower(583,250,35,78,6,'#a5563a')}</g>`,
 ()=>tower(585,250,25,107,30,'#d39262')+box(465,194,97,51,'#f4d293')+rep(6,i=>box(470+16*i,207,9,38,ink)),
 ()=>tower(603,251,24,114,41,'#cd6846')+box(471,208,112,44,'#ffe0ab')+rep(3,i=>dome(490+i*36,209,i===1?25:17,'#487e83'))+arch(173,291),
 ()=>tower(564,252,31,96,72,'#e6b987')+path('M422 239l55-57h68v57Z',ink)+dot(564,173,9,'#fff2c7'),
 ()=>crane(488,242)+crane(562,238)+tower(630,250,29,76,15,'#c05645'),
 ()=>rep(4,i=>dome(484+i*41,208,i===2?39:28,'#64858b'))+box(458,207,175,46,'#ecbe88')+tower(570,250,20,72,19,'#cd7650'),
 ()=>tower(512,250,24,83,44,'#f0d7b8')+tower(549,250,24,83,44,'#e3bea0')+tower(632,250,17,92,67,'#6ba6a2'),
 ()=>tower(528,252,36,111,39,'#c46e4e')+dot(528,153,9,'#f8eab9')+path('M585 251v-51h8v-9h9v-9h8v-10h8v10h8v9h9v9h9v51Z','#ac5243'),
 ()=>tower(569,250,36,101,21,'#c49773')+dome(569,146,16,ink)+dome(569,130,8,ink)+tower(492,250,24,62,54,'#beb1a1'),
 ()=>tower(549,250,21,89,61,'#f3d9ac')+path('M478 234v-33l33-35 33 35v33Z','#ae6442'),
 ()=>tower(550,250,28,58,27,'#edcc9d')+dome(592,198,16,'#766757')
 ][city]();
 const trees=(x,y,n)=>rep(n,i=>g(x+22*i,y,box(-3,-34,6,40,ink)+dot(0,-36,14+(i%3)*3,tree)+dot(-6,-46,10,base)+dot(6,-43,9,tree),.7+.13*((i+city)%4)));
 const ridge=alpine?'M0 216L99 142L160 172L257 103L323 151L385 115L439 157L503 121L546 152L645 88L720 143V285H0Z':'M0 213Q101 156 255 196T496 173T720 137V272H0Z';
 const snow=season===0?rep(63,i=>dot((43+i*241)%720,(131*i*i+37)%280,i%3+1,'#ffffff8c')):'';
 const bx=x.light==null?83+(x.m-1)*11.8:205+43*x.light,by=x.light==null?64-33*Math.sin((x.m-1)*Math.PI/35):[83,75,92,76][x.light];
 const skyId=x.light==null?'vtLight':'mvLight'+city;
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','width="72" height="101"');
 return `<svg class="vtArt" viewBox="0 0 720 315" preserveAspectRatio="xMidYMax meet" style="background:${sky}" aria-hidden="true">
 <defs><linearGradient id="${skyId}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".68" stop-color="${haze}"/></linearGradient></defs>
 ${box(0,0,720,315,'url(#'+skyId+')')+(evening?dot(645,106,28,sun)+rep(38,i=>dot((43+i*241)%720,(131*i*i+37)%140,1.3,'#fff5b9')):dot(559,107,67,sun)+dot(559,107,77,'#fff6db29'))}
 ${evening?'':rep(4,i=>g(i*182-21,101+i%2*34,path('M0 0q28-6 44-5q17-19 38-3l62 8Z','#ffffff9c')))}
 ${path(ridge,far)}${alpine?path('M216 132l41-29 37 26-21-7-14-10-12 13-7-3ZM602 116l43-28 44 32-27-12-15-10-22 19 6-14Z','#fafbfc'):''}
 ${path('M0 198Q144 160 296 210T561 189L720 155V290H0Z',mid)}
 <path d="M36 129Q297 23 553 134" stroke="#fff9e2" fill="none" stroke-dasharray="4 7" stroke-width="2.5"/>
 ${homes(0,249,31,.7)+mark+homes(-10,259,22,1)+trees(18,258,5)+trees(641,255,4)}
 ${box(0,257,720,58,water?'#72a5b4':base)}
 ${water?rep(36,i=>box((47*i)%720,262+(i*13)%45,9+(i%6)*6,2,i%2?sky:mid)):path('M110 316L421 257H466L265 316Z','#efd8b2')}
 ${path('M0 282Q100 266 237 315H0ZM437 315Q621 305 720 268V315Z','#285971')+trees(0,307,3)+trees(670,307,3)+snow}
 <g class="vtAir" style="transform:translate(${bx}px,${by}px)"><g class="vtFloat">${balloon}${x.light==null?`${box(12,86,48,20,ink)}<text x="36" y="100" fill="white" text-anchor="middle" font-weight="700" font-size="12">M${vtPad(x.m)}</text>`:''}</g></g>
 <g fill="none" stroke="${ink}" stroke-width="2" opacity=".8">${rep(4,i=>`<path d="M${415+i*22} ${58-(i%3)*13}q6-2 10 5 1-7 12-10"/>`)}</g>
 </svg>`
}


function vtStoryAt(x){
 const [title,line]=vtStory[x.m-1],project=vtScenes[x.d];
 if(!line)return [x.m===1?project[0]:title,project[x.year]];
 if(x.visits.length>1)return ['Deux cases, un seul mois','Ton agenda indique deux lieux. Tu écris aux deux équipes avant de réserver le moindre billet. Quelles journées sont réellement prévues sur chaque site ?'];
 if(x.visits.length&&![5,11,18,29,34].includes(x.m)){
  const t=x.visits[0],person=t.hosts[0];
  if(t.from===x.m)return ['Le premier rendez-vous',`Dans ton carnet pour ${hcPeople[person][0]}, tu soulignes une question. ${hcAsk(x.d,person)}`];
  if(t.to===x.m)return ['La dernière journée sur place',`Avant de fermer ton sac, tu réserves une heure pour transmettre ton travail. Que pourra reprendre l’équipe de ${cities[t.city]} sans toi ?`];
 }
 if(x.m===4)return [title,`Sur la première page, tu écris ta question. ${x.doc.question} Quelle figure permettrait d’y répondre ?`];
 if(x.m===5)return [title,`Un atelier s’ouvre. Tu choisis une technique à essayer à petite échelle. ${x.doc.method.split('. ')[0].replace(/\.$/,'')}. Que te manque-t-il pour te lancer ?`];
 if(x.m===18)return [title,`Tu retrouves ton objectif de départ. ${x.doc.result.split('. ')[0].replace(/\.$/,'')}. À mi-parcours, qu’est-ce qui a résisté à tes premiers essais ?`];
 if(x.m===34)return [title,`Une question surgit dans le public. ${hcAsk(x.d,hcTeams[x.d-1][0][0])} Tu as deux minutes pour défendre ton choix.`];
 return [title,line]
}
function vtCalendar(){
 return rep(3,y=>`<div class="vtYear"><div class="vtY"><strong>Année ${y+1}</strong><span>${vtDate(vtDoc,y*12+1).year}–${vtDate(vtDoc,y*12+12).year}</span></div><div class="vtMonths">${rep(12,j=>{
  const m=1+j+y*12,x=vtPoint(vtDoc,m),tag=`M${m} · ${x.date.name} · ${x.city}${x.visits.length?' · séjour':''}${x.visits.length>1?' à confirmer':''}`;
  return vtButton('Month',`<b>${vtPad(m)}</b><span>${vtShort[x.date.month]}</span>`,m,'vtCell'+(x.visits.length>1?' vtBoth':x.visits.length?' vtAway':''),`aria-label="${esc(tag)}" title="${esc(tag)}" aria-pressed="${m===vtMonth}"`)
 })}</div></div>`)
}
function vtItinerary(){
 const d=vtDoc,doc=docs[d-1],arr=vtVisits(d);
 return `<section class="vtCard vtRoute"><div class="trKicker">Mobilités annoncées · ${doc.code}</div>
 <h2>Ton itinéraire</h2><p>Point d’attache · ${esc(doc.city)} · ${esc(doc.uni)}</p>
 ${arr.map((t,i)=>`<div class="vtVisit" data-vt-from="${t.from}" data-vt-to="${t.to}">
 ${vtButton('Month',`<span>${vtSpan(t)}</span> ${cities[t.city]} ${icon('east')}`,t.from,'vtStop')}
 <p>${esc(hcStays[d+'-'+t.hosts[0]])}</p>
 <div class="vtRow">${t.hosts.map(h=>hcGo(d,h,icon('human')+esc(hcPeople[h][0]),'vtWho')).join('')}${pdf(doc,t.page,'PDF local · p. '+t.page)}</div></div>`).join('')}
 ${d===5?'<p class="vtAlert">L’appel ajoute trois mois à AIBACOM. Aucun mois précis ne figure dans le calendrier détaillé. Ce séjour reste hors frise.</p>':''}
 ${d===11?'<p class="vtAlert">Au mois 35, Mons et le CESENS figurent tous les deux sur la fiche. La répartition est à confirmer.</p>':''}
 ${d===12?'<p class="vtAlert">Le séjour est situé à Forlì d’après le département d’accueil de l’Université de Bologne. Campus à confirmer.</p>':''}
 ${d===14?'<p class="vtAlert">À Forlì, le passage chez Dialogos change la structure d’accueil dans la même ville.</p>':''}
 <div class="vtRow">${b('map',icon('map')+' Carte européenne','outline',tagAttr(d))}${b('hcTeam',icon('human')+' Équipe','outline',tagAttr(d))}</div></section>`
}
function vtNear(x){
 const others=docs.flatMap(d=>{
  const m=x.m+vtStart(x.d,vtBase)-vtStart(d.id,vtBase);
  if(d===x.doc||m<1||m>36)return [];
  const z=vtPoint(d.id,m),shared=z.places.filter(c=>x.places.includes(c));
  if(!shared.length)return [];
  return [vtButton('Cross',`<span><b>DC${d.id} · ${nickname[d.id-1]}</b><small>${shared.map(c=>cities[c]).join(' / ')} · M${m} · ${z.visits.length?'Séjour':'Rattachement'}</small></span>${icon('east')}`,d.id,'vtCross',`data-m="${m}"`)]
 });
 return `<div class="trKicker">Au même moment · ${x.date.name}</div>
 <h2>Qui pourrais-tu croiser ?</h2><p>${others.length?'Change de projet en gardant la même date. Les lieux correspondent aux séjours indiqués ou, à défaut, aux villes de rattachement.':'Aucun autre projet de l’Atlas au même endroit dans cette projection. Essaie un autre mois.'}</p>
 ${others.join('')}<p class="vtFine">Présence hypothétique. Départs en ${vtMonths[vtBase-1]} 2027 pour les fiches sans mois précisé, en novembre pour DC3, DC9 et DC14.</p>`
}
const vtTrainURL='https://www.hodace-msca-dn.eu/hodace-doctoral-network/hodace-doctoral-training-programme';
function vtRender(){
 const d=vtDoc,doc=docs[d-1];
 host.innerHTML=`<div class="vtWrap">
 <div class="vtHead"><div><div class="trKicker">Explorer · 15 trajectoires</div><h1 tabindex="-1">La machine à voyager dans le temps</h1></div>
 <div class="vtRow">${vtButton('Random',icon('magic')+' Surprends-moi')}${vtButton('Copy',icon('routeLink')+' Copier le lien')}</div></div>
 <div id="vtMsg" role="status"></div>
 <section class="vtDeck" aria-label="Le voyage de 36 mois">
 <div class="vtBar"><label>Doctorat<select id="vtSelect">${options(docs.map(z=>[z.id,hcTitle(z.id)+' · '+z.city]),d)}</select></label>
 <label>${vtBologna(d)?'Départ des autres projets':'Départ simulé'}<select id="vtStart">${options([[9,'Septembre 2027'],[11,'Novembre 2027']],vtBase)}</select></label>
 ${b('detail','Fiche '+doc.code+' →','outline',tagAttr(d))}</div>
 <div class="vtFrame"><div id="vtPicture"></div><div id="vtEntry" aria-live="polite" aria-atomic="true"></div></div>
 <div class="vtControls">
 <div class="vtRow">${vtButton('Prev',icon('west'),0,'outline','aria-label="Mois précédent" title="Mois précédent"')}${vtButton('Play','▶ Lecture',0,'solid','aria-pressed="false"')}${vtButton('Next',icon('east'),0,'outline','aria-label="Mois suivant" title="Mois suivant"')}
 <select id="vtSpeed" aria-label="Durée par mois">${options([[6500,'Lent'],[3400,'Normal'],[1250,'Rapide']],vtDelay)}</select></div>
 <input id="vtRange" type="range" min="1" max="36" step="1" aria-label="Mois du doctorat" value="${vtMonth}">
 <output for="vtRange" id="vtCounter"></output>
 ${vtButton('Trip',icon('pin')+' Prochain séjour',0,'outline')}</div>
 <div class="vtCal">${vtCalendar()}</div>
 <div class="vtKey"><span>Rattachement</span><span>Séjour</span>${d===11?'<span>Chevauchement</span>':''}<strong id="vtPlace"></strong></div>
 <div class="vtJump"><b>Carnet imaginaire</b>${[[5,'Formation'],[11,'Poster'],[18,'Mi-parcours'],[29,'Article'],[34,'Répétition'],[36,'Et après ?']].map(([m,t])=>vtButton('Scene',t,m,'vtPill')).join('')}</div>
 </section>
 <div class="vtBasis"><div>${vtBologna(d)?'Début du programme le 1ᵉʳ novembre 2027 · Fin le 31 octobre 2030. Soutenance normalement en mars ou avril 2031 après évaluation.':'L’appel prévoit septembre ou novembre 2027 selon l’établissement. Départ à confirmer pour cette fiche. La soutenance peut suivre la fin du financement.'}
 <br>Projection de l’Atlas à partir des mois de séjour indiqués. M1 correspond ici au premier mois du doctorat.</div>${vtBologna(d)?pdf(doc,5,'PDF local · p. 5'):''}</div>
 <div class="vtCards">${vtItinerary()}<div class="vtRight"><section class="vtCard" id="vtNear"></section>
 <section class="vtCard"><div class="trKicker">Ton fil de recherche</div><h2>${esc(doc.title)}</h2><p>${esc(doc.question)}</p>
 <div class="vtRow">${uneLink(d)}${acLink(d)}${mvBtn('Home',icon('mvHouse')+' Ma vie à '+doc.city,d)}${labBtn('Open',icon('lab')+' Essayer au labo',d)}${b('openB',icon('book')+' Lectures','outline',tagAttr(d))}</div></section></div></div>
 <section class="vtCard vtNetwork"><div class="trKicker">Le calendrier commun · 48 mois</div><h2>Les rendez-vous du réseau</h2>
 <p>Les repères R indiquent les mois du réseau HODACE. Leur point de départ diffère de celui de ton contrat. Consulte le programme pour les écoles, les conférences et les séminaires en ligne.</p>
 <div class="vtStops">${vtNetwork.map(([n,c,t])=>`<div><b>R${n}</b><strong>${c}</strong><span>${t}</span></div>`).join('')}</div>
 <a href="${vtTrainURL}" target="_blank" rel="noopener noreferrer">Programme de formation HODACE ↗</a></section>
 <details class="vtCard vtInfo"><summary>Comment lire les dates et les scènes ?</summary>
 <p>Le financement annoncé est de 36 mois. L’Atlas utilise les fenêtres de mobilité des quinze fiches et le même décompte que la carte européenne. La projection civile suppose que M1 est le mois de prise de poste. Les lieux de rattachement entre les séjours ne garantissent pas une présence physique. Le choix du mois de départ s’applique à tous les projets sans date précisée ici. Les rencontres sont des possibilités, les vues urbaines des illustrations.</p>
 <p>Le carnet imagine des essais, formations, publications et discussions. Leur contenu et leur ordre sont fictifs. Aucune acceptation d’article ou date de soutenance n’est garantie. Le lien à copier contient le projet, le mois et le scénario de départ. Aucune réponse personnelle.</p>
 <p>Les flèches du curseur avancent d’un mois. Début et Fin rejoignent les deux extrémités. La lecture se met en pause en quittant l’onglet. Le système peut réduire les animations du décor.</p>
 <a href="${esc(call)}" target="_blank" rel="noopener noreferrer">Appel et quinze fiches HODACE ↗</a></details></div>`;
 vtPaint()
}
function vtPaint(){
 const x=vtPoint(vtDoc,vtMonth),m=x.m,arr=vtVisits(x.d),[title,line]=vtStoryAt(x);
 const place=x.visits.length>1?'Deux séjours à confirmer':x.visits.length?'Séjour · '+vtSpan(x.visits[0]):'Ville de rattachement';
 const scene=$('#vtPicture'),old=scene.querySelector('.vtAir')?.style.transform;
 scene.innerHTML=vtArt(x)+`<div class="vtPost"><strong>${esc(x.city)}</strong><span>${x.places.map(c=>vtLocations[c]).join(' / ')} · ${place}</span></div>
 <div class="vtSeason">${vtSeason[x.date.season]}</div>`;
 const air=scene.querySelector('.vtAir');
 if(old&&!dnaMotion.matches&&air.animate)air.animate([{transform:old},{transform:air.style.transform}],{duration:540,easing:'ease-in-out'});
 $('#vtEntry').innerHTML=`<div class="vtOver"><span>Année ${x.year} &nbsp;·&nbsp; M${vtPad(m)} / 36</span><span>${x.doc.code} · ${nickname[x.d-1]}</span></div>
 <h2>${x.date.name}</h2><div class="vtHere">${icon('pin')} ${x.city}</div>
 ${x.visits.length?`<div class="vtFact">${x.visits.length>1?'Double mention dans la fiche. Vérifie la répartition entre les deux lieux.':esc(hcStays[x.d+'-'+x.visits[0].hosts[0]])}</div>`:''}
 <div class="vtJournal"><small>Carnet imaginaire</small><h3>${title}</h3><p>${esc(line)}</p></div>`;
 $('#vtRange').value=m;$('#vtRange').setAttribute('aria-valuetext',`Mois ${m}, ${x.date.name}, ${x.city}`);
 $('#vtCounter').textContent=vtPad(m)+' / 36';
 for(const el of all('.vtCell,.vtPill'))el.setAttribute('aria-pressed',+el.dataset.id===m);
 for(const el of all('.vtVisit'))el.classList.toggle('vtNow',m>=+el.dataset.vtFrom&&m<=+el.dataset.vtTo);
 $('[data-act=vtPrev]').disabled=m===1;$('[data-act=vtNext]').disabled=m===36;
 const next=arr.find(t=>t.from>m),jump=$('[data-act=vtTrip]');
 jump.innerHTML=icon('pin')+(next?' Prochain séjour':' Premier séjour');
 jump.title=cities[(next||arr[0]).city]+' · '+vtSpan(next||arr[0]);jump.disabled=!next&&arr[0].from===m;
 $('#vtPlace').textContent=next?`Prochaine étape · ${cities[next.city]} à M${next.from}`:`Fin du financement projetée · ${vtDate(x.d,36).name}`;
 $('#vtNear').innerHTML=vtNear(x);$('#vtMsg').textContent='';vtUpdatePlay()
}
function vtUpdatePlay(){
 const play=$('[data-act=vtPlay]');if(!play)return;
 play.textContent=vtFlying?'Ⅱ Pause':vtMonth===36?'↻ Rejouer':'▶︎ Lecture';
 play.setAttribute('aria-pressed',String(vtFlying));$('.vtDeck').classList.toggle('vtPlaying',vtFlying)
}
function vtStop(){
 clearTimeout(vtTick);vtTick=null;vtFlying=false;vtUpdatePlay()
}
function vtSchedule(){
 clearTimeout(vtTick);
 vtTick=setTimeout(()=>{
  if(!vtFlying||atlas!=='time'||modal.open||document.hidden||vtMonth>=36){vtStop();return}
  const before=$('.vtFrame').getBoundingClientRect().top;
  vtMove(vtMonth+1,true);
  if(Math.abs(before)<20)window.scrollBy(0,$('.vtFrame').getBoundingClientRect().top-before);
  if(vtMonth===36)vtStop();else vtSchedule()
 },vtDelay)
}
function vtMove(m,auto=false,replace=false){
 if(!auto)vtStop();if(m===vtMonth||m<1||m>36)return;
 rememberHere();vtMonth=m;vtPaint();finishWalk(!replace&&(!auto||!vtMotion));vtMotion=auto
}
function vtOpen(d,m=1,start=vtBase,origin='home'){
 vtStop();rememberHere();vtMonth=m;vtDoc=d;vtBase=start;vtMotion=false;
 if(origin==='home'||atlas!=='time'){setAtlas('time');host.querySelector('h1').focus({preventScroll:true})}
 else{vtRender();if(origin==='cross')$('.vtDeck').scrollIntoView();$(origin==='start'?'#vtStart':'#vtSelect').focus({preventScroll:true})}
 finishWalk()
}
function vtAction(a,el){
 const id=+el.dataset.id;
 if(a==='vtHome')return vtOpen(id||7);
 if(a==='vtPlay'){
  if(vtFlying)return vtStop();
  vtFlying=true;vtMotion=false;if(vtMonth===36)vtMove(1,true);
  vtUpdatePlay();vtSchedule();$('.vtFrame').scrollIntoView({block:'start'});return
 }
 vtStop();
 if(a==='vtMonth'||a==='vtScene'){
  vtMove(id);
  const target=$('.vtFrame');
  if(el.classList.contains('vtStop')||a==='vtScene'||target.getBoundingClientRect().top<0||innerWidth<=800)target.scrollIntoView({block:'start'});
  return
 }
 if(a==='vtPrev'||a==='vtNext')return vtMove(vtMonth+(a==='vtPrev'?-1:1));
 if(a==='vtTrip'){
  const ar=vtVisits(vtDoc);vtMove((ar.find(t=>t.from>vtMonth)||ar[0]).from);
  if(innerWidth<=800||$('.vtFrame').getBoundingClientRect().top<0)$('.vtFrame').scrollIntoView();return
 }
 if(a==='vtCross')return vtOpen(id,+el.dataset.m,vtBase,'cross');
 if(a==='vtRandom'){
  const d=(vtDoc+Math.floor(Math.random()*14))%15+1,arr=vtVisits(d);
  return vtOpen(d,arr[Math.floor(Math.random()*arr.length)].from,vtBase,'cross')
 }
 if(a==='vtCopy'){
  const url=location.href.split(/[?#]/)[0]+vtHash(),msg=$('#vtMsg');
  (async()=>{try{await navigator.clipboard.writeText(url);msg.textContent='Lien de ce mois copié.'}
   catch{msg.innerHTML='<label>Copie le lien de ce mois <input readonly></label>';const field=msg.querySelector('input');field.value=url;field.focus();field.select()}})()
 }
}
host.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='vtSelect')vtOpen(+t.value,vtMonth,vtBase,'select');
 if(t.id==='vtStart')vtOpen(vtDoc,vtMonth,+t.value,'start');
 if(t.id==='vtSpeed'){vtDelay=+t.value;if(vtFlying)vtSchedule()}
});
host.addEventListener('input',e=>{if(e.target.id==='vtRange'){vtMove(+e.target.value,false,e.target.dataset.drag==='moving');if(e.target.dataset.drag)e.target.dataset.drag='moving'}});
host.addEventListener('pointerdown',e=>{if(e.target.id==='vtRange'){vtStop();e.target.dataset.drag='start'}});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(evt,()=>{const r=$('#vtRange');if(r)delete r.dataset.drag});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&vtFlying)vtStop()});
window.addEventListener('pagehide',vtStop);


paths.vtClock='M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l4 2';
