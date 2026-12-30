// L’atelier est une proposition éditoriale. Les exemples ne font pas partie de l’appel.
const sxIdeas=[null,
// Titre, question, hypothèse, comparaison, indicateur, explication concurrente.
['La langue des pensées','La langue de la consigne modifie-t-elle celle dans laquelle on se parle en silence ?','Une consigne dans la langue apprise rendrait son usage intérieur plus fréquent.','Alterner deux langues de consigne pour des tâches de difficulté comparable. Équilibrer leur ordre.','Fréquence déclarée de chaque langue immédiatement après la tâche.','La langue utilisée pour recueillir le témoignage peut orienter le souvenir.'],
['Le moment où le fil se perd','Un ralentissement ciblé aide-t-il à retrouver le sens après une difficulté d’écoute ?','Une pause avant un passage dense faciliterait la compréhension de la suite.','Présenter des extraits de même difficulté, avec et sans pause. Alterner les versions entre groupes.','Part de réponses correctes sur les informations qui suivent le passage difficile.','Une meilleure connaissance du vocabulaire peut masquer un effet du débit.'],
['Apprendre et garder le fil','Des séances de langue espacées changent-elles la rétention de mots nouveaux ?','À durée totale égale, un rythme espacé favoriserait le rappel à distance.','Comparer deux calendriers pour les mêmes contenus et prévoir une épreuve différée.','Nombre de mots retrouvés après un même délai depuis la dernière séance.','Les absences et la fatigue peuvent changer la composition des groupes. Le rappel de mots ne mesure pas un bénéfice clinique.'],
['Les émotions changent-elles de langue ?','La langue utilisée pour raconter une scène change-t-elle la façon de la réinterpréter ?','L’intensité ressentie diminuerait davantage après une reformulation en langue seconde.','Proposer deux scénarios fictifs appariés. Alterner les langues et l’ordre des scénarios.','Variation de l’intensité émotionnelle déclarée avant et après reformulation.','Une compréhension partielle pourrait expliquer une émotion moins vive.'],
['D’une langue à l’autre, le rythme','Un entraînement rythmique dans une autre langue modifie-t-il le débit en langue première ?','Une partie des changements de rythme se retrouverait dans une tâche nouvelle en langue première.','Comparer un entraînement rythmique et un exercice oral de même durée, avec mesures avant et après.','Évolution de la durée des syllabes et des pauses dans un récit inédit.','Une pause peut servir à planifier le discours. Éviter de l’assimiler à un blocage.'],
['Quand les mots traversent les langues','Un indice de contexte facilite-t-il la reconnaissance de mots dans une langue romane voisine ?','Le contexte aiderait surtout pour les mots dont la ressemblance sonore est faible.','Croiser mots isolés ou en phrase et proximité sonore forte ou faible. Faire tourner les listes.','Part du sens correctement identifié pour chaque niveau de proximité.','Le mot était peut-être déjà connu. Recueillir les contacts antérieurs avec chaque langue.'],
['Voir les sons, comprendre les mots','Un retour visuel personnalisé par IA sur la prononciation aide-t-il à reconnaître des mots anglais dans un dialogue inédit ?','Le retour personnalisé améliorerait davantage la reconnaissance de mots nouveaux qu’un modèle visuel identique pour tous.','Concevoir les deux interfaces avec les participants. Comparer à durée égale un retour adapté à la production et un modèle fixe, avec les mêmes aides accessibles. Tester avant, après et à distance sur des dialogues inédits.','Écart de progression entre groupes sur la proportion de mots reconnus, avec de nouvelles voix. Distinguer les mots entraînés des mots nouveaux.','Si les aides donnent directement le mot attendu, la tâche peut mesurer la lecture. Définir avec le public ce que chaque modalité permet de conclure.'],
['Ma voix comme modèle','Imiter sa voix transformée facilite-t-il le transfert à des phrases jamais répétées ?','Une voix familière favoriserait le maintien de la prononciation travaillée à distance.','Comparer sa propre voix transformée et une voix de référence pour une même cible. Masquer la condition aux évaluateurs.','Intelligibilité de phrases nouvelles lors d’une épreuve différée.','L’attrait de la nouveauté peut accroître le temps de pratique. Recueillir un accord distinct pour toute synthèse de voix.'],
['Une conversation avec la machine','Comment répare-t-on un malentendu face à un agent vocal et face à une personne ?','Face à un agent, les participants répéteraient plus souvent leur formulation initiale.','Faire accomplir deux tâches comparables avec les deux interlocuteurs. Alterner l’ordre et consigner la version de l’agent.','Proportion de répétitions et de reformulations par occasion de réparation.','La latence de la machine peut susciter des répétitions indépendantes de la compréhension.'],
['Évaluer un dialogue à deux','Une évaluation automatique de l’interaction reste-t-elle stable quand le partenaire change ?','Certains indices de fluidité varieraient davantage avec le partenaire que le jugement humain.','Recueillir deux dialogues par personne avec partenaires différents et des évaluations humaines indépendantes. Séparer corpus de réglage et de test par locuteur.','Variation des écarts entre notes humaines et automatiques selon le partenaire.','Le désaccord entre juges peut lui aussi expliquer un écart. Le mesurer avant de comparer.'],
['Choisir ses aides pour comprendre','Pouvoir sélectionner ses aides visuelles améliore-t-il la compréhension d’un échange en anglais ?','Le choix des aides faciliterait le repérage des informations importantes.','Co-concevoir une interface. Comparer un affichage réglable à une configuration convenue, en maintenant toutes les aides indispensables.','Informations retrouvées dans une scène nouvelle et effort déclaré séparément.','La prise en main de l’interface peut expliquer une partie des difficultés. Prévoir une familiarisation.'],
['La place du silence','Un temps de préparation plurilingue change-t-il la participation à une décision collective ?','Davantage de personnes proposeraient une option lors de la discussion.','Comparer deux décisions de groupe, avec préparation libre dans plusieurs langues ou dans la langue commune, à durée égale.','Part des participants ayant proposé une option et part des options effectivement reprises.','Le silence peut être choisi. Demander aux personnes comment elles l’ont vécu.'],
['Les langues qui entrent en classe','Inviter les langues familiales dans une activité change-t-il la prise de parole ?','Des participants habituellement discrets prendraient plus souvent l’initiative.','Comparer deux activités similaires avec et sans invitation explicite à mobiliser les langues familiales. Laisser chacun libre de ses choix.','Initiatives spontanées par personne et par occasion de parole.','Un changement de consigne ou d’animateur peut suffire à redistribuer les tours.'],
['Écouter, agir, interpréter','Que devient la précision de la transmission quand un geste accompagne le message ?','Les informations simultanées au geste seraient plus souvent omises.','Simuler une transmission avec un geste simultané ou décalé, à message équivalent. Inverser les scénarios entre groupes.','Proportion d’unités de sens transmises au moment du geste.','La familiarité avec les gestes peut peser sur le résultat. Utiliser uniquement des scènes simulées.'],
['Le corps avant les mots','Une préparation corporelle et vocale réduit-elle le trac dans une interaction nouvelle ?','Le trac déclaré diminuerait davantage après une préparation corporelle qu’après une préparation verbale seule.','Comparer deux préparations de même durée et proposer un échange inédit avec un interlocuteur nouveau.','Variation du trac déclaré avant la prise de parole, puis évolution des pauses.','L’effort physique peut modifier les mesures physiologiques indépendamment du trac.']
];
// Public et adaptations, méthode complémentaire et geste d’analyse.
const sxParts=[null,
['Adultes bilingues et apprenants','Distinguer âge d’acquisition, usage quotidien et maîtrise des deux langues.','Entretien d’explicitation','Revenir sur un instant précis de la tâche sans suggérer la réponse. Comparer les stratégies racontées.'],
['Personnes apprenant l’italien','Vérifier le niveau dans la langue de la tâche, en particulier si elle diffère de l’italien.','Pupillométrie','Aligner les variations pupillaires sur les passages ciblés, à luminosité contrôlée. Prévoir un équipement adapté.'],
['Personnes âgées présentant des troubles cognitifs','Co-construire des consignes accessibles, adapter les durées et prévoir le renouvellement du consentement.','Suivi longitudinal','Répéter la mesure à intervalles fixes. Documenter les abandons et présenter aussi les trajectoires individuelles.'],
['Bilingues jeunes et âgés','Apparier les niveaux de langue et documenter les différences d’exposition entre générations.','Scénarios appariés','Équilibrer les versions linguistiques de scènes courtes et croiser ressenti déclaré et compréhension.'],
['Personnes italophones qui bégaient ou bredouillent','Définir les objectifs avec les participants, sans imposer une norme de fluidité.','Analyse acoustique','Aligner syllabes et pauses sur un échantillon de parole. Vérifier les frontières à l’oreille.'],
['Locuteurs de langues romanes','Préciser les paires de langues, le sens du passage et l’exposition aux langues voisines.','Distance entre les mots','Transcrire les mots cibles, calculer leur distance phonétique et la confronter aux réponses sur chaque mot.'],
['Hispanophones apprenant l’anglais','Tenir compte des variétés d’anglais déjà rencontrées et du niveau initial.','Tests de perception','Tester des mots isolés puis en contexte avec une autre voix. Comparer les réponses item par item.'],
['Étudiants hispanophones travaillant la prononciation','Distinguer familiarité avec la voix et maîtrise initiale de l’anglais oral.','Imitation simultanée','Ajouter une courte tâche de répétition en léger décalage. Comparer les réalisations à un modèle commun.'],
['Étudiants conversant en anglais','Équilibrer expérience des agents vocaux et aisance en conversation.','Corpus multimodal','Synchroniser les tours de parole, les gestes et les actions à l’écran. Annoter les demandes de clarification et les reformulations. Faire coder une partie du corpus par deux personnes.'],
['Locuteurs de langues premières différentes','Équilibrer les niveaux, les partenaires et les langues premières.','Double évaluation','Faire évaluer les mêmes extraits à l’aveugle par deux juges et mesurer leur accord avant d’interpréter les écarts.'],
['Adultes sourds ou malentendants apprenant l’anglais','Co-concevoir les modalités visuelles, écrites ou signées. Laisser le choix des canaux et expliciter tout prérequis oral. Prévoir une alternative si la tâche est inaccessible.','Conception participative','Observer une séance, recueillir les besoins en entretien, tester un prototype accessible puis documenter les modifications avec les usagers.'],
['Groupes universitaires plurilingues','Distinguer statut dans le groupe et aisance dans la langue commune.','Journal en situation','Après chaque échange, recueillir une impression très brève puis la rapprocher du moment observé.'],
['Élèves et familles plurilingues','Distinguer le rôle des familles de celui des élèves. Prévoir les autorisations nécessaires et l’assentiment des enfants.','Observation en classe','Confronter les pratiques observées aux entretiens avec les enseignants et aux documents pédagogiques.'],
['Interprètes et professionnels de santé en simulation','Répartir les rôles selon l’expérience et exclure toute donnée réelle de patient.','Suivi du regard','Synchroniser regards, gestes et notes avec la vidéo. Comparer les changements de cible pendant la tâche.'],
['Étudiants travaillant le corps et la voix en anglais','Tenir compte de l’expérience théâtrale et prévoir des variantes accessibles des exercices.','Mesures physiologiques','Recueillir rythme cardiaque et activité électrodermale au repos puis en tâche. Croiser ces variations avec le ressenti déclaré.']
];
const sxSeeds=[[7,11,9],[6,6,11],[9,7,10],[8,7,5],[12,13,9],[11,11,3],[15,9,12],[4,1,1],[10,10,9],[3,3,7],[13,13,11],[2,2,7],[14,14,9],[1,4,12],[5,5,3]];
const sxFields={idea:'Ce que je veux créer ou comprendre',past:'Mon parcours et mes compétences',title:'Mon titre',question:'Ma question de recherche',hyp:'Mon hypothèse',plan:'Mon protocole',measure:'Mon critère principal',notes:'Mes limites et mes pistes de lecture'};
const sxRoles=['Concevoir les activités pédagogiques','Programmer le prototype','Co-construire le dispositif avec les participants','Constituer et analyser un corpus','Mener les entretiens','Évaluer les apprentissages'];
const sxPartsNames=['Problématique','Public','Méthode complémentaire'];
const sxLetters=['A','B','C'],sxKey='phd.hodace.atelier16.1';
const sxFresh=n=>({ids:[...sxSeeds[n]],omit:[],roles:[],...Object.fromEntries(Object.keys(sxFields).map(k=>[k,'']))});
function sxLoad(n){
 const saved=read(sxKey+'.'+n),base=sxFresh(n);
 if(!saved||!Array.isArray(saved.ids)||saved.ids.length!==3||!saved.ids.every(i=>Number.isInteger(i)&&i>=1&&i<=15))return base;
 for(const k of Object.keys(sxFields))if(typeof saved[k]==='string')base[k]=saved[k];
 return {...base,ids:saved.ids,roles:sxRoles.filter(t=>Array.isArray(saved.roles)&&saved.roles.includes(t)),omit:Array.isArray(saved.omit)?saved.omit.filter(i=>typeof i==='string'):[]}
}
const sxDrafts=sxLetters.map((_,n)=>sxLoad(n));
let sxN=0,sxPane=0,sxPaused=false,sxStatus=['','',''];
const sxD=()=>sxDrafts[sxN];
const sxBtn=(a,t,c='outline',id=0,attrs='')=>b('sx'+a,t,c,tagAttr(id)+' '+attrs);
const sxLabel=(k,id)=>[sxIdeas[id][0],sxParts[id][0],sxParts[id][2]][k];
function sxSave(){
 const value=JSON.stringify(sxD()),key=sxKey+'.'+sxN;
 try{localStorage.setItem(key,value);if(localStorage.getItem(key)!==value)throw Error();
 sxStatus[sxN]='Enregistré dans ce navigateur'}
 catch{sxStatus[sxN]='Écriture locale impossible. Copie ou télécharge ton projet avant de fermer.'}
 const t=$('#sxSave');if(t)t.textContent=sxStatus[sxN]
}
function sxLinks(s){
 const ids=[...new Set(s.ids)],seen=new Set(),refs=[],missing=[];
 for(const id of ids){
  const pool=books.filter(r=>r.t&&r.s.some(q=>q[0]===id&&!q[3]));
  if(!pool.length){missing.push('DC'+id);continue}
  pool.sort((a,b)=>Number(stackB.has(b.id))-Number(stackB.has(a.id))||Number(!!b.d)-Number(!!a.d)||(b.year||0)-(a.year||0));
  for(const r of pool.slice(0,3))if(!seen.has(r.id)){seen.add(r.id);refs.push(r)}
 }
 return {refs,missing}
}
function sxJoint(a,p,m){
 const trios={
  '10-7-11':'Co-concevoir avec des hispanophones apprenant l’anglais un tableau de bord de leurs conversations. Leur faire commenter deux évaluations du même locuteur avec des partenaires différents. Repérer les écarts que les apprenants attribuent à leur propre aisance, puis ceux qui semblent liés à la façon dont le partenaire leur laisse la parole.',
  '7-11-9':'Construire avec les participants un prototype où chaque indice visuel peut être activé séparément. Observer en vidéo comment un mot mal compris est repris. Vérifier si une reformulation réussie se retrouve dans un dialogue inédit, une fois l’indice retiré et les aides d’accessibilité conservées.',
  '6-6-11':'Faire imaginer aux participants une aide pour comprendre un mot inconnu entre deux langues romanes. Programmer deux versions de cette aide et observer laquelle permet ensuite de se passer de l’indice sur un mot nouveau.',
  '9-7-10':'Faire annoter les échanges par deux juges qui ignorent la nature du partenaire, en vérifiant si l’anonymisation conserve assez de contexte pour repérer les malentendus.'
 };
 if(trios[[a,p,m].join()])return trios[[a,p,m].join()];
 return [null,
 'Comparer deux performances proches obtenues par des chemins différents. Demander aux participants de reconstituer le moment décisif.',
 'Comparer les passages réussis et manqués à difficulté égale. Vérifier si la différence pupillaire persiste une fois la luminosité prise en compte.',
 'Vérifier si les écarts initiaux se maintiennent à distance, en distinguant évolution individuelle et changement de composition du groupe.',
 'Chercher les cas où le vécu raconté diverge de la performance observée. Revenir aux deux versions de la scène pour comprendre cet écart.',
 'Comparer les indices acoustiques dans des extraits de durée et de contenu comparables, puis chercher les cas où ils contredisent la première interprétation.',
 'Séparer mots proches et éloignés avant de comparer les résultats. Vérifier si l’écart initial tient encore à proximité égale.',
 'Tester si les résultats se retrouvent dans une tâche de perception avec des voix nouvelles. Prévoir des modalités accessibles.',
 'Comparer ce qui se produit pendant l’imitation et en parole libre, avec un délai identique pour chaque participant.',
 'Choisir un passage réussi et un passage difficile pour chaque personne. Comparer les gestes, les indices disponibles et les réactions qui précèdent l’issue de l’échange.',
 'Confier les cas les plus ambigus aux deux juges. Vérifier si la conclusion dépend de la manière de traiter leurs désaccords.',
 'Présenter aux participants des exemples anonymisés de résultats inattendus. Tester une modification qu’ils proposent, puis répéter la mesure.',
 'Rapprocher chaque résultat de l’impression recueillie à chaud. Examiner séparément les cas où réussite et ressenti divergent.',
 'Observer les mêmes personnes dans une activité de classe et dans la tâche prévue. Demander aux enseignants ce qui expliquerait une différence.',
 'Repérer les instants où le regard change de cible. Vérifier ce qui survient juste après, sans confondre regard et compréhension.',
 'Chercher les situations où effort déclaré et activation physiologique divergent. Vérifier si elles modifient l’interprétation du critère principal.'
 ][m]
}
function sxBuild(s){
 const [a,p,m]=s.ids,[title,question,hyp,plan,measure,bias]=sxIdeas[a],group=sxParts[p],method=sxParts[m];
 const checks=[group[1],bias];
 const personal=['question','hyp','plan','measure'].some(k=>s[k].trim());
 if(personal)checks.push('Une formulation personnelle est active. Relire ensemble la question, l’hypothèse, le critère et la comparaison après chaque changement de source.');
 if(a!==p)checks.push(`La question inspirée de DC${a} change de terrain. Vérifier les langues requises et les tâches réalisables avec ce public avant de recruter.`);
 if(m!==a)checks.push(`Quel résultat de la méthode « ${method[2]} » expliquerait une différence sur le critère principal ? Prévoir un essai pilote avant de la retenir.`);
 if([9,14].includes(m)||[8,9,10,14].includes(a))checks.push('Séparer l’accord pour l’enregistrement de celui pour la réutilisation. Prévoir le retrait des extraits identifiants.');
 if([2,4,14,15].includes(m)&&[3,11,13].includes(p))checks.push('Tester la durée et les contraintes de mesure avec le public. Prévoir un protocole allégé et une possibilité de retrait.');
 const src=s.ids.map((v,k)=>sxPartsNames[k]+' · DC'+v+' · '+sxLabel(k,v));
 const {refs,missing}=sxLinks(s),keep=refs.filter(r=>!s.omit.includes(r.id));
 const out={title:s.title.trim()||title,question:s.question.trim()||question,hyp:s.hyp.trim()||hyp,plan:s.plan.trim()||plan,measure:s.measure.trim()||measure,public:group[0],method:method[2]+' — '+method[3],checks,src,refs,missing,keep};
 const sections=[['Public',out.public],['Question de recherche',out.question],['Mon idée',s.idea.trim()],['Ce que je veux faire moi-même',s.roles.join(' · ')],['Hypothèse à tester',out.hyp],['Protocole proposé',out.plan],['Critère principal',out.measure],['Méthode complémentaire',out.method],['Piste pour croiser les résultats',sxJoint(a,p,m)],['Mon parcours',s.past.trim()],['À vérifier avant le pilote',checks.map(x=>'• '+x).join('\n')],['Mes notes',s.notes.trim()]].filter(x=>x[1]);
 const sources=s.ids.map((v,k)=>src[k]+'\n'+docs[v-1].title);
 const bib=keep.map(r=>r.a.join(' · ')+' ('+r.y+'). '+r.t+(r.j?'. '+r.j:'')+(r.d?' · '+doiB(r):''));
 out.sections=sections;
 out.text=['# '+out.title,'Atlas HODACE · Le seizième doctorat · Brouillon '+sxLetters[sxN]+' · '+version,'Projet personnel fictif, hors appel HODACE. Hypothèses et protocole à discuter.',...sections.map(([t,v])=>'## '+t+'\n'+v),'## Inspirations\n'+sources.join('\n\n')+'\n'+call,'## Bibliographie de départ\n'+(bib.join('\n\n')||'Aucune lecture retenue.')+(missing.length?'\nAucun titre exploitable dans le catalogue pour '+missing.join(', ')+'.':'')].join('\n\n');
 return out
}


