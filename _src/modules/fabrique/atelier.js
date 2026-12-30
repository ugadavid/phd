// Quinze variantes pédagogiques imaginées pour l’Atlas. Les constantes servent uniquement au jeu.
const fxCases=[
['Peut-on préparer une phrase en silence ?','adultes bilingues','Répétition à voix haute','Répétition intérieure','Visualisation de la scène','Précision du rappel','Rappeler une phrase ne révèle pas à lui seul comment une personne se parle intérieurement.',2,0],
['Une pause aide-t-elle à suivre un récit ?','apprenants en immersion','Écoute continue','Pauses entre les idées','Ralentissement uniforme','Compréhension du récit','Égalise le temps disponible pour répondre. Sinon une pause peut offrir un avantage supplémentaire.',6,2],
['Le rythme aide-t-il à retrouver les mots ?','adultes âgés en cours de langue','Lecture d’une liste','Rappel en rythme','Rappel avec des images','Rappel de mots','Le rappel d’une liste renseigne peu sur les effets à long terme d’un cours sur la cognition.',0,5],
['Changer de langue change-t-il le souvenir ?','adultes plurilingues','Récit dans la langue du texte','Récit dans une autre langue','Changement de point de vue','Détails correctement rappelés','Compare aussi la charge émotionnelle des récits et la familiarité de chaque langue.',-3,3],
['Quel rythme facilite la prise de parole ?','adultes qui bégaient ou bredouillent','Lecture à son rythme','Lecture avec pulsation','Pauses choisies à l’avance','Aisance dans une tâche orale','L’aisance appartient à la personne. Un décompte de pauses ne la remplace pas.',-2,4],
['Un contexte démasque-t-il un faux ami ?','locuteurs de langues romanes','Mots entendus seuls','Mots en contexte','Indices de parenté lexicale','Identification du sens','Vérifie si les phrases donnent directement la réponse. Distingue le rôle du contexte de celui de la ressemblance.',8,1],
['Mieux prononcer aide-t-il à mieux comprendre ?','apprenants d’anglais','Répétition sans correction','Retour IA sur les voyelles','Retour IA sur l’intonation','Compréhension de phrases','Pour distinguer le rôle de l’IA de celui de la correction, il faudrait aussi un retour humain comparable.',6,3],
['Imiter sa voix aide-t-il à reproduire une mélodie ?','étudiants hispanophones','Imitation d’une voix modèle','Imitation de sa voix synthétique','Imitation simultanée du modèle','Précision de l’intonation','La ressemblance à un modèle et la compréhension par un auditeur sont deux critères distincts.',4,0],
['Quand une correction devient-elle utile ?','apprenants dialoguant avec une IA','Dialogue sans correction','Reformulation immédiate','Retour en fin de dialogue','Réemploi correct des formes','Distingue répétition immédiate et réemploi autonome. Varie la situation au second test.',5,7],
['Un exemple change-t-il la façon de noter un dialogue ?','évaluateurs de conversations','Lecture de la grille seule','Exemples annotés par une IA','Exemples annotés par des pairs','Accord avec une référence','L’accord avec une référence peut reproduire ses biais. Ventile aussi les écarts selon les langues premières.',0,4],
['Comment rendre une consigne plus accessible ?','adultes sourds ou malentendants','Consigne écrite accessible','Texte et repères visuels','Présentation multimodale au choix','Réussite des consignes','Une moyenne peut masquer des besoins très différents. Prévois aussi un retour des personnes concernées.',4,7],
['Préparer un tour de parole change-t-il la participation ?','étudiants plurilingues','Discussion spontanée','Préparation en binôme','Alternance des langues encouragée','Participation aux échanges','Le nombre de tours et le sentiment d’avoir pu participer peuvent évoluer différemment.',4,2],
['Comment faire entendre davantage de voix en classe ?','élèves de classes plurilingues','Échange collectif','Temps de réflexion individuel','Discussion en petits groupes','Diversité des contributions','Si toute une classe reçoit la même consigne, les observations ne sont plus indépendantes. Le jeu simplifie ce point.',0,6],
['Une pause améliore-t-elle la transmission ?','étudiants en consultation simulée','Prise de notes libre','Pause de reformulation','Grille de notes partagée','Informations correctement transmises','Le score de transmission ne capture pas tous les regards et gestes de coordination.',5,3],
['Un échauffement change-t-il la parole ?','apprenants de langue seconde','Préparation silencieuse','Échauffement corporel et vocal','Exercices de respiration','Aisance à l’oral','Une tâche brève ne permet pas de déduire les effets d’une formation sur deux semestres.',6,0]
].map(([q,pop,a,b,c,y,tip,e,f],i)=>({id:i+1,q,pop,a,b,c,y,tip,e,f}));
const fxSizes=[12,30,60,120],fxDefaults=()=>({size:1,pop:0,allocation:0,a:0,b:0,measure:0,time:0,h:0});
function fxFields(n){
 const d=fxCases[n-1];
 return {
 pop:['Population','Niveaux variés','Début de parcours','Niveau avancé'],
 size:['Effectif total',...fxSizes.map(x=>x+' personnes · '+x/2+' par groupe')],
 a:['A · Témoin',d.a,'Sans activité entre les tests'],
 b:['B · Variante',d.b,d.c],
 allocation:['Répartition','Tirage au sort','Meilleurs prétests en B'],
 measure:['Instrument','Épreuve sur des items inédits','Épreuve sur les mêmes items','Autoévaluation'],
 time:['Second test','Juste après','Quatre semaines après'],
 h:['Mon hypothèse','B devant A de plus de 2 pts','A devant B de plus de 2 pts','Gains proches (écart ≤ 2 pts)']
 }
}
const fxValid=(n,c)=>Number.isInteger(n)&&n>=1&&n<=15&&c&&Object.entries(fxFields(n)).every(([k,f])=>Number.isInteger(c[k])&&c[k]>=0&&c[k]<f.length-1);
const fxText=(n,c,k)=>fxFields(n)[k][c[k]+1];
const fxNum=x=>x.toFixed(2).replace('.',','),fxSigned=x=>(x>=.005?'+':'')+fxNum(Math.abs(x)<.005?0:x);
const fxMean=(rows,k)=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
// Un tirage déterministe par essai permet de reproduire les valeurs dans le carnet.
function fxSample(n,c,seed){
 let z=seed;
 const rand=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296};
 const noise=()=>Math.sqrt(2)*(rand()+rand()+rand()+rand()+rand()+rand()-3);
 const bound=x=>Math.round(Math.max(0,Math.min(100,x)));
 const d=fxCases[n-1],size=fxSizes[c.size],effect=c.b?d.f:d.e;
 const study=Array.from({length:size},(_,i)=>{
 const level=[51,34,81][c.pop]+noise()*[16,9,10][c.pop];
 return {id:i+1,level,pre:bound(level+noise()*6),change:noise()*7,postError:noise(),order:rand()}
 });
 study.sort((a,b)=>c.allocation?a.pre-b.pre:a.order-b.order);
 return study.map((r,i)=>{
 const b=i>=size/2;
 const training=(b?4+effect:c.a?0:4)*(c.time ? 0.55 : 1);
 const bias=c.measure===1?(c.time?3:8):c.measure===2&&b?5:0;
 const post=bound(r.level+training+bias+r.change+r.postError*(c.measure===2?11:6));
 return {id:r.id,group:b?'B':'A',pre:r.pre,post,gain:post-r.pre}
 })
}
function fxAnalysis(r,trim=false){
 const rows=fxSample(r.n,r.c,r.seed),a=rows.filter(v=>v.group==='A'),b=rows.filter(v=>v.group==='B');
 const cut=trim?b.slice().sort((x,y)=>x.gain-y.gain||x.id-y.id).slice(0,Math.floor(b.length/3)):[];
 const kept=b.filter(v=>!cut.includes(v)),sets=[a,kept],means=sets.map(s=>({pre:fxMean(s,'pre'),post:fxMean(s,'post'),gain:fxMean(s,'gain')}));
 const diff=means[1].gain-means[0].gain;
 const direction=Math.abs(diff)<=2+1e-8?2:diff>0?0:1;
 return {rows,cut,sets,means,diff,direction}
}
const fxObservations=['Le gain moyen est plus grand en B de plus de 2 points.','Le gain moyen est plus grand en A de plus de 2 points.','Les gains moyens diffèrent de 2 points au plus.'];
function fxNote(r,s){
 const c=r.c,d=fxCases[r.n-1],tips=[];
 if(c.allocation)tips.push('Le groupe B réunit les meilleurs prétests. Il a moins de marge et les scores extrêmes peuvent se rapprocher de la moyenne au test suivant. Recommence avec un tirage au sort.');
 if(c.measure===1)tips.push('Les mêmes items reviennent. La familiarité peut améliorer les deux scores sans transfert à une nouvelle tâche.');
 if(c.measure===2)tips.push('Tu mesures une perception. Dans cette simulation, les attentes favorisent B de 5 points au second test.');
 if(c.a)tips.push('Le groupe A attend. L’écart peut venir du simple fait de pratiquer. Essaie un témoin actif.');
 if(c.size===0)tips.push('Avec six personnes par groupe, quelques trajectoires pèsent lourd. Refais un tirage puis essaie un plus grand effectif.');
 if(c.pop===2||s.rows.some(x=>x.post===100))tips.push('Le plafond de 100 peut masquer des progrès chez les personnes déjà très bien notées.');
 if(!tips.length)tips.push('Un autre tirage peut donner un autre écart. Relance le protocole à l’identique et compare les deux essais.');
 tips.push(d.tip);
 return tips
}

