// Le laboratoire des illusions linguistiques · séries originales de démonstration
paths.ilEye='M2 12Q12 -3 22 12Q12 27 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 10v2h2';
const ilList=[
 ['Les encres rebelles','Indique la couleur de l’encre.','16 mots','Ignore le sens du mot. Si le mot BLEU est écrit en rouge, choisis Rouge. Distingue bien les deux couleurs des boutons avant de commencer.',
 'L’effet Stroop','Nommer une couleur peut prendre plus de temps quand le mot invite à une autre réponse. Ici, tu choisis entre deux touches au lieu de nommer la couleur à voix haute. Lis ensemble le temps et les erreurs.',
 'Stroop · 1935','https://doi.org/10.1037/h0054651',[2,10],'J’ai écrit ROUGE en bleu. Le service qualité demande si je suis daltonien ou graphiste.'],
 ['Le mot d’avant','Décide si le second mot existe en français.','24 paires','Lis le premier mot en minuscules sans répondre. Le second apparaît en MAJUSCULES. Choisis « Mot » s’il existe en français courant, sinon « Inventé ». Exemple avec pomme puis TULIPE → Mot.',
 'L’amorçage sémantique','Un premier mot peut faciliter l’accès à un mot de sens voisin. Compare uniquement les mots réels. Ici, les cibles et leur fréquence peuvent différer entre groupes. Un mot inventé peut aussi te rappeler un vrai mot.',
 'Abad, Noguera & Ortells · 2003','https://pubmed.ncbi.nlm.nih.gov/12835000/',[1,9],'Après « souris », tu as pensé « clavier ». Je pensais « déjeuner ».'],
 ['Trois langues, deux touches','Repère l’encre en français, espagnol et anglais.','24 mots','Même règle pour les trois langues. Si ROJO est écrit en bleu, choisis Bleu. Le sens à ignorer est rouge pour ROUGE, ROJO et RED, bleu pour BLEU, AZUL et BLUE.',
 'L’interférence entre langues','Une langue familière peut s’inviter dans la décision même quand elle est inutile. Compare l’écart entre essais concordants et discordants dans chaque langue. Le jeu mélange les langues et les longueurs de mots varient. Il ne classe pas tes langues.',
 'Schmidt, Hartsuiker & De Houwer · 2018','https://pubmed.ncbi.nlm.nih.gov/29415648/',[4,6,13],'Trois langues, deux couleurs. Six lignes dans la table. J’ai enfin compris la jointure.'],
 ['La valise des mots','Remets les mots dans leur ordre d’apparition.','6 séries','Lis les mots qui défilent un à un. Pendant une courte attente, un calcul peut apparaître. Indique alors s’il est juste. Ensuite, touche les mots dans leur ordre de départ. Tu peux corriger avant de valider.',
 'La mémoire de travail','Maintenir un ordre tout en traitant autre chose peut être difficile. À chaque longueur, le délai est le même avec et sans calcul. Tu reconstruis l’ordre de mots proposés. La répétition mentale, les mots et le hasard comptent aussi.',
 'Time and cognitive load in working memory · 2007','https://pubmed.ncbi.nlm.nih.gov/17470006/',[3,11,14],'J’avais gardé tous les mots. Il manquait juste un ORDER BY.'],
 ['Sur le bout de la langue','Retrouve un mot à partir d’une définition.','6 énigmes','Cherche le mot en silence. Indique honnêtement si tu l’as, si tu le sens tout proche ou si rien ne vient. Tu pourras demander le début du mot avant de vérifier. Aucun texte à saisir.',
 'Le mot sur le bout de la langue','On peut avoir l’impression de connaître un mot sans parvenir à produire sa forme. Une amorce sonore peut aider. Ici, l’indice est écrit et tu évalues toi-même ce qui revient. Le temps supplémentaire ou une autre réponse plausible peuvent aussi expliquer le déclic.',
 'Does priming specific syllables facilitate word retrieval? · 2002','https://pubmed.ncbi.nlm.nih.gov/12061408/',[5,12,15],'Je connaissais la réponse. Je l’ai retrouvée après avoir cliqué sur « Aucune idée ».'],
 ['La voyelle caméléon','Classe un son entre « i » et « a ».','14 sons','Règle le volume très bas. Écoute les deux repères si tu le souhaites. Chaque son, même ambigu, doit rejoindre la famille de « i » ou de « a ». Réponds sans te presser. Tu peux passer cette épreuve.',
 'Les catégories de perception','Sept voyelles synthétiques relient progressivement deux extrêmes. On impose deux étiquettes. Si tes réponses basculent, cela ne démontre pas à lui seul une perception catégorielle. Il faudrait aussi tester la discrimination entre sons voisins. Deux décisions par son restent très peu.',
 'Altmann et al. · 2014','https://pubmed.ncbi.nlm.nih.gov/25220167/',[7,8],'J’ai mis le I et le A côte à côte. Maintenant tout le monde me demande de rédiger sa thèse.']
].map(([title,prompt,count,rule,effect,why,author,url,dc,joke],i)=>({title,prompt,count,rule,effect,why,author,url,dc,joke,i}));
const ilDefs=[
 ['Instrument qui mesure la pression atmosphérique.','ba','baromètre'],
 ['Pièce en forme de petit chapeau qui protège le doigt de la personne qui coud.','dé','dé à coudre'],
 ['Petit signe placé sous le c de « français ».','cé','cédille'],
 ['Trace de lumière qui semble persister derrière une étoile filante.','traî','traînée'],
 ['Figure de style qui rapproche deux termes contradictoires, comme « obscure clarté ».','o','oxymore'],
 ['Personne qui sait écrire aussi bien de la main gauche que de la droite.','am','ambidextre'],
 ['Sur un cadran solaire, tige dont l’ombre indique l’heure.','gno','gnomon'],
 ['Nom du signe typographique qui représente le mot « et » sous la forme &.','es','esperluette'],
 ['Mot ou groupe de mots qui se lit dans les deux sens, comme « radar ».','pa','palindrome'],
 ['Manuscrit dont on a effacé le texte pour écrire par-dessus.','pa','palimpseste'],
 ['Dispositif qui permet à un sous-marin immergé de voir au-dessus de la surface.','pé','périscope'],
 ['Petit morceau de texte en bas de page qui précise la source d’une citation.','no','note de bas de page']
];
const ilPairs=[['chat','souris'],['pluie','parapluie'],['pain','beurre'],['médecin','hôpital'],['plage','sable'],['école','élève'],['abeille','miel'],['hiver','neige'],['clé','serrure'],['avion','pilote'],['arbre','feuille'],['bougie','flamme']];
const ilFake='trunel piblon fradule solmure vorgin calupe frébune glonir vaflet cloupin drunage jarmode'.split(' ');
const ilPool='gare pelle livre pont verre lac table fleur balle lampe route lune porte sac vent neige île roche robe boîte mur tasse train pomme bol chat sucre mer parc linge roi jupe fil thé sable carte clef pied nid sel bois bas lait moto soir toit corde main outil chaise'.split(' ');
const ilShuffle=items=>{
 let a=[...items];for(let j=a.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a
};
const ilColours=[['ROUGE','BLEU'],['ROJO','AZUL'],['RED','BLUE']];
const ilLanguages=['Français','Espagnol','Anglais'];
function ilDeck(i){
 if(i===0||i===2){
 const a=[];
 for(let lang=0;lang<(i?3:1);lang++)for(let ink=0;ink<2;ink++)for(let word=0;word<2;word++)for(let j=0;j<(i?2:4);j++)
 a.push({lang,ink,word,key:ink,group:word===ink?0:1});
 return [{lang:0,ink:1,word:1,key:1,warm:true},{lang:0,ink:0,word:1,key:0,warm:true},...ilShuffle(a)]
 }
 if(i===1){
 const p=ilShuffle(ilPairs),q=ilShuffle(ilFake);
 const real=p.map(([prime,word],j)=>({prime:j<6?prime:p[j===11?6:j+1][0],word,key:0,group:j<6?0:1}));
 const decoy=ilShuffle(ilPool).slice(0,12).map((prime,j)=>({prime,word:q[j],key:1,group:2}));
 return [{prime:'pomme',word:'tulipe',key:0,warm:true},{prime:'eau',word:'surnilou',key:1,warm:true},...ilShuffle([...real,...decoy])]
 }
 if(i===3){
 const bag=ilShuffle(ilPool),calc=ilShuffle([['7 + 4 = 11',0],['9 − 3 = 5',1],['6 + 8 = 14',0],['5 + 4 = 8',1]]);
 return [3,4,5].flatMap(n=>ilShuffle([true,false]).map(load=>{
 const words=bag.splice(0,n),tiles=ilShuffle(words);if(tiles.every((w,j)=>w===words[j]))tiles.push(tiles.shift());
 return {words,tiles,math:load?calc.pop():null,group:+load}
 }))
 }
 if(i===4)return ilShuffle(ilDefs.map((_,j)=>j)).slice(0,6).map(def=>({def}));
 return ilShuffle([0,1,2,3,4,5,6,0,1,2,3,4,5,6]).map(tone=>({tone}))
}

// Magicien de l’Atlas. Le tracé central du cartel reste immobile.
function ilScene(){
 const fur='#142940',gold='#ffd270',pearl='#fff6d8';
 return `<svg class="ilScene" viewBox="0 0 640 316" aria-hidden="true">
 <defs>
 <radialGradient id="ilSky" cx=".46" cy=".7" r=".75"><stop stop-color="#35819a"/><stop offset=".62" stop-color="#224566"/><stop offset="1" stop-color="#122344"/></radialGradient>
 <linearGradient id="ilCurtain" x2=".85" y2=".3"><stop stop-color="#692448"/><stop offset=".6" stop-color="#ae3e49"/><stop offset="1" stop-color="#691e3c"/></linearGradient>
 <linearGradient id="ilFelt"><stop stop-color="#0b1c33"/><stop offset=".58" stop-color="#39405b"/><stop offset="1" stop-color="#101c33"/></linearGradient>
 <linearGradient id="ilGold"><stop stop-color="#cf7938"/><stop offset=".55" stop-color="#ffe796"/><stop offset="1" stop-color="#d0853b"/></linearGradient>
 </defs>
 <path fill="url(#ilSky)" d="M0 0H640V316H0Z"/>
 ${rep(80,i=>`<circle cx="${(i*179+28)%640}" cy="${8+(i*i*113)%240}" r="${i%4?1:1.75}" fill="#f3f5da" opacity="${.34+(i%6)/10}"/>`)}
 ${[[181,43,9],[396,118,11],[110,156,10],[510,33,7],[446,71,5],[275,109,7],[552,224,6],[66,216,7]].map(([x,y,r])=>`<path d="M0 -12Q0 0 10 0Q0 0 0 12Q0 0 -10 0Q0 0 0 -12" transform="translate(${x} ${y}) scale(${r/9})" fill="${gold}"/>`).join('')}
 <path d="M0 242L98 186L143 216L202 169L312 247L425 181L497 236L550 184L640 243V300H0" fill="#4886a0"/>
 <path d="M57 210L98 186L123 204L99 197L87 206L86 202ZM395 199L425 181L456 204L428 193L416 199L414 195Z" fill="#a9d8da"/>
 <path d="M0 253L77 218L130 250L223 215L383 242L481 217L531 244L640 217V292H0" fill="#18384f"/>
 <g transform="translate(113 62)"><g class="ilAir">
 <path d="M-8 43L-5 57H5L8 43" fill="none" stroke="#fdd592" stroke-width="2"/><path d="M-6 55H6L4 63H-4Z" fill="#eb9745"/>
 <path d="M-9 44C-59-18 59-18 9 44Z" fill="#ff834b"/><path d="M-6 44C-39-14 39-14 6 44Z" fill="#fff1bc"/><path d="M-3 44C-15-14 15-14 3 44Z" fill="#eb6747"/><path d="M-9 44H9" stroke="#ffce76" stroke-width="4"/></g></g>
 ${[-1,1].map(k=>`<g transform="translate(${k===1?0:640} 0) scale(${k} 1)">
 <path d="M0 0H112Q90 87 30 134Q55 193 68 270H0Z" fill="url(#ilCurtain)"/><path d="M63 0Q54 79 15 134Q33 192 44 274" fill="none" stroke="#c4524d" stroke-width="12"/><path d="M113 0Q92 90 31 135L0 139" stroke="${gold}" stroke-width="5" fill="none"/><path d="M30 136q35 16 15 40" fill="none" stroke="#ebac50" stroke-width="3"/><path d="M43 171l12 24-19 2Z" fill="${gold}"/></g>`).join('')}
 <path d="M0 260H640V316H0Z" fill="#136565"/><path d="M0 262H640M0 293H640" stroke="url(#ilGold)" stroke-width="6"/><path d="M0 298H640V316H0Z" fill="#0c3741"/>
 <g transform="translate(248 169)">
 <path d="M-99 102Q-78 25 0 34Q90 50 111 103Z" fill="#0b1b31"/><path d="M-31 50L0 103L32 51" fill="${pearl}"/>
 <path d="M-89 -2L-101-86L-28-49L24-49L101-86L88-5Z" fill="${fur}" stroke="#608597" stroke-width="3"/>
 <path d="M-84-30L-91-69L-50-47M84-30L91-69L50-47" fill="#ef9081"/>
 <path d="M-89 -6Q-75-73 0-67Q80-71 89-10C120 92-116 92-89-6Z" fill="${fur}"/>
 <g class="ilEyes">${[-38,38].map(x=>`<ellipse cx="${x}" cy="-5" rx="22" ry="25" fill="${gold}"/><ellipse class="ilPupil" cx="${x+6}" cy="-5" rx="9" ry="22" fill="${fur}"/><circle cx="${x+1}" cy="-14" r="4.3" fill="white"/>`).join('')}</g>
 <path d="M-11 17Q0 13 11 17L0 27Z" fill="#ffb098"/><path d="M-14 32Q-5 41 0 26Q8 40 17 31" stroke="${pearl}" fill="none" stroke-width="3"/>
 <path d="M-66 16l-60-6M-63 25l-62 15M66 16l60-6M63 25l62 15" stroke="${fur}" stroke-width="3" stroke-linecap="round"/>
 <path d="M-2 68L-38 53Q-50 71-36 88L0 75L35 88Q46 73 36 53Z" fill="#da4b43" stroke="#ff986a" stroke-width="2"/><circle cy="71" r="9" fill="${gold}"/>
 <g transform="rotate(-7)"><g class="ilHat"><path d="M-67-135H67L54-55H-54Z" fill="url(#ilFelt)" stroke="#d09b67" stroke-width="2"/><ellipse cy="-135" rx="67" ry="11" fill="#25364f" stroke="#edba70" stroke-width="3"/><path d="M-59-87Q0-72 59-87L55-57Q0-44-55-57" fill="#de5544"/><ellipse cy="-54" rx="92" ry="11" fill="url(#ilFelt)" stroke="#e9b46b" stroke-width="3"/><path d="M0-89L5-77L18-76L8-68L11-55L0-63L-11-55L-8-68L-18-76L-5-77Z" fill="${gold}"/></g></g></g>
 <path d="M321 241Q363 122 457 100" fill="none" stroke="${fur}" stroke-width="47" stroke-linecap="round"/>
 <g class="ilWatch">
 <path d="M468 99L470 163" fill="none" stroke="url(#ilGold)" stroke-width="5" stroke-dasharray="4 2"/>
 <circle cx="470" cy="144" r="14" fill="none" stroke="${gold}" stroke-width="5"/><rect x="461" y="146" width="18" height="16" rx="4" fill="#d2873d"/>
 <circle cx="470" cy="214" r="62" fill="url(#ilGold)" stroke="#7f512c" stroke-width="3"/><circle cx="470" cy="214" r="53" fill="${pearl}" stroke="#113954" stroke-width="3"/>
 <g transform="translate(470 214)">${rep(12,i=>`<path d="M0-49v6" stroke="#162b43" stroke-width="3" transform="rotate(${30*i})"/>`)}
 <g class="ilSpin"><polyline points="${Array.from({length:185},(_,i)=>[Math.cos(i/9)*i*.212,Math.sin(i/9)*i*.212].join(',')).join(' ')}" fill="none" stroke="#155367" stroke-width="6" stroke-linecap="round"/></g></g>
 </g>
 <ellipse cx="462" cy="94" rx="36" ry="24" fill="${fur}"/><path d="M465 73v12m12-10v12" stroke="#4b677a" stroke-width="3"/>
 <path d="M199 264L70 174" stroke="#0f2239" stroke-width="13" stroke-linecap="round"/><path d="M91 189L70 174" stroke="${pearl}" stroke-width="13"/>
 <ellipse cx="178" cy="260" rx="36" ry="21" fill="${fur}"/><path d="M172 270v9m12-8v8" stroke="#4b677a" stroke-width="3"/>
 <rect x="231" y="254" width="143" height="40" rx="6" fill="#0f293c" stroke="#f9c477" stroke-width="3"/><text x="302" y="281" font-family="Georgia,serif" text-anchor="middle" fill="${gold}" font-size="21">PR. MIAOU</text>
 </svg>`
}
const ilGlyph=`<svg aria-hidden="true" viewBox="0 0 64 72"><path d="M12 9V63M19 9C60 1 61 34 25 35C64 29 62 68 19 63" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`;
function ilPoster(i){
 const pic=[
 '<path fill="#fff" d="M16 18h90v55H16z" transform="rotate(-6 61 46)"/><text x="61" y="56" fill="#be2d37" text-anchor="middle" font-size="29" font-weight="850">BLEU</text>',
 '<path d="M20 20h70v37H44L30 68V57H20Z" fill="#186c76"/><path d="M54 43h50v29H92v9L77 72H54Z" fill="#faaf59"/><path d="M32 36h41M65 57h27" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>',
 '<g font-size="19" font-weight="800" text-anchor="middle"><text x="48" y="29" fill="#20529a">ROJO</text><text x="80" y="53" fill="#b62740">BLUE</text><text x="48" y="76" fill="#20529a">BLEU</text></g>',
 '<g stroke="#156269" stroke-width="5"><rect x="44" y="16" width="34" height="26" rx="9" fill="none"/><rect x="17" y="30" width="88" height="48" rx="9" fill="#ffa966"/><path d="M34 30v48M88 30v48"/></g><text x="61" y="62" font-weight="700" font-size="22" text-anchor="middle" fill="#6a341b">A→Z</text>',
 '<path d="M16 47Q35-7 61 27Q83-8 105 45Q61 111 16 47" fill="#d54a51"/><path d="M20 46Q61 39 100 46Q63 77 20 46" fill="#631e41"/><path d="M40 53q40-15 43 2v12q-23 42-43 0Z" fill="#ff9988"/><path d="M61 55v20" stroke="#ce595a" stroke-width="3"/>',
 rep(13,j=>`<path d="M${13+j*8} 46v${-(9+19*Math.sin(j*.6)**2)}m0 ${9+19*Math.sin(j*.6)**2}v${9+19*Math.sin(j*.6)**2}" stroke="${j<6?'#1a6270':'#ac4336'}" stroke-linecap="round" stroke-width="5"/>`)
 ];
 return `<svg aria-hidden="true" viewBox="0 0 122 92" class="ilPoster" style="background:${['#fbe7d7','#e2f5ef','#e6ebff','#d9f2f1','#fce5e7','#f9eed1'][i]}">${pic[i]}</svg>`
}

let ilN=0,ilView=0,ilLive=false,ilPhase='',ilTimer=0,ilFrame=0,ilClock=0,ilGen=0,ilAudio,ilSignal,ilFreeze=false;
const ilRuns=[],ilArchive=[],ilBad=new Set(),ilKey=i=>'hodace.illusions.1.'+i;
const ilBtn=(act,t,id=0,c='outline',extra='')=>b('il'+act,t,c,tagAttr(id)+' '+extra);
const ilAnswers=i=>i===1?['Mot','Inventé']:i===3?['Juste','Faux']:i===5?['i','a']:['Rouge','Bleu'];
const ilPick=a=>a[Math.floor(Math.random()*a.length)];
function ilCancel(){
 ilGen++;clearTimeout(ilTimer);cancelAnimationFrame(ilFrame);
 if(ilSignal){ilSignal.onended=null;try{ilSignal.stop()}catch{}ilSignal=null}
}
function ilHalt(){
 ilCancel();ilLive=false;ilPhase='';
 if(ilAudio?.state==='running')ilAudio.suspend().catch(()=>{})
}
function ilPause(){
 if(!ilLive)return;
 ilHalt();if(atlas==='illusions')ilRender()
}
function ilAfter(delay,fn){
 const gen=ilGen;
 ilTimer=setTimeout(()=>{if(ilLive&&gen===ilGen)ilFrame=requestAnimationFrame(()=>{if(ilLive&&gen===ilGen)fn()})},delay)
}
const ilRun=()=>ilRuns[ilN],ilItem=()=>ilRun().deck[ilRun().at];
function ilButtons(i,disabled=false){
 return ilAnswers(i).map((w,j)=>ilBtn('Answer','<kbd>'+(j?'J':'F')+'</kbd> '+w,j,'ilKey '+(i===0||i===2?j?'ilBlue':'ilRed':''),disabled?'disabled':'')).join('')
}
function ilTick(){
 const r=ilRun(),t=ilItem(),warm=ilN<3?2:0;
 $('#ilProg').value=r.at;
 $('#ilNumber').textContent=t.warm?'Essai guidé '+(r.at+1)+'/2':'Essai '+(r.at+1-warm)+' / '+(r.deck.length-warm);
}
function ilStart(){
 if(!ilRun())ilRuns[ilN]={at:0,deck:ilDeck(ilN),rows:[]};
 ilLive=true;
 $('#ilWork').innerHTML=`<section class="ilTask vtCard" id="ilTask" tabindex="-1"><div class="ilLine"><strong id="ilNumber"></strong><progress id="ilProg" aria-label="Progression" value="0" max="${ilRun().deck.length}"></progress>${ilBtn('Pause','Pause')}</div>
 <p class="ilCue">${ilList[ilN].prompt}</p><div id="ilPlay"></div></section>`;
 ilTrial();$('#ilTask').focus({preventScroll:true});$('#ilTask').scrollIntoView({block:'center',behavior:'instant'})
}
function ilTrial(){
 ilCancel();ilPhase='wait';ilTick();
 const r=ilRun(),t=ilItem(),el=$('#ilPlay');
 if(ilN<3){
 el.innerHTML=`<div class="ilStim" id="ilStim">+</div><div class="ilButtons">${ilButtons(ilN,true)}</div><p id="ilTip">${t.warm?'Échauffement · hors bilan':'Choisis avec F ou J, ou touche un bouton.'}</p>`;
 const show=()=>{
 const x=$('#ilStim');
 x.textContent=ilN===1?t.word.toUpperCase():ilColours[t.lang][t.word];
 x.lang=ilN===1?'fr':['fr','es','en'][t.lang];
 x.style.color=ilN===1?'#102f50':t.ink?'#1153c1':'#c32232';
 all('#ilPlay .ilKey').forEach(el=>el.disabled=false);ilClock=performance.now();ilPhase='choice'
 };
 ilAfter(410+Math.random()*240,()=>{
 if(ilN!==1)return show();
 $('#ilStim').textContent=t.prime;
 ilAfter(450,()=>{$('#ilStim').textContent='';ilAfter(110,show)})
 })
 }else if(ilN===3){
 r.pick=[];r.calc=null;
 el.innerHTML='<div class="ilStim" id="ilStim">+</div><div id="ilCalc" class="ilButtons"></div><p id="ilTip">Mémorise les '+t.words.length+' mots dans l’ordre.</p>';
 function present(k){
 const x=$('#ilStim');
 if(k===t.words.length){
 x.textContent=t.math?t.math[0]:'· · ·';
 if(t.math){$('#ilCalc').innerHTML=ilButtons(3);ilPhase='calc';$('#ilTip').textContent='Le calcul est-il juste ?'}
 else $('#ilTip').textContent='Garde les mots en tête.';
 ilAfter(3200,()=>{ilPhase='tiles';ilTiles()});return
 }
 x.textContent=t.words[k];
 ilAfter(820,()=>{x.textContent='';ilAfter(160,()=>present(k+1))})
 }
 ilAfter(540,()=>present(0))
 }else if(ilN===4){
 ilPhase='think';r.hint=false;
 el.innerHTML=`<div class="ilRiddle">${ilDefs[t.def][0]}</div><div class="ilButtons">${['Je l’ai','Tout près…','Aucune idée'].map((w,j)=>ilBtn('Feel',w,j)).join('')}</div><p>Cherche d’abord en silence. Tu vérifieras le mot ensuite.</p>`
 }else{
 ilPhase='listen';
 el.innerHTML=`<div class="ilStim">${ilBtn('Sound',icon('cxSound')+' Écouter le son',0,'solid')}</div><div class="ilButtons">${ilButtons(5,true)}</div><p id="ilAudioMsg" role="status">Une écoute à la fois, au volume qui te convient.</p>`
 }
}
function ilTiles(){
 const r=ilRun(),t=ilItem();
 $('#ilPlay').innerHTML=`<div class="ilSequence" role="status">${t.words.map((_,j)=>`<span>${r.pick[j]===undefined?'·':t.tiles[r.pick[j]]}</span>`).join('')}</div>
 <div class="ilButtons">${t.tiles.map((w,j)=>ilBtn('Tile',w,j,'outline',r.pick.includes(j)?'disabled':'')).join('')}</div>
 <div class="ilButtons">${ilBtn('Undo','Annuler le dernier',0,'outline',r.pick.length?'':'disabled')+ilBtn('Check','Valider l’ordre',0,'solid',r.pick.length===t.words.length?'':'disabled')}</div>`
}
function ilRiddle(){
 const r=ilRun(),[q,h,w]=ilDefs[ilItem().def];
 $('#ilPlay').innerHTML=`<div class="ilRiddle">${q}<strong>${ilPhase==='verify'?w:r.hint?h+'…':'?'}</strong></div>
 <div class="ilButtons">${ilPhase==='verify'?ilBtn('Match','C’était mon mot',1,'solid')+ilBtn('Match','Autre mot ou aucun',0):(!r.hint?ilBtn('Hint','Une amorce'):'')+ilBtn('Reveal','Voir la réponse',0,'solid')}</div>
 <p>${ilPhase==='verify'?'Avais-tu retrouvé le mot exact avant de le voir ?':'Si le mot te vient, retiens-le avant de vérifier.'}</p>`
}
function ilNext(row){
 const r=ilRun();if(row)r.rows.push(row);
 r.at++;if(r.at<r.deck.length)return ilTrial();
 ilHalt();ilArchive[ilN]=r.rows;ilRuns[ilN]=null;ilSave(ilN);ilGo(ilN,2)
}
function ilAnswer(id,kind){
 if(!ilLive||!(id===0||id===1))return;
 const t=ilItem();
 if(ilPhase==='calc'){
 ilRun().calc=id===t.math[1];ilPhase='wait';$('#ilCalc').textContent='Réponse enregistrée.';return
 }
 if(ilPhase!=='choice')return;
 const ms=Math.round(performance.now()-ilClock);
 ilPhase='wait';
 if(ilN===5)return ilNext({tone:t.tone,answer:id});
 const ok=id===t.key;
 if(t.warm){
 $('#ilTip').textContent=ok?'Exact !':'La réponse attendue était « '+ilAnswers(ilN)[t.key]+' ».';
 all('#ilPlay .ilKey').forEach(el=>el.disabled=true);
 ilAfter(1050,()=>ilNext(null));return
 }
 ilNext({group:t.group,lang:t.lang||0,ms,ok,kind,answer:id,word:t.word,prime:t.prime,ink:t.ink})
}
// Vibration périodique modelée par trois enveloppes de résonance, avec fondus et crête bornée.
function ilVowel(ctx,n){
 const rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(.42*rate),rate),x=b.getChannelData(0),f=n/6;
 const centres=[290+510*f,2300-1090*f,3050-390*f];
 for(let k=1;k<=30;k++){
 const hz=k*121,gain=centres.reduce((a,c,i)=>a+[1,.62,.22][i]*Math.exp(-.5*((hz-c)/[68,99,135][i])**2),0)+.03/k;
 for(let j=0;j<x.length;j++)x[j]+=gain*Math.sin(2*Math.PI*hz*j/rate)
 }
 const peak=x.reduce((a,v)=>Math.max(a,Math.abs(v)),.01);
 for(let j=0;j<x.length;j++)x[j]*=.075*Math.min(1,j/(rate*.035),(x.length-j-1)/(rate*.05))/peak;
 return b
}
async function ilSound(n){
 const msg=$('#ilAudioMsg');if(!msg||ilSignal||ilPhase==='audio')return;
 const run=ilLive,gen=ilGen;
 const fail=()=>{
 if(gen!==ilGen)return;ilSignal=null;ilPhase=run?'listen':'';
 msg.textContent='Lecture impossible ici. Vérifie la sortie audio ou choisis une autre expérience.'
 };
 try{
 ilPhase='audio';if(run)all('#ilPlay .ilKey').forEach(el=>el.disabled=true);
 msg.textContent='Préparation du son…';
 if(!ilAudio||ilAudio.state==='closed')ilAudio=new (window.AudioContext||window.webkitAudioContext)();
 let timeout;
 try{await Promise.race([ilAudio.resume(),new Promise((_,reject)=>{timeout=setTimeout(reject,3000)})])}
 finally{clearTimeout(timeout)}
 if(gen!==ilGen)return;
 const src=ilAudio.createBufferSource();src.buffer=ilVowel(ilAudio,n);src.connect(ilAudio.destination);ilSignal=src;
 src.onended=()=>{
 if(gen!==ilGen)return;
 ilSignal=null;ilPhase=run?'choice':'';
 msg.textContent=run?'Quelle famille choisirais-tu ?':'Repère joué.';
 if(run){all('#ilPlay .ilKey').forEach(el=>el.disabled=false);$('#ilPlay .solid').textContent='Réécouter'}
 };
 src.start();msg.textContent='Lecture…'
 }catch{fail()}
}
function ilPlayAction(a,id,ev){
 if(!ilLive)return;
 const r=ilRun(),t=ilItem();
 if(a==='ilPause')return ilPause();
 if(a==='ilAnswer')return ilAnswer(id,ev.detail===0?'clavier':'pointeur');
 if(a==='ilSound'&&ilN===5&&['choice','listen'].includes(ilPhase))return ilSound(t.tone);
 if(ilPhase==='tiles'){
 if(a==='ilTile'&&!r.pick.includes(id))r.pick.push(id);
 else if(a==='ilUndo')r.pick.pop();
 else if(a==='ilCheck'&&r.pick.length===t.words.length){
 const seq=r.pick.map(j=>t.tiles[j]);return ilNext({words:t.words,seq,calc:r.calc,group:t.group,right:seq.filter((w,j)=>w===t.words[j]).length})
 }else return;
 return ilTiles()
 }
 if(ilPhase==='think'&&a==='ilFeel'){r.feel=id;ilPhase='hint';return ilRiddle()}
 if(ilPhase==='hint'&&a==='ilHint'){r.hint=true;return ilRiddle()}
 if(ilPhase==='hint'&&a==='ilReveal'){ilPhase='verify';return ilRiddle()}
 if(ilPhase==='verify'&&a==='ilMatch')return ilNext({def:t.def,feel:r.feel,hint:r.hint,found:!!id})
}
document.addEventListener('keydown',e=>{
 if(!ilLive||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,header'))return;
 const key=e.key.toLowerCase();
 if(key==='escape'){e.preventDefault();ilPause()}
 else if(key==='j'||key==='f'){
 e.preventDefault();if(!e.repeat)ilAnswer(key==='j'?1:0,'clavier')
 }
},true);
window.addEventListener('blur',ilPause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)ilPause()});
window.addEventListener('pagehide',ilHalt);
window.addEventListener('pageshow',e=>{if(e.persisted&&atlas==='illusions')ilRender()});