function sxScene(){
 const hill=trailPan.slice(0,trailPan.indexOf('</svg>')+6).replace('trLand','sxHills');
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','x="59" y="12" width="69" height="97"');
 const lattice=Array.from({length:6},(_,i)=>`<path d="M${258+i*36} 78l18-15 18 15"/>`).join('');
 const floors=Array.from({length:3},(_,k)=>`<g transform="translate(0 ${k*30})">
 <path d="M226 115h127v29H226Z" fill="${['#f5d6a5','#fff5dc','#f8e9ca'][k]}"/>
 <path d="M353 115h48v29h-48Z" fill="#d0996d"/>
 ${[0,1,2,3,4,5].map(i=>`<path fill="${i===2&&k===2?'#28516a':'#5389a0'}" d="M${235+i*19} 120h13v20h-13Z"/><path fill="#addbe1" d="M${236+i*19} 121h10l-10 14Z"/>`).join('')}
 <path fill="#215574" d="M220 141h185v5H220zM363 120h8v17h-8zm18 0h8v17h-8z"/></g>`).join('');
 return `<div class="sxView${sxPaused?' sxStill':''}" aria-hidden="true">${hill}
 <svg viewBox="0 0 530 245" class="sxScene" preserveAspectRatio="xMidYMax meet" fill="none">
 <path d="M0 245q121-76 188-49t342-15v64H0" fill="#7fae98"/>
 <ellipse cx="314" cy="210" rx="134" ry="12" fill="#55867b"/>
 <g stroke="#b86932" stroke-width="3"><path d="M423 203V58h16v145m-16-11 16-18-16-18 16-18-16-18 16-18-16-18M257 64h235v14H257zM258 64l173-36 57 36M430 28v49"/>${lattice}</g>
 <path d="M420 53h21v24h-21zM473 74h24v22h-24z" fill="#234862"/><path d="M423 56h14v11h-14z" fill="#bce6ed"/>
 <path d="M291 78v17l-39 14m39-14 40 14" stroke="#1b435d" stroke-width="1.7"/><path fill="#e47146" d="M245 106h94v6h-94z"/>
 <g>${floors}<path d="M221 111h185v6H221z" fill="#1c445e"/><path d="M250 183h80v22h-80z" fill="#224963"/>
 <text x="290" y="198" fill="#fff7d5" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="2">LAB XVI</text>
 <path stroke="#e19248" stroke-width="3" d="M206 205V99m17 106V99m-17 13 17 20-17 21 17 21-17 21M203 131h23m-23 42h23"/></g>
 ${[150,185,470,493].map((x,i)=>`<g transform="translate(${x} ${208+i*3}) scale(${[.75,1,1.1,.64][i]})"><path d="M-3-30h6V0h-6Z" fill="#473f3c"/><path d="M0-73l-13 25h5l-10 18h6l-12 17h48L12-30h6L8-48h5Z" fill="${i%2?'#164c56':'#326961'}"/></g>`).join('')}
 <path d="M0 245q125-43 247-16t283-16v32H0Z" fill="#245b65"/>
 <g class="sxCargo">${balloon}<path d="M87 99l-20 24m33-24 21 24" stroke="#264554" stroke-width="1.8"/>
 ${sxD().ids.map((n,i)=>`<g transform="translate(${64+(i%2)*5} ${122+i*13})"><rect rx="3" width="55" height="14" fill="${['#164e83','#006b64','#914022'][i]}"/><path d="M6 3v8m42-8v8" stroke="#ffda91" stroke-width="2"/><text x="27" y="10.5" text-anchor="middle" font-size="10" font-weight="700" fill="white">DC${n}</text></g>`).join('')}</g></svg></div>`
}
function sxSuggest(){
 const data=dnaData(false),{rows,cv,wishes}=data;
 if(!data.count)return null;
 const used=[],ids=[],why=[];
 for(const k of [0,2,1]){
  const list=rows.map(x=>{
   const total=x.score??0,part=x.parts[k],e=[];
   if(x.score!=null)e.push('orientation '+total+'/100');
   if(part&&part.w)e.push(['sujets','méthodes','publics'][k]+' '+Math.round(part.v*100)+' %');
   if(x.opinion)e.push('labo « '+x.opinion+' »');
   if(x.cited.length)e.push(dnaN(x.cited.length,'lecture'));
   if(x.ballot?.rank===1)e.push('en tête à l’aveugle');
   const points=total+(part&&part.w?part.v*40:0)+(x.opinion===labVotes[0]?20:x.opinion===labVotes[2]?-25:0)+(x.ballot?.rank===1?10:0)+Math.min(x.cited.length,2)*5;
   return {id:x.id,e,points}
  }).filter(x=>x.e.length&&x.points>0).sort((a,b)=>b.points-a.points);
  if(!list.length)return null;
  const x=list.find(z=>!used.includes(z.id))||list[0];
  const ties=list.filter(z=>!used.includes(z.id)&&Math.abs(z.points-x.points)<1e-8&&z.id!==x.id);
  if(ties.length)x.e.push('à égalité avec '+ties.map(t=>'DC'+t.id).join(', '));
  ids.push(x.id);used.push(x.id);why.push(x.e.join(' · '))
 }
 return {ids,why,cv}
}
function sxSheet(s,out){
 const section=([t,v])=>`<div class="sxSection"><h3>${t}</h3><p>${esc(v)}</p></div>`;
 return `<div class="sxStamp"><span>PROJET PERSONNEL</span><strong>XVI</strong></div>
 <h2>${esc(out.title)}</h2><div class="sxSub">${esc(out.public)}</div>
 <p class="sxQ">${esc(out.question)}</p>
 ${out.sections.slice(2).map(section).join('')}
 <div class="sxSection"><h3>Les trois fiches d’origine</h3>${s.ids.map((v,k)=>b('detail',`<span>DC${v}</span> ${esc(nickname[v-1])} ↗`,'sxSource',tagAttr(v))).join('')}</div>
 <div class="sxSection"><h3>Bibliographie de départ · ${out.keep.length}</h3><p>Décoche les références que tu veux écarter. Ouvre un titre pour consulter la notice.</p>
 ${out.refs.map(r=>`<div class="sxBook"><input type="checkbox" data-sx-ref="${esc(r.id)}" ${s.omit.includes(r.id)?'':'checked'} aria-label="Inclure ${esc(shortB(r))}"><div>${b('bxItem',`${esc(shortB(r))} ↗`,'','data-val="'+esc(r.id)+'"')}<span>${esc(r.t)}</span></div></div>`).join('')}
 ${out.missing.length?`<p>Le catalogue ne contient aucun titre exploitable pour ${out.missing.join(', ')}.</p>`:''}</div>
 <div class="sxRow">${sxBtn('Export','Relire et copier →','solid')}${sxBtn('Download','Télécharger .md')}</div>`
}
function sxField(k,placeholder,lines=3){
 return `<label class="sxField">${sxFields[k]}<textarea rows="${lines}" data-sx-text="${k}" autocomplete="off" placeholder="${esc(placeholder)}">${esc(sxD()[k])}</textarea></label>`
}
const sxTabs=['Composer','Personnaliser','Relire et copier'];
function sxEditor(s){
 const [a,p,m]=s.ids;
 if(!sxPane)return `<h2>À toi de composer</h2><p>Chaque choix emprunte une idée à une fiche. Essaie plusieurs combinaisons.</p>
 ${s.ids.map((v,k)=>`<div class="sxPick sxPick${k}"><label><span><b>0${k+1}</b> ${sxPartsNames[k]}</span>
 <select aria-label="${sxPartsNames[k]}" data-sx-part="${k}">${options(docs.map(x=>[x.id,'DC'+x.id+' · '+sxLabel(k,x.id)]),v)}</select></label>
 <div>${esc([sxIdeas[a][1],sxParts[p][1],sxParts[m][3]][k])}</div></div>`).join('')}
 <div class="sxRow">${sxBtn('Edit','Ajouter ma touche →','solid')}${sxBtn('Shuffle',icon('magic')+' Surprends-moi')}</div>
 <p class="sxSmall">Les changements de fiches gardent tes textes personnels. Efface une formulation pour rétablir la suggestion.</p>`;
 return `<h2>Ma touche personnelle</h2><p>Précise ce que tu veux apporter. Tout champ laissé vide conserve la suggestion de l’atelier.</p>
 ${sxField('idea','Par exemple, concevoir et programmer un prototype, puis le tester en classe…')}
 <fieldset class="sxTasks"><legend>Ce que je veux faire moi-même</legend>${sxRoles.map((t,i)=>`<label class="sxCheck"><input type="checkbox" data-sx-task="${i}" ${s.roles.includes(t)?'checked':''}>${t}</label>`).join('')}</fieldset>
 ${sxField('past','Formation, terrain, mémoire, outils déjà développés…')}
 <details class="sxCustom" ${['title','question','hyp','plan','measure'].some(k=>s[k])?'open':''}><summary>Réécrire la proposition</summary>
 ${['title','question','hyp','plan','measure'].map((k,i)=>sxField(k,sxIdeas[a][i],i===0?2:4)).join('')}</details>
 ${sxField('notes','Par exemple, le point à discuter avec une équipe ou une référence à ajouter…')}
 <div class="sxRow">${sxBtn('Export','Relire et copier →','solid')}${sxBtn('Compose','Recomposer')}</div>`
}
function sxPreview(s,out){
 return `<div class="sxProof"><h2>Ton projet à emporter</h2><p>Vérifie ce que tu veux partager. Le texte inclut tes champs personnels et les références cochées.</p>
 <div class="sxRow">${sxBtn('Copy',icon('note')+' Copier mon projet','solid')}${sxBtn('Download','Télécharger .md')}${sxBtn('Edit','Modifier')}</div>
 <div role="status" id="sxMessage"></div>
 <textarea readonly aria-label="Projet intégral à copier" id="sxFull" rows="24">${esc(out.text)}</textarea></div>`
}
function sxRender(){
 const s=sxD(),out=sxBuild(s);
 host.innerHTML=`<div class="sxWrap">
 <section class="sxHero"><div class="sxIntro"><div class="trKicker">L’atelier · Hors appel HODACE</div>
 <h1 tabindex="-1">Le seizième doctorat</h1>
 <p>Et si tu écrivais le sujet qui manque à l’appel ? Assemble trois idées et donne-leur ta signature.</p>
 <div class="sxRow">${sxBtn('Suggest',icon('dna')+' Partir de mon ADN','solid',0,'aria-expanded="false" aria-controls="sxExtra"')}${sxBtn('Guide','Mode d’emploi','outline',0,'aria-expanded="false" aria-controls="sxExtra"')}</div></div>
 ${sxScene()}${sxBtn('Pause',sxPaused?'▶':'Ⅱ','sxPause',0,'aria-label="'+(sxPaused?'Relancer':'Arrêter')+' la montgolfière"')}</section>
 <div id="sxExtra" hidden></div>
 <div class="sxTools" id="sxTools"><div class="sxTabs" role="group" aria-label="Étapes de l’atelier">${sxTabs.map((t,i)=>sxBtn('Tab',t,'',i,'aria-pressed="'+(i===sxPane)+'"')).join('')}</div>
 <div class="sxRow"><label>Brouillon <select id="sxChoice">${options(sxLetters.map((t,i)=>[i,t+' · '+(sxDrafts[i].title.trim()||sxIdeas[sxDrafts[i].ids[0]][0])]),sxN)}</select></label>
 ${sxBtn('Reset',icon('x'),'sxReset',0,'aria-label="Réinitialiser ce brouillon" title="Réinitialiser ce brouillon"')}</div></div>
 <div class="sxNote"><span id="sxSave" role="status">${sxStatus[sxN]||'Trois brouillons indépendants · Enregistrement local dès la première modification'}</span><span id="sxWarn">${sxWarning()}</span></div>
 <div id="sxConfirm" hidden></div>
 ${sxPane===2?sxPreview(s,out):`<div class="sxGrid"><section class="sxEdit">${sxEditor(s)}</section><article id="sxSheet" aria-label="Aperçu de mon projet">${sxSheet(s,out)}</article></div>`}
 <p class="sxSmall">Projet fictif et modifiable. Aucun poste supplémentaire, financement ou encadrement annoncé. Tes textes restent dans ce navigateur jusqu’à ce que tu choisisses de les partager.</p>
 </div>`
}
function sxWarning(){
 return ['title','question','hyp','plan','measure'].some(k=>sxD()[k].trim())?'Texte personnalisé prioritaire · Voir Personnaliser':''
}
function sxOffer(guide=false){
 const el=$('#sxExtra'),name=guide?'sxGuide':'sxSuggest',open=el.hidden||el.dataset.kind!==name;
 for(const btn of all('.sxIntro button'))btn.setAttribute('aria-expanded',open&&btn.dataset.act===name);
 el.hidden=!open;el.dataset.kind=name;if(!open)return;
 const x=guide?null:sxSuggest();
 el.innerHTML=guide?`<h2>Trois idées, une proposition</h2>
 <p>La problématique fournit une question, une hypothèse, un protocole et un critère. Le public apporte des adaptations. La troisième fiche propose une méthode complémentaire et une piste pour croiser les résultats. Les fiches servent d’inspiration. Vérifie que le croisement est réalisable.</p>
 <p>Choisis un brouillon A, B ou C, puis modifie ses trois sources. « Surprends-moi » pioche parmi quinze exemples. Dans Personnaliser, tu peux remplacer les formulations ou ajouter tes notes. Les propositions viennent de textes préparés dans l’Atlas. Aucune IA distante ne lit tes réponses.</p>
 <p>La bibliographie propose au plus trois titres par fiche, en donnant la priorité à tes lectures puis aux DOI et aux années récentes. Leur pertinence pour ta nouvelle question reste à vérifier. Les brouillons sont locaux à ce navigateur. Garde une copie avant d’effacer ses données.</p>`:
 x?`<div class="trKicker">Suggestion pour le brouillon ${sxLetters[sxN]}</div>${dnaPasted?'<p>La partie orientation vient du bilan collé dans Mon ADN scientifique.</p>':''}<h2>${esc(sxIdeas[x.ids[0]][0])}</h2>
 ${x.ids.map((v,k)=>`<p><b>${sxPartsNames[k]} · DC${v} · ${esc(sxLabel(k,v))}</b><br>${esc(x.why[k])}</p>`).join('')}
 ${x.cv.length?`<label class="sxCheck"><input type="checkbox" id="sxAcquis"> Ajouter mes acquis au parcours</label><p>${esc(x.cv.join(' · '))}</p>`:''}
 <details><summary>Comment cette combinaison est-elle proposée ?</summary><p>Pour chaque choix, le score d’orientation reçoit jusqu’à 40 points pour l’axe concerné s’il est actif, 20 pour « Je signe ! », −25 pour « Peu pour moi », 10 pour une première place au bilan à l’aveugle et 5 par lecture, jusqu’à 10. L’atelier choisit successivement le sujet, le public et la méthode. Il privilégie les fiches distinctes avec un total positif. À égalité, l’ordre du classement départage les fiches. Cette règle exploratoire ne mesure ni la faisabilité ni tes chances.</p></details>
 <div class="sxRow">${sxBtn('Apply','Utiliser ces trois fiches','solid')}${sxBtn('Suggest','Annuler')}</div><p>Tes formulations personnelles restent prioritaires.</p>`:
 `<h2>Ton point de départ</h2><p>Je n’ai pas encore assez d’indices favorables. Renseigne le questionnaire, choisis une lecture ou essaie une manipulation au labo. Tu peux aussi coller ton bilan dans Mon ADN scientifique. L’exemple fictif est ignoré.</p><div class="sxRow">${dnaBtn('Home','Mon ADN scientifique')}${b('orientation','Questionnaire','outline')}</div>`;
 el.scrollIntoView({block:'nearest'})
}