// Illustration originale de la paillasse. Les dessins suivent les réglages et la lecture du graphique.
function fxScene(n,run=false){
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','width="61" height="86"');
 return `<button type="button" class="fxScene" data-act="fxCat" aria-label="Lire l’avis du chat du laboratoire" title="Le chat voudrait prendre la parole">
 <svg viewBox="0 0 640 315" aria-hidden="true">
 <defs>
 <linearGradient id="fxSky" x2="0" y2="1"><stop stop-color="#72c1df"/><stop offset="1" stop-color="#fff5c3"/></linearGradient>
 <linearGradient id="fxWall" x2=".8" y2=".5"><stop stop-color="#144770"/><stop offset="1" stop-color="#286475"/></linearGradient>
 <linearGradient id="fxFur" x2="0" y2="1"><stop stop-color="#345370"/><stop offset="1" stop-color="#11263d"/></linearGradient>
 <linearGradient id="fxGlass" x2=".1" y2="1"><stop stop-color="#c1fcff" stop-opacity=".5"/><stop offset=".45" stop-color="#2999b3" stop-opacity=".18"/><stop offset="1" stop-color="#79e3fc" stop-opacity=".4"/></linearGradient>
 <linearGradient id="fxTop" x2="0" y2="1"><stop stop-color="#eed4a1"/><stop offset="1" stop-color="#dfa36a"/></linearGradient>
 <pattern id="fxGrid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0H0V17" stroke="#90d5d4" opacity=".22" fill="none"/></pattern>
 </defs>
 <path fill="url(#fxWall)" d="M0 0h640v315H0z"/>
 <path fill="url(#fxGrid)" d="M0 0h640v265H0z"/>
 <rect x="17" y="12" width="310" height="194" rx="9" fill="#133656" stroke="#447c91" stroke-width="2"/>
 <rect x="26" y="21" width="292" height="174" rx="5" fill="url(#fxSky)"/>
 <circle cx="87" cy="73" r="32" fill="#fff5ba"/><path d="M26 88Q46 76 67 86Q92 61 118 90H26M186 43Q200 27 215 36Q223 22 241 43" fill="#fff9eb"/>
 <path d="M26 163L88 104 124 146 179 78 222 129 253 95 318 155V195H26" fill="#689aba"/>
 <path d="M63 128L88 104 112 133 89 122 83 129 80 119M144 121L179 78 208 114 185 102 177 112 173 98M232 118L253 95 271 112 252 107" fill="#f3fbff"/>
 <path d="M26 162Q91 126 191 164T318 134V195H26" fill="#338089"/>
 <path d="M26 176Q126 148 221 178L318 145V195H26" fill="#285f70"/>
 ${rep(20,i=>`<path d="M${26+i*14} 195v-${8+i*31%19}h13V195" fill="${i%2?'#30716f':'#478f83'}"/>`)}
 <g transform="translate(125 30)"><g class="fxAir">${balloon}</g></g>
 <path d="M26 195L125 21H154L58 195M73 195L171 21H184L87 195" fill="#fff" opacity=".1"/>
 <path d="M208 18v179M24 148h299" stroke="#e8e8d2" stroke-width="6"/><path d="M11 202H333" stroke="#ebcf96" stroke-width="10"/>
 <g transform="translate(478 21)"><rect width="143" height="112" rx="8" fill="#0f304c" stroke="#7296a5" stroke-width="3"/><g fill="#b9edef" font-size="12" font-weight="800" letter-spacing="2"><text x="14" y="22">DC${n} · A/B</text></g><circle cx="124" cy="18" r="4" fill="#75e8ab"/>
 <path d="M15 38H128M15 57H128M15 76H128M15 95H128" stroke="#305570"/>
 <path d="M15 68H39l8 -13 8 30 9 -49 12 41 6 -17 9 8h34" fill="none" stroke="#68e0ce" stroke-width="3" class="fxPulse"/>
 <path d="M15 88h28m6 0h23" stroke="#f59d63" stroke-width="3"/></g>
 <g transform="translate(42 188)"><path d="M-9-56Q-45-84-30-8L2 17 20 4Q-4-4-13-34Z" fill="#385a6f" stroke="#e0eef2" stroke-width="10" transform="translate(60 45)"/><g transform="rotate(32 52 0)"><rect x="47" y="-62" width="13" height="24" rx="3" fill="#20354b"/><rect x="39" y="-44" width="30" height="56" rx="4" fill="#e4edef"/><path d="M39 -32h30v10H39" fill="#3195a4"/><path d="M48 12v13h11V12" fill="#142e45"/></g><path d="M22 30h53" stroke="#17334b" stroke-width="8"/><circle cx="73" cy="1" r="13" fill="#214358" stroke="#9bbdcb" stroke-width="4"/><circle cx="73" cy="1" r="5" fill="#f7ad59"/><rect x="14" y="63" width="96" height="13" rx="5" fill="#c6dce1"/></g>
 <g transform="translate(314 5)">
 <path d="M60 228C155 176 104 112 141 140S176 255 74 258" stroke="#142c42" stroke-width="22" fill="none" stroke-linecap="round"/>
 <path fill="#f7faf6" stroke="#c1d9df" stroke-width="4" d="M-58 156Q-111 168-136 255H122Q115 177 57 155Z"/>
 <path d="M-40 154L-81 185 -50 192 -65 201 -11 251M42 154L78 182 50 193 64 203 13 250" fill="#e2eceb" stroke="#adc6cd" stroke-width="3"/>
 <path d="M-48 155L0 223 44 156" fill="#0d807e"/>
 <path d="M-31 172L-29 195 0 183 30 195 29 172 0 180" fill="#ee7643"/><circle cy="182" r="7" fill="#ffc76d"/>
 <path d="M57 212v-15m11 15v-22" stroke="#d86539" stroke-width="6"/><path d="M44 210h39v26L63 246 44 236Z" stroke="#b4d2da" fill="#fff" stroke-width="3"/>
 <g class="fxHead">
 <path d="M-94 100Q-94 55-86 12Q-83 3-72 10L-35 42Q-3 32 35 42L76 9Q85 2 89 14Q96 51 94 104C96 188-100 195-94 100" fill="url(#fxFur)" stroke="#0f2a40" stroke-width="4"/>
 <path d="M-79 62L-77 24 -49 49M53 49L79 24 83 61" fill="#ed9674"/>
 <path d="M-18 44Q-16 35-27 26Q-11 24-3 36Q0 21 17 18L11 41" fill="#304e6a"/>
 <path d="M-85 83Q-69 64-47 73M42 73Q76 59 87 85" fill="none" stroke="#55738a" stroke-width="5"/>
 <g class="fxEyes">${[-42,42].map(x=>`<ellipse cx="${x}" cy="98" rx="20" ry="24" fill="#ffcf54"/><ellipse cx="${x+4}" cy="99" rx="9" ry="20" fill="#13243a"/><circle cx="${x+9}" cy="88" r="5" fill="#fff"/>`).join('')}</g>
 <path d="M-103 91H103" stroke="#ec8d42" stroke-width="13" stroke-dasharray="14 177 15"/>
 <path d="M-87 78Q-87 63-71 63H71Q87 63 87 79L80 108Q77 129 58 129H33Q17 129 9 106Q0 89-10 106Q-17 129-33 129H-59Q-79 129-81 106Z" fill="url(#fxGlass)" stroke="#6ed9e7" stroke-width="7"/>
 <path d="M-74 98L-60 72M-57 92L-46 72M20 97L34 72M38 85L46 72" stroke="#fff" stroke-width="5" opacity=".76"/>
 <path d="M-10 130Q0 126 10 130L0 139Z" fill="#ffae91"/><path d="M-15 141Q-9 150 0 138Q9 150 15 141" stroke="#fff3db" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 <path d="M-68 131L-116 124M-62 137L-108 148M67 131L118 122M64 138L108 148" stroke="#fff8d8" stroke-width="2.4" stroke-linecap="round"/>
 </g></g>
 <path d="M0 256H640v59H0" fill="url(#fxTop)"/><path d="M0 302H640v13H0" fill="#ae7041"/>
 <g transform="translate(313 254)"><path d="M-87 0H83L132 39H-119Z" fill="#50697a"/><path d="M-79 2H75L115 35H-105Z" fill="#fff7db"/><path d="M-28 11H57M-34 18H42M-40 25H60" stroke="#91b8bd" stroke-width="3"/><ellipse cx="-86" cy="0" rx="32" ry="19" fill="#1c374f"/><ellipse cx="92" cy="1" rx="29" ry="18" fill="#1c374f"/><path d="M-96 15v-8m18 9V8m163 8V8m17 8V8" stroke="#41607b" stroke-width="3"/><path d="M-89 34l39-15 6 3-42 17z" fill="#ef8345"/></g>
 <g transform="translate(511 160)"><path d="M-13 42h114V119H-13Z" stroke="#875534" stroke-width="9" fill="none"/>
 ${['#ff945d','#4acbbc','#fed573'].map((col,i)=>`<g transform="translate(${5+i*35} 0)"><rect width="23" height="110" rx="12" fill="#c4eeee" opacity=".7"/><rect x="3" y="${37+i*11}" width="17" height="${70-i*11}" rx="7" fill="${col}"/><path stroke="#efffff" d="M-3 0H26" stroke-width="6" stroke-linecap="round"/><path d="M6 9v74" stroke="#fff" stroke-width="3" opacity=".6"/></g>`).join('')}<path d="M-18 66H109M-18 119H109" stroke="#b67347" stroke-width="12"/></g>
 <g transform="translate(117 199)"><path d="M-16 0V25L-50 75Q-54 88-38 89H39Q54 87 48 73L15 25V0" fill="#c9f8f6" fill-opacity=".72" stroke="#eafffb" stroke-width="4"/><path d="M-50 76L-30 52Q-11 43 2 50T29 52L46 76Q51 86 37 86H-39Q-50 87-50 76" fill="${run?'#ef7341':'#0eac9d'}"/><path d="M-21 0H20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
 ${rep(6,i=>`<circle class="fxBubble" style="animation-delay:-${i*.43}s" cx="${-11+i*17%22}" cy="${64+i*9%14}" r="${i%4+2}" fill="#f1fffc" opacity=".72"/>`)}
 <path stroke="#fff" stroke-width="4" d="M-10 13v13l-21 35" fill="none" opacity=".7"/></g>
 </svg></button>`
}

