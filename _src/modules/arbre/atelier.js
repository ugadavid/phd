// Atelier pédagogique autonome. L’ordre des feuilles sert aussi de clé dans la sauvegarde v1.
const kgNames=['Racines','Terrain','Langues','Sons','Cognition','IA & données','Didactique'];
const kgTitles=['Les fondamentaux','Enquête de terrain','Langues et interactions','Phonétique et prosodie','Cognition et émotions','IA et données','Didactique et inclusion'];
const kgLevels=['À situer','À découvrir','En cours','Acquis'];
// Branche, projets (null = tous), compétences et domaines du questionnaire, geste, exercice, piste de correction
const kgLeaves=[
[0,null,[9],[],'Construire une comparaison','Un groupe s’entraîne sur tablette le matin, l’autre sur papier le soir. Comment isoler le rôle du support ?','Répartis les deux supports à chaque horaire, avec une même tâche et une attribution aléatoire. Sinon le moment de la journée peut expliquer la différence.'],
[0,null,[6,9],[5],'Protéger les participants','Un extrait audio porte un numéro à la place du nom. Peux-tu le diffuser librement ?','Une voix peut rester reconnaissable. Vérifie les usages autorisés, limite les accès et envisage une transcription expurgée pour le partage.'],
[0,null,[3],[],'Interpréter un résultat','Une moyenne passe de 12 à 15 sur 20. Qu’aimerais-tu voir avant de parler de progrès ?','Vérifie qui a passé les deux tests, leur difficulté et les trajectoires individuelles. Un gain moyen peut masquer des reculs ou des abandons.'],

[1,[1,5,6,11,13],[6],[9],'Conduire un entretien','« Cette aide t’a rassuré, non ? » Reformule sans orienter la réponse.','« Raconte-moi le moment où l’aide est apparue. Qu’as-tu fait ensuite ? » Repars d’un épisode précis, puis laisse la personne qualifier son ressenti.'],
[1,[3,9,11,12,13,14],[6],[5,9],'Observer sans interpréter','Tu notes « elle n’ose pas parler ». Que pourrait écrire une autre personne présente dans la salle ?','« Elle lève deux fois la main. Le groupe change de sujet avant qu’elle ne prenne la parole. » La peur reste une hypothèse à vérifier.'],
[1,[1,3,9,11,12,13,15],[2,6],[6,9],'Préparer un questionnaire','« La séance était-elle facile et agréable ? » Peux-tu exploiter un seul oui ou non ?','Sépare difficulté et plaisir, précise la séance visée et donne des repères aux extrêmes de chaque échelle.'],
[1,[3,8,11,15],[3,9],[9,11],'Suivre les mêmes personnes','Sur 20 inscrits, 12 reviennent au dernier test. Quelle courbe montrer ?','Trace les parcours appariés, indique les effectifs à chaque étape et compare le départ des personnes absentes et présentes.'],

[2,[1,2,4,6,10,12,13,14],[1,7],[1,10],'Décrire un répertoire plurilingue','Deux personnes parlent français et espagnol. Quelle différence pourrait modifier une tâche de lecture ?','Demande quand et où chacune lit dans ces langues. La fréquence de lecture peut différer malgré des niveaux oraux semblables.'],
[2,[2,6,7,14],[1,7],[1,10],'Distinguer forme et sens','En espagnol, « largo » ressemble à « large ». Comment tester si la ressemblance aide vraiment ?','« Largo » signifie ici « long ». Compare des mots ressemblants de même sens et de sens différent, avec puis sans contexte. Contrôle leur fréquence.'],
[2,[5,9,10,11,12,13,14],[1,6],[5,10],'Découper les tours de parole','A dit « demain… », B glisse « mhm », A continue « à midi ». B a-t-il pris la parole ?','Code le signal de B séparément. Distingue un bref soutien du passage de relais et applique la même règle à tout le corpus.'],
[2,[3,6,9,10,12,13,14],[1,4],[5],'Annoter un corpus','Deux personnes ne repèrent pas les mêmes reformulations. Comment corriger leur guide ?','Examine quelques désaccords, ajoute un exemple et un contre-exemple, puis fais coder indépendamment un nouvel extrait.'],

[3,[2,5,6,7,8],[5],[4],'Tester la perception des sons','Comment savoir si deux voyelles sont distinguées sans demander de les écrire ?','Fais entendre deux sons puis une cible à rapprocher du premier ou du second. Varie les voix et équilibre l’ordre des réponses.'],
[3,[3,5,7,8,10,15],[5],[4],'Mesurer rythme et intonation','Deux voix ont des hauteurs moyennes différentes. Comment comparer leurs mélodies ?','Observe les variations relatives à la hauteur habituelle de chaque voix et aligne les syllabes accentuées. Une moyenne efface le contour.'],
[3,[3,5,8,10,15],[5],[4,5],'Mesurer le débit et les pauses','Une personne produit 30 syllabes en 12 secondes, dont 2 de silence. Calcule deux débits.','Avec les pauses, 30 ÷ 12 donne 2,5 syllabes par seconde. Hors pauses, 30 ÷ 10 donne 3. Indique toujours ta règle de segmentation.'],
[3,[5,7,8,15],[5,9],[4],'Relier geste et signal sonore','Sur une vidéo, les lèvres se ferment avant une explosion sonore. Quel instant annoter ?','Conserve les deux repères sur des pistes synchronisées. La fermeture et le relâchement décrivent des moments distincts du geste.'],

[4,[1,2,3,4,6],[2,9],[6],'Séparer attention et mémoire','Un auditeur rate la dernière consigne sur cinq. A-t-il mal entendu ?','Compare une consigne isolée à la même consigne en série. Fais aussi vérifier la perception immédiate pour distinguer écoute et maintien en mémoire.'],
[4,[1,3,4,9,12,15],[2],[6],'Recueillir une émotion','Une étudiante paraît détendue après un débat. Quand lui demander comment elle s’est sentie ?','Un relevé juste après chaque prise de parole limite le délai de rappel. Vérifie aussi si ces interruptions modifient la participation.'],
[4,[1,2,4,6],[2,9],[7],'Lire une mesure cérébrale','Un signal EEG varie après un mot rare. Est-ce l’effet du sens ?','La rareté ou la durée du son peuvent aussi jouer. Aligne les essais sur le mot et compare des conditions appariées avant d’interpréter le contraste.'],
[4,[2,5,14,15],[9],[7,11],'Synchroniser des capteurs','La caméra démarre trois secondes après le stylo. Que vaut la seconde 8 du stylo sur la vidéo ?','Elle correspond à la seconde 5 si les horloges avancent au même rythme. Vérifie un second repère en fin de séance pour repérer une dérive.'],

[5,[2,3,5,6,7,8,9,10,14,15],[3,4],[3,5],'Préparer des données fiables','Une jointure transforme 40 essais en 47 lignes. Qu’inspecter avant de calculer la moyenne ?','Vérifie la cardinalité des clés de chaque côté, par personne et par essai. Sept lignes de plus peuvent masquer à la fois des doublons et des essais perdus.'],
[5,[7,8,9,10,11],[4,8],[2,3],'Évaluer une IA sur des cas inédits','Chaque voix fournit vingt phrases. Comment tester un modèle sur des personnes inconnues ?','Réserve des locuteurs entiers pour le test avant tout réglage. Une répartition aléatoire des phrases peut laisser la même voix des deux côtés.'],
[5,[7,8,9,11],[4,8],[2,4],'Auditer un retour automatique','Un agent corrige « ship » en « sheep ». Comment repérer l’origine de l’erreur ?','Confronte le son initial, la transcription et le conseil généré à un jugement indépendant. Une transcription fautive peut déclencher une correction inutile.'],
[5,[6,7,8,9,10,11],[3,4],[2,3,8],'Comparer les erreurs par groupe','Le système réussit 90 cas sur 100. Peut-il échouer sur la moitié d’un petit groupe ?','Oui. Avec 5 erreurs sur 10 dans un groupe et 5 sur 90 dans l’autre, la moyenne cache un grand écart. Garde les effectifs visibles.'],

[6,[2,3,6,7,8,9,11,13,14,15],[0,8],[0,9],'Définir un objectif observable','« Être à l’aise à l’oral » est le but de la séance. Que pourrais-tu observer et demander ?','Propose une tâche précise, par exemple demander une clarification. Relève les demandes réussies et recueille séparément le sentiment d’aisance.'],
[6,[3,7,8,9,11,14,15],[0,8],[0,2],'Tester le transfert d’un entraînement','Après dix répétitions, tout le monde réussit la phrase. Quel test proposer demain ?','Propose des phrases inédites avec la même difficulté, puis répète la mesure plus tard. Distingue mémorisation, transfert et maintien.'],
[6,[3,5,11,13,14],[0,8],[8,9],'Concevoir avec les publics','Ton prototype propose une seule consigne audio. Comment l’améliorer avec les personnes concernées ?','Invite-les à tester plusieurs formats, à décrire les obstacles et à choisir les modifications à essayer. Vérifie le nouvel usage en situation.'],
[6,[11,12,13,14],[0,6,7],[1,8,9],'Examiner les conditions de participation','Une classe adopte une nouvelle règle de discussion. Le nombre total de tours augmente. Qui en bénéficie ?','Compare la distribution des tours par personne, les invitations à parler et les autres modes de contribution. Demande aussi le point de vue des élèves.']
].map(([branch,projects,skills,fields,title,task,answer],id)=>({id,branch,projects,skills,fields,title,task,answer}));
const kgFinal=[
'Prépare une relance d’entretien sur un épisode de parole intérieure et précise ce qu’une image cérébrale laisserait incertain.',
'Imagine deux extraits de difficulté différente et dessine la ligne du temps qui relie le son, les mesures et la réponse.',
'Compose un tableau de suivi qui fasse apparaître les progrès linguistiques, la fatigue et les absences.',
'Écris deux versions linguistiques d’une scène émotionnelle et propose un moyen de contrôler l’ordre de présentation.',
'Annote un passage de parole sur deux pistes, acoustique et articulatoire. Ajoute la question que tu poserais à la personne.',
'Prépare quatre paires de mots français et espagnols et prédis lesquelles changeront de difficulté en contexte.',
'Esquisse un retour vocal sur une voyelle et un autre sur l’intonation. Choisis une tâche de compréhension pour les départager.',
'Prépare deux séances, répétition et imitation simultanée. Choisis une mesure immédiate et une autre à distance.',
'Annote trois tours entre un apprenant et un agent vocal. Cherche un indice de réemploi après une correction.',
'Propose une règle de notation des pauses et teste-la sur deux dialogues où la durée des silences est identique.',
'Dessine deux versions d’une consigne multimodale et un protocole pour les discuter avec des adultes sourds ou malentendants.',
'Imagine une grille qui relie les changements de langue, les prises de parole et le ressenti juste après l’échange.',
'Confronte une règle écrite de participation en classe, une observation et le récit d’un élève.',
'Aligne regard, notes et parole dans une consultation simulée. Indique quel décalage mériterait une seconde lecture.',
'Trace deux suivis sur un semestre, l’un pour le rythme de la voix, l’autre pour le ressenti. Imagine un désaccord entre eux.'
];