function ilValid(i,a){
 return Array.isArray(a)&&a.length===[16,24,24,6,6,14][i]&&a.every(r=>{
 if(!r||typeof r!=='object')return false;
 if(i<3)return Number.isSafeInteger(r.ms)&&r.ms>=0&&typeof r.ok==='boolean'&&[0,1].includes(r.answer)&&['clavier','pointeur'].includes(r.kind)
 &&[0,1,2].includes(r.lang)&&[0,1,2].includes(r.group)&&(i===1?typeof r.prime==='string'&&typeof r.word==='string':[0,1].includes(r.ink)&&[0,1].includes(r.word));
 if(i===3)return [0,1].includes(r.group)&&Number.isInteger(r.right)&&[r.seq,r.words].every(x=>Array.isArray(x)&&x.length<=5&&x.every(w=>ilPool.includes(w)));
 if(i===4)return Number.isInteger(r.def)&&!!ilDefs[r.def]&&[0,1,2].includes(r.feel)&&typeof r.found==='boolean'&&typeof r.hint==='boolean';
 return Number.isInteger(r.tone)&&r.tone>=0&&r.tone<7&&[0,1].includes(r.answer)
 })
}
function ilGet(i){
 if(ilArchive[i]===undefined){
 try{const a=JSON.parse(localStorage.getItem(ilKey(i))||'null');ilArchive[i]=ilValid(i,a)?a:null;if(a&&!ilArchive[i])ilBad.add(i)}
 catch{ilBad.add(i);ilArchive[i]=null}
 }
 return ilArchive[i]
}
function ilSave(i){
 const s=ilArchive[i]?JSON.stringify(ilArchive[i]):null;
 try{if(s)localStorage.setItem(ilKey(i),s);else localStorage.removeItem(ilKey(i));
 if(localStorage.getItem(ilKey(i))!==s)throw Error();ilBad.delete(i)}
 catch{ilBad.add(i)}
}
const ilDone=()=>ilList.filter(d=>ilGet(d.i));
const ilWarning=()=>ilBad.size?'Stockage local indisponible ou illisible. Sauvegarde ou suppression non confirmée pour les épreuves '+[...ilBad].map(i=>i+1).join(', ')+'. Copie le bilan avant de quitter.':'Le dernier bilan complet de chaque épreuve reste dans ce navigateur. Les séries en pause restent dans cet onglet jusqu’au rechargement.';
const ilUsable=r=>r.ok&&r.ms>=150&&r.ms<=5000;
function ilStats(rows){
 const t=rows.filter(ilUsable).map(r=>r.ms).sort((a,b)=>a-b),n=t.length;
 const med=n?Math.round((t[(n-1)>>1]+t[n>>1])/2):null;
 const errors=rows.filter(r=>!r.ok).length;
 return {med,n,label:(med===null?'Aucun temps':med+' ms')+' · '+n+' temps retenu'+(n>1?'s':'')+' · '+errors+' erreur'+(errors>1?'s':'')+' sur '+rows.length}
}
function ilSummary(i,a){
 const lines=[];
 if(i<3){
 const kinds=[...new Set(a.map(r=>r.kind))];
 const labels=i===1?['Liés','Sans lien prévu','Inventés']:['Accord','Conflit'];
 for(let lang=0;lang<(i===2?3:1);lang++){
 const subset=a.filter(r=>r.lang===lang),stats=labels.map((_,j)=>ilStats(subset.filter(r=>r.group===j)));
 const prefix=i===2?ilLanguages[lang]+' · ':'';
 stats.forEach((v,j)=>lines.push([prefix+labels[j],v.label,v.med]));
 const gap=stats[1].med-stats[0].med;
 lines.push([prefix+(i===1?'Sans lien − liés':'Conflit − accord'),kinds.length>1?'Comparaison suspendue, plusieurs modes de réponse.':Math.min(stats[0].n,stats[1].n)<3?'Comparaison suspendue, moins de 3 temps dans un groupe.':gap===0?'Médianes identiques.':(gap>0?'+':'−')+Math.abs(gap)+' ms · '+(gap>0?'plus lent':'plus rapide')+(i===1?' sans lien prévu.':' en conflit.')])
 }
 lines.push(['Mode de réponse',kinds.join(' et ')],['Hors plage','Réponses correctes hors de 150 à 5 000 ms · '+a.filter(r=>r.ok&&!ilUsable(r)).length])
 }else if(i===3){
 for(const g of [0,1]){
 const rows=a.filter(r=>r.group===g);
 lines.push([g?'Avec calcul':'Sans calcul',rows.reduce((n,r)=>n+r.right,0)+' / '+rows.reduce((n,r)=>n+r.words.length,0)+' mots bien placés · '+rows.filter(r=>r.right===r.words.length).length+' séries exactes sur '+rows.length])
 }
 lines.push(['Calculs',a.filter(r=>r.calc===true).length+' justes sur 3 · '+a.filter(r=>r.group&&r.calc===null).length+' sans réponse.'])
 }else if(i===4){
 const close=a.filter(r=>r.feel===1),cue=close.filter(r=>r.hint);
 lines.push(['Mot déjà en tête',a.filter(r=>r.feel===0).length+' / 6'],['Tout près…',close.length+' / 6'],['Aucune idée',a.filter(r=>r.feel===2).length+' / 6'],
 ['Après un indice',cue.length?'Mots retrouvés après « Tout près » avec indice · '+cue.filter(r=>r.found).length+' / '+cue.length:'Aucun essai « Tout près » avec indice.'],['Autoévaluation',a.filter(r=>r.found).length+' / 6 mots exacts déclarés avant la révélation.'])
 }else{
 for(let j=0;j<7;j++){
 const n=a.filter(r=>r.tone===j&&r.answer===1).length;
 lines.push(['Son '+(j+1)+(j===0?' · côté i':j===6?' · côté a':''),n+' « a » · '+(2-n)+' « i »'])
 }
 }
 return lines
}
function ilTrace(i,a){
 return a.map((r,j)=>{
 let s;
 if(i<3)s=(i===1?r.prime+' → '+r.word:ilColours[r.lang][r.word]+' en '+ilAnswers(0)[r.ink].toLowerCase())+' · '+ilAnswers(i)[r.answer]+' · '+r.kind+' · '+r.ms+' ms · '+(r.ok?ilUsable(r)?'retenu':'hors plage':'erreur');
 if(i===3)s=(r.group?'Calcul':'Attente')+' · '+r.words.join(' → ')+' / ton ordre · '+r.seq.join(' → ')+' · '+r.right+'/'+r.words.length+(r.group?' · calcul '+(r.calc===null?'sans réponse':r.calc?'réussi':'manqué'):'');
 if(i===4)s=ilDefs[r.def][2]+' · '+['Je l’ai','Tout près','Aucune idée'][r.feel]+(r.hint?' · avec indice':' · sans indice')+' · '+(r.found?'retrouvé':'autre ou aucun');
 if(i===5)s='Son '+(r.tone+1)+' · « '+ilAnswers(i)[r.answer]+' »';
 return (j+1)+'. '+s
 })
}
const ilLimit='Démonstration personnelle sur une courte série. Aucun diagnostic, aucune norme de niveau.';
const ilTiming='Médianes des réponses correctes de 150 à 5 000 ms incluses. Ces bornes sont des choix du jeu. Le matériel, l’entraînement et les distractions influencent le résultat. Un écart faible ou inversé est possible.';
function ilReport(list){
 return ['Atlas HODACE · Laboratoire des illusions linguistiques · '+version,ilLimit,...list.map(d=>{
 const r=ilGet(d.i);
 return ['','Épreuve '+(d.i+1)+' · '+d.title+' — '+d.effect,...ilSummary(d.i,r).map(([k,v])=>k+' — '+v),d.i<3?ilTiming:'',d.why,d.url,'Détail des essais',...ilTrace(d.i,r)].filter(Boolean).join('\n')
 })].join('\n\n')
}
const ilCopyBox=()=>'<div id="ilMessage" role="status"></div><textarea hidden readonly rows="6" id="ilCopyText" aria-label="Bilan à copier"></textarea>';
function ilResult(d){
 const a=ilGet(d.i),lines=ilSummary(d.i,a),max=Math.max(1,...lines.map(x=>x[2]||0));
 return `<section class="vtCard ilReport"><div class="ilLine"><div><div class="trKicker">Sous la loupe · ${d.count}</div><h2>${d.effect}</h2></div>${ilBtn('Copy',icon('note')+' Copier mon bilan')}</div>${ilCopyBox()}
 <div class="ilFacts">${lines.map(([k,v,med],j)=>`<div><b>${esc(k)}</b><span>${esc(v)}${med?`<span class="ilMeter" aria-hidden="true"><i style="width:${100*med/max}%"></i></span>`:""}</span>${d.i===5?`<span class="ilDots" aria-hidden="true">${a.filter(r=>r.tone===j).map(r=>`<i class="ilDot${r.answer}">${ilAnswers(5)[r.answer]}</i>`).join('')}</span>`:''}</div>`).join('')}</div>
 ${d.i<3?`<p>${ilTiming} Les barres indiquent les médianes sur une échelle commune à cette série, de zéro à la plus grande médiane.</p>`:''}
 <p>${d.why}</p><p><a href="${d.url}" target="_blank" rel="noopener noreferrer">Étude de référence · ${d.author} ↗</a></p>
 <aside class="ilQuip"><b>Pr. Miaou</b> « ${d.joke} »</aside>
 <details><summary>Revoir les ${a.length} essais</summary>${ilTrace(d.i,a).map(x=>`<p>${esc(x)}</p>`).join('')}</details>
 <p>${ilLimit}</p><div class="vtRow">${ilBtn('Open','Rejouer',d.i)+ilBtn('Random','Une autre épreuve '+icon('east'),0,'solid')+ilBtn('Clear','Effacer ce bilan',d.i,'ilLink')}</div>
 </section><section class="vtCard ilRelated"><h2>Pour continuer dans l’Atlas</h2><p>Quelques rapprochements thématiques avec les projets HODACE. Les jeux sont indépendants des protocoles de recherche.</p>
 ${d.dc.map(n=>`<div class="ilLine"><strong>DC${n} · ${esc(docs[n-1].title)}</strong><div class="vtRow">${b('detail','Fiche DC'+n,'outline',tagAttr(n))+labBtn('Open','Au labo',n)}</div></div>`).join('')}</section>`
}