paths.fxIcon='M8 3h8M10 3v7L3 20q0 1 1 1h16q1 0 1-1L14 10V3M7 15h10m-5 3h.1M16 7h3m-1 4h3';
const fxKey='hodace.fabrique.v1',fxPages=['Protocole','Résultats','Interprétation','Mes essais'];
const fxBtn=(a,t,id=0,c='outline',x='')=>b('fx'+a,t,c,tagAttr(id)+' '+x),fxLink=n=>fxBtn('From',icon('fxIcon')+' Créer une expérience',n);
const fxClean=c=>Object.fromEntries(Object.keys(fxDefaults()).map(k=>[k,c[k]]));
let fxDC=7,fxPage=0,fxStamp=0,fxOK=true,fxTrim=false,fxSays=0,fxArchive=[],fxDraft={},fxMissing=false;
function fxLoad(){
 let data;
 try{data=JSON.parse(localStorage.getItem(fxKey))}catch{fxOK=false;return}
 fxDraft={};fxArchive=[];fxOK=true;

 for(const {id} of fxCases)if(fxValid(id,data?.draft?.[id]))fxDraft[id]=fxClean(data.draft[id]);
 if(Array.isArray(data?.runs))fxArchive=data.runs.filter(r=>fxValid(r?.n,r?.c)&&Number.isSafeInteger(r.seed)&&r.seed>0&&Number.isSafeInteger(r.stamp)&&r.stamp>0).slice(0,20).map(r=>({n:r.n,c:fxClean(r.c),stamp:r.stamp,seed:r.seed,vote:[0,1,2].includes(r.vote)?r.vote:-1}))
}
fxLoad();
window.addEventListener('storage',e=>{
 if(e.key!==fxKey&&e.key!==null)return;
 fxLoad();
 if(atlas==='factory'&&!modal.open){
  fxRestore(fxDC,fxPage,fxStamp);fxRender()
 }
});
function fxSave(){
 try{
 const raw=JSON.stringify({draft:fxDraft,runs:fxArchive});
 localStorage.setItem(fxKey,raw);fxOK=localStorage.getItem(fxKey)===raw
 }catch{fxOK=false}
 if($('#fxWarn'))$('#fxWarn').hidden=fxOK
}
const fxGet=n=>fxDraft[n]||(fxDraft[n]=fxDefaults());
const fxRun=()=>fxArchive.find(r=>r.stamp===fxStamp&&r.n===fxDC);
const fxHash=()=>fxPage===3?'#fabrique-carnet':'#fabrique-DC'+fxDC;
function fxRestore(n=7,page=0,stamp=0){
 fxDC=Number.isInteger(n)&&docs[n-1]?n:7;fxStamp=stamp;fxTrim=false;
 fxMissing=(page===1||page===2)&&!fxRun();
 fxPage=fxMissing?0:page;
 if(!fxPage)fxStamp=0
}
function fxRoute(){
 const m=location.hash.match(/^#fabrique(?:-(carnet|DC(?:[1-9]|1[0-5])))?$/i);
 if(!m)return false;
 fxRestore(m[1]?+m[1].slice(2):7,m[1]?.toLowerCase()==='carnet'?3:0);
 setAtlas('factory');return true
}
function fxGo(n,page=0,stamp=0){
 rememberHere();if(labTicker)labStop();
 fxRestore(n,page,stamp);setAtlas('factory');finishWalk();$('#fxTitle')?.focus({preventScroll:true})
}
const fxMatch=(n,c)=>fxArchive.find(t=>t.n===n&&t.c.pop===c.pop&&t.c.size===c.size);
function fxRepeatBtn(n,c){
 const last=fxMatch(n,c);
 return last?fxBtn('Same','Même échantillon',last.stamp,'outline','title="Reprendre les personnes du dernier essai de même population et de même effectif"'):''
}
function fxLaunch(c,base=null){
 const stamp=Math.max(Date.now(),(fxArchive[0]?.stamp||0)+1);
 const r={stamp,n:fxDC,c:fxClean(c),seed:base?base.seed:1+Math.floor(Math.random()*4294967294),vote:-1};
 fxArchive.unshift(r);fxArchive.length=Math.min(20,fxArchive.length);fxSave();fxGo(fxDC,1,stamp)
}
function fxNav(r){
 return `<nav class="fxTabs" aria-label="Étapes de la simulation">${fxPages.slice(0,3).map((t,i)=>fxBtn('Tab','<span>'+(i+1)+'</span>'+t,i,'',i===fxPage?'aria-current="step"':i&&!r?'disabled':'')).join('')}</nav>`
}
const fxField=(k,c)=>{const [label,...choices]=fxFields(fxDC)[k];return `<label class="fxField">${label}<select data-fx="${k}">${options(choices.map((t,i)=>[i,t]),c[k])}</select></label>`};
function fxSummary(n,c){
 const d=fxCases[n-1];
 const text=k=>fxText(n,c,k);
 return `<div class="fxCompare"><div><b>A</b><span>${text('a')}</span></div><div><b>B</b><span>${text('b')}</span></div></div>
 <p>${fxSizes[c.size]} ${d.pop} · ${text('pop')} · ${text('allocation')}<br>${d.y} sur 100 · ${text('measure')} · ${text('time')}</p>`
}
function fxSetup(d){
 const c=fxGet(d.id);
 return `<div class="fxGrid">
 <section class="fxCard fxIntro">${fxScene(d.id)}
 <div class="fxPad"><div class="trKicker">DC${d.id} · ${docs[d.id-1].city} · Étude fictive</div>
 <h2>${d.q}</h2><p>Tu recrutes des ${d.pop}. Compare la progression des deux groupes entre le premier et le second test.</p>
 <div class="fxSpeech" role="status" id="fxTalk">Pour le groupe témoin, j’ai pris des gens qui avaient tout vu.</div>
 <div class="vtRow">${b('detail','Fiche DC'+d.id,'outline',tagAttr(d.id))+labBtn('Open',icon('lab')+' Labo virtuel',d.id)}</div></div></section>
 <section class="fxCard fxPad fxSetup"><div class="fxLine"><h2>Mon protocole</h2>${fxBtn('Default','Réglages initiaux',0,'fxText')}</div>
 <div class="fxForm">${['pop','size','a','b','allocation','time','measure','h'].map(k=>fxField(k,c)).join('')}</div>
 <div class="fxRead" aria-live="polite" id="fxPreview">${fxPreview(d,c)}</div>
 <div class="vtRow">${fxBtn('Launch',icon('fxIcon')+' Lancer la simulation',0,'solid')+'<span id="fxRepeat">'+fxRepeatBtn(d.id,c)+'</span>'+fxBtn('Random','Surprends-moi !')}</div></section></div>`
}
function fxPreview(d,c){
 return `<strong>${d.y} · score sur 100</strong><p>${c.measure===2?'Chaque personne estime son propre score.':'Le même barème fictif est appliqué aux deux groupes.'} ${c.allocation?'Attention, la répartition crée des groupes de niveaux différents.':'À deux points d’écart ou moins, le jeu considère les gains comme proches.'}</p>`
}
function fxPlot(r,s){
 const extent=Math.max(20,Math.ceil(Math.max(...s.rows.map(v=>Math.abs(v.gain)))/20)*20);
 const x=g=>270+g*245/extent;
 const ticks=[-extent,-extent/2,0,extent/2,extent];
 const rows=s.rows.slice().sort((a,b)=>a.id-b.id);
 return `<div class="fxChart"><div class="trKicker">Gains individuels · après − avant</div>
 <svg viewBox="0 0 540 170" role="img" aria-label="Répartition des gains de moins ${extent} à plus ${extent}. Valeurs disponibles dans le tableau.">
 ${ticks.map(t=>`<path d="M${x(t)} 12v124" stroke="${t?'#d1e0e6':'#667e8d'}" stroke-dasharray="${t?'3 3':'0'}"/><text x="${x(t)}" y="158" font-size="16" fill="#47627b" text-anchor="middle">${t>0?'+':''}${t}</text>`).join('')}
 ${[0,1].map(j=>{
 const y=40+66*j,col=j?'#bf5426':'#087b70',mean=x(s.means[j].gain);
 return `<text x="5" y="${y+5}" fill="${col}" font-weight="800" font-size="17">${j?'B':'A'}</text><path d="M24 ${y}h492" stroke="#d7e4ea"/>
 ${s.rows.filter(v=>v.group===(j?'B':'A')).sort((a,b)=>a.gain-b.gain).map((v,i)=>{
 const px=x(v.gain),py=y+(i*19%41)-20;
 return s.cut.includes(v)?`<path d="M${px-4} ${py-4}l8 8m-8 0l8-8" stroke="#667788" stroke-width="2"/>`:`<circle class="fxPoint" cx="${px}" cy="${py}" r="4.3" fill="${col}" fill-opacity=".72"><title>${v.group} · nº ${v.id} · ${fxSigned(v.gain)} pts</title></circle>`
 }).join('')}<path d="M${mean} ${y-29}v58" stroke="#183451" stroke-width="3"/><path d="M${mean} ${y-22}l-6-9h12z" fill="#183451"/>`
 }).join('')}</svg>
 <small>Un point par personne. Le trait bleu foncé marque la moyenne du groupe.${s.cut.length?' Les croix grises montrent les personnes écartées.':''}</small></div>
 <details class="fxData"><summary>Voir les ${rows.length} lignes du tirage</summary>
 <div tabindex="0" role="region" aria-label="Scores simulés"><table><thead><tr><th>Nº</th><th>Groupe</th><th>Avant</th><th>Après</th><th>Gain</th></tr></thead><tbody>
 ${rows.map(v=>`<tr class="${s.cut.includes(v)?'fxCut':''}"><td>${v.id}</td><td>${v.group}${s.cut.includes(v)?' · écarté':''}</td><td>${v.pre}</td><td>${v.post}</td><td>${v.gain}</td></tr>`).join('')}</tbody></table></div></details>`
}
function fxTable(s){
 return `<table class="fxTable"><thead><tr><th>Groupe</th><th>Avant</th><th>Après</th><th>Gain</th></tr></thead>
 <tbody>${s.means.map((m,i)=>`<tr><th><strong>${i?'B':'A'}</strong> · ${s.sets[i].length}</th><td>${fxNum(m.pre)}</td><td>${fxNum(m.post)}</td><td><strong>${fxSigned(m.gain)}</strong></td></tr>`).join('')}</tbody></table>`
}
function fxResults(r){
 const s=fxAnalysis(r,fxTrim),full=fxTrim?fxAnalysis(r):s;
 const prior=fxArchive.find(a=>a.stamp<r.stamp&&a.n===r.n&&a.seed===r.seed);
 const changes=prior?Object.keys(fxFields(r.n)).filter(k=>prior.c[k]!==r.c[k]).map(k=>fxFields(r.n)[k][0]+' · '+fxText(r.n,prior.c,k)+' → '+fxText(r.n,r.c,k)):[];
 return `<div class="fxGrid"><section class="fxCard fxPad">
 <div class="trKicker">${fxTrim?'Tri biaisé · démonstration':'Échantillon complet'} · DC${r.n}</div>
 <div class="fxLine"><h2>Écart des gains</h2><strong class="fxScore">${fxSigned(s.diff)} pts</strong></div>
 <p>Gain moyen de B moins celui de A. Calcul sur les scores non arrondis.</p>
 ${fxTable(s)}${prior&&!fxTrim?`<div class="fxRead"><strong>Même échantillon · écart précédent ${fxSigned(fxAnalysis(prior).diff)} pts</strong><p>${changes.join('<br>')||'Réglages identiques, mêmes résultats.'}</p></div>`:''}${fxPlot(r,s)}
 <div class="vtRow">${fxBtn('CSV','Exporter le CSV')+fxBtn('Again','Nouveau tirage')}</div>
 </section><section class="fxCard fxMini">${fxScene(r.n,true)}<div class="fxPad">
 <div class="fxSpeech" role="status" id="fxTalk">${fxTrim?'J’ai retiré les '+s.cut.length+' plus faibles gains de B. Magnifique, hein ? Le comité scientifique arrive. Cache les ciseaux !':'Professeur, je peux faire monter la moyenne de B sans améliorer le moindre score. On essaie ?'}</div>
 ${fxBtn('Trim',fxTrim?'Rétablir tout le monde':'La combine du chat',0,'outline','aria-pressed="'+fxTrim+'"')}
 ${fxTrim?`<div class="fxBias"><strong>Tri après observation · résultat biaisé</strong><p>La différence passe de ${fxSigned(full.diff)} à ${fxSigned(s.diff)} points. Le chat a retiré un tiers de B en fonction du résultat. Les données originales restent intactes.</p></div>`:''}
 ${fxSummary(r.n,r.c)}
 <div class="vtRow">${fxBtn('Tab','Interpréter le tirage complet '+icon('east'),2,'solid')+fxBtn('Edit','Modifier le protocole',r.stamp)}</div></div></section></div>`
}
function fxDebrief(r){
 const s=fxAnalysis(r),d=fxCases[r.n-1],v=r.vote,ok=v===s.direction;
 const order=[0,1,2].map(x=>(x+r.seed%3)%3);
 const old=fxArchive.find(a=>a.stamp<r.stamp&&a.seed!==r.seed&&a.n===r.n&&JSON.stringify(a.c)===JSON.stringify(r.c));
 return `<div class="fxGrid"><section class="fxCard fxPad">
 <div class="trKicker">DC${r.n} · Données complètes</div><h2>${d.q}</h2>
 ${fxSummary(r.n,r.c)}${fxTable(s)}
 <p>Ton hypothèse <strong>« ${fxText(r.n,r.c,'h')} »</strong>. Quel constat peux-tu faire sur ce tirage avec une marge de 2 points ?</p>
 ${order.map(i=>fxBtn('Vote',fxObservations[i],i,'fxVote',`aria-pressed="${v===i}"`)).join('')}
 <div id="fxVerdict" role="status">${v>=0?`<div class="fxRead"><strong>${ok?'Bien lu !':'Regarde à nouveau les gains.'} B − A vaut ${fxSigned(s.diff)} pts.</strong><p>${fxObservations[s.direction]} Ce résultat ${s.direction===r.c.h?'va dans le sens de':'ne rejoint pas'} ton hypothèse. La marge de 2 points est une règle du jeu, sans test de significativité ni preuve d’équivalence.</p></div>`:''}</div>
 <div class="vtRow">${fxBtn('Again','Refaire un tirage',0,'solid')+fxBtn('Edit','Modifier le protocole',r.stamp)}</div></section>
 <section class="fxCard fxPad"><div class="trKicker">Retour de paillasse</div><h2>Que vérifier ensuite ?</h2>
 ${old?`<div class="fxRead">Avec les mêmes réglages, ton tirage précédent donnait <b>${fxSigned(fxAnalysis(old).diff)} pts</b>. Cette fois, <b>${fxSigned(s.diff)} pts</b>.</div>`:''}
 ${fxNote(r,s).map(t=>'<p class="fxTip">'+t+'</p>').join('')}
 <details class="fxData"><summary>Ouvrir le capot de la simulation</summary>
 <p>Les scores sont inventés. Le modèle donne à A ${r.c.a?0:4} points de pratique et à B ${4+(r.c.b?d.f:d.e)} points avant bruit et plafonnement. Ces paramètres pédagogiques ne proviennent d’aucune étude.</p>
 <p>À quatre semaines, il reste 55 % du gain programmé. Revoir les mêmes items ajoute 8 points aux deux groupes, 3 à distance. En autoévaluation, B reçoit 5 points supplémentaires. Les erreurs aléatoires, l’arrondi et les bornes de 0 à 100 modifient ensuite les moyennes.</p></details>
 <div class="vtRow">${kgBtn('From',icon('kgTree')+' Mon arbre',r.n)+iqBtn('From',icon('iqGlass')+' Enquêter',r.n)+b('detail','Fiche DC'+r.n,'outline',tagAttr(r.n))}</div></section></div>`
}
function fxShelf(){
 return `<section class="fxCard fxPad"><div class="fxLine"><h2>Mes essais · ${fxArchive.length} / 20</h2>${fxArchive.length?fxBtn('Clear','Effacer mes essais'):''}</div>
 <p>Les vingt dernières simulations restent dans ce navigateur, de la plus récente à la plus ancienne. L’écart compare les gains de B et de A sur le tirage complet.</p>
 ${fxArchive.map(r=>`<article class="fxRecord"><div><div class="trKicker">DC${r.n} · ${new Date(r.stamp).toLocaleString('fr-FR')}</div><h3>${fxCases[r.n-1].q}</h3>
 ${fxSummary(r.n,r.c)}</div><div><strong class="fxScore">${fxSigned(fxAnalysis(r).diff)} pts</strong><div class="vtRow">${fxBtn('Open','Résultats',r.stamp,'solid')+fxBtn('Edit','Reprendre',r.stamp)}</div></div></article>`).join('')}
 ${fxBtn('From','Retour à la paillasse',fxDC)}</section>`
}
function fxReport(r){
 const s=fxAnalysis(r),d=fxCases[r.n-1];
 return ['HODACE · La fabrique d’expériences · '+version,'DC'+r.n+' · '+d.q,'Simulation pédagogique fictive · tirage complet nº '+r.seed,'Public · '+d.pop,...Object.entries(fxFields(r.n)).map(([k,f])=>f[0]+' — '+f[1+r.c[k]]),'Mesure · '+d.y+' / 100',...s.means.map((m,i)=>(i?'B':'A')+' · '+fxNum(m.pre)+' → '+fxNum(m.post)+' · gain '+fxSigned(m.gain)),'Écart des gains B − A · '+fxSigned(s.diff)+' pts','Ma lecture · '+(fxObservations[r.vote]||'non renseignée'),'Constat descriptif · '+fxObservations[s.direction],...fxNote(r,s)].join('\n')
}
function fxRender(){
 const r=fxRun(),d=fxCases[fxDC-1];
 host.className='fxHost';
 host.innerHTML=`<div class="vtWrap fxWrap"><div class="vtHead"><div><div class="trKicker">S’orienter · Simulations pédagogiques</div><h1 tabindex="-1" id="fxTitle">La fabrique d’expériences</h1></div>
 <div class="vtRow">${r&&fxPage!==3?fxBtn('Copy',icon('note')+' Copier mon bilan'):''}${fxPage===3?fxBtn('From','Mon protocole',fxDC):fxBtn('Shelf',icon('book')+' Mes essais · '+fxArchive.length)}</div></div>
 <div id="fxMsg" role="status">${fxMissing?'Cet essai ne figure plus dans le carnet. Voici le protocole actuel.':''}</div>
 <p id="fxWarn" role="alert" ${fxOK?'hidden':''}>Stockage local indisponible. Garde une copie du bilan avant de fermer cet onglet.</p>
 <textarea id="fxText" aria-label="Bilan à copier" rows="6" readonly hidden></textarea>
 ${fxPage!==3?`<div class="fxBar"><select aria-label="Thème de la simulation" id="fxDC">${options(docs.map(x=>[x.id,x.code+' · '+x.title]),fxDC)}</select>${fxNav(r)}</div>`:''}
 ${fxPage===0?fxSetup(d):fxPage===1?fxResults(r):fxPage===2?fxDebrief(r):fxShelf()}
 <p class="fxFine">Scénarios imaginés pour l’Atlas. Aucune donnée réelle ni prédiction sur les projets HODACE. Les réglages et les 20 derniers tirages restent dans ce navigateur.</p></div>`;
 if($('#fxDC'))$('#fxDC').onchange=e=>fxGo(+e.target.value);
 for(const el of all('[data-fx]'))el.onchange=()=>{
 const c=fxGet(fxDC);c[el.dataset.fx]=+el.value;fxSave();$('#fxPreview').innerHTML=fxPreview(d,c);$('#fxRepeat').innerHTML=fxRepeatBtn(d.id,c)
 }
}
async function fxAction(a,el){
 const id=+el.dataset.id,r=fxRun(),saved=fxArchive.find(t=>t.stamp===id);
 if(a==='fxHome')return fxGo(fxDC);
 if(a==='fxFrom')return fxGo(id);
 if(a==='fxShelf')return fxGo(fxDC,3);
 if(a==='fxOpen'&&saved)return fxGo(saved.n,1,id);
 if(a==='fxEdit'&&saved){fxDraft[saved.n]=fxClean(saved.c);fxSave();return fxGo(saved.n)}
 if(a==='fxTab'&&id!==fxPage){if(!id&&r){fxDraft[r.n]=fxClean(r.c);fxSave()}return fxGo(fxDC,id,fxStamp)}
 if(a==='fxRandom')return fxGo(1+(fxDC+Math.floor(Math.random()*14))%15);
 if(a==='fxDefault'){fxDraft[fxDC]=fxDefaults();fxSave();fxRender();$('[data-act=fxDefault]').focus({preventScroll:true})}
 if(a==='fxLaunch')return fxLaunch(fxGet(fxDC));
 if(a==='fxSame'&&saved&&saved===fxMatch(fxDC,fxGet(fxDC)))return fxLaunch(fxGet(fxDC),saved);
 if(a==='fxAgain'&&r)return fxLaunch(r.c);
 if(a==='fxCat'){
 const lines=['J’ai confié la relecture à l’IA. Elle a mis « très intéressant » partout. On dirait mon directeur de thèse.','Si je m’assois sur le clavier, c’est encore un tirage au sort ?','Les lunettes, c’est pour les projections. Surtout celles de 2030.','J’ai vérifié la jointure. Aucun participant n’a été compté deux fois. Sauf moi, je suis aussi l’assistant.'];
 $('#fxTalk').textContent=lines[fxSays++%lines.length]
 }
 if(a==='fxTrim'){
 fxTrim=!fxTrim;fxRender();$('[data-act=fxTrim]').focus({preventScroll:true});
 if(matchMedia('(max-width:890px)').matches)$('#fxTalk').scrollIntoView({block:'center'})
 }
 if(a==='fxVote'&&r){
 r.vote=id;fxSave();fxRender();$('[data-act=fxVote][data-id="'+id+'"]').focus({preventScroll:true});
 $('#fxVerdict').scrollIntoView({block:'nearest'})
 }
 if(a==='fxClear'&&confirm('Effacer les essais et les réglages des 15 thèmes de la fabrique ? Les autres ateliers seront préservés.')){
 fxArchive=[];fxDraft={};fxSave();fxRender();$('#fxMsg').textContent='Essais et réglages de la fabrique effacés.'
 }
 if(a==='fxCopy'&&r){
 const text=fxReport(r),msg=$('#fxMsg'),out=$('#fxText');out.hidden=true;
 try{await navigator.clipboard.writeText(text);msg.textContent='Bilan complet copié. Tu peux le coller dans notre conversation.'}
 catch{out.value=text;out.hidden=false;out.focus();out.select();msg.textContent='Sélection prête à copier avec Ctrl+C ou ⌘C.'}
 }
 if(a==='fxCSV'&&r){
 const lines=['doctorat;tirage;participant;groupe;avant;apres;gain',...fxAnalysis(r).rows.sort((a,b)=>a.id-b.id).map(v=>[r.n,r.seed,v.id,v.group,v.pre,v.post,v.gain].join(';'))];
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.download='HODACE-simulation-DC'+r.n+'-'+r.seed+'.csv';link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),1200)
 }
}