// Verger vectoriel. Les pastilles HTML gardent une taille lisible indépendamment du dessin.
const kgPos=[[400,510],[135,333],[184,204],[308,90],[501,90],[624,204],[665,333]];
const kgFruit=`<path d="M1 0Q-1-12 5-18" fill="none" stroke="#573824" stroke-width="3"/><path d="M2-10Q-13-24-20-15Q-14-6 2-10" fill="#326043"/><circle r="14" cy="5" fill="url(#kgOrange)" stroke="#fff1b7" stroke-width="2"/><ellipse cx="-5" rx="4" ry="3" fill="#fff5ac"/>`;
function kgGrove(i,leaves,fresh){
 const [x,y]=kgPos[i],active=i===kgBranch,ripe=leaves.filter(l=>kgValue(l)===3),size=ripe.length+leaves.filter(l=>kgValue(l)===2).length*.5;
 let seed=i*223;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const colors=[null,['#1d7468','#499855','#93c359'],['#146268','#32a07e','#81c778'],['#427d41','#87b841','#d5d94d'],['#1b8168','#45ac74','#a0d464'],['#245c70','#288f84','#73c3a9'],['#49732e','#8bac38','#dfca44']][i];
 const cloud=i?`<g opacity="${leaves.length?1:.27}"><g transform="scale(${.98+size*.026})">
 ${rep(27,j=>{
 const a=2.4*j,r=Math.sqrt(j/27);
 return `<circle cx="${(r*87*Math.cos(a)).toFixed(1)}" cy="${(r*46*Math.sin(a)).toFixed(1)}" r="${32+Math.round(15*rand())}" fill="${colors[j%4===0?0:1]}"/>`
 })}
 ${rep(134+Math.floor(size*16),j=>{
 const a=2.4*j,r=Math.sqrt(rand()),xx=Math.round(r*128*Math.cos(a)),yy=Math.round(r*78*Math.sin(a));
 return `<use href="#kgL" fill="${colors[Math.max(0,Math.min(2,Math.floor(rand()*2.9-yy/62)))]}" transform="translate(${xx} ${yy}) rotate(${Math.round(rand()*160-80)}) scale(${(.45+rand()*.65).toFixed(2)})"/>`
 })}
 ${rep(24,j=>`<circle cx="${Math.round(194*rand()-97)}" cy="${Math.round(100*rand()-50)}" r="${j%3+1}" fill="#f3fbb6" opacity=".8"/>`)}
 </g></g>`:'';
 return `<g transform="translate(${x} ${y})">${cloud}</g>`
}
function kgArt(list,fresh){
 const group=i=>list.filter(l=>l.branch===i);
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','width="62" height="87"');
 const nodes=kgPos.map(([x,y],i)=>{
 const leaves=group(i),n=leaves.filter(l=>kgValue(l)===3).length;
 return kgBtn('Branch',kgNames[i]+(leaves.length?`<span>${n}/${leaves.length}</span>`:''),i,'kgNode',`style="left:${x/8}%;top:${y/5.7}%" aria-pressed="${kgBranch===i}" aria-label="${kgTitles[i]} · ${n} acquis sur ${leaves.length}" ${leaves.length?'':'disabled'}`)
 }).join('');
 const fruits=kgPos.map(([x,y],i)=>group(i).filter(l=>kgValue(l)>=2).map((l,k)=>{
 const [dx,dy]=i===3||i===4?[[60,-58],[-34,52],[-55,-58],[66,51]][k]:i===5?[[62,-55],[-78,50],[-14,-54],[54,51]][k]:i===2?[[44,-55],[-30,51],[-40,-56],[79,52]][k]:i?[[68,-58],[-72,51],[-70,-56],[68,51]][k]:[[-133,7],[134,7],[0,-58]][k];
 if(kgValue(l)===2)return `<g class="kgBloom" transform="translate(${x+dx} ${y+dy})">${rep(5,j=>`<circle transform="rotate(${j*72})" cy="-10" r="8" fill="#ffefef" stroke="#f59b9c"/>`)}<circle r="7" fill="#ffbf3e"/></g>`;
 return `<g transform="translate(${x+dx} ${y+dy})"><g class="kgFruit ${l.id===fresh?'kgPop':''}">${kgFruit}</g></g>`
 }).join('')).join('');
 return `<div class="kgArt"><svg viewBox="0 0 800 570" aria-hidden="true" class="kgScene">
 <defs>
 <linearGradient id="kgDay" x2="0" y2="1"><stop stop-color="#8ecfdf"/><stop offset=".69" stop-color="#fff5cc"/></linearGradient>
 <linearGradient id="kgWood"><stop stop-color="#623a31"/><stop offset=".4" stop-color="#9a5432"/><stop offset=".75" stop-color="#c88143"/><stop offset="1" stop-color="#79452e"/></linearGradient>
 <radialGradient id="kgOrange" cx=".35" cy=".2" r=".8"><stop stop-color="#ffd839"/><stop offset=".56" stop-color="#ff9417"/><stop offset="1" stop-color="#db411b"/></radialGradient>
 <path id="kgL" d="M-17 0Q-4-20 18 0Q0 17-17 0"/>
 <path id="kgFir" d="M0 0l-7 21h4l-9 13h8l-11 13h30L4 34h8L4 21h3z"/>
 </defs>
 <path fill="url(#kgDay)" d="M0 0h800v570H0z"/>
 <circle cx="87" cy="77" r="52" fill="#fff2b4" opacity=".4"/><circle cx="87" cy="77" r="41" fill="#fff8cd"/>
 <path fill="#fff" opacity=".8" d="M-20 117q8-30 34-23q23-47 69 2q20-6 46 21M612 89q13-19 41-15q24-42 61-6q32-7 58 21M700 155q19-19 48-16q32-37 74-8v24"/>
 <g transform="translate(715 21)"><g class="kgAir">${balloon}</g></g>
 <path fill="#98c3ce" d="M0 262L48 209L212 376L406 240L581 353L754 202L800 258V464H0"/>
 <path fill="#fff9e2" d="M12 249L48 209L99 261L55 238L53 250L36 237M700 249L754 202L800 258L757 231L749 242L736 232"/>
 <path fill="#639698" d="M0 322Q96 346 248 306T544 364L800 282V452H0"/>
 <path fill="#50886f" d="M0 349Q440 463 800 310V480H0"/>
 <path fill="#8fc8bf" d="M0 395H800V463H0"/>
 <path fill="none" stroke="#fffcdd" stroke-width="2" d="M0 403h93m-35 7h66m4 10h89m400-9h90m-5-7h90M522 441h66"/>
 <path fill="#a2c563" d="M0 415Q271 458 800 421V570H0"/>
 ${rep(34,j=>`<use href="#kgFir" fill="${j%2?'#25685b':'#518752'}" transform="translate(${j%2?800-j*5:j*5} ${361+Math.round(j*1.6)}) scale(${1.6-j*.032})"/>`)}
 <path fill="#74a447" d="M0 428Q140 473 443 460T800 428V570H0"/>
 <path fill="#815032" d="M0 483Q166 454 379 478T800 476V570H0"/>
 <path fill="#58382d" d="M0 499Q160 470 416 495T800 491V570H0"/>
 ${rep(110,j=>`<circle cx="${j*227%800}" cy="${506+j*43%65}" r="${j%3+1}" fill="#875637"/>`)}
 <g stroke="url(#kgWood)" fill="none" stroke-linecap="round">
 <path stroke-width="29" d="M395 405Q426 303 384 218T311 84M399 284Q407 204 501 88M390 320Q278 301 186 203M405 344Q528 267 621 201M398 416Q362 345 133 327M399 400Q461 334 665 327"/>
 <path stroke-width="11" d="M365 298Q310 267 290 160M378 360Q276 333 250 270M441 319Q491 259 490 157M477 301Q525 302 578 262M446 368Q530 370 570 337M396 264Q424 172 392 120"/>
 </g>
 <path fill="url(#kgWood)" d="M312 480Q410 454 363 334Q401 357 377 252Q427 303 408 359L466 319Q405 392 436 449Q448 467 498 480Q403 496 312 480Z"/>
 <path d="M346 474Q408 442 392 375T391 294M400 469Q397 404 423 361M464 478Q410 464 416 407" stroke="#643425" stroke-width="4" opacity=".7" fill="none"/>
 <g stroke="#c48950" stroke-linecap="round" fill="none">
 ${rep(2,j=>`<g transform="${j?'translate(800 0) scale(-1 1)':''}"><path stroke-width="13" d="M399 471Q359 501 280 491T127 519Q101 543 50 540M393 468Q358 540 234 553"/><path stroke-width="6" d="M311 496Q214 523 190 561M170 501Q130 491 83 508M310 535Q282 529 252 520M143 513Q134 545 105 562M377 499Q371 548 333 561"/></g>`)}
 </g>
 ${rep(84,j=>`<circle cx="${j*131%800}" cy="${447+j*31%23}" r="${j%3+1}" fill="${['#ffe295','#fff5dc','#ff9957'][j%3]}"/>`)}
 ${[3,4,2,5,1,6].map(i=>kgGrove(i,group(i),fresh)).join('')}
 ${fruits}
 </svg>${nodes}
 <button data-act="kgCat" class="kgCat" aria-label="Demander conseil au chat jardinier" title="Le jardinier a un avis…">
 <svg viewBox="0 0 112 139" aria-hidden="true"><g class="kgSwing">
 <path d="M12 1L12 109M95 0V109" stroke="#7b482b" stroke-width="3"/>
 <path d="M5 108H103" stroke="#482e2b" stroke-linecap="round" stroke-width="8"/>
 <path d="M69 94C109 93 66 138 101 129" stroke="#172c3e" stroke-width="10" stroke-linecap="round" fill="none"/>
 <ellipse cx="54" cy="84" rx="24" ry="23" fill="#172c3e"/>
 <path d="M41 78Q54 98 68 78L56 101Z" fill="#ef8660"/>
 <path fill="#1c3244" d="M25 51L25 22L43 36Q53 32 65 36L83 22L82 57Q83 81 53 81Q20 81 25 51"/>
 <path d="M29 43L28 30L39 40M69 40L80 30L78 45" fill="#ec9984"/>
 <g fill="#ffda66"><ellipse cx="41" cy="57" rx="8" ry="9"/><ellipse cx="66" cy="57" rx="8" ry="9"/></g><g fill="#102238"><ellipse cx="43" cy="56" rx="3" ry="7"/><ellipse cx="68" cy="56" rx="3" ry="7"/></g>
 <path fill="#eb9374" d="M49 65H58L54 69Z"/><path d="M31 65L13 61M31 68L11 71M76 65L97 61M76 68L97 71" stroke="#fff5cf" stroke-width="1.7"/>
 <g transform="rotate(-9 56 34)"><path d="M34 34Q31 5 54 11Q76 5 75 34" fill="#eda33d"/><path d="M34 28H75" stroke="#b8422f" stroke-width="9"/><ellipse cx="54" cy="35" rx="44" ry="8" fill="#ffd46a"/><path fill="#5a9938" d="M74 24Q72 8 89 9Q85 22 74 24"/></g>
 <g fill="#33495a"><ellipse cx="38" cy="105" rx="9" ry="5"/><ellipse cx="68" cy="105" rx="9" ry="5"/></g></g></svg></button>
 <div id="kgTalk" role="status" hidden></div></div>`
}