function sxJump(pane,n=sxN,focus=''){
 rememberHere();sxPane=pane;sxN=n;sxRender();finishWalk();
 const btn=$(focus||'.sxTabs [aria-pressed=true]');btn?.focus({preventScroll:true});
 $('#sxTools').scrollIntoView({block:'start'})
}
function sxRefresh(){
 const s=sxD();
 $('#sxSheet').innerHTML=sxSheet(s,sxBuild(s));
 $('#sxWarn').textContent=sxWarning();
 $('#sxChoice').selectedOptions[0].textContent=sxLetters[sxN]+' · '+(s.title.trim()||sxIdeas[s.ids[0]][0])
}
function sxChoose(ids){
 sxD().ids=ids;sxSave();sxJump(0)
}
function sxAction(a,el){
 const id=+el.dataset.id;
 if(a==='sxHome'){
  rememberHere();sxPane=0;setAtlas('xvi');finishWalk();host.querySelector('h1').focus({preventScroll:true});return
 }
 if(a==='sxPause'){
  sxPaused=!sxPaused;$('.sxView').classList.toggle('sxStill',sxPaused);
  el.textContent=sxPaused?'▶':'Ⅱ';el.setAttribute('aria-label',(sxPaused?'Relancer':'Arrêter')+' la montgolfière');return
 }
 if(a==='sxTab')return sxJump(id);
 if(a==='sxSuggest'||a==='sxGuide')return sxOffer(a==='sxGuide');
 if(a==='sxApply'){
  const x=sxSuggest();if(!x)return sxOffer();
  if($('#sxAcquis')?.checked){
   const text=x.cv.join(' · ');if(!sxD().past.includes(text))sxD().past=[sxD().past,text].filter(Boolean).join('\n')
  }
  return sxChoose(x.ids)
 }
 if(a==='sxShuffle'){
  const set=sxSeeds.filter(row=>String(row)!==String(sxD().ids));return sxChoose([...set[Math.floor(Math.random()*set.length)]])
 }
 if(a==='sxEdit'||a==='sxExport'||a==='sxCompose')return sxJump(a==='sxEdit'?1:a==='sxExport'?2:0);
 if(a==='sxReset'){
  const box=$('#sxConfirm');box.hidden=false;
  box.innerHTML=`<p>Effacer tes textes et tes choix du brouillon ${sxLetters[sxN]} pour retrouver l’exemple initial ? Les autres brouillons sont conservés.</p><div class="sxRow">${sxBtn('Cancel','Annuler')}${sxBtn('Erase','Effacer ce brouillon','solid')}</div>`;
  box.querySelector('button').focus();return
 }
 if(a==='sxCancel'){$('#sxConfirm').hidden=true;$('.sxReset').focus();return}
 if(a==='sxErase'){sxDrafts[sxN]=sxFresh(sxN);sxSave();sxJump(0);return}
 if(a==='sxCopy'){
  const area=$('#sxFull'),msg=$('#sxMessage');
  (async()=>{try{await navigator.clipboard.writeText(area.value);msg.textContent='Projet copié. Tu peux le coller dans notre conversation.'}
  catch{area.focus();area.select();msg.textContent='Copie automatique indisponible. Texte sélectionné, utilise Ctrl+C ou ⌘C.'}})();return
 }
 if(a==='sxDownload'){
  const url=URL.createObjectURL(new Blob([sxBuild(sxD()).text],{type:'text/markdown;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='Mon-doctorat-'+sxLetters[sxN]+'.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
 }
}
host.addEventListener('input',e=>{
 const k=e.target.dataset.sxText;
 if(!k||!Object.hasOwn(sxFields,k))return;
 sxD()[k]=e.target.value;sxSave();sxRefresh()
});
host.addEventListener('change',e=>{
 const el=e.target,{sxPart:k,sxRef:r}=el.dataset;
 if(el.dataset.sxTask!==undefined){
  sxD().roles=all('[data-sx-task]:checked').map(node=>sxRoles[+node.dataset.sxTask]);sxSave();sxRefresh();return
 }
 if(el.id==='sxChoice')return sxJump(sxPane,+el.value,'#sxChoice');
 if(k!=null){
  sxD().ids[+k]=+el.value;sxSave();
  const top=el.getBoundingClientRect().top;sxRender();
  const anew=$('[data-sx-part="'+k+'"]');anew.focus({preventScroll:true});window.scrollBy(0,anew.getBoundingClientRect().top-top)
 }
 if(r){
  const s=sxD();s.omit=el.checked?s.omit.filter(i=>i!==r):[...s.omit,r];sxSave();
  $('.sxBook').parentElement.querySelector('h3').textContent='Bibliographie de départ · '+sxBuild(s).keep.length
 }
});


paths.sxPen='M4 16L16 4l4 4L8 20l-5 1zM13 7l4 4M14 20h7';
