const fields=['Intelligence artificielle','Informatique','Linguistique','Psycholinguistique','Neurosciences','Didactique','Inclusion','Expérimentation','Analyse quantitative','Analyse qualitative'];
const practices=['Concevoir un outil pédagogique','Analyser un corpus','Mener des entretiens','Observer sur le terrain','Enregistrer et analyser la voix','Mesurer l’activité cérébrale','Faire passer des tests','Étudier les gestes et le regard','Construire un questionnaire','Concevoir des activités pédagogiques'];
const publics=['Apprenants de langues','Bilingues et plurilingues','Adultes vieillissants','Personnes sourdes ou malentendantes','Élèves et familles','Enseignants','Interprètes et patients','Personnes présentant un trouble de la fluence'];
const assets=['Enseignement des langues','Linguistique appliquée','Psychologie ou cognition','Statistiques','Programmation et données','Phonétique','Recherche qualitative','Traduction ou interprétation','Conception pédagogique numérique','Expérimentation humaine'];
const skillsHint=['direction d’activités pédagogiques','analyse des usages langagiers','psychologie expérimentale','analyse statistique','programmation','analyse phonétique','enquêtes qualitatives','traduction ou interprétation','ingénierie pédagogique','expérimentation avec des participants'];
// Axis order is the order of fields. Method, population and experience lists contain zero-based option indices.
const profiles=[
 ['0023310332','2568','01','123469','Des entretiens et des mesures cérébrales pour étudier la parole intérieure.'],
 ['0023310331','56','01','123459','L’écoute en temps réel, du signal EEG aux réponses des participants.'],
 ['0122122233','123468','02','01236','Un suivi de cours de langue qui associe données cliniques et productions orales.'],
 ['0013210331','56','12','12349','Des expériences de régulation émotionnelle en deux langues, avec un volet IRM exploratoire.'],
 ['0121122332','346','07','1359','Des mesures articulatoires et acoustiques, complétées par la parole des participants.'],
 ['0233210332','256','01','123459','Des mesures de distance lexicale mises à l’épreuve par les auditeurs et par EEG.'],
 ['3222030331','0469','0','0134589','Une expérimentation pédagogique où le retour vocal automatisé soutient la prononciation.'],
 ['3222030331','0469','0','134589','La synthèse vocale personnalisée au service d’un entraînement par imitation.'],
 ['3231030123','1489','0','013468','Des échanges avec des agents vocaux étudiés à partir de corpus et de questionnaires.'],
 ['3331020231','146','0','1345','Des modèles informatiques pour évaluer la parole spontanée à partir de conversations.'],
 ['2121033223','023689','035','0168','La conception participative d’un outil multimodal pour rendre l’anglais oral accessible.'],
 ['0032023123','1238','01','167','Des interactions plurilingues observées sous l’angle des émotions et de la participation.'],
 ['0021033023','1238','145','0136','Une enquête sur les pratiques scolaires, les politiques et la formation des enseignants.'],
 ['0131023223','137','16','167','Les regards et les gestes éclairent la coordination des échanges en consultation.'],
 ['0122031332','34678','0','123569','Un entraînement corporel et vocal suivi par des mesures de prosodie et de physiologie.']
].map(([scale,m,p,s,why])=>({v:[...scale].map(Number),m,p,s,why}));
const languagePages=[5,4,4,6,4,4,5,4,3,4,4,4,5,4,4];
const countries=['France','Italie','Espagne','Roumanie'],langs=['Anglais','Français','Espagnol','Italien','Roumain','Portugais','Catalan','Autre langue romane'];
const qsteps=['Sujets','Méthodes','Publics','Parcours','Langues','Mobilité','Résultats'];
const qdesc=[
 ['Qu’aimerais-tu approfondir ?','Imagine trois ans de recherche. Quels domaines te donneraient envie de continuer même les jours où les résultats se font attendre ?'],
 ['À quoi ressemblerait ta semaine idéale ?','Pense aux gestes de recherche que tu voudrais pratiquer régulièrement, même si tu dois encore les apprendre.'],
 ['Avec qui voudrais-tu travailler ?','Quels publics ou contextes humains donneraient du sens à ta recherche ?'],
 ['Sur quoi peux-tu déjà t’appuyer ?','Quelles compétences peux-tu illustrer par un exemple concret ? Ajoute ensuite les domaines que tu as déjà travaillés. Un point par compétence pertinente et jusqu’à deux pour ton domaine le plus proche, avec un plafond de quatre points. Les deux rubriques sont facultatives.'],
 ['Dans quelles langues travailles-tu ?','Indique les niveaux que tu estimes pouvoir justifier. Les formulations comme « anglais courant » restent à apprécier avec les équipes.'],
 ['Où pourrais-tu mener ta thèse ?','Choisis tes destinations, puis vérifie séparément les conditions communes. Laisser une question ouverte ne te pénalise pas.']
];
const rankStore='phd.hodace.orientation.v1';
function blankProfile(){return {picks:[[],[],[],[]],levels:[],moves:[],places:[],degree:'',doctor:'',weight:[3,2,2],any:[false,false,true],mix:30,track:[],step:0}}
let answers=blankProfile(),quizPage=0,rememberQuiz=false,limitRanks=false,compareAxis=-1,diffMode=false;
let cachedProfile=read(rankStore);
function validAnswers(x){
 return x&&Array.isArray(x.picks)&&x.picks.length===4&&x.picks.every((row,i)=>Array.isArray(row)&&row.every(n=>Number.isInteger(n)&&n>=0&&n<[10,10,8,10][i]))&&Array.isArray(x.weight)&&x.weight.length===3&&x.weight.every(n=>Number.isInteger(n)&&n>=0&&n<=5)&&[x.levels,x.moves,x.places].every(Array.isArray)&&Number.isInteger(x.step)&&x.step>=0&&x.step<=6
 &&(x.any===undefined||Array.isArray(x.any)&&x.any.length===3&&x.any.every(n=>typeof n==='boolean'))
 &&(x.mix===undefined||Number.isInteger(x.mix)&&x.mix>=0&&x.mix<=100&&x.mix%5===0)
 &&(x.track===undefined||Array.isArray(x.track)&&x.track.length<=12&&x.track.every(n=>n==null||['','1','2','3'].includes(n)))
}
if(validAnswers(cachedProfile)){answers={...blankProfile(),...cachedProfile};rememberQuiz=true;quizPage=answers.step}
function saveAnswers(){
 if(!rememberQuiz||rewinding)return;
 try{answers.step=quizPage;let ser=JSON.stringify(answers);localStorage.setItem(rankStore,ser);if(localStorage.getItem(rankStore)!==ser)throw Error()}
 catch{rememberQuiz=false;let warn=$('#quizStatus');if($('#keepQuiz'))$('#keepQuiz').checked=false;if(warn)warn.textContent='Sauvegarde impossible. Tes réponses restent dans cet onglet.'}
}
function unstore(){
 try{localStorage.removeItem(rankStore);if(localStorage.getItem(rankStore)!==null)throw Error();rememberQuiz=false;return true}
 catch{$('#quizStatus').textContent='Impossible de vérifier la suppression dans ce navigateur.';return false}
}
const grades=['Non repéré','Secondaire','Important','Central'];
const metricNames=['Sujets','Méthodes','Publics'];
// Distinct domains for academic and professional experience. The two lists per project represent close and adjacent domains.
const domains=['Didactique des langues','Intercompréhension et plurilinguisme','IA et apprentissage des langues','Informatique et données','Phonétique et technologies vocales','Corpus et interactions','Psychologie et cognition','Neurosciences','Inclusion et accessibilité','Éducation et formation','Traduction et interprétation','Santé et langage'];
const backgroundMap=[
 ['67','0145'],['467','035'],['06b','14589'],['167','5b'],['4b','0568'],
 ['1347','056'],['024','3569'],['024','3569'],['025','1349'],['345','02'],
 ['0289','145'],['15','069a'],['189','05'],['5ab','168'],['045','69']
];
const stages=['À préciser','Formation suivie','Mémoire ou recherche','Projet ou métier'];
function profileFit(d,ans){
 let p=profiles[d.id-1],s=ans.picks[3],skills=s.filter(i=>p.s.includes(String(i))),tracks=[];
 let [direct,near]=backgroundMap[d.id-1];
 domains.forEach((name,i)=>{
 const level=+ans.track?.[i];if(!level)return;
 const key=i.toString(16),rel=direct.includes(key)?1:near.includes(key) ? .5 : 0;
 tracks.push({name,level,rel,v:rel*(level===1 ? .5 : 1)})
 });
 const skill=s.length?Math.min(skills.length,4):null;
 const track=tracks.length?2*Math.max(...tracks.map(t=>t.v)):null;
 // A new skill or domain never reduces the points already earned.
 const fit=skill==null&&track==null?null:Math.min(4,(skill||0)+(track||0))/4;
 return {skill,track,tracks,fit}
}
function credits(n){return n==null?'—':String(n).replace('.',',')+(n>1?' pts':' pt')}
const percent=v=>v==null?'—':Math.round(100*v)+' %';
function modeText(k,ans=answers){return ans.any[k]?'Au choix':'Ensemble'}
function fitText(x){return 'Envies '+percent(x.science)+' · Acquis '+percent(x.fit)}
function scoreBar(x){
 return `<span class="twinQ">${[x.science,x.fit].map((v,i)=>`<span>${i?'Acquis':'Envies'} <b>${percent(v)}</b><i><em style="width:${100*(v||0)}%"></em></i></span>`).join('')}</span>`
}
function trackDetail(x){
 return x.tracks.sort((a,b)=>b.v-a.v).map(t=>t.name+' ('+stages[t.level].toLowerCase()+', '+['lien non repéré','domaine voisin','lien direct'][2*t.rel]+' · '+credits(2*t.v)+')').join(' · ')
}
function scoreDetail(x){
 return `<p><b>Envies · ${percent(x.science)} &nbsp; / &nbsp; Acquis · ${percent(x.fit)}</b><br>${x.fit==null?'Renseigne ton parcours à l’étape 4 pour le prendre en compte.':x.science==null?'Classement sur les acquis seuls.':'Part du parcours dans la note globale · '+x.mix+' %'}</p>
 <p><b>Acquis détaillés · ${x.fit==null?'à préciser':credits(4*x.fit)+' sur 4'}</b><br>Un point par compétence et jusqu’à deux pour le meilleur domaine. Le cumul est plafonné à quatre.</p>
 <p><b>Compétences · ${credits(x.skill)}</b> ${facts(x.d,'pro')}<br>${x.assetsYes.join(' · ')||(x.skill==null?'Non renseignées':'Aucune correspondance repérée parmi tes choix.')}</p>
 ${x.explore.length?`<p><b>Pistes à documenter</b> · ${x.explore.join(', ')}</p>`:''}
 <p><b>Domaines déjà travaillés · ${credits(x.track)}</b> ${facts(x.d,'des')}<br>${trackDetail(x)||'Non renseignés'}</p>`
}
function fitControls(){
 return `<div class="blendQ"><div class="blendHead"><b>Mon classement</b>${b('qStep','Compléter mon parcours','qinline',tagAttr(3))}</div>
 <div class="balanceQ"><span>Envies <output id="wantPart"></output></span><span>Acquis <output id="fitPart"></output></span></div>
 <input type="range" min="0" max="100" step="5" id="mixQ" aria-label="Part des acquis dans le classement" value="${answers.mix}">
 <div class="smallQ" id="mixHint"></div></div>`
}
function updateMix(){
 const x=scoreProject(docs[0]),mix=$('#mixQ');
 const a=x.science!=null,c=x.fit!=null;
 mix.disabled=!(a&&c);
 $('#fitPart').textContent=c?x.mix+' %':'—';
 $('#wantPart').textContent=a?(100-x.mix)+' %':'—';
 $('#mixHint').textContent=!a&&!c?'Choisis un centre d’intérêt ou renseigne ton parcours.':!c?'Tes envies seules comptent. Ajoute des compétences ou un domaine à l’étape 4.':!a?'Tes acquis seuls comptent. Active un critère d’intérêt pour les combiner.':'Déplace le curseur pour donner plus de poids à tes envies ou à tes acquis.';
 mix.setAttribute('aria-valuetext',mix.disabled?$('#mixHint').textContent:'Acquis '+x.mix+' %, envies '+(100-x.mix)+' %')
}
function modeChoice(k){
 return `<label class="modeQ"><span>${metricNames[k]}</span><select data-mode="${k}" aria-label="Combiner · ${metricNames[k]}">${options([['one','Au choix'],['all','Ensemble']],answers.any[k]?'one':'all')}</select></label>`
}
function bindModes(){
 all('[data-mode]').forEach(n=>n.onchange=()=>{answers.any[+n.dataset.mode]=n.value==='one';saveAnswers();updateScores()});
 if($('#mixQ'))$('#mixQ').oninput=e=>{answers.mix=+e.target.value;saveAnswers();updateScores()};
}

