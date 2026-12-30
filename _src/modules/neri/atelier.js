// Le néri est une langue inventée. Chaque décision applique les règles d’un récit, sans tirage caché.
const nrPlaces=['Val','Cime','Rive'],nrNames=['chat','vent','oiseau','lune','voit','traverse','cherche','suit','fleuve','maison','montagne','mer'];
const nrBase='mika pava sira luna veta tari seka pala nara kopa tuma sala'.split(' ');
const nrStory=[
 ['Un peuple, deux horizons','Mille personnes parlent le néri au Val. La récolte manque. Cinq cents partent fonder Cime et Rive. Où s’installe le plus grand groupe ?',
 'Franchir le col','350 à Cime, 150 à Rive. À Cime, le son t devient d.',
 'Descendre le fleuve','150 à Cime, 350 à Rive. À Rive, le son k devient g.'],
 ['Le vent du nord','À Rive, s devient h. À Cime, deux façons de prononcer le p circulent parmi les enfants. Laquelle se transmet ?',
 'Un souffle','À Cime, p devient f dans tous les mots.',
 'Une vibration','À Cime, p devient b dans tous les mots.'],
 ['Le premier navire','Des marins accostent à Rive. Les pêcheurs adoptent deux mots de leur équipage. Que rapportent-ils ?',
 'Le chant du large','Les mots pour « vent » et « mer » changent.',
 'Un carnet de bord','Les mots pour « vent » et « traverse » changent.'],
 ['Les conteurs','Deux troupes de théâtre proposent une nouvelle manière de raconter. Laquelle fait école ?',
 'La troupe de Cime','À Cime, le verbe passe en fin de phrase.',
 'La troupe de Rive','À Rive, le verbe ouvre la phrase.'],
 ['Une crue au Val','La crue a emporté le passage du marché. Les deux rives se parlent moins. Que fait le conseil ?',
 'Rebâtir le pont','Le Val reprend les mots de Rive pour « vent » et « mer ».',
 'Garder le gué','Au Val, le a final disparaît dans les mots du lexique.'],
 ['Les bâtisseurs','Des familles venues d’une île voisine apportent leurs mots pour « maison » et « montagne ». Où s’installent-elles ?',
 'Au pied du col','Leur vocabulaire gagne Cime.',
 'Dans les vergers','Leur vocabulaire gagne le Val.'],
 ['La petite particule','Les messagers placent « na » devant le complément pour mieux le repérer. Qui reprend cette habitude ?',
 'Les bergers','Cime marque le complément avec « na ».',
 'Les bateliers','Le Val et Rive adoptent « na ».'],
 ['La foire aux plumes','Un marché annuel se crée. Les marchands de Cime ramènent deux mots avec les étoffes. D’où viennent-ils ?',
 'Des berges du Val','Cime reprend « chat » et « suit » du Val.',
 'Des quais de Rive','Cime reprend « oiseau » et « cherche » de Rive.'],
 ['Le chant des veillées','Les voyageurs repèrent une nouvelle voyelle dans les chansons. Quelle variante s’étend à la parole quotidienne ?',
 'Les voix du col','À Cime, les i deviennent e.',
 'Les voix du fleuve','À Rive, les a deviennent o.'],
 ['Les premières presses','Pour imprimer le premier dictionnaire, il faut choisir des graphies. Elles resteront imprimées même si la prononciation évolue.',
 'Une édition commune','Les trois villages écriront les douze mots comme au Val en 1500.',
 'Trois éditions','Chaque village conservera ses graphies de 1500.'],
 ['La nuit des étoiles','Les astronomes du Val échangent des cartes avec les îles. Comment nommer la lune et le regard ?',
 'Traduire les cartes','Au Val, « lune » et « voit » prennent les noms des îles.',
 'Inventer au Val','Au Val, no + lir (nuit + feu) et mi + ren (œil + agir) remplacent ces mots.'],
 ['Une école itinérante','Les élèves racontent leurs voyages. L’institutrice hésite sur la manière de faire circuler les nouvelles.',
 'Un ordre commun','Partout, sujet puis verbe puis complément. Les marques « na » restent.',
 'Des voix locales','Le Val place le verbe à la fin. Les autres gardent leur ordre.'],
 ['Le train des trois vallées','La première locomotive emporte les journaux et les conversations des voyageurs. Quelle ligne ouvre en premier ?',
 'Du col au Val','Le Val adopte « maison » et « lune » de Cime.',
 'De la côte au col','Cime adopte « vent » et « mer » de Rive.'],
 ['Les voix de la radio','Un feuilleton tient les familles en haleine. Qui raconte les aventures du chat navigateur ?',
 'Le studio du Val','Cime et Rive reprennent « lune » et « voit » du Val.',
 'La radio des îles','Deux mots insulaires remplacent « chat » et « fleuve » à Rive.'],
 ['Le dernier message','En 2000, un réseau relie les villages. Pour la première fois depuis cinq siècles, on réédite le dictionnaire.',
 'Le dictionnaire partagé','Graphies du Val pour tous. Les parlers gardent leurs sons.',
 'Les claviers locaux','Chacun écrit désormais comme il parle.']
];
const nrYear=t=>500+t*100,nrPatterns=[[0,4,8],[1,5,10],[2,6,9],[3,7,11]];
const nrOrder=['SVC','SCV','VSC'],nrGrammar=v=>['Sujet · verbe · complément','Sujet · complément · verbe','Verbe · sujet · complément'][v.order]+(v.na?' · na devant le complément':'');
function nrSay(v,ids,written=false){
 const words=written&&v.ink?v.ink:v.w;
 return [...nrOrder[v.order]].map(k=>(k==='C'&&v.na?'na ':'')+words[ids['SVC'.indexOf(k)]]).join(' ')
}
const nrFrench=([a,b,c])=>['Le chat','Le vent','L’oiseau','La lune'][a]+' '+nrNames[b]+' '+['le fleuve','la maison','la montagne','la mer'][c-8];
const nrFlights=[null,null,null,[2,1,1],null,null,[1,2,9],null,null,[1,0,9],null,null,[0,2,3],null,null,[2,0,8]];
function nrSim(path,fly){
 const vs=nrPlaces.map((_,i)=>({w:[...nrBase],order:0,na:false,ink:null,pop:i?0:1000}));
 const history=[],log=[];
 function snap(){history.push({vs:vs.map(v=>({...v,w:[...v.w],ink:v.ink&&[...v.ink]})),log:log.splice(0)})}
 snap();
 path.forEach((choice,k)=>{
 const t=k+1,x=choice===0,[a,b,c]=vs;
 function set(i,j,word,why,flight=false){
 const old=vs[i].w[j];if(word===old)return false;
 log.push({i,j,old,word,why,flight});vs[i].w[j]=word;return true
 }
 function change(i,re,ch,why){vs[i].w.forEach((w,j)=>set(i,j,w.replace(re,ch),why))}
 function loan(i,from,ids){ids.forEach(j=>set(i,j,vs[from].w[j],'Emprunt au parler de '+nrPlaces[from]))}
 function migration(i){set(i,9,'bela','Arrivée des bâtisseurs');set(i,10,'orun','Arrivée des bâtisseurs')}
 switch(t){
 case 1:a.pop=500;b.pop=x?350:150;c.pop=500-b.pop;
 if(x)change(1,/t/g,'d','Son t → d');else change(2,/k/g,'g','Son k → g');break;
 case 2:change(2,/s/g,'h','Son s → h');change(1,/p/g,x?'f':'b',x?'Son p → f':'Son p → b');break;
 case 3:set(2,1,x?'zefi':'bora','Emprunt aux marins');set(2,x?11:5,x?'moru':'vela','Emprunt aux marins');break;
 case 4:if(x)b.order=1;else c.order=2;break;
 case 5:if(x)loan(0,2,[1,11]);else change(0,/a$/,'','Chute du a final');break;
 case 6:migration(x?1:0);break;
 case 7:if(x)b.na=true;else a.na=c.na=true;break;
 case 8:loan(1,x?0:2,x?[0,7]:[2,6]);break;
 case 9:if(x)change(1,/i/g,'e','Son i → e');else change(2,/a/g,'o','Son a → o');break;
 case 10:case 15:vs.forEach(v=>v.ink=[...(x?a:v).w]);break;
 case 11:set(0,3,x?'selu':'nolir',x?'Emprunt insulaire':'Composé de no et lir');set(0,4,x?'ori':'miren',x?'Emprunt insulaire':'Composé de mi et ren');break;
 case 12:if(x)vs.forEach(v=>v.order=0);else a.order=1;break;
 case 13:if(x)loan(0,1,[9,3]);else loan(1,2,[1,11]);break;
 case 14:if(x){loan(1,0,[3,4]);loan(2,0,[3,4])}else{set(2,0,'niko','Radio des îles');set(2,8,'dori','Radio des îles')}break;
 }
 if(fly&&nrFlights[t]){
 let [from,to,j]=nrFlights[t];
 if(t===6)from=x?1:0;
 const diff=h=>vs[from].w[h]!==vs[to].w[h];
 if(!diff(j))j=nrBase.findIndex((_,h)=>diff(h));
 if(j>=0)set(to,j,vs[from].w[j],'Vol depuis '+nrPlaces[from],true)
 }
 snap()
 });
 return history
}
function nrCompare(a,b){
 return a.flatMap((v,i)=>v.w.flatMap((w,j)=>w===b[i].w[j]?[]:[{i,j,yes:w,no:b[i].w[j]}]))
}
const nrKey='hodace.neri.1',nrNew=()=>({path:[],fly:true,answers:[]});
let nrGame=nrNew(),nrWarn='',nrTab=0,nrAt=0,nrWord=0,nrTown=0,nrLine=0,nrStop=false;
function nrLoad(){
 try{
 const str=localStorage.getItem(nrKey);if(!str)return;
 const {path,fly,answers}=JSON.parse(str);
 if(!Array.isArray(path)||path.length>15||!path.every(k=>k===0||k===1)||typeof fly!=='boolean'||!Array.isArray(answers)||answers.length>(path.length===15?6:0)||!answers.every(k=>[0,1,2].includes(k)))throw Error();
 nrGame={path,fly,answers}
 }catch{nrWarn='Sauvegarde inaccessible ou illisible. La partie reprend en mémoire.'}
}
function nrSave(){
 try{const val=JSON.stringify(nrGame);localStorage.setItem(nrKey,val);if(localStorage.getItem(nrKey)!==val)throw Error();nrWarn=''}
 catch{nrWarn='Sauvegarde locale non confirmée. Copie ton voyage avant de partir.'}
}
nrLoad();nrAt=nrGame.path.length;


