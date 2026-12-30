// Découverte — le récit, les légendes et les liens s'appuient sur les données de l’Atlas.
const filmThemeKey='phd.hodace.discovery.theme';
const filmPreset=new URL(location.href).searchParams.get('ambiance');
let filmTheme=(['atlas','planetarium'].includes(filmPreset)?filmPreset:read(filmThemeKey))==='planetarium'?'planetarium':'atlas';
function filmLook(theme,save=true){
 filmTheme=theme;
 modal.classList.toggle('fhAtlas',theme==='atlas');
 for(const b of modal.querySelectorAll('.fhLooks button'))b.setAttribute('aria-pressed',String(b.dataset.film===theme));
 if(!save)return;
 persist(filmThemeKey,theme);
 const url=new URL(location.href);
 if(url.searchParams.has('ambiance')){
  url.searchParams.set('ambiance',theme);
  history.replaceState(history.state,'',url)
 }
}
// Reuse the exact skyline, without altering the home illustration or its random seed.
function filmVista(){
 const view=$('#scene').cloneNode(true);
 view.removeAttribute('id');view.setAttribute('class','fhVista');
 view.setAttribute('aria-hidden','true');
 view.setAttribute('viewBox','0 0 850 320');
 view.setAttribute('preserveAspectRatio','xMaxYMax slice');
 view.querySelector('defs').remove();
 view.querySelector('[filter]').remove();
 view.querySelectorAll('g[transform*="rotate(-3)"]').forEach((g,i)=>{
  g.style.setProperty('--shift',i*6+'%');
  g.setAttribute('class','fhCabin')
 });
 return view
}
const filmTitle='Découverte', filmMotion=matchMedia('(prefers-reduced-motion: reduce)');
const filmActs=['Prologue','En Europe','Les trois axes','Dans les labos','Les passerelles','Épilogue'];
const filmColors=['#84e8f4','#ffba7d','#d5b6ff'];
const filmQuestions=[
 ['La voix du dedans','Avant de parler, on répète parfois une phrase en silence. Chez les bilingues, dans quelle langue se déroule cette répétition intérieure ?', 'Des entretiens aux images du cerveau',9,23],
 ['L’instant où le fil se perd','Dans une phrase en italien, un seul passage peut faire décrocher l’auditeur. Que révèlent alors la taille de sa pupille et l’activité électrique de son cerveau ?', 'Suivre une écoute seconde par seconde',31,22],
 ['Apprendre au fil de l’âge','Comment adapter un cours de langue à des personnes âgées qui présentent des troubles cognitifs ? Il faut suivre leurs progrès, mais aussi leur fatigue et leur autonomie.', 'Observer les changements dans la durée',8,29],
 ['À distance du souvenir','Un même événement pénible suscite-t-il les mêmes émotions quand on le raconte dans une autre langue ? La recherche compare les réactions de jeunes adultes et de personnes plus âgées.', 'Croiser mémoire, âge et bilinguisme',3,16],
 ['D’une langue à l’autre','Peut-on retrouver en italien un rythme travaillé dans une autre langue ? Pour le savoir, on étudie les mouvements de la parole chez des personnes qui bégaient ou bredouillent.', 'Du mouvement des lèvres au signal sonore',17,27],
 ['Les mots font-ils le trajet inverse ?','Une personne hispanophone devine un mot italien. L’inverse est-il aussi facile ? On fait écouter les mots seuls, puis dans une phrase, et on change de langue de départ.', 'Comparer les deux directions de l’écoute',2,32],
 ['La bouche et l’oreille','Un conseil sur la façon de prononcer un son anglais peut-il aussi aider à l’entendre ? Le projet teste les effets de corrections personnalisées par intelligence artificielle.', 'Du son isolé à la phrase entière',6,15],
 ['C’est moi que j’entends ?','Imagine une version de ta propre voix qui prononce autrement une phrase en anglais. Est-il plus efficace de l’imiter ou de suivre une autre voix ?', 'Répéter après le modèle ou en même temps',21,33],
 ['Qui me répond ?','Un étudiant parle anglais avec une personne, puis avec un agent vocal. Dans les deux cas, on observe ce qu’il fait quand son interlocuteur le corrige ou le comprend mal.', 'Rejouer les échanges tour par tour',24,0],
 ['Ce que dit un silence','Deux secondes de silence, puis deux voix qui se rejoignent. Peut-on évaluer un niveau de langue à partir de ces indices, sans désavantager certains locuteurs ?', 'Mesurer les pauses et le rythme partagé',7,27],
 ['Voir pour apprendre','Quelles aides visuelles et numériques facilitent l’apprentissage de l’anglais oral ? Des adultes sourds ou malentendants et leurs enseignants participent à la conception de l’outil.', 'Concevoir et tester avec les personnes concernées',12,1],
 ['Une place dans le débat','Quand un groupe doit prendre une décision dans une langue peu familière, qui finit par se taire ? On étudie les interactions et les émotions vécues pendant ces échanges.', 'Relier participation et ressenti',10,3],
 ['Les langues de la maison','Que deviennent les langues familiales une fois la porte de l’école franchie ? En Catalogne et en Italie, la recherche confronte les politiques scolaires à la vie des classes.', 'Écouter élèves, familles et équipes éducatives',11,28],
 ['Tout faire à la fois','En consultation, il faut parfois écouter, interpréter, écrire et manipuler du matériel en même temps. Suivre les regards permet de reconstituer cette chorégraphie.', 'Synchroniser la vidéo, le regard et le stylo',19,30],
 ['Le corps prend la parole','Peut-on apprivoiser le trac en travaillant le corps et la voix ? Le rythme cardiaque, les gestes et les pauses apportent chacun un indice sur la prise de parole en anglais.', 'Entendre la voix et observer le corps',13,18]
];
const filmScenes=[
 [0,'La vie secrète de la parole','Avant le premier mot, il y a déjà une voix. Que se passe-t-il quand une autre langue entre dans nos vies ? Quinze doctorats européens explorent cette question.',14,'duet'],
 [1,'Sept villes, six universités','De Barcelone à Cluj-Napoca, les équipes se répartissent entre quatre pays. En Italie, l’université de Bologne accueille des projets à Bologne et à Forlì.',15,'map'],
 [1,'Des labos en mouvement','Les traits lumineux suivent les séjours de recherche prévus. Entre Grenoble et Venise, par exemple, les doctorants voyagent dans les deux sens pour croiser leurs méthodes.',16,'travel'],
 [2,'Trois regards sur l’oral','Comment le cerveau apprend-il ? Que peut apporter la technologie ? Qui peut prendre la parole ? Chaque point du réseau représente une thèse, chaque couleur un axe de recherche.',16,'axes'],
 ...filmQuestions.map(([title,text],i)=>[3,title,text,17,'portrait',i+1]),
 [4,'D’un projet à l’autre','À Grenoble, Monica Masperi relie l’étude de l’écoute à celle de la conversation. À Turin, Antonio Romano encadre des travaux sur le rythme, le corps et la voix.',16,'people'],
 [4,'Quand les idées se croisent','À Barcelone, la prononciation rencontre la technologie. À Turin, elle rejoint le travail du corps. Un même mot ouvre des portes sur plusieurs façons de faire de la recherche.',16,'links'],
 [5,'La parole circule','Une voix intérieure, un geste, un silence. De la première idée à la conversation, où aimerais-tu reprendre le fil ?',12,'duet']
];
const filmEnd=filmScenes.length-1, filmStart=filmScenes.map((_,i)=>filmScenes.slice(0,i).reduce((a,c)=>a+c[3],0)),filmLength=filmStart[filmEnd]+filmScenes[filmEnd][3];
const filmClock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
let film=null, filmFull=false;
const filmIcons={
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2M18 18l2 2M4 20l2-2M18 6l2-2',
 moon:'M21 14A9 9 0 1 1 10 3a8 8 0 0 0 11 11ZM18 2v6m-3-3h6',
 play:'M7 4L20 12 7 20Z',pause:'M8 5V19M16 5V19',prev:'M6 5V19M19 5L9 12 19 19Z',next:'M18 5V19M5 5L15 12 5 19Z',close:'M5 5L19 19M19 5L5 19',
 expand:'M9 4H4V9M15 4H20V9M4 15V20H9M20 15V20H15',shrink:'M4 9H9V4M15 4V9H20M9 20V15H4M15 20V15H20',
 index:'M4 6H5M4 12H5M4 18H5M10 6H21M10 12H21M10 18H21',back:'M10 6L4 12 10 18M4 12H20',more:'M3 12H21M15 6L21 12 15 18',
 voice:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15',
 again:'M4 11A8 8 0 1 1 6 18M4 5V11H10', wave:'M2 10V14M6 5V19M10 8V16M14 2V22M18 6V18M22 10V14',
 compass:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM16 8L13.5 13.5 8 16 10.5 10.5Z'
};
const fi=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?3:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${filmIcons[k]}"/></svg>`;
const fButton=(action,body,label='',cls='')=>`<button type="button" class="${cls}" data-film="${action}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${body}</button>`;
const fNum=n=>('0'+n).slice(-2);
function fDefs(){
 return `<defs>
 <linearGradient id="filmBeam"><stop stop-color="#6ce2dc"/><stop offset=".54" stop-color="#fff5c8"/><stop offset="1" stop-color="#ffa466"/></linearGradient>
 <linearGradient id="filmLand" x2=".28" y2="1"><stop stop-color="#255067"/><stop offset="1" stop-color="#102c43"/></linearGradient>
 <linearGradient id="filmSkin" x2=".96" y2=".37"><stop stop-color="#17354d" stop-opacity=".05"/><stop offset=".85" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity=".52"/></linearGradient>
 <radialGradient id="filmGlow"><stop stop-color="currentColor" stop-opacity=".68"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
 <pattern id="filmDots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".92" fill="#9ad7d8" opacity=".37"/></pattern>
 </defs>`
}
const fDot=(x,y,r=4,c='var(--ray)',start=0)=>`<g transform="translate(${x} ${y})" style="color:${c}"><circle r="${r*5}" fill="url(#filmGlow)" opacity=".55"/><circle class="fhPulse" style="animation-delay:-${start}s" r="${r*1.65}" fill="none" stroke="currentColor"/><circle r="${r}" fill="currentColor"/><circle r="${r*.55}" fill="#fff9df"/></g>`;
function fArc(x,y,u,v,bend,delay=0,col='url(#filmBeam)'){
 const p='M'+x+' '+y+'Q'+(x+u)/2+' '+((v+y)/2-bend)+' '+u+' '+v;
 return `<path class="fhDraw" style="animation-delay:${delay}s" pathLength="1" d="${p}" fill="none" stroke="${col}" stroke-width="1.7" opacity=".85"/><circle class="fhComet" r="3" fill="#ffecc0" style="offset-path:path('${p}');animation-delay:${delay+.4}s"/>`
}
function fMap(travel){
 const labels=[[258,337],[228,505],[330,431],[414,475],[540,444],[526,331],[672,265]];
 const land=geo.map(([country,path])=>`<path d="${path}" fill="${['FRA','ITA','ROU','ESP'].includes(country)?'url(#filmLand)':'#122a40'}" stroke="#487186" stroke-width=".92"/>`).join('');
 const flows=new Set();let routes='';
 if(travel)for(const d of docs) for(const [j] of trips[d.id-1]){
  const i=origin(d),key=i+'-'+j;if(flows.has(key))continue;flows.add(key);
  let [x,y]=coords[i],[u,v]=coords[j];
  routes+=fArc(x,y,u,v,Math.min(126,Math.max(28,Math.hypot(u-x,v-y)*.36))*(i<j?1:-.62),flows.size*.15)
 }
 return `<svg class="fhMap" viewBox="${travel?'65 43 725 535':'115 160 670 434'}" role="group" aria-label="Villes d’accueil et séjours">${fDefs()}
 <g>${land}<rect width="840" height="600" fill="url(#filmDots)" opacity=".58"/>
 ${rep(9,i=>`<path d="M${i*125-93} 0l${(i-4)*62} 600 M0 ${i*96-94}q420 141 840 0" fill="none" stroke="#a2eeee" opacity=".12"/>`)}
 ${routes}${coords.map(([x,y],i)=>{
  if(i>=7)return travel?fDot(x,y,3,'#89e9ed',i*.36):'';
  const [a,b]=labels[i],name=cities[i],w=26+name.length*10;
  return `<g data-film="city-${i}" role="button" tabindex="0" aria-label="Explorer ${name}"><g class="fhRise" style="animation-delay:${.12+i*.19}s">
  <path d="M${x} ${y}L${a} ${b}" stroke="transparent" stroke-width="31"/><path d="M${x} ${y}L${a} ${b}" stroke="#fddc9e" opacity=".77"/>${fDot(x,y,5,'#ffca82',i*.23)}
  <rect x="${a-w/2}" y="${b-18}" width="${w}" height="36" rx="18" fill="#091d30" stroke="#7ea7ae"/>
  <text x="${a}" y="${b+6}" font-size="18" font-weight="600" text-anchor="middle" fill="#fff4dd">${name}</text></g></g>`
 }).join('')}</g></svg>`
}
function fOrbit(){
 return `<g fill="none" stroke="var(--ray)" opacity=".36"><circle cx="350" cy="295" r="262" opacity=".45"/><circle cx="350" cy="295" r="241" stroke-dasharray="1 9" stroke-width="4" class="fhSpin"/><circle cx="350" cy="295" r="213" opacity=".45"/><path d="M350 21v26m0 496v26M76 295h26m496 0h26" stroke-width="2"/></g>
 <g class="fhSpin">${fDot(350,54,4,'#ffe5ae')}${fDot(350,536,3)}</g>`
}
function fRibbon(x,y,w,h,phase=0){
 return `<g transform="translate(${x} ${y}) scale(${w/400} ${h/160})"><g class="fhBreath" style="animation-delay:-${phase}s">
 ${rep(29,i=>{let t=i/28,a=80*Math.sin(t*5+phase),v=130*Math.cos(t*3+phase);
 return `<path d="M0 0C75 ${a} 120 ${v} 200 0S325 ${-a} 400 0" fill="none" stroke="url(#filmBeam)" stroke-width="${i===14?2.9:1.25}" opacity="${.28+.5*Math.sin(Math.PI*t)}"/>`})}</g></g>`
}
function fFace(x,y,side,color){
 const face='M-121-139C-106-161-54-173-24-150C-1-131 1-104-1-82Q-6-67 4-55L21-30Q25-21 7-20Q2-18 6-10L10-5Q11-1 0 1Q13 4 6 10Q-2 15 3 30Q8 57-28 56L-58 52Q-67 82-47 117L-7 148L-174 162Q-110 133-108 74Q-108 37-139 3Q-183-61-121-139Z';
 return `<g transform="translate(${x} ${y}) scale(${side} 1)" style="color:${color}">
 <path d="${face}" fill="url(#filmSkin)" stroke="currentColor" stroke-width="2"/>
 <path d="${face}" fill="url(#filmDots)" opacity=".55"/>
 <g stroke="currentColor" fill="none" stroke-width="1.6"><path d="M-47-72Q-30-63-14-73M-41-70l-3 5m10-3-1 6m-15-23q18-10 34-3M-111-29C-118-61-143-36-129-9S-101 18-98 5M-59 52Q-84 47-91 35M-9 1L0 1"/>${rep(6,i=>`<path opacity=".36" d="M-135 ${-100+i*9}Q-60 ${-180+i*8}-14 ${-118+i*3}"/>`)}</g></g>`
}
function fDuet(){
 return fOrbit()+fFace(208,294,1,'#81e8e3')+fFace(492,294,-1,'#ffc386')+fRibbon(208,295,284,165)+fDot(350,295,7,'#fff0c1')+
 `<g transform="rotate(-17 350 295)" stroke="#fff1cb" fill="none" opacity=".46"><ellipse cx="350" cy="295" rx="334" ry="115" stroke-dasharray="2 7"/><path d="M16 295a334 115 0 0 0 668 0"/></g>`
}
function fMedallion(id){
 const line=(d,stroke='var(--ray)',sw=2.6,fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const gold='#ffd197',mint='#8df2e0';
 const text=(x,y,s,sz=28,c='#fff6dd')=>`<text x="${x}" y="${y}" font-family="Georgia,serif" text-anchor="middle" font-size="${sz}" fill="${c}">${s}</text>`;
 const ring=(x,y,r,c='var(--ray)')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="2" fill="none"/>`;
 const bars=(x,y,n,g,amp,c)=>rep(n,i=>{
 const h=7+amp*(.3+.7*Math.sin((i+1)*1.6)**2)*Math.sin(Math.PI*(i+1)/(n+1))**.45;
 return `<g transform="translate(${x+i*g} ${y})"><rect class="fhBars" style="animation-delay:-${(i*.16)%1.3}s" x="-2.5" y="${-h}" width="5" height="${2*h}" rx="2.5" fill="${c}"/></g>`
 });
 const orbit=(n,r)=>rep(n,i=>{let a=i*6.283/n;return fDot(350+Math.cos(a)*r,295+Math.sin(a)*r,3,i%2?mint:gold,i*.61)});
 const eye=`<g transform="translate(0 -35)">${line('M172 295Q350 115 528 295Q350 475 172 295Z','url(#filmBeam)',3,'#0e293e')}${ring(350,295,77)}${rep(48,i=>`<path transform="rotate(${i*7.5} 350 295)" d="M350 224v${19+12*Math.sin(i*7)}" stroke="#84ded8" stroke-width="2" opacity=".6"/>`)}<circle cx="350" cy="295" r="44" class="fhIris" fill="#060f20"/>${fDot(373,268,7,'#fffada')}</g>`;
 const mark=(x,y,phrase,c)=>`<g transform="translate(${x} ${y})">${line('M-87-39H87Q105-39 105-21V20Q105 39 87 39H-87Q-105 39-105 21V-21Q-105-39-87-39Z',c,1.3,'#0d243a')}${text(0,10,phrase,32,c)}</g>`;
 let art='';
 switch(id){
 case 1:art=fFace(408,300,1,mint)+fRibbon(239,223,160,91)+fArc(311,223,464,289,84,0,gold)+fDot(311,223,6,gold)+fDot(464,289,5);break;
 case 2:art=eye+bars(182,414,43,8,43,gold);break;
 case 3:art=rep(16,i=>`<ellipse cx="350" cy="295" rx="${17+i*10}" ry="${14+i*10}" transform="rotate(${i*19} 350 295)" fill="none" stroke="${i%4?'#93dada':gold}" opacity="${.35+i*.028}" stroke-width="2"/>`)+fArc(222,355,488,209,46,0,gold)+[0,1,2].map((n)=>fDot(222+133*n,[355,259,209][n],5+n*2,gold,n)).join('');break;
 case 4:art=`<g transform="rotate(-15 350 295)">${rep(11,i=>ring(279+i*2,295,135-i*8,mint)+ring(421-i*2,295,135-i*8,gold))}</g>`+fDot(350,295,9,'#ffecb7')+text(215,475,'un souvenir',23,mint)+text(477,137,'deux langues',23,gold);break;
 case 5:art=fFace(330,281,1,gold)+fRibbon(331,281,220,142)+line('M272 363C300 361 302 318 330 310M269 383C307 382 317 332 340 324',mint)+fDot(275,361)+fDot(333,309);break;
 case 6:art=fArc(209,258,491,258,146,0,mint)+fArc(491,337,209,337,-146,1,gold)+mark(228,295,'noche',mint)+mark(472,295,'notte',gold)+text(350,166,'?',54)+text(350,472,'?',54);break;
 case 7:art=bars(196,235,45,7,84,mint)+bars(196,355,45,7,70,gold)+line('M160 295H540','#d9f9ee',1)+`<g class="fhScan">${line('M190 139V445','#ffffda',2)}${fDot(190,295,5,gold)}</g>`;break;
 case 8:art=fFace(297,291,1,mint)+fFace(403,291,-1,gold)+fRibbon(297,291,106,82)+line('M350 119V464','#fffdd1',1);break;
 case 9:art=line('M189 157H432Q458 157 458 184V240Q458 265 432 265H276L225 302V265H189Q161 265 161 240V184Q161 157 189 157Z',mint,2,'#0c3140')+line('M510 320H267Q241 320 241 346V402Q241 427 267 427H424L475 463V427H510Q538 427 538 402V346Q538 320 510 320Z',gold,2,'#302d39')+bars(204,210,27,8,29,mint)+bars(286,372,27,8,29,gold);break;
 case 10:art=rep(5,i=>line('M169 '+(185+i*54)+'H531','#36596c',1))+bars(181,212,16,8,52,mint)+bars(377,212,18,8,69,mint)+bars(274,348,17,8,49,gold)+line('M302 256V273H368V256',gold)+text(335,302,'2 s',21,gold)+text(350,456,'tours de parole',26);break;
 case 11:art=eye+line('M218 387H482V456H218Z',gold,2,'#0d293c')+text(350,432,'Hello !',34,gold)+fArc(235,386,175,260,30,0,mint);break;
 case 12:art=ring(350,295,148)+rep(7,i=>{let a=i*6.283/7,x=350+Math.sin(a)*148,y=295-Math.cos(a)*148;return fDot(x,y,i===2?7:13,i===2?gold:mint,i)+ (i===2?'':fArc(x,y,350,295,30,i*.23))})+text(350,315,'?',64);break;
 case 13:art=fArc(220,187,426,407,112)+fArc(302,410,486,227,-91)+mark(264,188,'casa',mint)+mark(445,293,'maison',gold)+mark(279,404,'llar','#e2c2ff');break;
 case 14:art=eye+line('M243 378H447L483 462H203Z',mint,2,'#09253a')+line('M255 420q21 15 44-1t41 4t50-8M272 438H412',gold,2)+line('M339 420L360 388L494 328L504 342L369 405Z',gold,2,'#503542')+fArc(350,260,339,420,9,0,mint);break;
 case 15:art=orbit(16,190)+line('M349 427C310 377 179 300 225 220C246 175 318 176 350 235C380 176 454 175 475 220C522 302 391 377 349 427Z','url(#filmBeam)',3,'#261e3e')+line('M161 291H272L299 259L328 360L363 228L389 307L411 291H539',mint,3)+fRibbon(163,291,375,112);break;
 }
 return fOrbit()+`<g class="fhRise">${art}</g>`
}
function fNetwork(kind){
 let inner=fOrbit();
 const sets=kind==='axes'?axes.map((name,i)=>[name,docs.filter(d=>group(d)===i).map(d=>d.id),'axis-'+i]):(kind==='people'?[37,45,42]:[5,6,18]).map(i=>[science[i].t,Object.keys(science[i].refs).map(Number),'concept-'+i]);
 sets.forEach(([name,ids,go],k)=>{
  let y=137+158*k, col=filmColors[k],mid=350;
  inner+=`<g class="fhRise" style="animation-delay:${k*.45}s"><g role="button" tabindex="0" data-film="${go}" aria-label="${name}"><rect x="162" y="${y-32}" width="376" height="51" rx="25" fill="#0c253a" stroke="${col}"/><text x="350" y="${y}" text-anchor="middle" font-size="21" font-weight="600" fill="${col}">${name}</text></g>`;
  ids.forEach((id,j)=>{
   const x=mid+(j-(ids.length-1)/2)*84;
   inner+=fArc(mid,y+21,x,y+78,6,.45+k*.45+j*.07,col)+`<g role="button" tabindex="0" aria-label="DC${id}" data-film="doc-${id}"><circle cx="${x}" cy="${y+76}" r="29" stroke="${col}" fill="#122d43" stroke-width="1.7"/><text x="${x}" y="${y+82}" fill="#fff6e0" text-anchor="middle" font-weight="600" font-size="16">DC${id}</text></g>`
  });
  inner+='</g>'
 });
 return inner
}
function filmArt(c){
 const k=c[4];
 if(k==='map'||k==='travel')return fMap(k==='travel');
 return `<svg viewBox="0 0 700 590" role="${k==='portrait'||k==='duet'?'img':'group'}" aria-label="${esc(c[1])}">${fDefs()}${k==='duet'?fDuet():k==='portrait'?fMedallion(c[5]):fNetwork(k)}</svg>`
}
function filmLinks(d){
 const q=filmQuestions[d.id-1];
 return [q[3],q[4]].map(i=>fButton('concept-'+i,esc(science[i].t))).join('')
}
function filmPanel(action){
 const f=film;if(!f)return;
 const [what,raw]=action.split('-'),n=+raw;
 let title,body,sub='En aparté', list=[];
 const navCard=d=>fButton('doc-'+d.id,`<small style="color:${filmColors[group(d)]}">${d.code} · ${d.city}</small><b>${esc(d.title)}</b>`,'','fhRow');
 if(what==='toc'){
  title='Les étapes du voyage';sub='Sommaire';
  body=filmActs.map((a,k)=>`<h3>${a}</h3>${filmScenes.map(([section,t,,,type,id],j)=>section===k?fButton('scene-'+j,`<small>${fNum(j+1)}</small><b>${id?'DC'+id+' · ':''}${esc(t)}</b><small>${filmClock(filmStart[j])}</small>`,'','fhRow fhEntry'+(j===f.i?' fhCurrent':'')):'').join('')}`).join('');
 }else if(what==='doc'){
  const d=docs[n-1];title=d.title;sub=d.code+' · '+d.city;
  body=`<p>${esc(d.uni)} · ${d.country}</p><p class="fhLead">${esc(d.question)}</p>
  <h3>Comment l’étudier ?</h3><p>${esc(d.method)}</p><h3>Encadrement</h3><div class="fhTags">${science.map((e,i)=>e.k===2&&e.refs[n]?fButton('concept-'+i,esc(e.t)):'').join('')}</div>
  <h3>Mobilité</h3><p>${esc(d.visit)}</p><h3>Notions et méthodes</h3><div class="fhTags">${science.map((e,i)=>e.k<2&&e.refs[n]?fButton('concept-'+i,esc(e.t)):'').join('')}</div>
  <div class="fhTags">${fButton('scene-'+(n+3),'Voir la scène '+d.code)}${fButton('sheet-'+n,'Fiche complète '+fi('more'))}</div>`;
 }else if(what==='concept'){
  const e=science[n];title=e.t;sub=kinds[e.k];
  body='<p>'+esc(e.desc)+'</p><h3>Passages repérés dans les fiches</h3>'+Object.entries(e.refs).map(([id,[p]])=>fButton('doc-'+id,'<small>DC'+id+' · p. '+p+'</small><b>'+esc(docs[id-1].title)+'</b>','','fhRow')).join('')
 }else if(what==='city'){
  title=cities[n];sub='Villes d’accueil';
  const base=docs.filter(d=>origin(d)===n);
  list=docs.filter(d=>trips[d.id-1].some(t=>t[0]===n));
  body='<p>'+esc(base[0].uni)+' · '+base[0].country+'</p><h3>Doctorats accueillis</h3>'+base.map(navCard).join('')+(list.length?'<h3>Séjours prévus ici</h3>'+list.map(navCard).join(''):'')
 }else if(what==='campus'){
  title='Les sept villes';sub='Six universités';
  body=cities.slice(0,7).map((city,j)=>fButton('city-'+j,'<small>'+city+'</small><b>'+docs.find(d=>origin(d)===j).uni+'</b>','','fhRow')).join('')+'<p>Fond Natural Earth. Les tracés schématisent les séjours prévus, sans représenter les itinéraires de transport.</p>'
 }else if(what==='people'||what==='terms'){
  title=what==='people'?'Les équipes':'Notions et méthodes';
  body='<div class="fhTags">'+science.map((e,i)=>[e,i]).filter(([e])=>what==='people'?e.k===2:e.k<2).sort(([a],[b])=>a.t.localeCompare(b.t,'fr')).map(([e,i])=>fButton('concept-'+i,esc(e.t))).join('')+'</div><p>Les rapprochements de l’Atlas s’appuient sur les fiches. Chaque entrée indique les pages correspondantes.</p>'
 }else if(what==='axis'){
  title=axes[n];sub='Axe '+(n+1);body=docs.filter(d=>group(d)===n).map(navCard).join('')
 }else{
  title='Les quinze doctorats';sub='Les trois axes';
  body=axes.map((a,i)=>'<h3>'+a+'</h3>'+docs.filter(d=>group(d)===i).map(navCard).join('')).join('')
 }
 if(!f.stack.length)f.returnTo=document.activeElement;
 if(f.stack.at(-1)!==action)f.stack.push(action);
 filmPlay(false);
 const aside=$('#fhSide');aside.hidden=false;
 $('#fhMain').inert=true;
 aside.innerHTML=`<div class="fhPane" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="fhTop">
 ${f.stack.length>1?fButton('up',fi('back'),'Retour'):''}<button data-film="return" class="fhResume">${fi('play')} Reprendre</button>${fButton('shut',fi('close'),'Fermer ce panneau')}</div>
 <div class="fhSheet"><div class="fhOver">${esc(sub)}</div><h2 tabindex="-1">${esc(title)}</h2>${body}</div></div>`;
 $('.fhSheet h2').focus({preventScroll:true});
 if(what==='toc')$('.fhCurrent')?.scrollIntoView({block:'nearest'})
}
function filmShut(){
 if(!film)return;
 film.stack=[];$('#fhSide').hidden=true;$('#fhSide').innerHTML='';$('#fhMain').inert=false;
 (film.returnTo?.isConnected?film.returnTo:$('#fhPlay')).focus({preventScroll:true})
}
function filmPaint(){
 const f=film,c=filmScenes[f.i],[section,title,story,duration,kind,id]=c,d=docs[id-1],axis=d?group(d):0;
 const stage=$('#fhStage'),color=d?filmColors[axis]:['#a8eee5','#80dedf','#e9c585','#8cdce9','#e7c2ff','#ffd795'][section];
 const paint=$('#fhMain').style;
 paint.setProperty('--ray',color);
 paint.setProperty('--dayInk',d?d.colors[1]:'#235a84');
 paint.setProperty('--wash',d?d.colors[0]:'#d6e8f4');
 const top=d?d.code+' · '+axes[axis]:['HODACE · 2027','Europe · Les universités','Europe · Les mobilités','Le réseau scientifique'][f.i]||['','','','','Les passerelles','Épilogue'][section];
 let action=d?'doc-'+id:({map:'campus',travel:'campus',people:'people',links:'terms',axes:'all'})[kind]||(f.i===0?'toc':'all');
 const cta=d?'Explorer ce doctorat':({map:'Explorer les universités',travel:'Suivre les séjours',people:'Rencontrer les équipes',links:'Explorer les notions',axes:'Explorer les trois axes'})[kind]||(f.i===0?'Parcourir les étapes':'Retrouver les 15 doctorats');
 const label=d?filmQuestions[id-1][2]:({map:'7 villes d’accueil · Fond Natural Earth',travel:'Accueil en or · Séjours en turquoise',people:'Trois exemples d’encadrement partagé',links:'Une sélection de liens thématiques',axes:'15 doctorats · 3 axes de recherche'})[kind]||'';
 stage.classList.toggle('fhStill',!f.play);stage.innerHTML=`<div class="fhScene ${d?'fhProject':''} ${kind==='duet'?'fhIntro':''}">
 <div class="fhCopy"><div class="fhOver">${top}</div>
 <h2 tabindex="-1">${f.i===0?'La vie secrète <br><em>de la parole</em>':esc(title)}</h2>
 <p>${esc(story)}</p>
 ${d?`<div class="fhByline"><b>${d.city}</b> · ${esc(d.uni)}<br>${esc(d.team)}</div><div class="fhTags">${filmLinks(d)}</div>`:''}
 <div class="fhActions">${fButton(action,cta+' '+fi('more'),'','fhOpen')}${f.i===filmEnd?fButton('again',fi('again')+' Revoir','','fhOpen'):''}</div>
 </div><div class="fhPicture">${filmArt(c).replace(/#[a-f0-9]{6}\b/g,hex=>'var(--film'+hex.slice(1)+','+hex+')')}${label?'<div class="fhCaption">'+esc(label)+'</div>':''}</div></div>`;
 if(!f.i){
  stage.firstElementChild.classList.add('fhOpening');
  stage.querySelector('.fhPicture').append(filmVista())
 }
 stage.scrollTop=0;
 $('#fhCounter').textContent=fNum(f.i+1)+' / '+filmScenes.length;
 $('#fhPhase').textContent=filmActs[section];
 $('#fhPrev').disabled=f.i===0;
 $('#fhNext').disabled=f.i===filmEnd;
 $('#fhLive').textContent=title;
 filmButtons();filmProgress()
}
function filmButtons(){
 const f=film;if(!f)return;
 const set=(el,key,t)=>{el.title=t;el.setAttribute('aria-label',t);el.innerHTML=fi(key)};
 const end=f.i===filmEnd&&f.t>=filmScenes[f.i][3];
 set($('#fhPlay'),end?'again':f.play?'pause':'play',end?'Revoir la visite':f.play?'Pause':'Lecture');
 set($('#fhVoice'),f.voice?'voice':'mute',f.voice?'Couper la narration':'Activer la narration locale');
 $('#fhVoice').setAttribute('aria-pressed',String(f.voice));
 set($('#fhFull'),document.fullscreenElement?'shrink':'expand',document.fullscreenElement?'Quitter le plein écran':'Plein écran');
 $('#fhMain').classList.toggle('fhPaused',!f.play)
}
function filmProgress(){
 const f=film,t=filmStart[f.i]+f.t;
 if(f.i===1){
  const k=[1,0,2,3,4,5,6][Math.min(6,Math.floor(f.t*7/15))];
  if(f.lit!==k||!$('.fhLit')){
   $('.fhLit')?.classList.remove('fhLit');
   $('.fhMap [data-film="city-'+k+'"]').classList.add('fhLit');f.lit=k;
   $('.fhCaption').textContent=cities[k]+' · '+docs.find(d=>origin(d)===k).uni
  }
 }
 $('#fhTime').textContent=filmClock(t)+' / '+filmClock(filmLength);
 const range=$('#fhRange');range.value=t;range.style.setProperty('--elapsed',100*t/filmLength+'%');
 range.setAttribute('aria-valuetext',filmClock(t)+' · '+filmScenes[f.i][1])
}
function filmMessage(s){
 const el=$('#fhNotice');if(!el)return;el.textContent=s;
 clearTimeout(film.notice);film.notice=setTimeout(()=>{el.textContent=''},5100)
}
function filmSilence(){
 if(!film?.speech)return;
 film.speech=null;window.speechSynthesis?.cancel();if(film.suspended){window.speechSynthesis?.resume();film.suspended=0}
}
function filmSpeak(){
 const f=film;if(!f?.voice||!f.play||f.speech)return;
 const voices=window.speechSynthesis?.getVoices().filter(v=>v.localService&&/^fr([-_]|$)/i.test(v.lang))||[];
 if(!voices.length||!window.SpeechSynthesisUtterance){
  f.voice=false;filmButtons();filmMessage('Aucune voix française locale disponible. La visite continue avec le texte à l’écran.');return
 }
 const c=filmScenes[f.i],u=new SpeechSynthesisUtterance(c[1]+(/[?!.]$/.test(c[1])?' ':'. ')+c[2]);
 u.voice=voices.find(v=>v.lang==='fr-FR')||voices[0];u.lang=u.voice.lang;u.rate=Math.min(1.3,f.speed);
 f.speech=u;f.spokenAt=performance.now();
 u.onend=()=>{if(f.speech===u){f.speech=null;f.suspended=0}};
 u.onerror=()=>{if(film!==f||f.speech!==u)return;f.speech=null;f.suspended=0;f.voice=false;filmButtons();filmMessage('Lecture vocale indisponible. Le texte reste affiché.')};
 window.speechSynthesis.speak(u)
}
function filmRun(){
 const f=film;cancelAnimationFrame(f.raf);f.last=performance.now();
 function step(now){
  if(film!==f||!f.play)return;
  f.t=Math.min(filmScenes[f.i][3],f.t+Math.max(0,Math.min(500,now-f.last))*.001*f.speed);f.last=Math.max(f.last,now);
  if(f.speech&&now-f.spokenAt>44000){filmSilence();f.voice=false;filmButtons();filmMessage('La voix locale ne répond plus. La visite continue sans narration.')}
  if(f.t>=filmScenes[f.i][3]&&!f.speech){
   if(f.i<filmEnd)filmGo(f.i+1,true);
   else{filmProgress();filmPlay(false);finishWalk(false)}
   return
  }
  if(now-f.painted>100){filmProgress();f.painted=now}
  f.raf=requestAnimationFrame(step)
 }
 if(f.play)f.raf=requestAnimationFrame(step)
}
function filmPlay(on){
 const f=film;if(!f)return;
 if(on&&f.i===filmEnd&&f.t>=filmScenes[f.i][3]){filmGo(0,true);return}
 f.play=on;
 if(!on&&f.speech&&!f.suspended){
  f.suspended=performance.now();window.speechSynthesis.pause()
 }else if(on&&f.suspended&&f.speech){
  f.spokenAt+=performance.now()-f.suspended;f.suspended=0;window.speechSynthesis.resume()
 }else if(on)filmSpeak();
 filmButtons();filmRun()
}
function filmGo(i,play=film.play,t=0){
 const f=film;filmSilence();f.i=Math.min(filmEnd,Math.max(0,i));f.t=Math.min(Math.max(0,t),filmScenes[f.i][3]);f.play=play;
 if(f.stack.length)filmShut();
 filmPaint();filmSpeak();filmRun();finishWalk(false)
}
function filmLeave(keepFull=false){
 if(film){filmSilence();clearTimeout(film.notice);cancelAnimationFrame(film.raf);film=null}
 if(filmFull&&!keepFull){filmFull=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
}
async function filmExpand(){
 try{
 if(document.fullscreenElement){await document.exitFullscreen();filmFull=false}
 else if(document.fullscreenEnabled){await document.documentElement.requestFullscreen();filmFull=true}
 else filmMessage('Plein écran indisponible ici. Essaie F11 sur ordinateur.')
 }catch{filmMessage('Plein écran refusé par le navigateur. Essaie F11 sur ordinateur.')}
}
function filmOpen(i=0,play=!filmMotion.matches,t=0,speed=1){
 current=0;show(filmTitle,'','',true);modal.classList.add('filmBox');
 film={i:Math.min(filmEnd,Math.max(i|0,0)),t,play,stack:[],speed,voice:false,painted:0};
 const stars=rep(124,k=>`<circle cx="${(k*151+71)%1500}" cy="${(k*k*41+89*k+39)%850}" r="${k%7?.85:1.75}" fill="${k%4?'#ddfff7':'#ffc688'}" opacity="${.13+(k%7)*.09}"/>`);
 $('.sheet').innerHTML=`<div id="fhMain">
 <svg class="fhSky" viewBox="0 0 1500 850" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars}
 <g class="fhTide" stroke="var(--ray)" opacity=".18" fill="none">${rep(23,k=>`<path opacity="${.25+k*.022}" d="M-50 ${632+k*9}C400 ${780-k*5} 900 ${470+k*19} 1580 ${696-k*5}"/>`)}</g></svg>
 <div class="fhHeader"><div class="fhBrand">${fi('wave')} HODACE <i></i><span>Découverte</span></div>
 <div class="fhLooks" role="group" aria-label="Ambiance de la visite">
 <button data-film="atlas" title="Atlas · Changer d’ambiance (T)">${fi('sun')}Atlas</button>
 <button data-film="planetarium" title="Planétarium · Changer d’ambiance (T)">${fi('moon')}Planétarium</button>
 </div><div class="fhTools">${fButton('toc',fi('index')+'<span>Sommaire</span>','Sommaire')}${fButton('exit',fi('close'),'Quitter la visite')}</div></div>
 <div id="fhStage"></div>
 <div class="fhConsole">
 <div class="fhTimeline"><input type="range" min="0" max="${filmLength}" step=".1" value="0" aria-label="Position dans la visite" id="fhRange">
 ${filmStart.slice(1).map(t=>'<i style="left:'+100*t/filmLength+'%"></i>').join('')}</div>
 <div class="fhControls"><div class="fhTransport"><button id="fhPrev" aria-label="Étape précédente" title="Étape précédente" data-film="prev">${fi('prev')}</button>
 <button id="fhPlay" data-film="play"></button><button id="fhNext" aria-label="Étape suivante" title="Étape suivante" data-film="next">${fi('next')}</button></div>
 <span id="fhTime"></span><div class="fhPosition"><span id="fhPhase"></span><span id="fhCounter"></span></div>
 <div class="fhTools"><button id="fhVoice" data-film="voice"></button>
 <select id="fhSpeed" aria-label="Vitesse de lecture" title="Vitesse de lecture">${[.75,1,1.25,1.5,2].map(n=>'<option value="'+n+'" '+(n===speed?'selected':'')+'>'+String(n).replace('.',',')+'×</option>').join('')}</select>
 <button id="fhFull" data-film="full"></button></div></div>
 </div><div id="fhNotice" role="status"></div><div class="storyAssist" id="fhLive" aria-live="polite"></div></div>
 <div id="fhSide" hidden></div>`;
 $('#fhSpeed').onchange=e=>{film.speed=+e.target.value};
 $('#fhStage').addEventListener('wheel',e=>{if(film?.play&&e.currentTarget.scrollHeight>e.currentTarget.clientHeight+1)filmPlay(false)},{passive:true});
 $('#fhStage').addEventListener('touchmove',e=>{if(film?.play&&e.currentTarget.scrollHeight>e.currentTarget.clientHeight+1)filmPlay(false)},{passive:true});
 $('#fhRange').oninput=e=>{
  const time=+e.target.value,i=filmStart.findLastIndex(t=>t<=time);
  if(i===film.i){filmPlay(false);filmSilence();film.t=time-filmStart[i];filmProgress()}
  else filmGo(i,false,time-filmStart[i])
 };
 $('#fhSide').onclick=e=>{if(e.target.id==='fhSide')filmShut()};
 $('.sheet').onclick=e=>{
  let el=e.target.closest('[data-film]');if(!el)return;
  e.stopPropagation();filmAction(el.dataset.film)
 };
 filmLook(filmTheme,false);window.speechSynthesis?.getVoices();filmPaint();filmRun();$('.fhScene h2').focus({preventScroll:true});
}
function filmAction(a){
 const f=film;if(!f)return;
 if(a==='atlas'||a==='planetarium'){filmLook(a);return}
 if(a==='exit'){dismiss();return}
 if(a==='play'){filmPlay(!f.play);return}
 if(a==='prev'||a==='next'){if((a==='prev'&&!f.i)||(a==='next'&&f.i===filmEnd))return;filmGo(f.i+(a==='prev'?-1:1));return}
 if(a==='again'){filmGo(0,true);return}
 if(a==='full'){filmExpand();return}
 if(a==='voice'){
  f.voice=!f.voice;
  if(!f.voice)filmSilence();
  else{
   const before=f.t;filmSpeak();
   if(f.voice&&!f.play){f.play=true;filmSpeak();if(!f.voice)f.play=false}
   f.t=f.voice?0:before;filmProgress();filmRun()
  }
  filmButtons();return
 }
 if(a==='return'||a==='shut'){filmShut();if(a==='return')filmPlay(true);return}
 if(a==='up'){f.stack.pop();filmPanel(f.stack.at(-1));return}
 if(a.startsWith('scene-')){filmGo(+a.slice(6),!filmMotion.matches);return}
 if(a.startsWith('sheet-')){rememberHere();detail(+a.slice(6));finishWalk();return}
 filmPanel(a)
}
document.addEventListener('keydown',e=>{
 if(!film||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select'))return;
 const control=e.target.closest('[data-film]');
 if(control?.tagName==='g'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();filmAction(control.dataset.film);return}
 if(e.key.toLowerCase()==='t'){e.preventDefault();if(!e.repeat)filmLook(filmTheme==='atlas'?'planetarium':'atlas');return}
 if(film.stack.length)return;
 const a=({'ArrowRight':'next','ArrowLeft':'prev','f':'full','F':'full','m':'voice','M':'voice','s':'toc','S':'toc',' ':'play'})[e.key];
 if(a){if(e.key===' '&&control&&control.dataset.film!=='play')return;e.preventDefault();if(!e.repeat)filmAction(a)}
});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)filmFull=false;if(film)filmButtons()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film)filmPlay(false)});
window.addEventListener('pagehide',()=>{if(film)filmPlay(false)});
