// Dans la tête d’un apprenant. Les seuils de cette fiction ne proviennent d’aucun étalonnage.
paths.cxIcon='M12 5C11 1 5 2 5 6Q1 8 3 12Q0 17 6 19Q9 24 12 20Q15 24 18 19Q24 17 21 12Q23 8 19 6C19 2 13 1 12 5V20M5 6Q5 10 9 10M19 6Q19 10 15 10M6 19Q5 14 9 14M18 19Q19 14 15 14';
paths.cxSound='M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14';
const cxNames=['Bruit ambiant','Débit','Familiarité avec l’accent','Vocabulaire connu','Proximité des langues','Fatigue','Anxiété à l’oral'];
const cxLabels=[['Silence','Faible','Modéré','Fort','Brouhaha'],['Très lent','Posé','Courant','Rapide','Très rapide'],['Nulle','Faible','Moyenne','Forte','Très forte'],['Débutant','Limité','Intermédiaire','Étendu','Très étendu'],['Aucune','Faible','Moyenne','Forte','Très forte'],['En forme','Légère','Modérée','Forte','Épuisement'],['Serein','Légère','Modérée','Forte','Intense']];
const cxScenes=[
 ['Sur le quai','Le dernier train vient de changer de voie. Que vas-tu répéter à la personne qui t’accompagne ?',
 'Meet me|at the station|on platform nine|at six|tonight.','Retrouve-moi|à la gare|sur le quai neuf|à six heures|ce soir.','Meet you|at the station|on nine|at six|tonight?',
 [2,3,2,4,2,1,1],[2,3,0,1,4],[1],[2,7,11],'Réduis le bruit. Est-ce que le numéro du quai revient ?','Le train arrive sur la voie… Attends, j’ai le numéro sur le bout de la patte.'],
 ['Au café','Une collègue te confie sa commande. Il faudra la transmettre au comptoir.',
 'Two coffees|without sugar,|a hot chocolate|and a glass|of water, please.','Deux cafés|sans sucre,|un chocolat chaud|et un verre|d’eau, s’il te plaît.','Two coffees,|no sugar,|one hot chocolate|and a glass|of water?',
 [1,2,2,1,0,1,1],[3,0,2,1,4],[0,2],[4,6,13],'Rapproche les mots des langues déjà connues. « Chocolate » et « chocolat » offrent un indice. Et « without » ?','J’ai traduit « two coffees » par « un pour moi, un autre pour moi ».'],
 ['Face au jury','Le jury veut trois précisions sur ton projet. Reformule la consigne avant de répondre.',
 'Explain|your method,|describe|one difficulty|and suggest a solution.','Explique|ta méthode,|décris|une difficulté|et propose une solution.','My task is to explain|my method,|describe|a difficulty|and offer a solution?',
 [0,2,3,4,3,1,4],[0,1,3,2,4],[1,3,4],[5,12,15],'Diminue uniquement l’anxiété. Peut-on avoir tout compris et chercher ses mots ?','Mon jury est composé de trois personnes et d’un concombre. Le concombre m’inquiète.'],
 ['En cabine','Tu interprètes une consigne courte. Il faut garder les détails dans l’ordre le temps de prendre la parole.',
 'Bring|the blue folder|to reception|before lunch|on Friday.','Apporte|le dossier bleu|à l’accueil|avant le déjeuner|vendredi.','Bring|the blue folder|to reception|before lunch|on Friday?',
 [1,3,3,4,3,4,1],[0,2,3,1,4],[2],[1,3,14],'Réduis la fatigue, sans modifier la phrase. Quelle précision reste disponible plus longtemps ?','J’ai rangé vendredi dans le dossier bleu. On est donc toujours jeudi.'],
 ['En visioconférence','Ton partenaire de conversation te propose un autre rendez-vous. Vérifie avec lui ce qui change.',
 'Can we move|our video call|from Monday|to Thursday|at noon?','Peut-on déplacer|notre appel vidéo|de lundi|à jeudi|à midi ?','Move|our video call|from Monday|to Thursday|at noon?',
 [2,3,0,3,2,2,1],[1,0,3,2,4],[1],[8,9,10],'Augmente la familiarité avec l’accent puis ralentis le débit. Quel changement aide à distinguer les jours ?','J’ai coupé ma caméra pour économiser de la mémoire visuelle.']
].map(([title,prompt,en,fr,out,v,order,near,dc,tryIt,joke])=>({title,prompt,en:en.split('|'),fr:fr.split('|'),out:out.split('|'),v,order,near,dc,tryIt,joke}));
const cxStages=['Percevoir','Comprendre','Retenir','Répondre'];
const cxStageInfo=[
 'Le bruit et le débit peuvent masquer des indices. Dans cette scène, la familiarité avec l’accent en préserve certains. Le dessin ne situe aucune fonction dans une région anatomique précise.',
 'Reconnaître les sons ne suffit pas pour retrouver le sens. Le vocabulaire ouvre l’accès aux groupes entendus. Une ressemblance entre langues peut aider sur certains mots et induire en erreur sur d’autres.',
 'Le jeu fait disparaître certains détails lorsque l’écoute a demandé beaucoup d’effort ou que la fatigue augmente. La phrase reste affichée pour que tu puisses repérer ce qui manque.',
 'Le personnage tente de reformuler à voix haute. Sous pression, le jeu laisse certains mots sur le bout de la langue. Une hésitation a de multiples explications possibles.'
];
const cxSources=[
 ['Bruit et effort','Peelle · Listening Effort','https://doi.org/10.1097/AUD.0000000000000494','Une synthèse examine comment les ressources mobilisées par une écoute difficile peuvent manquer pour mémoriser le message.'],
 ['Débit et pauses','The Time Domain Factors Affecting EFL Learners’ Listening Comprehension','https://www.jstage.jst.go.jp/article/arele/27/0/27_97/_article/-char/en','Chez certains apprenants japonais, des pauses plus longues ont aidé. Ralentir l’articulation à lui seul ne garantissait pas un gain. Notre curseur simplifie cette distinction.'],
 ['Accent','Banks et al. · Adaptation to accented speech','https://pubmed.ncbi.nlm.nih.gov/25920852/','Les participants se sont adaptés à un accent expérimental entendu dans le bruit. La familiarité dépend de la personne qui écoute.'],
 ['Lexique','Vocabulary for listening','https://doi.org/10.1016/j.system.2017.10.005','La connaissance du vocabulaire oral était associée aux performances de compréhension en anglais langue seconde.'],
 ['Langues proches','Similarity and L2 word recognition across modalities','https://pmc.ncbi.nlm.nih.gov/articles/PMC8211678/','Une étude chez des bilingues espagnol–anglais montre que les effets de ressemblance dépendent aussi de la modalité. Seuls quelques rapprochements favorables sont joués ici.'],
 ['Fatigue','Effects of total sleep deprivation on procedural placekeeping','https://pubmed.ncbi.nlm.nih.gov/31750712/','Cette expérience de privation totale de sommeil porte sur l’attention et le maintien en mémoire. Elle ne quantifie ni la fatigue ordinaire ni ses effets en langue étrangère.'],
 ['Anxiété','L2 speaking and its external correlates','https://doi.org/10.1075/bpa.13.11jeo','La synthèse étudie les liens entre plusieurs facteurs, dont l’anxiété, et la parole en langue seconde. Une association ne permet pas de prédire une réponse individuelle.']
];
function cxSim(s,v,empty=false){
 const [noise,speed,accent,words,near,tired,stress]=v;
 // Cinq groupes par scène. Le rang de fragilité sert à rendre une modification reproductible.
 const load=Math.max(0,noise*2+speed+(2-accent)-3);
 const hear=s.order.map(k=>k>=Math.floor(load/2));
 const sense=hear.map((ok,i)=>ok&&(s.order[i]<words+1+(s.near.includes(i)?Math.floor(near/2):0)));
 const keep=sense.map((ok,i)=>ok&&!empty&&((i+2)%5)>=Math.floor((tired*2+load)/4));
 const reply=keep.map((ok,i)=>ok&&((i+1)%5)>=Math.max(0,stress-1));
 return [hear,sense,keep,reply]
}