paths.kgTree='M12 21V10m0 7-5-5m5 3 5-6M8 21h8M8 17a5 5 0 0 1-3-9A7 7 0 0 1 19 8a5 5 0 0 1-3 9';
paths.kgLeaf='M4 20C19 23 22 9 20 3 11 5 2 4 4 20ZM2 22l13-13';
const kgBtn=(a,t,id=0,c='outline',extra='')=>b('kg'+a,t,c,tagAttr(id)+' '+extra);
const kgKey='hodace.verger.v1';
let kgOK=true,kgBranch=0,kgDC=0,kgPlan=false,kgLeaf=-1,kgJoke=0;
function kgLoad(){
 let a;try{a=JSON.parse(localStorage.getItem(kgKey));kgOK=true}catch{kgOK=false}
 return kgLeaves.map(l=>[1,2,3].includes(a?.[l.id])?a[l.id]:0)
}
let kgBook=kgLoad();
function kgSave(){
 try{if(kgBook.some(Boolean))localStorage.setItem(kgKey,JSON.stringify(kgBook));else localStorage.removeItem(kgKey);
 kgOK=localStorage.getItem(kgKey)===(kgBook.some(Boolean)?JSON.stringify(kgBook):null)}catch{kgOK=false}
}
window.addEventListener('storage',e=>{
 if(e.key!==kgKey&&e.key!==null)return;
 kgBook=kgLoad();if(atlas==='tree'&&!modal.open)kgRender()
});
const kgValue=l=>kgBook[l.id],kgHas=(l,n)=>!n||!l.projects||l.projects.includes(n);
const kgList=(n=kgDC)=>kgLeaves.filter(l=>kgHas(l,n));
const kgLabel=n=>n?'DC'+n+' · '+docs[n-1].title:'Les 15 doctorats';
function kgCues(l){
 const a=dnaPasted||answers;
 return [...l.skills.filter(i=>a.picks[3].includes(i)).map(i=>assets[i]),...l.fields.filter(i=>+a.track[i]).map(i=>domains[i])]
}
const kgCount=(ls,x)=>ls.filter(l=>kgValue(l)===x).length;
const kgHint=l=>!kgValue(l)&&kgCues(l).length>0;
const kgPriority=l=>[kgHint(l)?1:3,2,0,4][kgValue(l)];
const kgTodo=ls=>ls.filter(l=>kgValue(l)!==3).sort((a,b)=>+!!a.branch- +!!b.branch||kgPriority(a)-kgPriority(b)||(b.projects?.length||15)-(a.projects?.length||15)||a.id-b.id);
const kgHash=()=>'#arbre'+(kgDC?'-DC'+kgDC:'')+(kgPlan?'-parcours':'');
function kgRestore(n,plan,branch=0,id=-1){
 kgDC=docs[n-1]?n:0;kgPlan=!!plan;
 kgBranch=kgList().some(l=>l.branch===branch)?branch:0;
 kgLeaf=!kgPlan&&kgLeaves[id]?.branch===kgBranch&&kgHas(kgLeaves[id],kgDC)?id:-1
}
function kgRoute(){
 const m=location.hash.match(/^#arbre(?:-DC([1-9]|1[0-5]))?(-parcours)?$/i);
 if(!m)return false;
 kgRestore(+m[1],m[2]);setAtlas('tree');return true
}
function kgGo(n,plan=false,branch=0,id=-1,focus='title'){
 rememberHere();kgRestore(n,plan,branch,id);
 if(atlas!=='tree'||modal.open)setAtlas('tree');else kgRender();
 finishWalk();
 const t=$(focus==='leaf'?'#kgLeaf'+id:focus==='branch'?'#kgHeading':focus==='pick'?'#kgDC':'#kgTitle');
 t?.focus({preventScroll:true});
 if(focus==='title')window.scrollTo(0,0);
 else if(t&&(t.getBoundingClientRect().top<95||t.getBoundingClientRect().bottom>innerHeight-100||matchMedia('(max-width:900px)').matches&&focus!=='pick'))t.scrollIntoView({block:'start'})
}
function kgLine(l){
 const v=kgValue(l),open=kgLeaf===l.id,links=l.projects||docs.map(d=>d.id);
 return `<article class="kgLine kgV${v}">
 ${kgBtn('Leaf',icon('kgLeaf')+'<span>'+l.title+'</span><b>'+(open?'−':'+')+'</b>',l.id,'kgTask',`id="kgLeaf${l.id}" aria-expanded="${open}"`)}
 ${open?`<div class="kgExample"><strong>À toi de jouer</strong><p>${l.task}</p><details id="kgAnswer"><summary>Voir une piste de réponse</summary><p>${l.answer}</p></details>
 <details><summary>${links.length} doctorats où t’en servir</summary><div class="vtRow">${links.map(n=>kgBtn('Cross','DC'+n,n,'kgDCLink',`title="${esc(kgLabel(n))}" aria-label="${esc(kgLabel(n))}"`)).join('')}</div></details></div>`:''}
 ${kgHint(l)?`<div class="kgCue">À confirmer · ${esc(kgCues(l).join(' · '))}</div>`:''}
 <div class="kgLevels" role="group" aria-label="Mon niveau · ${l.title}">${[1,2,3].map(x=>kgBtn('Mark',(v===x?'✓ ':'')+kgLevels[x],l.id,'',`aria-pressed="${v===x}" data-level="${x}"`)).join('')}</div>
 </article>`
}
function kgAside(ls){
 const set=ls.filter(l=>l.branch===kgBranch);
 const next=kgTodo(ls.filter(l=>l.branch!==kgBranch))[0];
 return `<section class="kgPanel" id="kgPanel"><div class="trKicker">${kgBranch?'Branche '+kgBranch:'Racines'} · ${kgCount(set,3)} / ${set.length} acquis</div>
 <h2 tabindex="-1" id="kgHeading">${kgTitles[kgBranch]}</h2>
 <div class="kgMini">${kgBtn('Up','↑ Voir mon arbre')}<span>${kgCount(ls,3)} / ${ls.length} fruits</span></div>
 <p>Ouvre un défi avec <b>+</b> ou indique directement ton niveau. Un deuxième clic retire ton choix.</p>
 ${set.map(kgLine).join('')}
 <div class="vtRow kgNext">${next?kgBtn('Branch',kgNames[next.branch]+' '+icon('east'),next.branch):''}${kgBtn('Plan','Mon parcours '+icon('east'),1,'solid')}</div></section>`
}
function kgStats(ls){
 const n=kgCount(ls,3),m=kgCount(ls,2),left=kgCount(ls,0);
 return `<div class="kgStats" role="status"><strong>${n} / ${ls.length} fruits</strong><span>${m} en cours</span><span>${kgCount(ls,1)} à découvrir</span><span>${left} à situer</span></div>`
}
function kgView(ls,fresh){
 return `<div class="kgBoard"><section class="kgCanvas">
 <div class="kgScenery">${kgArt(ls,fresh)}${kgStats(ls)}</div>
 <p>Choisis une branche ou les racines. <b>En cours</b> fait éclore une fleur. <b>Acquis</b> donne un fruit.${kgDC?' Les branches pâles sont hors de ce parcours.':''}</p>
 <div class="vtRow">${kgBtn('Random','Surprends-moi !')+kgBtn('Work','Prochain défi '+icon('east'),0,'solid')}</div></section>
 ${kgAside(ls)}</div>`
}
function kgSteps(ls){
 const todo=kgTodo(ls),done=ls.filter(l=>kgValue(l)===3);
 return `<section class="kgPanel kgSteps"><div class="trKicker">Mon parcours · ${kgDC?'DC'+kgDC:'Vue d’ensemble'}</div>
 <h2>${todo.length?'Par où commencer ?':'Tous les fruits sont là !'}</h2>
 ${kgStats(ls)}
 <p>${todo.length?'Les racines d’abord. Dans chaque groupe, reprends ce que tu as commencé, vérifie les pistes de ton profil puis explore les autres feuilles. À égalité, les gestes utiles à plusieurs projets passent devant.':'Tu peux maintenant mettre ces gestes à l’épreuve dans le labo.'}</p>
 ${todo.map((l,i)=>kgBtn('Try',`<b>${i+1}</b><span><small>${kgNames[l.branch]} · ${kgHint(l)?'À confirmer':kgLevels[kgValue(l)]}</small>${l.title}</span>${icon('east')}`,l.id,'kgStep')).join('')}
 ${done.length?`<h3>Ma récolte</h3>${done.map(l=>kgBtn('Try',icon('kgLeaf')+l.title,l.id,'kgHarvest')).join('')}`:''}</section>`
}
function kgProject(n){
 const d=docs[n-1];
 if(!d)return `<section class="kgPanel"><div class="trKicker">Tes acquis en commun</div><h2>Les 15 parcours</h2><p>Chaque ligne compte tes fruits parmi les gestes proposés pour ce doctorat. Choisis un parcours pour découvrir son défi final.</p>
 ${docs.map(d=>{const ls=kgList(d.id),done=kgCount(ls,3);return kgBtn('Project',`<b>${d.code}</b><span>${esc(d.title)}</span><strong>${done}/${ls.length}</strong>`,d.id,'kgStep kgProject')}).join('')}</section>`;
 return `<section class="kgPanel"><div class="trKicker">${d.code} · ${esc(d.city)}</div><h2>${esc(d.title)}</h2><p>${esc(d.method)}</p>
 <div class="kgFinal"><div class="trKicker">Défi final · proposition de l’Atlas</div><h3>${kgFinal[n-1]}</h3>
 ${labBtn('Open',icon('lab')+' Essayer au labo',n,'solid')}</div>
 <div class="vtRow">${fxLink(n)+iqBtn('From',icon('iqGlass')+' Enquêter',n)+b('detail','Fiche '+d.code,'outline',tagAttr(n))+b('openB',icon('book')+' Bibliographie','outline',tagAttr(n))}</div>
 <p>${kgBtn('Project','← Voir les 15 parcours')}</p></section>`
}
function kgReport(){
 const ls=kgList(),todo=kgTodo(ls);
 return ['HODACE 2027 · L’arbre des connaissances · '+version,kgLabel(kgDC),'Autoévaluation personnelle · parcours pédagogique de l’Atlas',kgCount(ls,3)+' acquis sur '+ls.length,'',...ls.map(l=>kgNames[l.branch]+' · '+l.title+' — '+kgLevels[kgValue(l)]),'','MON PARCOURS',...todo.map((l,i)=>(i+1)+'. '+l.title+' — '+l.task),kgDC?'Défi final · '+kgFinal[kgDC-1]:docs.map(d=>d.code+' · '+kgCount(kgList(d.id),3)+'/'+kgList(d.id).length+' acquis').join('\n')].join('\n')
}
function kgRender(fresh=-1){
 const ls=kgList(),cues=ls.filter(kgHint);
 host.innerHTML=`<div class="vtWrap kgWrap"><div class="vtHead"><div><div class="trKicker">S’orienter · Atelier personnel</div><h1 id="kgTitle" tabindex="-1">L’arbre des connaissances</h1></div>
 <div class="vtRow">${kgBtn('Plan',icon('kgTree')+' Mon arbre',0,kgPlan?'outline':'solid','aria-pressed="'+!kgPlan+'"')+kgBtn('Plan',icon('trail')+' Mon parcours',1,kgPlan?'solid':'outline','aria-pressed="'+kgPlan+'"')+kgBtn('Copy',icon('note')+' Copier mon bilan')}</div></div>
 <div class="kgChoose"><label for="kgDC">Explorer</label><select id="kgDC">${options([0,...docs.map(d=>d.id)].map(n=>[n,kgLabel(n)]),kgDC)}</select>
 ${cues.length?kgBtn('Try',cues.length+' à confirmer',cues[0].id):''}<span>Autoévaluation · dans ce navigateur</span></div>
 <div role="status" id="kgMsg"></div><textarea hidden readonly id="kgText" aria-label="Bilan à copier" rows="6"></textarea>
 <p id="kgWarn" role="alert" ${kgOK?'hidden':''}>Sauvegarde locale indisponible. Garde une copie de ton bilan avant de quitter cette page.</p>
 ${kgPlan?`<div class="kgBoard">${kgSteps(ls)}${kgProject(kgDC)}</div>`:kgView(ls,fresh)}
 <details class="kgInfo"><summary>Comment pousse mon arbre ?</summary>
 <p>Les 3 racines et les 24 feuilles sont des exercices créés à partir des méthodes décrites dans les fiches. Chaque doctorat utilise une sélection de gestes. Ces propositions ne déterminent ni ton admissibilité ni tes chances de recrutement.</p>
 <p>Une compétence ou un domaine indiqué dans ${dnaPasted?'le bilan collé dans Mon ADN scientifique':'le questionnaire de cet onglet'} peut suggérer une feuille à confirmer. Seuls tes choix dans l’arbre fixent tes niveaux. Ils sont communs aux 15 parcours et enregistrés localement. Un fruit représente un acquis que tu déclares toi-même. Le chat connaît quelques répliques écrites à l’avance.</p>
 <p>Copier mon bilan inclut tes niveaux et le parcours de la sélection affichée. Tu décides où coller le texte. Effacer mes niveaux réinitialise les 15 parcours du verger.</p>
 <div class="vtRow">${b('orientation','Questionnaire','outline')+b('dnaHome','Mon ADN scientifique','outline')+kgBtn('Clear','Effacer mes niveaux')}</div></details></div>`;
 $('#kgDC').onchange=e=>kgGo(+e.target.value,kgPlan,kgBranch,-1,'pick')
}
async function kgAction(a,el){
 const id=+el.dataset.id,l=kgLeaves[id],ls=kgList();
 if(a==='kgHome')return kgGo(0);
 if(a==='kgFrom')return kgGo(id);
 if(a==='kgUp'){
 const t=$('.kgNode[aria-pressed=true]');t.focus({preventScroll:true});$('.kgScenery').scrollIntoView({block:'center'});return
 }
 if(a==='kgBranch')return kgGo(kgDC,false,id,-1,'branch');
 if(a==='kgCross')return kgGo(id,false,kgBranch,kgLeaf,'leaf');
 if(a==='kgPlan')return kgGo(kgDC,!!id,kgBranch);
 if(a==='kgProject')return kgGo(id,true);
 if(a==='kgLeaf'||a==='kgTry')return kgGo(kgDC,false,l.branch,kgLeaf===id&&a==='kgLeaf'?-1:id,'leaf');
 if(a==='kgWork'||a==='kgRandom'){
 const pending=kgTodo(ls),pool=(pending.length?pending:ls),other=pool.filter(x=>x.id!==kgLeaf),choices=other.length?other:pool;
 const pick=a==='kgWork'?pool[0]:choices[Math.floor(Math.random()*choices.length)];
 return kgGo(kgDC,false,pick.branch,pick.id,'leaf')
 }
 if(a==='kgMark'){
 const v=+el.dataset.level,answered=$('#kgAnswer')?.open;
 kgBook[id]=kgBook[id]===v?0:v;kgSave();kgRender(kgBook[id]===3?id:-1);
 if(answered&&$('#kgAnswer'))$('#kgAnswer').open=true;
 $('[data-act="kgMark"][data-id="'+id+'"][data-level="'+v+'"]').focus({preventScroll:true});
 return
 }
 if(a==='kgClear'&&confirm('Effacer tous les niveaux de l’arbre pour les 15 doctorats ? Le questionnaire et les autres ateliers resteront intacts.')){
 kgBook.fill(0);kgSave();kgRender();$('#kgTitle').focus();$('#kgMsg').textContent='Tous les niveaux de l’arbre ont été retirés.'
 }
 if(a==='kgCat'){
 const t=$('#kgTalk'),ripe=kgCount(ls,3),next=kgTodo(ls)[0];
 const lines=[ripe===ls.length?'Tout est mûr ! Je vais chercher une tarte… enfin, un moule.':ripe?'J’ai compté '+ripe+' fruit'+(ripe>1?'s':'')+'. Le contrôle qualité exige que je goûte.':'La montgolfière ? J’ai demandé un arrosoir. L’IA a entendu « va voir en l’air ».',next?'Ma prochaine piste ? « '+next.title+' ». Moi, je surveille la branche.':'Tu as fini. Je peux enfin descendre de cet arbre.','J’ai confié l’élagage à une IA. Elle a supprimé ma branche de travail.','Le comité de lecture et moi avons décidé de faire la sieste. Je suis le comité.'];
 t.hidden=false;t.textContent=lines[kgJoke++%lines.length];clearTimeout(kgAction.timer);kgAction.timer=setTimeout(()=>t.hidden=true,7200)
 }
 if(a==='kgCopy'){
 const text=kgReport(),out=$('#kgText'),msg=$('#kgMsg');out.hidden=true;
 try{await navigator.clipboard.writeText(text);msg.textContent='Bilan copié. Tu peux le coller dans ta conversation.'}
 catch{out.value=text;out.hidden=false;out.focus();out.select();msg.textContent='Sélection prête à copier avec Ctrl+C ou ⌘C.'}
 }
}