const ilHash=()=>ilView===0?'#illusions':ilView===3?'#illusions-carnet':'#illusions-'+(ilN+1)+(ilView===2?'-bilan':'');
const ilLink=n=>ilBtn('Open',icon('ilEye')+' Illusions linguistiques',ilList.findIndex(d=>d.dc.includes(n)));
function ilRestore(n,v){
 ilN=ilList[n]&&Number.isInteger(n)?n:0;ilView=[1,2,3].includes(v)?v:0;
 if(ilView===2&&!ilGet(ilN))ilView=1
}
function ilRoute(){
 const m=location.hash.match(/^#illusions(?:-(?:carnet|([1-6])(-bilan)?))?$/i);
 if(!m)return false;
 ilRestore(+m[1]-1,/carnet$/i.test(m[0])?3:m[2]?2:m[1]?1:0);setAtlas('illusions');return true
}
function ilGo(n=0,v=0){
 rememberHere();ilRestore(n,v);setAtlas('illusions');finishWalk();$('#ilTitle')?.focus({preventScroll:true})
}
function ilHall(){
 return `<section class="vtCard ilIntro"><div>
 <div class="trKicker">Tour de chauffe · Sans chrono</div>
 <h2>Que lis-tu au milieu ?</h2>
 <div class="ilSign" aria-hidden="true"><span>A</span>${ilGlyph}<span>C</span></div>
 <div class="vtRow">${ilBtn('Trick','Changer le décor '+icon('east'),0,'solid','aria-label="Changer le décor du signe central"')}</div>
 <p id="ilSecret" role="status">Observe le signe central, puis change ses voisins.</p>
 </div><div class="ilShow">${ilScene()}
 ${ilBtn('Freeze',ilFreeze?'Animer':'Pause',0,'ilFreeze')}</div></section>
 <div class="ilLine ilSub"><h2>À toi de jouer</h2><p>Six expériences indépendantes · Souris, clavier ou tactile</p></div>
 <div class="ilGrid">${ilList.map(d=>ilBtn('Open',`${ilPoster(d.i)}<span class="ilInfo"><small>0${d.i+1} · ${d.count}</small><strong>${d.title}</strong><span>${d.prompt}</span><b>${ilRuns[d.i]?'Reprendre':ilGet(d.i)?'Rejouer · bilan disponible':d.i===5?'Son facultatif':'Découvrir'} →</b></span>`,d.i,'ilCard')).join('')}</div>
 <p class="ilFoot">${ilLimit} Chaque débriefing indique le phénomène étudié, ses limites et une publication. Le tour visuel d’entrée joue sur <a target="_blank" rel="noopener noreferrer" href="https://ruccs.rutgers.edu/images/personal-zenon-pylyshyn/docs/TreismanReadings/06-Kahneman-2003.pdf#page=8">l’ambiguïté d’un signe selon son contexte ↗</a>.</p>`
}
function ilPrep(d){
 const r=ilRun();
 return `<section class="vtCard ilPrep"><div class="ilPrepArt">${ilPoster(d.i)}<span>Épreuve 0${d.i+1} · ${d.count}</span></div><div>
 <h2>${d.prompt}</h2><p>${d.rule}</p>
 ${d.i<3?`<div class="ilButtons">${ilAnswers(d.i).map((w,j)=>`<span class="ilKey ${d.i===1?'':j?'ilBlue':'ilRed'}"><kbd>${j?'J':'F'}</kbd> ${w}</span>`).join('')}</div>
 <p>Deux essais guidés, puis la série. Réponds dès que tu as choisi, avec les mêmes commandes du début à la fin. Pour les touches F et J, un seul appui par mot. Les temps sont approximatifs.</p>`:''}
 ${d.i===5?`<div class="vtRow">${ilBtn('Ref',icon('cxSound')+' Repère « i »',0)+ilBtn('Ref',icon('cxSound')+' Repère « a »',6)}</div><p role="status" id="ilAudioMsg">Sons synthétiques, sans microphone. Le test démarre en silence.</p>`:''}
 ${r?`<aside class="ilQuip">Série en pause · ${r.rows.length} réponses conservées. L’essai interrompu sera rejoué.</aside>`:''}
 <div class="vtRow">${ilBtn('Start',(r?'Reprendre':'Commencer')+' '+icon('east'),0,'solid')+(r?ilBtn('Restart','Recommencer'): '')+(ilGet(d.i)?ilBtn('Result','Dernier bilan',d.i):'')}</div>
 <p class="ilFoot">Pause ou Échap suspend la série. Seule une série terminée remplace le bilan précédent.</p>
 </div></section>`
}
function ilBook(){
 const list=ilDone();
 return `<section class="vtCard ilReport"><div class="ilLine"><h2>Mon carnet · ${list.length}/6</h2>${ilBtn('Copy',icon('note')+' Copier mon bilan complet',0,'solid',list.length?'':'disabled')}</div>
 <p>La copie comprend les derniers résultats terminés, essai par essai, et les références. Les séries en pause restent hors du bilan.</p>${ilCopyBox()}
 ${ilList.map(d=>`<div class="ilLine ilBookRow"><span><strong>0${d.i+1} · ${d.title}</strong><p>${ilGet(d.i)?ilGet(d.i).length+' essais · '+d.effect:'Aucun bilan'}${ilRuns[d.i]?' · série en pause':''}</p></span><div class="vtRow">${ilGet(d.i)?ilBtn('Result','Voir mon bilan',d.i)+ilBtn('Clear','Effacer',d.i,'ilLink'):''}${ilBtn('Open',ilRuns[d.i]?'Reprendre':ilGet(d.i)?'Rejouer':'Découvrir',d.i)}</div></div>`).join('')}
 </section>`
}
function ilRender(){
 const d=ilList[ilN],n=ilDone().length;
 if(ilView===2&&!ilGet(ilN))ilView=1;
 host.className='ilHost';
 host.innerHTML=`<div class="vtWrap ilWrap ${ilFreeze?'ilStill':''}">
 <div class="vtHead"><div><div class="trKicker">${ilView?'Laboratoire des illusions linguistiques':'Explorer · À toi de servir de cobaye'}</div>
 <h1 id="ilTitle" tabindex="-1">${ilView===0?'Le laboratoire des illusions linguistiques':ilView===3?'Mes expériences':d.title}</h1></div>
 <div class="vtRow">${ilView?ilBtn('Home',icon('west')+' Les six épreuves'):''}${ilView!==3?ilBtn('Book',icon('book')+' Mon carnet · '+n+'/6'):''}${ilView===0?ilBtn('Random',icon('magic')+' Surprends-moi !',0,'solid'):''}</div></div>
 <div id="ilWork">${ilView===0?ilHall():ilView===1?ilPrep(d):ilView===2?ilResult(d):ilBook()}</div>
 <small id="ilLocal" role="status">${ilWarning()}</small></div>`
}
async function ilAction(a,el,event){
 const id=+el.dataset.id;
 if(a==='ilHome')return ilGo();
 if(a==='ilBook')return ilGo(0,3);
 if(a==='ilOpen')return ilGo(id,1);
 if(a==='ilResult')return ilGo(id,2);
 if(a==='ilRandom'){
 const rest=ilList.filter(d=>ilView===0||d.i!==ilN),pool=rest.filter(d=>!ilGet(d.i));
 return ilGo(ilPick(pool.length?pool:rest).i,1)
 }
 if(ilLive)return ilPlayAction(a,id,event);
 if(a==='ilFreeze'){
 ilFreeze=!ilFreeze;$('.ilWrap').classList.toggle('ilStill',ilFreeze);el.textContent=ilFreeze?'Animer':'Pause';return
 }
 if(a==='ilTrick'){
 const [l,r]=all('.ilSign span'),num=l.textContent==='A';l.textContent=num?'12':'A';r.textContent=num?'14':'C';
 $('#ilSecret').textContent=num?'B ou 13 ? Le tracé central est resté identique. Seul le contexte a changé.':'Retour aux lettres. Arrives-tu encore à lire 13 ?';return
 }
 if(a==='ilRef')return ilSound(id);
 if(a==='ilStart'||a==='ilRestart'){
 if(a==='ilRestart'){
 if(!confirm('Recommencer cette série en perdant les essais en pause ? Le dernier bilan terminé reste disponible.'))return;
 ilRuns[ilN]=null
 }
 ilHalt();ilStart();return
 }
 if(a==='ilClear'&&confirm('Effacer le bilan de « '+ilList[id].title+' » dans ce navigateur ?')){
 ilArchive[id]=null;ilSave(id);ilRender();finishWalk(false);return
 }
 if(a==='ilCopy'){
 const msg=$('#ilMessage'),out=$('#ilCopyText'),text=ilReport(ilView===3?ilDone():[ilList[ilN]]);
 out.hidden=true;try{await navigator.clipboard.writeText(text);msg.textContent='Bilan copié avec le détail des essais.'}
 catch{out.value=text;out.hidden=false;out.focus();out.select();msg.textContent='Copie le bilan avec Ctrl+C ou ⌘C.'}
 }
}