function scoreProject(d,ans=answers){
 const p=profiles[d.id-1],raw=[p.v,...[p.m,p.p].map((set,k)=>[practices,publics][k].map((_,i)=>set.includes(String(i))?3:0))];
 // DC9 adapts platforms and may assess speaking, without guaranteeing either tool development or formal testing.
 if(d.id===9){raw[1][0]=1.5;raw[1][6]=1.5}
 let denom=0,num=0;
 let parts=raw.map((row,k)=>{
 let chosen=ans.picks[k],w=ans.weight[k];
 let hits=chosen.map(i=>({title:[fields,practices,publics][k][i],v:row[i]}));
 if(!hits.length)return null;
 let v=ans.any[k]?Math.max(...hits.map(h=>h.v))/3:hits.reduce((t,h)=>t+h.v,0)/(3*hits.length);
 denom+=w;num+=w*v;return {v,hits,w}
 });
 let flags=[],checks=[];
 const bad=(ok,s)=>{if(ok)flags.push(s)};
 if(!ans.degree)checks.push('Diplôme');else bad(ans.degree==='no','Master ou équivalent à obtenir avant inscription');
 if(!ans.doctor)checks.push('Statut doctoral');else bad(ans.doctor==='yes','Doctorat déjà détenu ou soutenu');
 let mobility=ans.moves[countries.indexOf(d.country)];
 if(!mobility)checks.push('Mobilité en '+d.country);else bad(mobility==='over','Mobilité MSCA · plus de 12 mois en '+d.country);
 function minimum(i,n){
 let lvl=ans.levels[i];let label=langs[i]+' '+['','','','','B2','C1','C2'][n];
 if(!lvl)checks.push(label);else bad(+lvl<n,label+' à atteindre')
 }
 minimum(0,[7,10].includes(d.id)?5:4);
 if([1,2,10,11,15].includes(d.id))minimum(1,4);
 if([1,14,15].includes(d.id))minimum(3,4);
 if([3,5].includes(d.id))minimum(3,6);
 if([6,12].includes(d.id)){
 let rom=langs.slice(1).map((_,j)=>+ans.levels[j+1]||0);
 let needs=d.id===12?'Deux langues romanes B2':'Deux langues romanes';
 if(rom.filter(x=>x>=(d.id===12?4:2)).length<2){
 if(rom.every(Boolean))flags.push(needs+' à atteindre');else checks.push(needs)
 }}
 if([1,2,4,6,8,11,13].includes(d.id))checks.push('Aisance exigée en contexte de recherche');
 if(d.id===2)checks.push('Français et italien avancés');
 if(d.id===13){
 if(+ans.levels[2]===1&&+ans.levels[3]===1)flags.push('Espagnol ou italien de terrain à acquérir');else checks.push('Espagnol ou italien de terrain')
 }
 if(d.id===2&&+ans.levels[3]===1)flags.push('Italien à acquérir');
 if([3,9,14].includes(d.id))checks.push('Diplôme obtenu à la clôture et ancienneté');
 let assetsYes=ans.picks[3].filter(i=>p.s.includes(String(i))).map(i=>assets[i]);
 let explore=[...p.s].filter(i=>!ans.picks[3].includes(+i)).map(i=>skillsHint[i]);
 const science=denom?num/denom:null,career=profileFit(d,ans);
 const mix=career.fit==null?0:science==null?100:ans.mix;
 const score=science==null&&career.fit==null?null:Math.round((science??0)*(100-mix)+(career.fit??0)*mix+1e-10);
 return {d,p,parts,science,...career,mix,score,flags,checks,assetsYes,explore,wanted:!ans.places.length||ans.places.includes(countries.indexOf(d.country))}
}
function ranking(ans=answers){return docs.map(d=>scoreProject(d,ans)).sort((a,b)=>b.score-a.score||a.d.id-b.d.id)}
function compassArt(n){
 let ray=Array.from({length:60},(_,i)=>`<path transform="rotate(${6*i})" d="M0 -94v${i%5?4:10}" stroke="${i%5?'#71a9bc':'#ffe6b4'}" stroke-width="1.5"/>`).join('');
 return `<svg class="compassArt" viewBox="-125 -125 250 250" aria-hidden="true"><circle r="112" fill="#fff" fill-opacity=".035" stroke="#658ea4" stroke-dasharray="2 6"/><circle r="100" fill="#123d58" stroke="#71a7b9"/>${ray}<circle r="55" fill="none" stroke="#416881"/><path fill="#4a7489" d="M0-80L9-9 80 0 9 9 0 80-9 9-80 0-9-9Z"/><g transform="rotate(${n*52+28})"><path d="M0-81L14 0 0 81-14 0Z" fill="#d2ebeb"/><path d="M0-81L14 0H-14Z" fill="#ff985e"/><path d="M0-81V81L14 0Z" fill="#082742" opacity=".23"/></g><circle r="9" fill="#ffdb9c"/><circle r="4" fill="#133b55"/></svg>`
}
const pickNames=[fields,practices,publics,assets];
function pickButtons(k){
 let arr=k===4?answers.places:answers.picks[k],labels=k===4?countries:pickNames[k];
 return `<div class="qoptions">${labels.map((t,i)=>b('qPick','<i aria-hidden="true">'+(arr.includes(i)?'✓':'')+'</i>'+t,'qchoice',tagAttr(i)+' data-group="'+k+'" aria-pressed="'+arr.includes(i)+'"')).join('')}</div>`
}
function qSelect(name,key,idx,items){
 let val=idx<0?answers[key]:answers[key][idx];
 return `<label>${name}<select data-answer="${key}" data-index="${idx}">${options([['','À préciser'],...items],val||'')}</select></label>`
}
function formPage(k){
 let content='';
 if(k<3)content='<div class="qModes">'+modeChoice(k)+'<span>Au choix retient la meilleure correspondance. Ensemble fait la moyenne de tes choix.</span></div>'+pickButtons(k);
 if(k===3)content=`<h3>Mes compétences</h3>${pickButtons(3)}<h3>Mes domaines d’expérience</h3><p class="fine">Indique tes domaines, même en dehors de tes études. Un mémoire et une réalisation professionnelle ont le même poids. Seul le meilleur lien avec le projet est retenu.</p><div class="qfields">${domains.map((s,i)=>qSelect(s,'track',i,stages.slice(1).map((label,j)=>[j+1,label]))).join('')}</div>`;
 if(k===4)content=`<div class="qfields">${langs.map((s,i)=>qSelect(s,'levels',i,[[1,'Aucun'],[2,'A1'],[2.5,'A2'],[3,'B1'],[4,'B2'],[5,'C1'],[6,'C2']])).join('')}</div><p class="fine">Le réseau demande au moins B2 en anglais. Certains projets exigent davantage. Indique les langues romanes pour les projets DC6 et DC12.</p>`;
 if(k===5)content=`<h3>Destinations souhaitées</h3><p class="fine">Sans choix, tous les pays sont envisagés.</p>${pickButtons(4)}
 <h3>Règle de mobilité MSCA</h3><p>Dans les 36 mois précédant la date de recrutement, combien de temps auras-tu résidé ou exercé ton activité principale dans chaque pays ? Compte les périodes simultanées une fois. Exclus les vacances, le service national obligatoire et les périodes de procédure de reconnaissance du statut de réfugié visées par l’appel.</p>
 <div class="qfields">${countries.map((s,i)=>qSelect(s,'moves',i,[['ok','12 mois ou moins'],['over','Plus de 12 mois']])).join('')}</div>
 <h3>Diplômes</h3><div class="qfields">${qSelect('Master ou équivalent avant inscription','degree',-1,[['yes','Acquis ou prévu'],['no','Non']])+qSelect('Doctorat obtenu ou soutenu au recrutement','doctor',-1,[['no','Non'],['yes','Oui']])}</div><p class="fine">Vérifie les conditions locales et les dates avec les équipes. ${sourceLink()}</p>`;
 return `<div class="over">Étape ${k+1} sur 6 &nbsp; / &nbsp; ${qsteps[k]}</div><h2>${qdesc[k][0]}</h2><p>${qdesc[k][1]}</p>${k<4?'<div class="qcount"></div>':''}${content}<div id="quizStatus" role="status"></div>
 <div class="qfooter">${k?b('qStep','‹ Précédent','outline',tagAttr(k-1)):'<span></span>'}${b('qStep',k===5?'Voir mes affinités →':'Continuer →','solid',tagAttr(k+1))}</div>`
}
function scoreRing(score){return `<span class="scoreRing" style="--pct:${score||0}%"><b>${score??'–'}<small>/100</small></b></span>`}
function methodInfo(){return `<details class="guideQ"><summary>Comment lire les scores et le radar ?</summary><p>Ces repères éditoriaux s’appuient sur les descriptions, les méthodes et les profils des 15 PDF. Le radar indique la place de chaque dimension dans le projet selon notre lecture. 0 signifie « non repéré », 1 « secondaire », 2 « important », 3 « central ». Un zéro ne prouve pas une absence.</p><p><b>Envies.</b> Pour les sujets, chaque valeur est divisée par 3. Pour les méthodes et les publics, un lien vaut 100 %, son absence 0 %. Pour DC9, adapter une plateforme et envisager des évaluations orales valent chacun 50 % sur les critères outil et tests. La conception d’activités est pleinement retenue.</p><p>« Au choix » prend la meilleure valeur, « Ensemble » la moyenne. Les poids de 0 à 5 déterminent la moyenne des rubriques. Les rubriques vides ou de poids nul sont ignorées.</p><p><b>Acquis.</b> Un point par compétence repérée dans le projet, plus le meilleur lien du parcours. Un domaine direct vaut 2 points, un domaine voisin 1, les autres 0. Une formation seule compte pour moitié. Le total est plafonné à 4 points et ramené sur 100. Il indique le nombre d’appuis identifiés, sans certifier la maîtrise des prérequis.</p><p><b>Classement.</b> Le curseur fixe la part des acquis, initialement 30 %. S’il manque une composante, l’autre compte seule. L’arrondi se fait à la fin. Les ex æquo sont ordonnés par numéro. Diplômes, langues et mobilité restent des vérifications séparées. Aucune estimation de tes chances de recrutement. Seuls le réseau et les universités vérifient ton admissibilité. ${sourceLink()}</p></details>`}
function facts(d,part){
 let page=part==='lang'?languagePages[d.id-1]:d.sects[part]||1;
 return pdf(d,page,d.code+' · p. '+page)
}
function alerts(x){
 let text=x.flags.length?x.flags.join(' · '):'';
 return (text?'<div class="warningQ">'+text+'</div>':'')+(x.checks.length?'<p class="smallQ">À vérifier · '+x.checks.join(', ')+'</p>':'<p class="smallQ">Vérifier encore les critères locaux avec l’établissement.</p>')+(!x.wanted?'<p class="smallQ">Hors de tes destinations souhaitées</p>':'')
}
function matchText(x){
 let t=x.parts.flatMap(p=>p&&p.w?p.hits.filter(h=>h.v>=2).map(h=>h.title):[]);
 if(x.mix===100)t=[];
 if(x.mix>0)t.push(...x.assetsYes,...x.tracks.filter(t=>t.v>0).map(t=>t.name));
 return t.length?[...new Set(t)].slice(0,4).join(' · '):'Peu de recoupements repérés'
}
function reason(x){
 let d=x.d;
 return `<div class="reasonQ">${scoreDetail(x)}${x.parts.map((g,k)=>g?`<p><b>${metricNames[k]} · ${Math.round(100*g.v)} % · poids ${g.w} · ${modeText(k)}</b> ${facts(d,['des','met','obj'][k])}<br>${g.hits.map(h=>h.title+' ('+(k===0?h.v+'/3':h.v===1.5?'lien partiel, 50 %':h.v?'repéré':'non repéré')+')').join(' · ')}</p>`:'').join('')}
 <p>${x.p.why} ${facts(d,'met')}</p>
 ${d.id===9?'<p>La fiche décrit l’adaptation de plateformes et la conception de tâches. Une évaluation orale est possible. Les liens avec la création d’un outil et les tests restent partiels.</p>':''}
  <p>${d.profile} ${facts(d,'pro')}</p><p><b>Langues</b> · ${d.lang} ${facts(d,'lang')}</p>
 <p><b>Admission</b> · ${d.admission} ${facts(d,'eli')}</p><div class="chips">${b('detail','Voir la fiche','outline',tagAttr(d.id))+b('qCmp',compare.includes(d.id)?'Retirer du comparateur':'Ajouter au comparateur','outline',tagAttr(d.id))}</div></div>`
}
function resultList(){
 let ranked=ranking(),ds=ranked.filter(x=>!limitRanks||(!x.flags.length&&x.wanted));
 if(ranked[0].score==null)return '<div class="qempty"><h3>Aucun critère actif</h3><p>Choisis au moins un sujet, une méthode ou un public de poids positif, ou renseigne ton parcours à l’étape 4.</p>'+b('qStep','Choisir mes priorités','solid',tagAttr(0))+'</div>';
 if(!ds.length)return '<p class="warningQ">Aucun sujet ne passe ce filtre. Reviens aux 15 résultats pour examiner les points à vérifier.</p>';
 let podium=ds.slice(0,3),tied=ds.filter(x=>x.score===ds[0].score);
 return `<div class="qlead"><div><div class="over">${ds.length} projet${ds.length>1?'s':''} · Classement personnalisé</div><h3>${ds[0].score===ds[1]?.score?tied.length+' projets ex æquo en tête':ds[0].d.code+' · '+ds[0].d.title}</h3><p>${ds[0].score===ds[1]?.score?tied.map(x=>x.d.code).join(' · ')+' — les scores identiques sont triés par numéro.':ds[0].p.why}</p></div>${scoreRing(ds[0].score)}</div>${tied.length===1&&ds[0].flags.length?'<div class="warningQ">'+ds[0].d.code+' · '+ds[0].flags.join(' · ')+'</div>':''}
 <div class="chips qcompare">${podium.length>1?b('qBest','Comparer '+podium.map(x=>x.d.code).join(' · '),'solid','data-best="'+podium.map(x=>x.d.id).join(',')+'"'):''}${compare.length?b('compare','Ma sélection ('+compare.length+'/3)','outline'):''}</div>
 ${ds.map((x,i)=>`<details class="qresult" data-rank="${x.d.id}"><summary><span class="qnum">${ds.findIndex(y=>y.score===x.score)+1}</span><div><div class="over">${x.d.code} · ${x.d.city}</div><b>${x.d.title}</b>${scoreBar(x)}<p>${matchText(x)}</p>${alerts(x)}</div><strong>${x.score}<small>/100</small></strong></summary>${reason(x)}</details>`).join('')}`
}
let simulatedMove=false;
function reportText(ans=answers,sim=simulatedMove,filtered=limitRanks){
 const rows=ranking(ans),labels={1:'Aucun',2:'A1',2.5:'A2',3:'B1',4:'B2',5:'C1',6:'C2'};
 const list=(items,vals,map)=>items.map((s,i)=>s+' – '+(map[vals[i]]||'à préciser')).join(' · ');
 const lines=['HODACE 2027 · Bilan d’orientation · '+version,'','MES RÉPONSES',
 ...ans.picks.map((arr,k)=>(k===3?'Compétences':qsteps[k])+' — '+(arr.map(i=>pickNames[k][i]).join(', ')||'non renseigné')),
 'Domaines déjà travaillés — '+(domains.flatMap((s,i)=>+ans.track[i]?[s+' ('+stages[ans.track[i]]+')']:[]).join(', ')||'non renseignés'),
 'Langues — '+list(langs,ans.levels,labels),
 'Destinations souhaitées — '+(ans.places.map(i=>countries[i]).join(', ')||'tous les pays'),
 'Mobilité MSCA'+(sim?' SIMULÉE (ne pas en déduire mon admissibilité réelle)':'')+' — résidence ou activité principale sur les 36 mois précédant le recrutement',
 list(countries,ans.moves,{ok:'12 mois ou moins',over:'plus de 12 mois'}),
 'Master ou équivalent avant inscription — '+({yes:'acquis ou prévu',no:'non'}[ans.degree]||'à préciser'),
 'Doctorat obtenu ou soutenu au recrutement — '+({yes:'oui',no:'non'}[ans.doctor]||'à préciser'),
 '','PONDÉRATIONS · de 0 à 5',metricNames.map((s,k)=>s+' '+ans.weight[k]+' ('+modeText(k,ans)+')').join(' · '),
 'Au choix = meilleur lien. Ensemble = moyenne. Les groupes vides ou de poids nul sont ignorés.',
 rows[0].score==null?'Aucune pondération active.':'Poids effectifs — envies '+(100-rows[0].mix)+' %, acquis '+rows[0].mix+' %. Acquis sur 4 points maximum · 1 par compétence et jusqu’à 2 pour le domaine le plus proche. Langues et mobilité hors score.',
  'Filtre à l’écran — '+(filtered?'mes destinations sans incompatibilité déclarée (les lignes masquées sont incluses)':'aucun'),''];
 if(rows[0].score==null)return lines.concat('Classement indisponible. Aucun critère actif.').join('\n');
 lines.push('CLASSEMENT COMPLET · 15 DOCTORATS','Classement personnalisé, sans estimation des chances d’admission. À score égal, même rang.');
 for(const x of rows){
 const d=x.d,rank=rows.findIndex(y=>y.score===x.score)+1;
 lines.push('',rank+'. '+d.code+' · '+x.score+'/100 · '+d.title+' ('+d.city+', '+d.country+')'+(filtered&&(!x.wanted||x.flags.length)?' [masqué à l’écran]':''),
 fitText(x)+' · Compétences '+credits(x.skill)+' · Domaines '+credits(x.track),
 x.parts.map((g,k)=>metricNames[k]+' '+(g?Math.round(g.v*100)+' %':'—')).join(' · '));
 if(ans.picks[3].length)lines.push('Compétences repérées — '+(x.assetsYes.join(', ')||'aucune'));
 if(x.tracks.length)lines.push('Meilleur lien de parcours — '+(x.track?x.tracks.filter(t=>2*t.v===x.track).map(t=>t.name).join(', '):'non repéré'));
 if(!x.wanted)lines.push('Hors destinations souhaitées');
 if(x.flags.length)lines.push('Alertes'+(sim?' du scénario':'')+' — '+x.flags.join(', '));
 if(x.checks.length)lines.push('À vérifier — '+x.checks.join(', '));
 }
 return lines.join('\n')
}
function sharePanel(){
 return `<section class="shareQ" aria-label="Copie du bilan"><div class="shareTop"><button id="copyReport" class="solid"><svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 8h11v13H9zM15 5V3H4v13h2"/></svg>Copier mon bilan</button><span class="smallQ">Réponses, poids et classement complet, même avec un filtre. Aucun envoi automatique.</span></div>
 <label class="remember"><input id="simMove" type="checkbox" ${simulatedMove?'checked':''}>Signaler dans la copie que ma mobilité est simulée</label>
 <details><summary>Aperçu du texte à copier</summary><textarea aria-label="Mon bilan complet" readonly spellcheck="false"></textarea><button id="selectReport" class="outline">Tout sélectionner</button></details><div role="status" id="reportStatus"></div></section>`
}
function refreshReport(){
 const box=$('.shareQ textarea');
 box.value=reportText();$('#reportStatus').textContent='';
}
function bindReport(){
 const area=$('.shareQ textarea'),button=$('#copyReport'),status=$('#reportStatus');
 refreshReport();
 $('#simMove').onchange=e=>{simulatedMove=e.target.checked;refreshReport()};
 $('#selectReport').onclick=()=>{area.focus();area.select()};
 button.onclick=async()=>{
 const txt=area.value;
 button.disabled=true;status.textContent='';
 try{
 await navigator.clipboard.writeText(txt);
 status.textContent=area.value!==txt?'Bilan modifié pendant la copie. Copie à nouveau.':'✓ Bilan copié dans le presse-papiers. Tu peux le coller dans la conversation.'
 }catch{
 if(!button.isConnected)return;
 $('.shareQ details').open=true;area.focus();area.select();
 status.textContent='Copie automatique indisponible. Copie le texte sélectionné avec Ctrl+C, ⌘C ou le menu Copier.'
 }finally{button.disabled=false}
 }
}