// Décor original de la régie. Les repères désignent les étapes du jeu.
// La patte flotte au-dessus du bouton.
const cxArm=`<svg class="cxArm" viewBox="0 0 850 420" aria-hidden="true"> <g class="cxPaw"><path d="M720 267Q727 303 690 310" fill="none" stroke="#10293d" stroke-width="41"/><ellipse cx="690" cy="310" rx="35" ry="22" fill="#10293d"/><path d="M679 318v11m14-11v11" stroke="#467183" stroke-width="4"/></g></svg>`;
const cxPins=[[334,232,'#8de6ff'],[404,138,'#81f1cc'],[286,102,'#ffd57f'],[204,173,'#ffb299']];
function cxArt(){
 const dark='#10293d',cream='#fff0cd',gold='#ffd063';
 return `<svg class="cxArt" viewBox="0 0 850 420" aria-hidden="true">
 <defs>
 <linearGradient id="cxSky" x2="0" y2="1"><stop stop-color="#092341"/><stop offset=".56" stop-color="#145071"/><stop offset="1" stop-color="#f8a571"/></linearGradient>
 <linearGradient id="cxFace" x2=".8" y2=".6"><stop stop-color="#fbe1af"/><stop offset=".56" stop-color="#f5ab7c"/><stop offset="1" stop-color="#bd5c52"/></linearGradient>
 <linearGradient id="cxTop" x2="0" y2="1"><stop stop-color="#507993"/><stop offset="1" stop-color="#133552"/></linearGradient>
 <radialGradient id="cxHalo"><stop stop-color="#62e2d9" stop-opacity=".44"/><stop offset="1" stop-color="#62e2d9" stop-opacity="0"/></radialGradient>
 <pattern id="cxGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#9bd6f9" opacity=".12"/></pattern>
 </defs>
 <path fill="url(#cxSky)" d="M0 0H850V420H0Z"/><circle cx="284" cy="183" r="290" fill="url(#cxHalo)"/>
 <path fill="url(#cxGrid)" d="M0 0H850V420H0Z"/>
 ${rep(67,i=>`<circle cx="${(i*181+20)%848}" cy="${8+(i*i*113)%256}" r="${i%4===0?1.8:1}" fill="#f3f5da" opacity="${.35+(i%6)/10}"/>`)}
 <g stroke="#c1eddf" opacity=".35" fill="none"><circle cx="302" cy="192" r="198" stroke-dasharray="4 10"/><circle cx="302" cy="192" r="210"/><circle cx="302" cy="192" r="217" stroke-dasharray="2 12" stroke-width="5"/></g>
 <path d="M0 334L69 280L164 361L254 276L370 338L432 284L468 305L538 249L635 337L737 258L850 312V420H0Z" fill="#355571"/>
 <path d="M492 286L538 249L593 300L540 270L534 279L526 272Z" fill="#abd8e4"/>
 <path d="M0 335L90 321L211 395L440 319L532 347L597 310L850 289V420H0Z" fill="#1e4057"/>
 <g fill="#0c2e46">${rep(46,i=>`<path d="M${i*19} 420v-${30+((i*73)%47)}h20V420Z"/>`)}</g>
 <g fill="#ffd187">${rep(52,i=>`<rect x="${(i*113)%850}" y="${389+9*(i%3)}" width="5" height="4"/>`)}</g>
 <g transform="translate(53 48)"><g class="cxBalloon">
 <path d="M-8 43L-5 57H5L8 43" fill="none" stroke="#fdd592" stroke-width="2"/>
 <path d="M-6 55H6L4 63H-4Z" fill="#eb9745"/>
 <path d="M-9 44C-59-18 59-18 9 44Z" fill="#ff834b"/>
 <path d="M-6 44C-39-14 39-14 6 44Z" fill="#fff1bc"/>
 <path d="M-3 44C-15-14 15-14 3 44Z" fill="#eb6747"/>
 <path d="M-9 44H9" stroke="#ffce76" stroke-width="4"/></g></g>
 <path d="M207 424Q230 373 213 339L155 346Q126 348 137 316Q145 306 128 300L141 291Q117 289 128 271L102 264Q91 260 107 242L139 197C131 155 145 99 199 58C275-1 407 16 462 99Q521 194 427 292Q392 326 427 385L469 423Z" fill="url(#cxFace)" stroke="#ffdfae" stroke-width="3"/>
 <path d="M135 268q10 3 15-5M130 291l30 1M150 204q18 4 25-2M147 191q15-9 34-1" fill="none" stroke="#703945" stroke-width="4" stroke-linecap="round"/>
 <path d="M213 339Q274 319 288 290Q288 339 223 371Z" fill="#9d4848" opacity=".57"/>
 <path d="M165 423l47-55q111 37 198-27l84 82" fill="#117579" stroke="#71e2ce" stroke-width="4"/>
 <path d="M206 380Q302 422 423 355" stroke="#0f455a" fill="none" stroke-width="6"/>
 <path d="M166 155C158 128 172 110 188 103Q193 73 222 72C235 43 258 53 273 48Q306 30 339 49Q382 38 401 73Q432 73 439 101Q471 121 461 154Q478 188 452 204Q451 230 420 237Q409 267 368 254Q350 278 314 255L292 239C247 258 227 215 210 214Q169 217 166 186Q154 174 166 155Z" fill="#163950" stroke="#ffe0a2" stroke-width="4"/>
 <g fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
 <path d="M230 205q-8-16 5-27t-3-31q-11-15-27 1m11-28q-39-8-34 40m6 22q2 17 20 14m-6-94q19-22 39 5l14 20m-7 91q36 28 43-12" stroke="#b8696c"/>
 <path d="M241 78q10-21 34-10t50-3q21-11 38 4m-47 20q30-11 30 12t-14 25q-23 4-23 26m-29-26q-25 16-8 32t8 24" stroke="#af7947"/>
 <path d="M359 121q3-29 22-29t22 15m16-13q36 28 7 47m16 5q16 38-15 44t-34-18m-24-36q-35 15-16 41t6 40" stroke="#258a7d"/>
 <path d="M300 190q15-17 30-3m50 6q28 31 50 14m-64 28q29 18 42-7m-93 2q-15-11-7-21" stroke="#4285a6"/>
 </g>
 <path d="M332 256c-26-21-46 26-18 38q12 19 26-6m-20-4q-14-18 6-16" stroke="#a7544d" fill="none" stroke-width="5" stroke-linecap="round"/>
 <g stroke-linecap="round" class="cxWaves">${rep(12,i=>`<path d="M${16+i*7} ${207-[6,9,16,33,19,10,27,42,29,14,9,4][i]}V${207+[6,9,16,33,19,10,27,42,29,14,9,4][i]}" stroke="#90ebf7" stroke-width="4" style="animation-delay:-${i*.19}s"/>`)}</g>
 ${['M95 207C150 207 266 340 334 232','M334 232Q414 228 404 138','M404 138Q363 55 286 102','M286 102Q180 73 204 173','M204 173Q193 269 140 291Q96 303 69 294'].map((d,i)=>`<g id="cxFlow${i}"><path d="${d}" stroke="#0a2e45" stroke-width="7" opacity=".65" fill="none"/><path class="cxFlow" d="${d}" stroke="${cxPins[Math.min(i,3)][2]}" stroke-linecap="round" stroke-width="4" stroke-dasharray="1 13" fill="none"/></g>`).join('')}
 ${cxPins.map(([x,y,color],i)=>`<g transform="translate(${x} ${y})" id="cxNode${i}"><circle class="cxPulse" r="29" fill="${color}" opacity=".28"/><circle r="21" stroke="${color}" stroke-width="4" fill="#0c2840"/><text fill="${color}" y="8" text-anchor="middle" font-weight="800" font-size="24">${i+1}</text></g>`).join('')}
 <g transform="translate(678 202)">
 <path d="M-78 93Q0 24 78 93L88 128H-88Z" fill="#0a2536"/>
 <path d="M-72-68L-83-134L-23-98L23-98L83-134L72-63Z" fill="${dark}" stroke="#86bac0" stroke-width="3"/>
 <path d="M-66-78L-72-116L-32-86M66-78L72-116L32-86" fill="#ee937f"/>
 <path d="M-91-40C-89-137 89-137 91-40C126 111-120 111-91-40Z" fill="${dark}" stroke="#86bac0" stroke-width="2"/>
 <path d="M-105-39C-135-215 135-215 105-39" fill="none" stroke="#071a33" stroke-width="20"/>
 <path d="M-105-39C-135-215 135-215 105-39" fill="none" stroke="#ffb751" stroke-width="9"/>
 ${[-1,1].map(k=>`<g transform="scale(${k} 1)"><rect x="83" y="-62" width="36" height="75" rx="15" fill="#12223b" stroke="#ffba58" stroke-width="5"/><rect x="98" y="-50" width="11" height="50" rx="5" fill="#e97345"/><path d="M63-3l47-9M63 6l51 8" stroke="#9cd0d3" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
 <g class="cxEyes">${[-39,39].map(x=>`<ellipse cx="${x}" cy="-27" rx="22" ry="26" fill="${gold}"/><ellipse class="cxPupil" cx="${x-6}" cy="-23" rx="9" ry="22" fill="#0b2338"/><circle cx="${x+1}" cy="-32" r="4.3" fill="white"/>`).join('')}</g>
 <path d="M-11 2Q0-3 11 2L0 12Z" fill="#ffb098"/><path d="M-16 17Q-5 27 0 11Q9 24 19 16" stroke="${cream}" fill="none" stroke-width="3"/>
 <path d="M-62-67l29 8M28-59l22-8" stroke="${cream}" stroke-width="5" stroke-linecap="round"/>
 <path d="M105 4Q109 44 49 37" stroke="#0d1930" stroke-width="8" fill="none"/><rect x="34" y="28" width="30" height="17" rx="9" fill="#318084" stroke="#73cbc7" stroke-width="3"/>
 </g>
 <path d="M508 288H850V420H463Z" fill="url(#cxTop)" stroke="#96c7ce" stroke-width="4"/>
 <g transform="translate(517 303) skewX(-15)"><rect width="91" height="43" rx="4" fill="#0a2133" stroke="#72b4bc" stroke-width="2"/>
 ${rep(9,i=>`<rect class="cxMeter" x="${7+i*9}" y="${33-i*3}" width="5" height="${4+i*3}" fill="${i>6?'#ffb961':'#5ee3be'}"/>`)}</g>
 <g fill="#0c2338">${rep(4,i=>`<rect x="${502+i*23}" width="15" y="365" height="19" rx="4" fill="${i%2?'#ffbe61':'#96c7ce'}"/>`)}</g>
 <ellipse cx="799" cy="310" rx="46" ry="9" fill="#18374a"/><path d="M815 261q36-5 18 22l-18 7" fill="none" stroke="${cream}" stroke-width="8"/>
 <path d="M766 247H822L817 300Q788 313 771 300Z" fill="${cream}"/><ellipse cx="794" cy="248" rx="28" ry="6" fill="#7f493b" stroke="white" stroke-width="4"/>
 <text x="794" y="284" text-anchor="middle" font-weight="800" font-size="17" fill="#174154">SQL</text>
 <path class="cxSteam" d="M795 235q-9-9 0-19t0-19" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="635" cy="286" rx="36" ry="20" fill="${dark}"/>

 </svg>`
}

let cxN=0,cxStep=1,cxV=[...cxScenes[0].v],cxA=null,cxBlack=false,cxStill=false;
const cxBtn=(k,t,i=0,c='outline',extra='')=>b('cx'+k,t,c,tagAttr(i)+' '+extra);
const cxLink=id=>cxBtn('From',icon('cxIcon')+' Dans la tête d’un apprenant',id);
const cxHash=()=>'#cerveau-'+(cxN+1);
const cxWords=[[1,'station','gare'],[2,'chocolate','chocolat'],[1,'method','méthode'],[1,'folder','dossier'],[3,'Thursday','jeudi']];
const cxState=()=>[cxN,cxStep,[...cxV],cxA?.slice()||null,cxBlack];
function cxRestore(n,i,v,a,black){
 const ok=x=>Array.isArray(x)&&x.length===7&&x.every(k=>Number.isInteger(k)&&k>=0&&k<=4);
 cxN=Number.isInteger(n)&&cxScenes[n]?n:0;
 cxStep=Number.isInteger(i)&&cxStages[i]?i:1;
 cxV=ok(v)?v.slice():cxScenes[cxN].v.slice();cxA=ok(a)?a.slice():null;cxBlack=!!black
}
function cxRoute(){
 const m=location.hash.match(/^#cerveau(?:-([1-5]))?$/i);if(!m)return false;
 cxRestore(Number(m[1]||1)-1);setAtlas('brain');return true
}
function cxGo(n){
 rememberHere();if(n!==cxN)cxRestore(n);
 setAtlas('brain');finishWalk();$('#cxTitle').focus({preventScroll:true})
}
const cxCount=a=>a.filter(Boolean).length;
const cxPhrase=(s,i,mask)=>[s.en,s.fr,s.fr,s.out][i].map((t,j)=>mask[j]?esc(t):'<span class="cxGap" aria-label="groupe manquant">…</span>').join(' ');
const cxSummary=(s,sim)=>sim.map((r,i)=>cxStages[i]+' '+cxCount(r)+'/5 · '+[s.en,s.fr,s.fr,s.out][i].map((t,j)=>r[j]?t:'…').join(' ')).join('\n');
function cxComparison(s,sim){
 if(!cxA)return '<p>Pour comparer deux essais, fige les réglages actuels puis déplace un curseur.</p>';
 const before=cxSim(s,cxA),diff=cxNames.flatMap((t,i)=>cxV[i]===cxA[i]?[]:[t+' · '+cxLabels[i][cxA[i]]+' → '+cxLabels[i][cxV[i]]]);
 return `<h3>Avant et maintenant</h3><p>${diff.length?diff.join('  •  '):'Réglages identiques.'} ${cxBlack?'Mémoire fictive vidée.':''}</p>
 <div class="cxPair">${[before,sim].map((m,k)=>`<div><strong>${k?'B · Maintenant':'A · Essai figé'}</strong>
 ${m.map((r,i)=>`<p lang="${i===0||i===3?'en':'fr'}"><b lang="fr">${cxStages[i]} · ${cxCount(r)}/5</b> ${cxPhrase(s,i,r)}</p>`).join('')}</div>`).join('')}</div>`
}
const cxLevels=v=>cxNames.map((x,i)=>x+' · '+cxLabels[i][v[i]]).join(' / ');
function cxReadout(){
 const s=cxScenes[cxN],sim=cxSim(s,cxV,cxBlack);
 return ['Atlas HODACE · Dans la tête d’un apprenant · '+version,s.title,s.en.join(' '),
 'Fiction pédagogique · groupes de sens sur cinq · aucun score individuel',
 ...(cxA?['A · Essai figé',cxLevels(cxA),cxSummary(s,cxSim(s,cxA))]:[]),
 (cxA?'B · ':'')+'Essai actuel'+(cxBlack?' · mémoire fictive vidée':''),cxLevels(cxV),cxSummary(s,sim),
 'Piste — '+s.tryIt,'Liens thématiques — '+s.dc.map(n=>'DC'+n).join(', ')].join('\n')
}
function cxUpdate(){
 const s=cxScenes[cxN],m=cxSim(s,cxV,cxBlack);
 const wrap=$('.cxWrap');if(!wrap)return;
 wrap.classList.toggle('cxBlack',cxBlack);wrap.classList.toggle('cxStill',cxStill);
 wrap.style.setProperty('--cxSpeed',(2.4-.39*cxV[1])+'s');
 wrap.style.setProperty('--cxNoise',.45+cxV[0]*.2);
 cxV.forEach((v,i)=>{
 const el=$('#cxV'+i);el.value=v;el.style.setProperty('--cxLevel',v*25+'%');
 el.setAttribute('aria-valuetext',cxLabels[i][v]);$('#cxL'+i).textContent=cxLabels[i][v];
 });
 m.forEach((r,i)=>{
 const count=cxCount(r),active=i===cxStep;
 const [j,en,fr]=cxWords[cxN];
 const token=$('#cxWord'+i);
 token.textContent=r[j]?(i===0||i===3?en:fr):'…';
 token.classList.toggle('cxMissing',!r[j]);
 const step=$('#cxStep'+i);step.setAttribute('aria-pressed',String(active));step.querySelector('small').textContent=count+'/5';
 $('#cxNode'+i).classList.toggle('cxChosen',active);
 $('#cxNode'+i).classList.toggle('cxLost',!count);
 $('#cxFlow'+(i+1)).style.opacity=count?.22+.156*count:.05;
 });
 all('.cxMeter').forEach((el,i)=>el.style.opacity=i<2+cxV[0]*1.7?1:.18);
 $('#cxSnippet').innerHTML=`<span>${cxStages[cxStep]} · ${cxCount(m[cxStep])} groupes sur 5</span>
 <strong lang="${cxStep===0||cxStep===3?'en':'fr'}">${cxPhrase(s,cxStep,m[cxStep])}</strong>`;
 $('#cxHint').textContent=cxStageInfo[cxStep];
 $('#cxWipe').textContent=cxBlack?'ROLLBACK':'VIDER LE CACHE';
 $('#cxWipe').setAttribute('aria-label',cxBlack?'ROLLBACK · Restaurer la mémoire simulée':'Vider le cache du personnage fictif');
 $('#cxMotion').textContent=cxStill?'Animer':'Pause';
 $('#cxMotion').setAttribute('aria-label',cxStill?'Reprendre les animations':'Suspendre les animations');
 const comment=cxBlack?['J’ai retrouvé le mot que tu cherchais hier. Tu en as encore… Attends. C’était quoi, déjà ?','Je me souviens du café. La commande est partie avec le sucre.','J’ai vidé le cache du candidat. Le jury me demande si ça existe aussi pour les questions.','Je cherchais le dossier bleu. Je viens de supprimer la notion de bleu.','J’ai mis la réunion en mémoire vive. Elle a très peu vécu.'][cxN]:s.joke;
 $('#cxQuip').textContent=cxBlack?'J’ai lancé la requête. Le mot était bien dans ma tête avant que j’appuie.':comment;
 if(cxBlack&&cxStep>=2)$('#cxSnippet strong').textContent='« '+comment+' »';
 $('#cxSnippet strong').lang=cxBlack&&cxStep>=2?'fr':cxStep===0||cxStep===3?'en':'fr';
 $('#cxSafety').textContent=cxBlack?'La mémoire du personnage est vide. ROLLBACK rétablit les groupes avec les réglages actuels.':'Le bouton rouge agit uniquement sur la mémoire du personnage.';
 $('#cxPin').disabled=cxBlack;$('#cxPin').textContent=cxA?'Remplacer A':'Figer l’essai A';
 $('#cxUndo').hidden=!cxA;$('#cxForget').hidden=!cxA;
 $('#cxCompare').innerHTML=cxComparison(s,m);
 $('#cxMsg').textContent='';$('#cxCopy').hidden=true
}
function cxRender(){
 const s=cxScenes[cxN];
 host.className='cxHost';
 host.innerHTML=`<div class="vtWrap cxWrap">
 <div class="vtHead"><div><div class="trKicker">Explorer · Simulation pédagogique</div>
 <h1 id="cxTitle" tabindex="-1">Dans la tête d’un apprenant</h1></div>
 <div class="vtRow"><select id="cxScene" aria-label="Choisir une scène">${options(cxScenes.map((z,i)=>[i,(i+1)+' · '+z.title]),cxN)}</select>
 ${cxBtn('Random',icon('magic')+' Surprends-moi !',0,'solid')}</div></div>
 <div class="cxDeck">
 <section class="vtCard cxTheatre">
 <div class="cxInput"><div><span class="trKicker">${s.title} · Phrase entendue</span><h2 lang="en">${s.en.join(' ')}</h2></div>
 ${cxBtn('Listen',icon('cxSound')+' Écouter',0,'outline','id="cxAudio"')}</div>
 <small id="cxVoice" role="status"></small>
 <div class="cxScreen">${cxArt()}
 ${cxBtn('Wipe','VIDER LE CACHE',0,'cxWipe','id="cxWipe"')}
 ${cxBtn('Motion','Pause',0,'cxMotion','id="cxMotion"')}
 ${cxArm}
 ${cxPins.map(([x,y,color],i)=>cxBtn('Step','',i,'cxTarget','style="left:'+x/8.5+'%;top:'+y/4.2+'%" aria-label="'+cxStages[i]+' · repère '+(i+1)+'" tabindex="-1"')+`<span aria-hidden="true" class="cxWord" id="cxWord${i}" style="--cxColor:${color};left:${x/8.5}%;top:${(y+52)/4.2}%;animation-delay:${i*2}s"></span>`).join('')}
 <div class="cxCrash" aria-hidden="true"><span>SELECT mot FROM mémoire</span><strong>0 ligne. Oups.</strong></div><div class="cxSpill" aria-hidden="true">${s.en.map((t,i)=>`<span style="--dx:${[-85,56,107,0,-42][i]}px;--dy:${[65,100,6,-45,133][i]}px;--spin:${i%2?-26:28}deg;--delay:${i*.12}s">${t}</span>`).join('')}</div>
 </div>
 <div class="cxStrip" role="group" aria-label="Explorer le parcours de la phrase">${cxStages.map((t,i)=>cxBtn('Step',`<span style="--dot:${cxPins[i][2]}">${i+1}</span><b>${t}</b><small></small>`,i,'cxStep','id="cxStep'+i+'"')).join('')}</div>
 <div id="cxSnippet" role="status"></div>
 </section>
 <section class="vtCard cxSettings">
 <div class="cxLine"><h2>Réglages</h2>${cxBtn('Reset','Réinitialiser',0,'cxText')}</div>
 <p>${s.prompt}</p>
 ${cxNames.map((name,i)=>`<label class="cxFader"><span>${name}</span><output aria-hidden="true" id="cxL${i}"></output><input type="range" min="0" max="4" step="1" value="${cxV[i]}" aria-label="${name}" id="cxV${i}"></label>`).join('')}
 <div class="vtRow">${cxBtn('Pin','Figer l’essai A',0,'solid','id="cxPin"')+cxBtn('Undo','Revenir à A',0,'outline','id="cxUndo"')+cxBtn('Forget','Retirer A',0,'cxText','id="cxForget"')}</div>
 </section></div>
 <div class="cxTalk"><div class="trKicker">Le chat en régie</div><div role="status"><strong id="cxQuip"></strong><small id="cxSafety"></small></div></div>
 <section class="vtCard cxExplain"><div class="cxLine"><h2>Qu’est-ce qui a changé ?</h2>${cxBtn('Copy',icon('note')+' Copier mon bilan')}</div>
 <div role="status" id="cxMsg"></div><textarea hidden readonly id="cxCopy" rows="6" aria-label="Bilan à copier"></textarea>
 <p class="cxTry">${s.tryIt}</p><p id="cxHint"></p><div id="cxCompare"></div>
 <p class="cxLimit">Chaque nombre compte les groupes de mots encore disponibles sur les cinq de la phrase. Les points de suspension signalent les groupes manquants. Clique sur une étape pour la relire. Cette fiction ne mesure ni ton niveau ni une activité cérébrale.</p>
 </section>
 <section class="vtCard cxResearch"><h2>Explorer côté recherche</h2>
 <p>Trois rapprochements thématiques avec les travaux proposés dans l’Atlas. Chaque fiche présente sa propre question de recherche.</p>
 <div class="cxDocs">${s.dc.map(n=>`<article><div class="trKicker">DC${n} · ${esc(docs[n-1].city)}</div><h3>${esc(docs[n-1].title)}</h3><div class="vtRow">${b('detail','Fiche DC'+n,'outline',tagAttr(n))+labBtn('Open','Au labo '+icon('east'),n)}</div></article>`).join('')}</div>
 <details><summary>Comment fonctionne la simulation ?</summary>
 <p>La coupe animée est une métaphore. Les quatre étapes se recouvrent dans la vie réelle. La position des repères ne correspond pas à des zones du cerveau. Le personnage est fictif et les cinq groupes ont tous le même poids.</p>
 <p>Des seuils inventés pour le jeu masquent d’abord certains groupes selon le bruit, le débit et la familiarité. Le lexique et la ressemblance de certains mots filtrent ensuite le sens. L’effort d’écoute et la fatigue limitent ce qui reste en mémoire. L’anxiété peut enfin réduire la réponse. Le même réglage donne toujours le même résultat. Un cran peut ne rien changer.</p>
 <p>Les curseurs agissent sur la simulation écrite. Seul le débit modifie la lecture facultative avec une voix anglaise locale. Aucun bruit n’est ajouté. VIDER LE CACHE efface temporairement les deux dernières étapes de la scène. ROLLBACK les recalcule. Aucun fichier ni historique n’est supprimé.</p></details>
 <details><summary>Sept repères scientifiques et leurs limites</summary>
 ${cxSources.map(([t,l,url,desc])=>`<p><b>${t}.</b> ${desc} <a href="${url}" rel="noopener noreferrer" target="_blank" lang="en">${l} ↗</a></p>`).join('')}</details>
 </section></div>`;
 $('#cxScene').onchange=e=>cxGo(+e.target.value);
 cxNames.forEach((_,i)=>{
 const range=$('#cxV'+i);
 range.oninput=()=>{cxV[i]=+range.value;cxStep=i<5?1:i===5?2:3;if(i===1)cxStop();cxUpdate()};
 range.onchange=()=>finishWalk(false)
 });
 cxUpdate()
}
function cxStop(){
 if(labVoice)labStop();
 if($('#cxVoice'))$('#cxVoice').textContent='';
 if($('#cxAudio'))$('#cxAudio').innerHTML=icon('cxSound')+' Écouter'
}
function cxListen(){
 if(labVoice){cxStop();return}
 const el=$('#cxVoice'),s=window.speechSynthesis;
 try{
 const voice=s?.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
 if(!voice||!window.SpeechSynthesisUtterance)throw Error();
 const u=new SpeechSynthesisUtterance(cxScenes[cxN].en.join(' '));
 u.voice=voice;u.lang=voice.lang;u.rate=[.65,.82,1,1.18,1.35][cxV[1]];
 u.onend=()=>{if(labVoice===u){labVoice=null;cxStop()}};
 u.onerror=()=>{if(labVoice===u){labVoice=null;cxStop();el.textContent='Lecture interrompue. La phrase reste affichée.'}};
 labVoice=u;el.textContent='Lecture locale en anglais · seul le débit varie.';$('#cxAudio').textContent='Arrêter';s.speak(u)
 }catch{labVoice=null;cxStop();el.textContent='Lecture indisponible sur cet appareil. La phrase anglaise reste affichée.'}
}
async function cxAction(k,el){
 const id=+el.dataset.id;
 if(k==='cxHome')return cxGo(cxN);
 if(k==='cxFrom')return cxGo(cxScenes.findIndex(s=>s.dc.includes(id)));
 if(k==='cxRandom')return cxGo((cxN+1+Math.floor(Math.random()*4))%5);
 if(k==='cxListen')return cxListen();
 if(k==='cxCopy'){
 const txt=cxReadout(),msg=$('#cxMsg'),out=$('#cxCopy');
 out.hidden=true;
 try{await navigator.clipboard.writeText(txt);msg.textContent='Bilan copié.'}
 catch{out.value=txt;out.hidden=false;out.focus();out.select();msg.textContent='Copie le bilan avec Ctrl+C ou ⌘C.'}
 return
 }
 if(k==='cxStep')cxStep=id;
 if(k==='cxMotion')cxStill=!cxStill;
 if(k==='cxPin'&&!cxBlack)cxA=cxV.slice();
 if(k==='cxForget')cxA=null;
 if(k==='cxWipe'){cxBlack=!cxBlack;cxStep=2}
 if(k==='cxReset'||k==='cxUndo'){
 cxStop();cxV=(k==='cxUndo'&&cxA?cxA:cxScenes[cxN].v).slice();cxBlack=false
 }
 cxUpdate();finishWalk(false)
}