// Vallée de Néri · décor vectoriel à plusieurs plans
function nrAir(mini=false){
 return `<g transform="${mini?'translate(-94 -137)':'translate(643 -20) scale(.91)'}"><g class="nrBob">
 <path d="M37 121L75 225M146 118L122 222M82 142L86 221M130 131L113 217" stroke="#69432b" fill="none" stroke-width="3"/>
 <path fill="#bb3f39" d="M76 155C62 129 16 117 16 64A78 68 0 0 1 172 64Q172 103 117 155Z"/>
 <path fill="#ffb535" d="M76 155Q29 107 32 64Q34 10 92 0Q153 6 157 64Q161 99 117 155Z"/>
 <path fill="#ee6040" d="M84 155Q48 106 54 54Q59 7 92 0Q129 6 136 62Q138 96 108 155Z"/>
 <path fill="#ffe4a0" d="M93 0Q68 48 91 155H101Q118 37 93 0Z"/>
 <path d="M19 82Q37 110 56 85Q72 113 95 87Q118 113 134 85Q153 108 169 82" fill="none" stroke="#fff4cc" stroke-width="4"/>
 <path fill="#96492b" d="M73 149H121V161H73Z"/>
 <path d="M120 226Q158 239 159 213T173 207" stroke="#102b47" fill="none" stroke-width="10" stroke-linecap="round"/>
 <path d="M58 226Q44 220 49 186L47 143L77 162L105 157L133 140L127 188Q136 219 117 229Z" fill="#10283f"/>
 <path d="M54 158L57 176L69 164M123 156L111 164L122 173" fill="#f3a292"/>
 <g transform="rotate(-9 92 156)"><path d="M54 169Q58 126 89 128Q121 127 129 169Z" fill="#f5ce83"/>
 <path d="M88 128Q74 142 76 166H105Q105 141 88 128" fill="#ffe7a9"/><rect x="83" y="124" width="13" height="7" rx="3" fill="#bb7137"/>
 <path d="M55 158H126L128 166H54Z" fill="#995730"/><rect x="38" y="165" width="105" height="8" rx="4" fill="#ffe1a0" stroke="#ae6634" stroke-width="2"/></g>
 <ellipse cx="104" cy="192" rx="11" ry="13" fill="#ffd46a"/><ellipse cx="100" cy="192" rx="4.6" ry="10" fill="#061a31"/><circle cx="97" cy="188" r="2" fill="white"/>
 <path d="M79 204L89 203L84 209Z" fill="#fa9a91"/><path d="M83 209q-3 6 -8 2m8 -2q4 5 8 1M105 207l35 -6m-35 11l31 3" fill="none" stroke="#ffedd1" stroke-width="1.8"/>
 <g class="nrLook" transform="rotate(-12 70 192)"><rect x="-32" y="185" width="109" height="15" rx="4" fill="#683d29"/><path d="M-45 177H13V207H-45Z" fill="#db792d"/>
 <path d="M-40 180H13V187H-40ZM15 184H58V190H15Z" fill="#ffdc74"/><path d="M10 178H18V206H10ZM56 181H63V203H56Z" fill="#f3a534"/>
 <ellipse cx="-46" cy="192" rx="10" ry="19" fill="#84d6dc" stroke="#ffc65a" stroke-width="5"/><path d="M-50 192L-46 182" stroke="white" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="34" cy="204" rx="12" ry="10" fill="#183652"/><path d="M29 207v5m7 -6v6" stroke="#557289" stroke-width="2"/></g>
 <path d="M54 221H136L128 269Q94 281 63 269Z" fill="#ae5033"/><path d="M60 232H131L125 264Q91 273 66 263Z" fill="#e79842"/>
 <path d="M72 234l5 31m40 -31l-4 31m-48 -16h61" stroke="#bf662c" stroke-width="4"/>
 <rect x="49" y="219" width="92" height="10" rx="4" fill="#ffcb64"/><circle cx="96" cy="249" r="17" fill="#143857" stroke="#ffdb85" stroke-width="3"/><path d="M96 236l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z" fill="#ffdb85"/>
 <ellipse cx="110" cy="222" rx="12" ry="8" fill="#193953"/>
 </g></g>`
}
function nrScene(t,flight){
 const P=nrGame.path,has=j=>t>=j&&P[j-1]===0;
 const trees=(x,y,n,s)=>Array.from({length:n},(_,i)=>`<use href="#nrFir" transform="translate(${x+(i%6)*16*s} ${y+Math.floor(i/6)*19*s-10*Math.sin(i*3.5)}) scale(${s*(.65+(i*7%5)*.11)})"/>`).join('');
 const hamlet=(x,y,n,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:n},(_,j)=>`<use href="#nrHome" transform="translate(${[0,-33,34,-8,55,-60,18,-42,70][j]} ${[0,11,14,24,1,1,-11,32,28][j]}) scale(${j===0?1.12:.9})"/>`).join('')}</g>`;
 const trail=(d,c='#fae1a3',w=6)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const tracks=t>=13?(has(13)?'M165 318Q290 400 414 226':'M420 225Q440 350 640 355'):'';
 return `<svg class="nrScene" viewBox="0 0 840 464" aria-hidden="true">
 <defs>
 <linearGradient id="nrSky" x2="0" y2="1"><stop stop-color="#7dc7e9"/><stop offset=".45" stop-color="#fff5c9"/><stop offset="1" stop-color="#ffc38e"/></linearGradient>
 <linearGradient id="nrGrass" x2=".24" y2="1"><stop stop-color="#97c872"/><stop offset="1" stop-color="#297c68"/></linearGradient>
 <linearGradient id="nrSea" x2=".4" y2="1"><stop stop-color="#6fd1d7"/><stop offset="1" stop-color="#287fad"/></linearGradient>
 <g id="nrFir"><path d="M-2 0V-22H2V0" fill="#845731"/><path d="M0 -47L-10 -25H-6L-14 -10H14L6 -25H10Z" fill="#126056"/><path d="M0 -47L-10 -25H-6L-14 -10H0Z" fill="#298366"/></g>
 <g id="nrHome"><path d="M-18 0V-23H16V0" fill="#f9dda0"/><path d="M-2 0V-21L8 -34L18 -21V0" fill="#fffae5"/><path d="M-23 -20L-12 -35H9L-2 -20Z" fill="#c94d35"/><path d="M-4 -20L8 -35L21 -20" stroke="#85352c" fill="none" stroke-width="4"/><path d="M-13 -15H-8V-8H-13ZM5 0V-12H11V0" fill="#49405a"/></g>
 <g id="nrCloud" fill="#fffdf3"><path d="M0 0Q2 -12 23 -11A23 23 0 0 1 67 -15Q87 -18 88 -6Q103 -10 109 0Z"/></g>
 </defs>
 <path fill="url(#nrSky)" d="M0 0h840v464H0Z"/>
 <circle cx="195" cy="95" r="65" fill="#ffefbb" opacity=".48"/><circle cx="195" cy="95" r="48" fill="#ffdd80"/>
 <g class="nrClouds"><use href="#nrCloud" x="30" y="95"/><use href="#nrCloud" transform="translate(259 60) scale(.73)"/><use href="#nrCloud" x="495" y="116"/></g>
 <path d="M0 181L83 105L148 166L258 108L361 188L510 106L609 178L650 141L771 214L840 174V295H0Z" fill="#8fb5c5"/>
 <path d="M0 209L136 126L258 230L382 107L505 180L546 143L711 285H0Z" fill="#5986a9"/>
 <path d="M175 230L310 89L333 119L386 46L525 232Z" fill="#45678b"/>
 <path d="M222 240L386 46L371 131L405 161L369 229L336 241Z" fill="#698eaa"/>
 <path d="M306 142L386 46L459 143L404 110L419 145L375 96L344 138L348 115Z" fill="#f9fffa"/>
 <path d="M239 162L310 89L334 119L316 139L302 119L286 144L283 131Z" fill="#e8f4fa"/>
 <path d="M0 144Q128 179 221 239Q396 168 471 188T666 250L840 240V464H0Z" fill="#439078"/>
 <path d="M0 239Q232 285 355 207Q461 157 640 257L840 270V464H0Z" fill="#90be68"/>
 <path d="M0 222Q200 339 389 253Q509 196 680 286V464H0Z" fill="url(#nrGrass)"/>
 <path d="M0 382Q196 294 373 345T719 360V464H0Z" fill="#a5c861"/>
 <path d="M366 464Q455 394 622 383T840 306V464" fill="#ebcf83"/>
 <path d="M840 244Q600 234 672 279T652 323Q634 333 668 352T585 394Q473 402 429 464H840Z" fill="url(#nrSea)"/>
 <path d="M270 218Q246 238 297 252T296 305Q249 328 363 354T333 403Q278 423 361 464H500Q299 432 399 406T375 340Q293 320 319 308Q387 255 302 247Q251 233 270 218" fill="#69cbd1"/>
 <path d="M278 243Q353 253 324 291M307 330Q478 371 373 391M342 433Q357 443 409 454M718 333h40m-44 12h26m-68 49h47m-102 21h62m75 -123h54m-58 123h30" fill="none" stroke="#d9fff3" opacity=".85" stroke-width="3" stroke-linecap="round"/>
 ${trees(-5,234,17,1.26)}${trees(139,247,10,.89)}${trees(445,185,10,.76)}${trees(527,279,11,.83)}
 <path d="M0 370L87 353L163 387L71 444L0 420ZM90 464L180 401L268 427L230 464" fill="#efbf52"/>
 <path d="M0 393L110 363M0 417L133 375M33 430L148 383M134 464L204 411M188 464L233 422" stroke="#ffdb77" stroke-width="7"/>
 ${trail('M164 311Q227 364 294 357L345 340Q495 298 611 349')}
 ${t?trail('M353 337Q500 303 420 224'):''}
 ${t>=5&&has(5)?'<path d="M302 356Q322 331 359 337" stroke="#8e502f" stroke-width="17" fill="none"/><path d="M302 356Q322 331 359 337" stroke="#ffcd82" stroke-width="12" fill="none" stroke-dasharray="4 2"/>':''}
 ${tracks?trail(tracks,'#4e4b46',7)+`<path fill="none" stroke="white" stroke-width="2" stroke-dasharray="6 6" d="${tracks}"/><g transform="translate(${has(13)?282:527} ${has(13)?322:336})"><rect width="43" height="13" rx="2" fill="#113855"/><path d="M5 0V-10H20V0M34 0V-8" stroke="#a32b26" stroke-width="7"/><circle cx="10" cy="14" r="5"/><circle cx="35" cy="14" r="5"/></g>`:''}
 ${trees(488,417,11,.97)}${trees(215,399,10,.7)}${trees(-10,466,8,1.5)}
 ${hamlet(156,296,Math.min(9,5+Math.floor(t/3)),1.12)}
 ${t?hamlet(414,208,Math.min(8,(has(1)?5:3)+Math.floor(t/4)),.86)+hamlet(605,330,Math.min(8,(has(1)?3:5)+Math.floor(t/4)),.98):'<g fill="#fff6d7" stroke="#985336" stroke-width="3"><path d="M379 218l23 -33 25 33Z M586 341l24 -33 27 33Z"/></g>'}
 ${t>=3?`<g transform="translate(752 367)"><g class="nrBob"><path d="M-47 -5H45L29 12H-28Z" fill="#a04732"/><path d="M0 -4V-84" stroke="#6b4932" stroke-width="5"/><path d="M-4 -77Q-42 -53 -41 -15H-4Z" fill="#fff9db"/><path d="M5 -64L36 -17H5Z" fill="#ffb550"/></g></g>`:''}
 ${t>=14?`<g transform="translate(80 310)" stroke="#173c57" stroke-width="4" fill="none"><path d="M-11 0L0 -66 11 0M-8 -22H8M-5 -41H5M-10 -77q-11 11 0 22m20 0q11 -11 0 -22M-18 -84q-17 18 0 36m36 0q17 -18 0 -36"/><circle cy="-66" r="5" fill="#e7473c"/></g>`:''}
 <path d="M452 72q10 -4 17 6q5 -11 17 -10m25 11q9 -5 14 4q6 -10 14 -8" fill="none" stroke="#25486b" stroke-width="3" stroke-linecap="round"/>
 ${nrGame.fly?`<path class="nrTrack" d="M180 268Q288 91 414 186T691 141" fill="none" stroke="#fff9d6" stroke-width="4.5" stroke-dasharray="7 9"/>`:''}
 ${nrGame.fly?(flight?nrTravel(t,flight):nrAir()):'<g transform="translate(714 149) scale(.75)">'+nrAir(true)+'</g>'}
 </svg>`
}

function nrTravel(t,r){
 const coords=['translate(-290px,107px) scale(.61)','translate(-30px,20px) scale(.61)','translate(151px,121px) scale(.61)'];
 const from=t===6?(nrGame.path[5]===0?1:0):nrFlights[t][0];
 return `<g class="nrCross" style="--nrFrom:${coords[from]};--nrTo:${coords[r.i]}">${nrAir()}<g class="nrParcel"><rect x="650" y="235" width="160" height="46" rx="22" fill="#10283f"/><text x="730" y="267" text-anchor="middle" fill="#ffefc0" font-weight="bold" font-size="32">${r.word}</text></g></g>`
}

paths.nrIcon='M3 19h18M5 19v-5l7-9 7 9v5M9 19v-5h6v5M12 5V2h6l-1 2 1 2h-6M2 14l4-6 2 2M22 14l-4-6-2 2';
const nrTabs=['La vallée','Les douze mots','Les vols du chat','Le défi de 2000'],nrSlugs=['','-lexique','-vols','-defi'];
const nrBtn=(k,label,id=0,c='outline',extra='')=>b('nr'+k,label,c,tagAttr(id)+' '+extra);
const nrLogText=r=>nrPlaces[r.i]+' · '+nrNames[r.j]+' · '+r.old+' → '+r.word+' · '+r.why;
const nrVisit=(t,txt)=>nrBtn('Time',txt,t,'nrVisit');
const nrQuips=[
 'On m’a confié mille personnes et une longue-vue. J’en vois déjà deux de trop.',
 'J’ai séparé les villages avec PARTITION BY. Pour les réunir, j’hésite entre un pont et une jointure.',
 'Les gens de Cime ont perdu le p. Je vérifie les poches de ma veste.',
 'Un mot par vol. Pour le fret, il faudra une plus grosse nacelle.',
 'Le verbe a changé de place. Je soupçonne un ORDER BY.',
 'Le génie civil propose un pont. J’avais prévu une jointure externe.',
 'Ils ont voyagé avec deux mots et dix-sept valises. Je respecte leurs priorités.',
 'Na, c’est le complément. Non, ce n’est pas mon commentaire sur ta décision.',
 'Au marché, on échange des mots. Les sardines, elles, restent payantes.',
 'Un changement de voyelle et mon billet de retour est à un autre nom.',
 'On a imprimé mon dictionnaire. Personne n’a vu que je dormais sur la touche K.',
 'Je regarde la lune avec ma longue-vue. Elle aussi a changé de nom.',
 'J’ai essayé de mettre le complément avant le sujet. Le sujet a déposé une plainte.',
 'Ils ont posé des rails. Je garde la montgolfière. Elle ne s’arrête pas à chaque gare.',
 'La radio me demande de miauler dans les trois parlers. Je négocie trois cachets.',
 'J’ai livré cinq mots en quinze siècles. Le service express ouvre demain.'
];
function nrTime(){
 const n=nrGame.path.length,t=nrAt;
 return `<div class="nrTime">${nrBtn('Time',icon('west'),Math.max(0,t-1),'outline','aria-label="Siècle précédent" '+(!t?'disabled':''))}
 <div><label for="nrDate">An ${nrYear(t)}</label><input id="nrDate" type="range" min="0" max="${n}" value="${t}" aria-valuetext="An ${nrYear(t)}" ${!n?'disabled':''}>
 <small>${n?'Parcourir les siècles vécus':'Décide pour avancer d’un siècle'}</small></div>
 ${nrBtn('Time',icon('east'),t+1,'outline','aria-label="Siècle suivant déjà joué" '+(t===n?'disabled':''))}</div>`
}
function nrChoice(){
 const t=nrAt,n=nrGame.path.length,d=nrStory[t];
 if(t===15)return `<aside class="vtCard nrChoice"><div class="trKicker">An 2000 · Arrivée</div><h2>Comprends-tu encore le néri ?</h2><p>Une malle vient d’arriver du Val. À l’intérieur, six messages des trois villages. À toi de retrouver leur sens avec ton lexique de l’an 500.</p><div class="vtRow">${nrBtn('Tab',nrGame.answers.length===6?'Voir mes réponses':'Ouvrir la malle '+icon('east'),3,'solid')+nrBtn('Tab','Comparer les deux histoires',2)}</div></aside>`;
 return `<aside class="vtCard nrChoice"><div class="trKicker">Décision ${t+1} / 15 · ${nrYear(t)} → ${nrYear(t+1)}</div>
 <h2>${d[0]}</h2><p>${d[1]}</p>
 ${[0,1].map(i=>nrBtn('Decide',`<span>${'AB'[i]}</span><span><strong>${d[2+i*2]}</strong><small>${d[3+i*2]}</small></span>`,i,'nrOption','aria-pressed="'+(nrGame.path[t]===i)+'"')).join('')}
 ${t<n?`<small>Ton choix est marqué. Le reprendre conserve la suite. L’autre ouvre une nouvelle branche après confirmation.</small><div>${nrVisit(n,'Retrouver l’an '+nrYear(n)+' →')}</div>`:''}</aside>`
}
function nrMap(h){
 const t=nrAt,{vs,log}=h[t],v=vs[nrTown],ids=nrPatterns[nrLine],latest=log.find(r=>r.flight)||log[0];
 return `<div class="nrGrid"><section class="vtDeck nrLand">
 <div class="nrArt">${nrScene(t,log.find(r=>r.flight))}
 ${vs.map((o,i)=>nrBtn('Town',nrPlaces[i]+(o.pop?' · '+o.pop:''),i,'nrPin nrPin'+i,'aria-pressed="'+(nrTown===i)+'"')).join('')}
 <span class="nrStamp">An ${nrYear(t)}</span>${!nrGame.fly?'<span class="nrMotion">Vols suspendus</span>':nrBtn('Motion',nrStop?'Animer':'Pause',0,'nrMotion','aria-label="'+(nrStop?'Animer':'Mettre en pause')+' le paysage"')}</div>
 <div class="nrLive" aria-live="polite"><b>${nrPlaces[nrTown]}</b> ${v.pop?`<span>${nrSay(v,ids)}</span> · ${nrFrench(ids)}`:'Site à peupler en 600'}</div>${nrTime()}
 </section>${nrChoice()}</div>
 <div class="nrNow" role="status">${t?`<strong>${nrYear(t)} · ${nrStory[t-1][2+2*nrGame.path[t-1]]}</strong> ${nrStory[t-1][3+2*nrGame.path[t-1]]} ${latest?nrBtn('Word',nrLogText(latest),latest.j,'nrVisit'):''}`:'<strong>Bienvenue dans la vallée de Néri.</strong> Quinze décisions, une par siècle. Retrouve le sens de six messages à l’arrivée.'}</div>
 <section class="vtCard nrPhrases">
 <div class="nrSpread"><h2>La même phrase, trois villages</h2><div class="vtRow">${nrPatterns.map((_,j)=>nrBtn('Line',j+1,j,'outline','aria-pressed="'+(nrLine===j)+'" aria-label="Phrase '+(j+1)+'"')).join('')}</div></div>
 <p>« ${nrFrench(ids)}. » En l’an 500, on dit <b>${nrSay(h[0].vs[0],ids)}</b>.</p>
 <div class="nrThree">${vs.map((o,i)=>nrBtn('Town',`<b>${nrPlaces[i]} · ${o.pop?o.pop+' habitants':'site à peupler'}</b><strong>${o.pop?nrSay(o,ids):'—'}</strong><small>${!o.pop?'Fondation en 600':o.ink?'À l’écrit · '+nrSay(o,ids,true):'Transcription des sons'}</small>`,i,'nrVillage','aria-pressed="'+(i===nrTown)+'"')).join('')}</div>
 <p><b>${nrPlaces[nrTown]}</b> · ${v.pop?nrGrammar(v):'Ce village sera fondé au prochain siècle.'}</p>
 <div class="vtRow">${ids.map(j=>nrBtn('Word','Suivre « '+nrNames[j]+' »',j)).join('')}</div></section>
 ${t?nrChronicle(h):''}`
}
function nrChronicle(h){
 return `<details class="vtCard nrDiary"><summary>Journal des décisions · ${nrAt} / 15</summary>${h.slice(1).map(({log},k)=>`<div><b>${nrVisit(k+1,nrYear(k+1)+' · '+nrStory[k][2+nrGame.path[k]*2])}</b><p>${nrStory[k][3+nrGame.path[k]*2]}</p>${log.map(r=>`<div>${nrLogText(r)}</div>`).join('')}</div>`).reverse().join('')}</details>`
}
function nrLex(h){
 const t=nrAt,{vs}=h[t],j=nrWord;
 const rows=h.flatMap(({vs,log},k)=>[...log.filter(r=>r.j===j).map(r=>[k,nrLogText(r)]),...([10,15].includes(k)?[[k,'Graphies imprimées · '+vs.map((v,i)=>nrPlaces[i]+' « '+v.ink[j]+' »').join(' · ')]]:[])]);
 return `<section class="vtCard nrLex"><div class="nrSpread"><h2>Les douze mots du néri</h2>${nrTime()}</div>
 <p>Choisis un mot pour suivre son voyage. Les formes en gras représentent les sons. La seconde ligne indique la graphie dès l’arrivée des presses.</p>
 <div class="nrLexGrid"><div><table><thead><tr><th>Sens</th>${nrPlaces.map(x=>'<th>'+x+'</th>').join('')}</tr></thead>
 <tbody>${nrNames.map((name,k)=>`<tr class="${j===k?'nrFocus':''}"><th scope="row">${nrBtn('Word',name,k,'nrVisit','aria-pressed="'+(j===k)+'"')}</th>${vs.map(o=>`<td><b>${o.pop?o.w[k]:'—'}</b>${o.ink?'<small>'+o.ink[k]+'</small>':''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <aside><div class="trKicker">Itinéraire d’un mot</div><h2>${nrNames[j]} · ${nrBase[j]}</h2>
 <p>500 · Forme commune au Val</p>
 ${rows.length?rows.map(([k,label])=>`<div class="nrEntry">${nrVisit(k,nrYear(k)+' →')} ${label}</div>`).join(''):'<p>Ce mot a gardé sa forme d’origine jusqu’ici.</p>'}
 <p>Chaque date te ramène sur la carte à ce moment du récit.</p>
 ${nrBtn('Tab','Retour à la vallée',0)}</aside></div></section>`
}
function nrFlightsPage(){
 const t=nrAt,route=nrGame.path.slice(0,t),yes=nrSim(route,true),no=nrSim(route,false),diff=nrCompare(yes[t].vs,no[t].vs);
 return `<section class="vtCard"><div class="nrSpread"><h2>Et si le chat restait au sol ?</h2>${nrTime()}</div>
 <p>Voici les deux histoires à décisions identiques. Tous les trois siècles, le chat peut transmettre un mot à un autre village. Le parler d’arrivée peut le transformer à son tour.</p>
 <div class="nrSplit"><div><div class="trKicker">Carnet de vol · ${Math.floor(t/3)} / 5</div>
 ${yes.flatMap(({log},k)=>log.filter(r=>r.flight).map(r=>`<div class="nrEntry">${nrVisit(k,nrYear(k))} · ${r.why} vers ${nrPlaces[r.i]}<br>${nrNames[r.j]} · <b>${r.old} → ${r.word}</b></div>`)).join('')}
 ${t<15?'<p>Prochain vol possible en '+nrYear(3*(Math.floor(t/3)+1))+'.</p>':''}</div>
 <div><div class="trKicker">An ${nrYear(t)} · formes orales différentes</div>
 <h2>${diff.length} sur ${t?36:12}</h2><p>On compare chaque mot dans chaque village habité. Un emprunt peut avoir disparu entre-temps.</p>
 ${diff.length?`<table><thead><tr><th>Village</th><th>Sens</th><th>Avec vols</th><th>Sans vols</th></tr></thead><tbody>${diff.map(r=>`<tr><td>${nrPlaces[r.i]}</td><td>${nrBtn('Word',nrNames[r.j],r.j,'nrVisit')}</td><td>${r.yes}</td><td>${r.no}</td></tr>`).join('')}</tbody></table>`:'<p>Les deux histoires donnent les mêmes formes orales à cette date.</p>'}
 </div></div><p>Ta partie suit actuellement la version <strong>${nrGame.fly?'avec vols':'sans vols'}</strong>. Les liens sur les mots ouvrent son lexique.</p>
 <div class="vtRow">${nrBtn('Fly',nrGame.fly?'Immobiliser la montgolfière':'Autoriser les vols',0,'solid')+nrBtn('Tab','Retour à la vallée')}</div>
 </section>`
}


// Trois traductions plausibles, un seul sens par message. Les distracteurs partagent des mots avec la cible.
function nrPuzzle(vs,q){
 const [i,s,v,o,ans]=[[1,0,6,9,1],[2,1,5,11,0],[0,2,4,8,2],[2,3,7,10,1],[0,0,5,8,2],[1,2,6,11,0]][q];
 const ids=[s,v,o],opts=[nrFrench(ids),nrFrench(q%2?[s,4+(v-3)%4,o]:[s,v,8+(o-7)%4]),nrFrench([(s+1)%4,v,o])];
 return {i,text:nrSay(vs[i],ids),ans,opts:opts.map((_,k)=>opts[(3+k-ans)%3])}
}
function nrScore(vs){
 return nrGame.answers.reduce((n,a,q)=>n+Number(a===nrPuzzle(vs,q).ans),0)
}
function nrQuiz(vs){
 const n=nrGame.answers.length;
 if(nrAt<15)return `<section class="vtCard"><h2>Une malle à ouvrir en 2000</h2><p>Tu es en ${nrYear(nrAt)}. Au bout des quinze siècles, retrouve le sens de six messages avec le seul lexique des fondateurs.</p>${nrBtn('Time','Revenir en '+nrYear(nrGame.path.length),nrGame.path.length,'solid')}</section>`;
 const detail=nrGame.answers.map((a,q)=>{
 const p=nrPuzzle(vs,q);
 return `<div class="nrEntry"><strong>${a===p.ans?'Exact':'À revoir'} · ${nrPlaces[p.i]} · ${p.text}</strong><p>${p.opts[p.ans]}. ${a===p.ans?'':'Tu avais choisi « '+p.opts[a]+' ».'}</p></div>`
 }).join('');
 if(n===6)return `<section class="vtCard"><div class="trKicker">Du néri aux trois parlers</div><h2>${nrScore(vs)} / 6 messages compris</h2>
 <p>Un mot ancien, un emprunt ou l’ordre des mots ont pu te mettre sur la piste. Ce résultat décrit tes choix dans cette partie. Il ne mesure pas l’intercompréhension entre des langues réelles.</p>
 ${detail}<div class="vtRow">${nrBtn('Retry','Refaire le défi')+nrBtn('Tab','Voir les vols du chat',2)+b('detail','Explorer le DC6','outline',tagAttr(6))}</div></section>`;
 const p=nrPuzzle(vs,n);
 return `<section class="vtCard"><div class="trKicker">Message ${n+1} / 6 · ${nrPlaces[p.i]} · an 2000</div><h2>« ${p.text} »</h2><p>Tu lis une transcription des sons. Quelle traduction proposes-tu ?</p>
 <div class="nrThree">${p.opts.map((o,i)=>nrBtn('Answer',o,i,'nrOption')).join('')}</div>
 <h3>Petit lexique de l’an 500</h3><div class="nrKeys">${nrBase.map((w,j)=>`<span><b>${w}</b> · ${nrNames[j]}</span>`).join('')}</div>
 <p>En 500, l’ordre est sujet, verbe, complément. « na » peut apparaître plus tard devant le complément. Les solutions seront dévoilées après le dernier message.</p></section>`
}
const nrHash=()=>'#evolution'+nrSlugs[nrTab];
function nrFrame(){return [nrTab,nrAt,nrWord,nrTown,nrLine]}
function nrRestore(f){
 const bounds=[3,nrGame.path.length,11,2,3];
 [nrTab,nrAt,nrWord,nrTown,nrLine]=bounds.map((m,i)=>Number.isInteger(f?.[i])?Math.min(m,Math.max(0,f[i])):0)
}
function nrRoute(){
 const t=nrSlugs.findIndex(s=>location.hash==='#evolution'+s);if(t<0)return false;
 nrTab=t;nrAt=nrGame.path.length;setAtlas('neri');return true
}
function nrRender(){
 nrAt=Math.min(nrAt,nrGame.path.length);
 const h=nrSim(nrGame.path.slice(0,nrAt),nrGame.fly),vs=h[nrAt].vs;
 host.className='nrHost';
 host.innerHTML=`<div class="vtWrap nrWrap ${nrStop||!nrGame.fly?'nrGround':''}">
 <div class="vtHead"><div><div class="trKicker">Explorer · 500 — 2000 · Monde fictif</div><h1 id="nrTitle" tabindex="-1">L’évolution d’une langue</h1></div>
 <div class="vtRow">${nrBtn('Copy',icon('note')+' Copier mon voyage')+nrBtn('Reset',icon('replay')+' Recommencer',0,'outline',nrGame.path.length||!nrGame.fly?'':'disabled')}</div></div>
 <div id="nrMsg" role="status"></div><textarea hidden readonly id="nrText" rows="6" aria-label="Voyage à copier"></textarea>
 <nav class="nrNav" aria-label="Vallée de Néri">${nrTabs.map((name,i)=>nrBtn('Tab',(i===2?balloonMark:icon(['map','book','','needle'][i]))+name,i,'outline','aria-pressed="'+(i===nrTab)+'"')).join('')}</nav>
 <div id="nrContent" tabindex="-1">${[()=>nrMap(h),()=>nrLex(h),nrFlightsPage,()=>nrQuiz(vs)][nrTab]()}</div>
 <div class="nrJoke"><b>Pr. Miaou</b> « ${!nrGame.fly?'On m’a interdit de voler. Je surveille le trafic de synonymes depuis le sol.':nrQuips[nrAt]} »</div>
 <details class="vtCard nrDiary"><summary>Comment fonctionne cette simulation ?</summary>
 <p>Le néri, ses lieux et les dates sont inventés. Le chat voyage hors du temps. Les règles produisent toujours les mêmes effets pour les mêmes choix. Une décision fait avancer le récit d’un siècle et son effet est appliqué d’un coup. La répartition des mille habitants reste ensuite fixe. Dans cette fiction, les choix de peuplement et de langue vont ensemble. Le nombre d’habitants ne détermine pas les sons.</p>
 <p>Une lettre de la transcription représente un son du jeu. Un changement de son touche toutes les occurrences visées à ce moment. Un emprunt ultérieur arrive sous la forme de son village de départ. Le modèle garde un seul mot par sens et par lieu. Les changements de syntaxe concernent toutes les phrases du village. En 1500 et 2000, on fixe la graphie des mots indépendamment de la syntaxe.</p>
 <p>Un vol a lieu après la décision, même en 2000 après l’impression. Le chat apporte un mot différent du parler d’arrivée. Si sa cargaison est déjà connue, il prend la première autre forme différente dans le lexique. Les vols sont une expérience de pensée.</p>
 <p>Pour aller plus loin · <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/chapter/14-8-reconstructing-the-past/" target="_blank" rel="noopener noreferrer">Essentials of Linguistics, 2e éd. · Reconstruire le passé ↗</a></p>
 <div class="vtRow">${b('detail','DC6 · Intercompréhension','outline',tagAttr(6))+b('detail','DC12 · Plurilinguisme','outline',tagAttr(12))}</div></details>
 <p class="nrLocal" role="status">${nrWarn||'Une partie enregistrée dans ce navigateur uniquement. La copie inclut les décisions, le lexique final de ta partie et les réponses au défi.'}</p>
 </div>`
}
function nrReport(){
 const h=nrSim(nrGame.path,nrGame.fly),v=h.at(-1).vs,t=nrGame.path.length,ans=nrGame.answers;
 return ['Atlas HODACE · L’évolution d’une langue · '+version,'Néri · simulation fictive · 500 → '+nrYear(t)+' · '+(nrGame.fly?'avec vols':'sans vols'),
 'Journal',...h.slice(1).flatMap(({log},k)=>[nrYear(k+1)+' · '+nrStory[k][2+2*nrGame.path[k]]+' · '+nrStory[k][3+2*nrGame.path[k]],...log.map(nrLogText)]),
 ...v.flatMap((o,i)=>o.pop?['',nrPlaces[i]+' · '+o.pop+' habitants · '+nrGrammar(o),...nrBase.map((w,j)=>nrNames[j]+' · '+w+' → '+o.w[j]+(o.ink?' · écrit '+o.ink[j]:''))]:[]),
 '','Écarts à décisions identiques · avec / sans vols',...nrCompare(nrSim(nrGame.path,true)[t].vs,nrSim(nrGame.path,false)[t].vs).map(r=>nrPlaces[r.i]+' · '+nrNames[r.j]+' · '+r.yes+' / '+r.no),
 ans.length?'Défi · '+(ans.length===6?nrScore(v)+' / 6':'en cours'):'Défi à venir',...ans.map((a,i)=>{const p=nrPuzzle(v,i);return nrPlaces[p.i]+' · '+p.text+' → '+p.opts[a]+(ans.length===6?' · attendu '+p.opts[p.ans]:'')})].join('\n')
}
function nrRefresh(target=null,push=true){
 nrRender();finishWalk(push);
 if(target){const el=$(target);el?.focus({preventScroll:true});el?.scrollIntoView({block:'nearest',behavior:'instant'})}
}
async function nrAction(a,el){
 const id=+el.dataset.id,g=nrGame;
 if(a==='nrCopy'){
 const text=nrReport(),out=$('#nrText'),msg=$('#nrMsg');out.hidden=true;
 try{await navigator.clipboard.writeText(text);msg.textContent='Voyage copié, prêt à partager.'}
 catch{out.hidden=false;out.value=text;out.focus();out.select();msg.textContent='Copie le texte avec Ctrl+C ou ⌘C.'}return
 }
 if(a==='nrMotion'){
 nrStop=!nrStop;$('.nrWrap').classList.toggle('nrGround',nrStop||!g.fly);
 el.textContent=nrStop?'Animer':'Pause';el.setAttribute('aria-label',(nrStop?'Animer':'Mettre en pause')+' le paysage');return
 }
 rememberHere();
 if(a==='nrHome'){nrRestore([0,g.path.length]);setAtlas('neri');finishWalk();$('#nrTitle').focus({preventScroll:true});return}
 if(a==='nrTab'){nrTab=id;nrRefresh('[data-act=nrTab][aria-pressed=true]');$('.nrNav').scrollIntoView({block:'start',behavior:'instant'});return}
 if(a==='nrTown'){nrTown=id;return nrRefresh(el.classList.contains('nrPin')?'.nrPin'+id:'.nrVillage[aria-pressed=true]',false)}
 if(a==='nrLine'){nrLine=id;return nrRefresh('[data-act=nrLine][aria-pressed=true]',false)}
 if(a==='nrWord'){
 const same=nrTab===1;nrWord=id;nrTab=1;nrRefresh(null,!same);
 const info=$('.nrLexGrid aside');if(!same||innerWidth<=760)info.scrollIntoView({block:'start',behavior:'instant'});
 $('.nrLex [aria-pressed=true]')?.focus({preventScroll:true});return
 }
 if(a==='nrTime'){nrAt=Math.max(0,Math.min(id,g.path.length));if(!el.closest('.nrTime'))nrTab=0;nrRefresh();if(nrTab===0&&!el.closest('.nrTime'))$('#nrTitle').scrollIntoView({block:'center'});else $('#nrDate').focus({preventScroll:true});return}
 if(a==='nrDecide'&&nrAt<15){
 if(nrAt<g.path.length&&g.path[nrAt]!==id){
 if(!confirm('Réécrire l’histoire à partir de '+nrYear(nrAt)+' ? Les décisions suivantes et le défi seront effacés.'))return;
 g.path.length=nrAt;g.answers=[]
 }
 if(nrAt===g.path.length)g.path.push(id);
 nrAt++;
 const log=nrSim(g.path.slice(0,nrAt),g.fly)[nrAt].log,r=log.find(r=>r.flight)||log[0];
 if(r){nrTown=r.i;nrLine=r.j%4}
 }else if(a==='nrFly'){
 if(g.answers.length&&!confirm('Recalculer les quinze siècles avec les mêmes choix ? Les réponses au défi seront effacées.'))return;
 g.fly=!g.fly;g.answers=[]
 }else if(a==='nrAnswer'&&nrAt===15&&g.answers.length<6)g.answers.push(id);
 else if(a==='nrRetry'&&confirm('Recommencer les six messages ? Les choix de la vallée seront conservés.'))g.answers=[];
 else if(a==='nrReset'&&confirm('Effacer cette partie et revenir en 500 ?')){
 nrGame=nrNew();nrRestore([0,0])
 }else return;
 nrSave();nrRefresh(null,a==='nrDecide'||a==='nrReset');
 const dest=$(a==='nrDecide'?'.nrChoice':'#nrContent');
 if(dest){dest.tabIndex=-1;dest.focus({preventScroll:true});
 if(a==='nrDecide'&&innerWidth<=1020)$('.nrArt').scrollIntoView({block:'start',behavior:'instant'});
 else if(a==='nrDecide'||a==='nrAnswer')dest.scrollIntoView({block:'nearest',behavior:'instant'});
 else $('#nrTitle').scrollIntoView({block:'center',behavior:'instant'})
 }
}
document.addEventListener('change',e=>{
 if(e.target.id!=='nrDate')return;
 rememberHere();nrAt=+e.target.value;nrRefresh('#nrDate')
});
document.addEventListener('input',e=>{
 if(e.target.id==='nrDate')$('label[for=nrDate]').textContent='An '+nrYear(+e.target.value)
});