function resultPage(){
 return `<div class="over">Orientation · 15 doctorats</div><h2>Mes affinités</h2>${fitControls()}
 <details class="guideQ tuneQ"><summary>Régler mes envies</summary><p>Au choix retient la meilleure correspondance. Ensemble fait la moyenne.</p><div class="modesRow">${metricNames.map((_,k)=>modeChoice(k)).join('')}</div>
 <div class="weights">${metricNames.map((s,k)=>`<label>${s} <output>${answers.weight[k]}</output><input type="range" min="0" max="5" data-weight="${k}" value="${answers.weight[k]}" aria-label="Poids · ${s}"></label>`).join('')}</div>
 </details><label class="remember"><input id="limitRanks"  type="checkbox" ${limitRanks?'checked':''}>Mes destinations, sans incompatibilité déclarée</label><p class="smallQ">Les conditions non renseignées restent à vérifier. Ce filtre ne valide aucune candidature.</p>${methodInfo()}${dnaBtn('Home',icon('dna')+' Mon ADN scientifique')}${sharePanel()}<div id="quizStatus" role="status"></div><div id="qLive" role="status"></div><div id="ranks">${resultList()}</div>`
}
function updateScores(){
 if(!$('#ranks'))return;updateMix();refreshReport();
 let keep=all('details.qresult[open]').map(z=>z.dataset.rank);$('#ranks').innerHTML=resultList();
 for(let z of all('details.qresult'))z.open=keep.includes(z.dataset.rank);
 $('#qLive').textContent=$('.qlead h3')?.textContent||'';$('#quizStatus').textContent='';
}
function quiz(k=quizPage){
 quizPage=Math.max(0,Math.min(6,k));current=0;let done=quizPage===6;
 const nav=qsteps.map((s,i)=>b('qStep','<span>'+(i<6?'0'+(i+1):'✦')+'</span>'+s,'',tagAttr(i)+(i===quizPage?' aria-current="step"':''))).join('');
 show('Orientation',`<div class="quest"><aside>${compassArt(quizPage)}<div class="qnav">${nav}</div></aside><div class="questions">${done?resultPage():formPage(quizPage)}${b("blind","Le doctorat à l’aveugle · 20 situations","blindDoor")}<div class="qstore"><label class="remember"><input id="keepQuiz" type="checkbox" ${rememberQuiz?'checked':''}>Mémoriser mes réponses dans ce navigateur</label>${b('qReset','Effacer mes réponses')}</div><p class="smallQ">Calcul local. Sans sauvegarde, tes réponses disparaissent au rechargement. Le stockage de ce profil est partagé par les pages de ugadavid.github.io.</p></div></div>`,'',true);
 modal.classList.add('pilot');countChosen();
 $('#keepQuiz').onchange=e=>{if(e.target.checked){rememberQuiz=true;saveAnswers();e.target.checked=rememberQuiz}else if(!unstore())e.target.checked=true};
 all('[data-answer]').forEach(n=>n.onchange=()=>{let idx=+n.dataset.index;if(idx<0)answers[n.dataset.answer]=n.value;else answers[n.dataset.answer][idx]=n.value;saveAnswers()});
 all('[data-weight]').forEach(n=>n.oninput=()=>{answers.weight[+n.dataset.weight]=+n.value;n.previousElementSibling.value=n.value;saveAnswers();updateScores()});
 bindModes();if(done){bindReport();updateMix()}
 if(done)$('#limitRanks').onchange=e=>{limitRanks=e.target.checked;updateScores()};
 else $('.qnav [aria-current]').scrollIntoView({block:'nearest',inline:'nearest'});
 saveAnswers()
}
function countChosen(){
 if($('.qcount'))$('.qcount').textContent=answers.picks[quizPage].length+' choix · '+(quizPage===3?'plusieurs réponses possibles':'3 maximum')+' · étape facultative'
}
