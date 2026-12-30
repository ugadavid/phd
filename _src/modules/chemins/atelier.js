// Chemins de la connaissance. Une étape sur deux est une fiche.
// Les numéros de notions sont les indices de la Galaxie, les DC commencent à 1.
const trailIdeas=[
 [17,0,[5,14,10],'Une pause a-t-elle le même sens pour la personne qui étudie le bégaiement et pour l’IA qui évalue une conversation ?'],
 [9,20,[1,26,11],'Comment décrire son expérience d’une langue quand l’un parle dans sa tête et que l’autre s’appuie sur des signes ?'],
 [32,12,[6,25,11],'Entre deux mots proches ou face à une vidéo, comment découvrir les indices qui ont vraiment aidé à comprendre ?'],
 [30,21,[14,18,15,7,8],'Où poser les yeux, comment placer sa voix ? Du geste à l’intonation, quel modèle suit-on pour apprendre ?'],
 [8,17,[3,27,5],'Quand le rythme de la parole change, que peut-on entendre dans un enregistrement avant même de comprendre les mots ?'],
 [23,11,[1,3,12],'Que reste-t-il du dialogue intérieur quand on hésite à prendre la parole dans un groupe ?'],
 [20,19,[11,1,14],'Comment suivre un échange quand plusieurs informations visuelles réclament notre attention en même temps ?'],
 [34,4,[15,3,4],'Le corps réagit-il différemment à une émotion selon la langue dans laquelle on la vit ?'],
 [31,7,[2,37,10],'Quelle chercheuse relie l’effort que demande une écoute au rythme d’une conversation ?'],
 [32,0,[6,5,7],'Comment la distance entre deux mots et la façon de les prononcer peuvent-elles éclairer une difficulté d’écoute ?'],
 [21,18,[8,7,15],'Pour s’approprier une intonation, que gagne-t-on à imiter sa propre voix ou à accompagner la parole d’un geste ?'],
 [9,19,[1,25,14],'Comment retrouver ce qui se passe dans la tête de quelqu’un qui écoute, traduit et écrit en même temps ?'],
 [17,13,[5,42,15],'Qui, à Turin, étudie à la fois les ruptures du rythme et le trac avant de parler ?'],
 [16,6,[2,5,7],'Un mot entendu mais oublié a-t-il seulement été reconnu ? Remontons de la mémoire à la prononciation.'],
 [22,20,[2,1,11],'Quand la parole est difficile à suivre, que nous apprennent les yeux et les oreilles ensemble ?'],
 [10,21,[6,5,8],'Pourquoi reconnaît-on parfois mieux un mot dans une autre langue en l’entendant dans une voix familière ?'],
 [12,4,[11,28,4],'Comment observer la façon dont une personne choisit entre plusieurs ressources linguistiques ?'],
 [11,34,[12,13,15],'Quand on ne prend pas la parole, comment faire la part du trac et de la place que le groupe nous laisse ?']
];
const trailTerms=science.map((e,i)=>i).filter(i=>science[i].k<2);
const trailRefs=i=>Object.keys(science[i].refs).map(Number);
const trailCites=new Map(),trailEdges=new Map();
function trailLink(x,y,c){
 if(x===y)return;
 const key=x*100+y;
 if(!trailEdges.has(key))trailEdges.set(key,[]);
 trailEdges.get(key).push(c)
}
science.forEach((e,i)=>{
 if(e.k>2)return;
 const ids=trailRefs(i);
 for(const x of ids)for(const y of ids)trailLink(x,y,i)
});
// Seules les références identifiées avec certitude servent de pont bibliographique.
for(const book of books)for(const id of book.c||[]){
 const other=shelf[id],ref=book.id+'~'+id;
 for(const [x,,,maybe] of book.s)for(const [y,,,guess] of other.s){
  if(x===y||maybe||guess||trailCites.has(ref))continue;
  trailCites.set(ref,{book,other,x,y});trailLink(x,y,ref);trailLink(y,x,ref)
 }
}
const trailKind=i=>typeof i==='string'?3:science[i].k;
const trailLabel=i=>typeof i==='string'?'Citation':science[i].t;
const trailCache=new Map();
function trailRoutes(a,z){
 const key=a+':'+z;
 if(trailCache.has(key))return trailCache.get(key);
 // Les mêmes passages restent accessibles quand on inverse le sens de marche.
 if(a<z){
  const reverse=trailRoutes(z,a).map(p=>[...p].reverse());
  trailCache.set(key,reverse);return reverse
 }
 const start=trailRefs(a),end=trailRefs(z),paths=[],seen=new Set();
 const add=p=>{
  if(seen.has(p.join('/')))return;
  seen.add(p.join('/'));paths.push(p)
 };
 const edges=(x,y)=>(trailEdges.get(x*100+y)||[]).filter(i=>i!==a&&i!==z);
 const story=trailIdeas.find(([u,v])=>a===u&&z===v||z===u&&a===v);
 for(const x of start)if(end.includes(x))add([x]);
 if(story)add(a===story[0]?story[2]:[...story[2]].reverse());
 for(const x of start)for(const y of end)if(x!==y)for(const c of edges(x,y))add([x,c,y]);
 // Un détour par un troisième projet peut faire apparaître une équipe ou une citation.
 const shortFound=paths.length>0;
 for(const x of start)for(const y of end)if(x!==y){
  for(const {id:m} of docs){
   if(start.includes(m)||end.includes(m))continue;
   for(const c of edges(x,m))for(const d of edges(m,y)){
    if(c===d||shortFound&&Math.max(trailKind(c),trailKind(d))<2)continue;
    add([x,c,m,d,y])
   }
  }
 }
 const kind=p=>p.length===1?-1:Math.max(...p.filter((_,i)=>i%2).map(trailKind));
 const rank=p=>p.length*100+p.filter((_,i)=>i%2).reduce((n,c)=>n+(typeof c==='number'?trailRefs(c).length:0),0);
 const routes=[],take=p=>{if(p&&!routes.includes(p)&&routes.length<4)routes.push(p)};
 paths.sort((x,y)=>rank(x)-rank(y));
 if(story)take(paths.find(p=>p.join('/')===(a===story[0]?story[2]:[...story[2]].reverse()).join('/')));
 take(paths[0]);
 for(const k of [0,1,2,3])take(paths.find(p=>kind(p)===k));
 for(const p of paths)if(!routes.some(q=>p.length>1&&q.includes(p[1])))take(p);
 for(const p of paths)take(p);
 trailCache.set(key,routes);return routes
}
let trek={a:17,z:0,r:0,n:2},trailBag=[];
const trailHash=t=>'#chemins-'+[t.a,t.z,t.r,t.n].join('-');
function trailState(a,z,r=0,n){
 const list=trailRoutes(a,z);
 if(!list[r])r=0;
 const size=list[r].length+2;
 if(!Number.isInteger(n)||n<0||n>=size)n=list[r].some(c=>typeof c==='string')?1+list[r].findIndex(c=>typeof c==='string'):Math.floor(size/2);
 return {a,z,r,n}
}
function trailRoute(){
 const m=location.hash.match(/^#chemins(?:-(\d+)-(\d+)-(\d+)-(\d+))?$/);
 if(!m)return false;
 const [a,z,r,n]=m.slice(1).map(Number);
 trek=trailTerms.includes(a)&&trailTerms.includes(z)&&a!==z?trailState(a,z,r,n):trailState(17,0);
 setAtlas('trails');return true
}
function trailSurprise(){
 if(!trailBag.length)trailBag=trailIdeas.slice(1);
 const choices=trailBag.filter(([a,z])=>!(a===trek.a&&z===trek.z||a===trek.z&&z===trek.a));
 if(!choices.length){trailBag=[];return trailSurprise()}
 const pair=choices[Math.floor(Math.random()*choices.length)];
 trailBag.splice(trailBag.indexOf(pair),1);
 return trailState(pair[0],pair[1])
}
function trailName(p){
 if(p.length===1)return 'DC'+p[0]+' · '+nickname[p[0]-1];
 return p.filter((_,i)=>i%2).map(trailLabel).join(' → ')
}
function trailQuestion(a,z,p){
 if(a===17&&z===0){
  if(p.includes(27))return 'Qu’entend un microphone ? À Turin, on étudie le rythme de la parole. À Barcelone, on cherche comment aider à mieux prononcer.';
  if(p.some(i=>typeof i==='string'))return 'Quel article sur la prononciation permet de passer du travail du corps à Turin à un entraînement assisté par IA à Barcelone ?';
  if(p.includes(42))return 'Des difficultés de rythme aux outils de prononciation, pourquoi faire étape chez un phonéticien à Turin ?'
 }
 const idea=trailIdeas.find(([u,v,q])=>a===u&&z===v&&q.join('/')===p.join('/')||z===u&&a===v&&[...q].reverse().join('/')===p.join('/'));
 if(idea)return idea[3];
 if(p.length===1)return docs[p[0]-1].question;
 if(p.length===3&&typeof p[1]==='number'&&trailPrompts[p[1]])return trailPrompts[p[1]];
 return 'Qu’est-ce qui relie « '+science[a].t+' » à « '+science[z].t+' » en passant par '+p.filter((_,i)=>!(i%2)).map(id=>'DC'+id).join(' puis ')+' ?'
}
Object.assign(paths,{
 paths:'M6 17a3 3 0 1 1-3 3 3 3 0 0 1 3-3ZM18 1a3 3 0 1 1-3 3 3 3 0 0 1 3-3ZM9 20h8a4 4 0 0 0 0-8H7a4 4 0 0 1 0-8h8',
 magic:'M10 3Q10 12 1 12Q10 12 10 21Q10 12 19 12Q10 12 10 3ZM19 1v6m-3-3h6M19 16v6m-3-3h6',
 swap:'M3 8h18l-5-5M21 16H3l5 5',
 lab:'M9 2h6m-5 0v7l-6 10q-1 3 2 3h12q3 0 2-3L14 9V2M7 14h10',
 human:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-8 8-8t8 8Z',
 routeLink:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
 finish:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
 replay:'M4 10a8.6 8.6 0 1 1 1 7M4 3v7h7'
});
// Panorama vectoriel. La ligne des étapes est indépendante du paysage.
function trailHills(){
 let seed=217;
 const r=()=>((seed=seed*16807%2147483647)/2147483647);
 const crags=(points,color,jitter)=>{
  let d='M0 '+points[0][1];
  points.slice(1).forEach(([x,y],i)=>{
   const [u,v]=points[i],n=Math.ceil((x-u)/4);
   for(let j=1;j<=n;j++)d+='L'+Math.round(u+(x-u)*j/n)+' '+Math.round(v+(y-v)*j/n+jitter*(r()-.5))
  });
  return P(d+'V301H0Z',color)
 };
 const village=(x,y,n)=>rep(n,i=>{
  let w=12+r()*9,h=10+r()*11,t=x+i*15,v=y-r()*5;
  return `<g transform="translate(${t} ${v})"><rect y="-${h}" width="${w}" height="${h+4}" fill="${i%2?'#f7ddbe':'#ffedd7'}"/><path d="M-2 -${h}l5 -5h${w-4}l4 5Z" fill="#b15a3e"/><path d="M3 -6v-4m6 4v-4" stroke="#286079" stroke-width="2"/></g>`
 });
 const pines=(x,w,y,sl,n,ink)=>rep(n,i=>{
  const u=r()*w,h=(.3+r())*34,v=y+sl*u+8*r();
  return `<path transform="translate(${(x+u).toFixed(1)} ${v.toFixed(1)}) scale(${(h/40).toFixed(2)})" fill="${ink}" d="M0-40l-6 15 3-1-6 14 4-2-8 16h26l-8-16 4 2-6-14 3 1Z"/>`
 });
 return `<svg class="trLand" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="trSky" x2="0" y2="1"><stop stop-color="#d5eaf7"/><stop offset=".62" stop-color="#fff5df"/></linearGradient></defs>
 <rect width="1200" height="300" fill="url(#trSky)"/>
 <circle cx="993" cy="92" r="63" fill="#f3a476"/>
 ${[[100,49,135],[710,78,162],[957,61,126],[327,34,120],[520,91,96]].map(([x,y,w])=>P('M'+x+' '+y+'q'+w*.21+' -4 '+w*.36+' -5q17 -21 38 -3l'+w*.35+' 8Z','#ffffffae')).join('')}
 ${crags([[0,79],[64,127],[108,82],[153,109],[217,56],[279,119],[368,82],[443,151],[491,119],[515,130],[590,67],[629,100],[658,83],[744,151],[798,103],[844,120],[922,68],[983,118],[1041,85],[1091,129],[1170,49],[1200,85]],'#b2cfe0',6)}
 ${[[217,56],[590,67],[922,68],[1170,49],[108,82],[658,83]].map(([x,y])=>P('M'+x+' '+y+'l-32 31 19-9 10-13 9 10-3-7 24 11Z','#f7fbfa')).join('')}
 ${crags([[0,124],[61,160],[128,130],[176,174],[335,114],[423,166],[490,136],[571,163],[672,109],[729,157],[849,126],[906,161],[1013,127],[1048,147],[1200,82]],'#81afc6',5)}
 ${crags([[0,151],[99,180],[240,137],[300,181],[460,207],[621,170],[734,202],[840,161],[990,200],[1118,150],[1200,132]],'#5889a8',3)}
 <path d="M0 160Q167 244 354 197T700 225Q922 235 1200 146V300H0Z" fill="#396e88"/>
 <path d="M0 224Q590 209 1200 222V300H0Z" fill="#acd2da"/>
 ${rep(84,i=>line('M'+Math.round(r()*1200)+' '+Math.round(222+r()*76)+'h'+Math.round(r()*64+5),i%2?'#dcecef':'#85b9c9',1.2))}
 ${village(413,223,10)+village(702,224,6)}
 <path d="M469 223v-40h12v40" fill="#ffdfb4"/><path d="M466 185l9-33 9 33Z" fill="#214562"/><path d="M475 191v7" stroke="#295574" stroke-width="4"/>
 <path d="M0 206C205 315 320 178 539 300H0Z" fill="#629e98"/>
 <path d="M1200 181Q1028 278 817 247Q704 229 627 300H1200Z" fill="#478a89"/>
 ${pines(0,175,218,.31,55,'#397b77')+pines(950,250,284,-.35,66,'#306975')}
 <path d="M0 220Q170 307 410 300H0ZM1200 195Q1035 292 805 300H1200Z" fill="#204e69"/>
 ${pines(0,89,222,.67,22,'#1c4963')+pines(1080,120,278,-.54,34,'#163e58')}
 <path d="M0 267Q145 292 220 301H0ZM1200 225Q1120 290 933 301H1200Z" fill="#153d55"/>
 <g stroke="#2b5675" stroke-width="1.7" fill="none">${rep(6,i=>'<path d="M'+(740+Math.round(r()*104))+' '+(15+Math.round(r()*44))+'q6-2 10 5 1-7 12-10"/>')}</g>
 </svg>
 <svg class="trBalloon" viewBox="0 0 62 87" aria-hidden="true"><path d="M21 57L26 71H36L41 57" fill="none" stroke="#3b5560" stroke-width="1.5"/><path d="M24 70H38L36 80H26Z" fill="#7b4539"/><path d="M22 61C19 54 3 42 3 29A28 27 0 0 1 59 29C59 42 43 54 40 61Z" fill="#d8623e"/><path d="M25 61C8 32 11 4 31 2C52 4 54 32 37 61Z" fill="#fff5d8"/><path d="M28 61Q20 11 31 2Q42 11 34 61Z" fill="#eb8154"/><path d="M22 60H40" stroke="#173d57" stroke-width="4"/></svg>`
}
const trailPan=trailHills();
function trailMap(nodes){
 const x=i=>10+80*i/(nodes.length-1),y=i=>i%2?28:51;
 const dots=nodes.map((v,i)=>{
  const dc=i%2,term=dc?null:trailKind(v),d=dc?docs[v-1]:null;
  const label=dc?nickname[v-1]:trailLabel(v);
  const mark=dc?d.art.replace('0 0 390 130','130 0 130 130'):icon(i===0?'needle':i===nodes.length-1?'finish':['sky','lab','human','book'][term]);
  const tone=dc?d.colors[1]:!i||i===nodes.length-1?'#133c5d':['#006963','#72499b','#a24926','#95416e'][term];
  return `<button class="trStop ${dc?'trDC':''}" style="--x:${x(i)}%;--y:${y(i)}%;--step:${i};--tone:${tone};--paper:${dc?d.colors[0]:tone}" data-act="trStop" data-id="${i}" aria-label="Étape ${i+1} · ${dc?d.code+' · ':''}${esc(label)}" aria-pressed="${i===trek.n}"><span class="trOrb">${mark}</span><span class="trLabel">${dc?'<b>'+d.code+'</b> ':''}${esc(label)}</span></button>`
 }).join('');
 const trail=mobile=>{
  let path=mobile?'M22 12':'M10 51';
  for(let i=1;i<nodes.length;i++){
   let x1=x(i-1),x2=x(i),mid=(x1+x2)/2,prev=y(i-1),next=y(i);
   path+=mobile?'C'+(i%2?22:78)+' '+(mid*.95+2.5)+' '+(i%2?78:22)+' '+(mid*.95+2.5)+' '+(i%2?78:22)+' '+(x2*.95+2.5):'C'+mid+' '+(prev+(i%2?20:-16))+' '+mid+' '+(next+(i%2?-16:20))+' '+x2+' '+next
  }
  return `<svg class="trLine ${mobile?'trTall':'trWide'}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" vector-effect="non-scaling-stroke" stroke="#fff9e9" stroke-width="8"/><path d="${path}" vector-effect="non-scaling-stroke" stroke="#b85129" stroke-width="3" stroke-dasharray="5 7"/></svg>`
 };
 return `<div class="trMap trRun" style="--count:${nodes.length}">${trailPan}${trail(false)}${trail(true)}${dots}</div>`
}
function trailProof(id,i){
 const e=science[i],pg=e.refs[id][0];
 return b('proof',icon('book')+' DC'+id+' · p. '+pg+' · '+esc(e.t),'trProof',tagAttr(id)+' data-idx="'+i+'" title="Ouvrir ce passage dans le PDF local"')
}
function trailPaper(r){
 return b('trPaper','<span>'+esc(shortB(r))+'</span>'+esc(r.t||'Notice bibliographique')+' →','trPaper','data-key="'+r.id+'"')
}
// Questions de lecture, distinctes des résultats ou hypothèses des équipes.
const trailPrompts=[
 'L’IA intervient-elle pour produire la parole, pour l’évaluer ou pour aider la personne qui apprend ?',
 'Que perdrait-on si on coupait l’image pour ne garder que le son ?',
 'Quelles connaissances d’une langue peuvent servir à en comprendre une autre ?',
 'Comment distinguer ce que la personne ressent, ce qu’elle raconte et ce que le chercheur peut observer ?',
 'Les deux langues ont-elles la même place dans la tâche demandée aux participants ?',
 'Comment savoir si la difficulté vient du son, du mot ou du sens de la phrase ?',
 'Qui juge si un son est bien prononcé, et quel indice pourrait montrer un progrès ?',
 'Quand le rythme ou l’intonation changent, quel aspect de la parole devient plus facile à suivre ?',
 'Quelle distinction font les équipes entre les effets de l’âge et les différences de parcours linguistique ?',
 '', 'Les langues déjà connues servent-elles à apprendre, à comprendre ou à prendre part à un échange ?',
 'Qu’est-ce qui changerait si la personne pouvait choisir sa langue ou son moyen de communication ?',
 '', 'Comment repérer une hésitation liée à l’anxiété sans en déduire trop vite sa cause ?',
 'Une pause peut marquer une difficulté, une réflexion ou un passage de parole. Comment la compter dans chaque projet ?',
 'Qui donne le retour, à quel moment, et que fait ensuite la personne qui le reçoit ?',
 'À quel moment faut-il retenir une information et à quel moment faut-il la retrouver ?',
 '', 'Le geste accompagne-t-il ce qui est dit ou aide-t-il à réaliser une autre tâche ?',
 '', '', '', 'Quel événement sert de repère pour synchroniser le signal électrique et ce que la personne entend ?',
 'À quelle tâche ou à quelle condition de comparaison les chercheurs relient-ils les images cérébrales ?',
 'Si tu ouvrais les deux corpus, quelle unité comparerais-tu en premier, un son, un tour de parole ou un échange entier ?',
 'Qu’est-ce que les personnes peuvent raconter que le chercheur ne pourrait pas observer directement ?',
 'À quel moment pose-t-on les questions, et comment ce choix peut-il modifier la réponse ?',
 'Entre la durée d’une pause et le rythme d’une phrase, quelles mesures du signal seraient comparables ?',
 'Qu’est-ce que tu noterais en premier pour rendre deux séances d’observation comparables ?',
 'Quelle évolution risquerait de passer inaperçue si on ne rencontrait les participants qu’une fois ?',
 '', '', '', 'Que se passe-t-il quand le modèle à imiter change mais que la tâche de répétition reste la même ?'
];
function trailDetail(nodes){
 const n=trek.n,v=nodes[n],left=nodes[n-1],right=nodes[n+1],dc=n%2,arcs=[left,right].filter(x=>x!=null);
 let title,desc,more='',evidence='',kind,why='';
 if(dc){
  const d=docs[v-1],refs=books.filter(r=>r.s.some(([id,,,probable])=>id===v&&!probable)&&r.t&&r.k!=='M');
  kind=d.code+' · '+d.city;title=d.title;desc=d.question;
  why=d.method;
  more=b('detail','Fiche complète →','solid',tagAttr(v))+b('trTopic','Voir dans la galaxie','outline',tagAttr(v));
  evidence=arcs.map(i=>typeof i==='number'?trailProof(v,i):trailPaper([trailCites.get(i).book,trailCites.get(i).other].find(r=>r.dc.includes(v)))).join('');
  evidence+='<h3>Encadrement</h3><p>'+esc(d.team)+'</p>';
  if(refs.length){
   const reading=refs.find(r=>!arcs.some(i=>typeof i==='string'&&i.split('~').includes(r.id)));
   if(reading)evidence+='<h3>Pour prolonger la lecture</h3>'+trailPaper(reading);
   evidence+=b('openB','Bibliographie de '+d.code+' →','trText',tagAttr(v))
  }
  else evidence+='<p>Aucune notice complète repérée pour cette fiche dans le catalogue.</p>'
 }else if(typeof v==='string'){
  const {book,other,x,y}=trailCites.get(v);
  kind='Lien bibliographique';title='Une publication en cite une autre';
  desc=shortB(book)+' cite '+shortB(other)+'. La première publication figure dans DC'+x+', la seconde dans DC'+y+'.';
  why='Dans le réseau des citations, suis la flèche du texte qui cite vers le texte cité. Le sentier peut se parcourir dans les deux sens.';
  evidence=trailPaper(book)+trailPaper(other);
  more=b('trCites','Réseau des citations →','solid','data-key="'+book.id+'"')
 }else{
  const term=science[v];
  kind=(!n?'Départ · ':n===nodes.length-1?'Arrivée · ':'')+['Notion','Méthode','Encadrement'][term.k];
  title=term.t;desc=term.desc;
  if(arcs.length===2){
   why=term.k===2?term.t+' figure dans l’encadrement de DC'+left+' et de DC'+right+'.':
    'Un point à comparer entre DC'+left+' et DC'+right+' · '+(trailPrompts[v]||'Quels indices relient ces deux questions ?');
   if(term.k!==2&&trailPrompts[v]===trailQuestion(trek.a,trek.z,nodes.slice(1,-1)))why='Compare les deux questions de recherche à la lumière de cette '+(term.k===1?'méthode.':'notion.');
  }else why='Ce chemin passe par DC'+arcs[0]+'.';
  evidence=arcs.map(id=>trailProof(id,v)).join('');
  more=b('trSky',icon('sky')+' Explorer dans la galaxie','outline',tagAttr(v));
  if(term.k<2&&n>0&&n<nodes.length-1)more+=b('trStart','Partir d’ici →','outline',tagAttr(v))
 }
 const near=dc?'':arcs.map(id=>b('detail','<strong>DC'+id+'</strong> <span>'+esc(docs[id-1].question)+'</span> '+icon('east'),'trNear',tagAttr(id))).join('');
 return `<article class="trFocus"><div class="trKicker">${esc(kind)}</div><h2>${esc(title)}</h2><p>${esc(desc)}</p><p>${esc(why)}</p>${near}<div class="trActions">${more}</div></article>
 <aside class="trSources"><h3>${typeof v==='string'?'Les deux notices':'Retrouver les sources'}</h3>${evidence}
 ${typeof v==='string'?'':'<p class="trNote">Les pages renvoient aux fiches en anglais. Le lecteur ouvre ton PDF local ou te propose de l’importer.</p>'}</aside>`
}
const trailNodes=()=>[trek.a,...trailRoutes(trek.a,trek.z)[trek.r],trek.z];
function trailStep(){
 const nodes=trailNodes(),{n}=trek;
 $('#trFallback').textContent='';
 for(const el of host.querySelectorAll('.trStop'))el.setAttribute('aria-pressed',String(+el.dataset.id===n));
 const prev=$('#trPrev'),next=$('#trNext');
 prev.disabled=n===0;next.disabled=n===nodes.length-1;
 $('#trPos').textContent='Étape '+(n+1)+' sur '+nodes.length;
 $('#trContent').innerHTML=trailDetail(nodes)
}
function trailRender(){
 const {a,z,r}=trek,choices=trailRoutes(a,z),p=choices[r],nodes=trailNodes();
 const choose=(s,t)=>'<label><span>'+t+'</span><select id="'+(t==='Départ'?'trFrom':'trTo')+'">'+[0,1].map(k=>'<optgroup label="'+kinds[k]+'">'+options(trailTerms.filter(i=>science[i].k===k).map(i=>[i,science[i].t]).sort((a,b)=>a[1].localeCompare(b[1],'fr')),s)+'</optgroup>').join('')+'</select></label>';
 const titles=choices.map(trailName);
 host.className='trails';
 host.innerHTML=`<section class="trShell" aria-label="Chemins">
 <div class="trHeading"><div><div class="trKicker">Atlas HODACE · Exploration</div><h1>Les chemins de la connaissance</h1></div>
 <div class="trActions">${b('trCopy',icon('routeLink')+' Copier le lien','outline')+b('trRandom',icon('magic')+' Surprends-moi','trMagic')}</div></div>
 <div id="trFallback" role="status"></div>
 <div class="trChoose">${choose(a,'Départ')}${b('trSwap',icon('swap'),'','title="Inverser le chemin" aria-label="Inverser le chemin"')}${choose(z,'Arrivée')}
 <p aria-live="polite">${esc(trailQuestion(a,z,p))}</p></div>
 <div class="trBoard">
 <div class="trOptions" role="group" aria-label="Itinéraires possibles">
 ${choices.map((q,i)=>b('trRoute','<span>'+(i+1)+'</span>'+esc(titles[i])+(titles.filter(t=>t===titles[i]).length>1?' · '+q.filter((_,k)=>k%2===0).map(id=>'DC'+id).join(' → '):''),'','data-id="'+i+'" aria-pressed="'+(i===r)+'"')).join('')}
 ${b('trReplay',icon('replay')+' Rejouer','trReplay','title="Rejouer le tracé du chemin"')}</div>
 ${trailMap(nodes)}
 <div class="trFoot"><span>${icon('paths')} Choisis une étape pour explorer ses liens</span>
 <div class="trActions">${b('trMove',icon('west'),'outline','id="trPrev" data-id="-1" aria-label="Étape précédente"')}<strong id="trPos"></strong>${b('trMove',icon('east'),'outline','id="trNext" data-id="1" aria-label="Étape suivante"')}</div></div>
 <div id="trContent" aria-live="polite"></div></div>
 <details class="trAbout"><summary>Comment les chemins sont-ils construits ?</summary>
 <p>Les 22 notions et 13 méthodes viennent de la galaxie. Chaque étape alterne entre une fiche de doctorat et un lien documenté. Un lien peut être une notion, une méthode, un membre de l’encadrement ou une citation vérifiée entre deux publications. Une référence incertaine ne sert jamais de passerelle.</p>
 <p>Le parcours propose jusqu’à quatre itinéraires parmi les chemins qui traversent un à trois projets distincts. Il privilégie les trajets courts et varie les types de liens. Certaines questions ont un chemin de départ choisi pour illustrer le rapprochement. « Surprends-moi » tire au sort 17 de ces questions sans répétition au fil de la série.</p>
 <p>Ces rapprochements éditoriaux invitent à comparer des questions. Ils ne démontrent ni causalité, ni collaboration entre équipes. Les lectures proposées sont rattachées au doctorat, sans présumer du résultat d’une étude.</p>
 <p>Tu peux copier le lien vers l’étape actuelle. Il contient les deux choix, l’itinéraire et l’étape. Tes PDF et tes annotations restent dans le navigateur.</p></details>
 </section>`;
 for(const el of [$('#trFrom'),$('#trTo')])el.onchange=()=>{
  const u=+$('#trFrom').value,v=+$('#trTo').value;
  trailUpdate(u===v?trailState(z,a):trailState(u,v),'#'+el.id)
 };
 trailStep()
}
function trailUpdate(t,focus){
 rememberHere();trek=t;
 trailRender();finishWalk();
 $(focus)?.focus({preventScroll:true})
}
async function trailCopy(){
 const address=location.href.split(/[?#]/)[0]+trailHash(trek),area=$('#trFallback');
 try{await navigator.clipboard.writeText(address);area.textContent='Lien de l’étape copié.'}
 catch{area.innerHTML='<label>Copie ce lien avec Ctrl+C ou ⌘ C <input readonly></label>';const input=area.querySelector('input');input.value=address;input.focus();input.select()}
}
function trailAction(a,el){
 const id=+el.dataset.id,{a:u,z,r,n}=trek;
 if(a==='trCopy'){trailCopy();return}
 if(a==='trRandom'){trailUpdate(trailSurprise(),'[data-act=trRandom]');return}
 if(a==='trSwap'){trailUpdate(trailState(z,u,r,trailNodes().length-1-n),'[data-act=trSwap]');return}
 if(a==='trRoute'){trailUpdate(trailState(u,z,id),'.trOptions [aria-pressed=true]');return}
 if(a==='trReplay'){
  const map=$('.trMap');map.classList.remove('trRun');void map.offsetWidth;map.classList.add('trRun');return
 }
 if(a==='trMove'||a==='trStop'){
  $('.trMap').classList.remove('trRun');
  const pos=a==='trMove'?n+id:id;
  if(pos<0||pos>=trailNodes().length)return;
  rememberHere();trek={...trek,n:pos};trailStep();finishWalk();
  if(el.disabled)$(id===1?'#trPrev':'#trNext').focus({preventScroll:true});
  if(innerWidth<761||$('.trFoot').getBoundingClientRect().bottom>innerHeight-115)$('.trFoot').scrollIntoView({block:'start'});
  return
 }
 rememberHere();
 if(a==='trEnter'){
  let start=el.dataset.id==null?null:id;
  if(trailTerms.includes(start))trek=trailState(start,trailTerms.includes(intersect)&&intersect!==start?intersect:start===0?17:0);
  setAtlas('trails')
 }
 if(a==='trSky')setAtlas('sky',0,id);
 if(a==='trTopic')setAtlas('sky',id);
 if(a==='trStart'){trek=trailState(id,z);trailRender();window.scrollTo(0,0)}
 if(a==='trPaper'||a==='trCites'){
  bs=defaultB();
  if(a==='trPaper')bs.item=el.dataset.key;else{bs.tab=2;bs.node=el.dataset.key}
  showB()
 }
 finishWalk()
}
