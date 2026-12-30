// Les démonstrations n’appellent jamais les actions des ateliers.
let enBooks,enBy,enTours,enFlows,enGems;
function coIndex(){
 enBooks=coCatalog.filter(m=>coEnabled(m.id)).map(m=>({...m,liens:m.liens.filter(k=>coEnabled(k)),facultatifs:m.facultatifs.filter(k=>coEnabled(k))}));
 enBy=new Map(enBooks.map(m=>[m.id,m]));
 enTours=enAllTours.map(([k,t,d,v])=>[k,t,d,v.split(' ').filter(id=>enBy.has(id)).join(' ')]).filter(t=>t[3]);
 enFlows=enAllFlows.filter(([a,z])=>enBy.has(a)&&enBy.has(z));
 enGems=enAllGems.filter(key=>coShown(key.split('.')[0]))
}
const enGroups=[...catalogueAtlas.groupes,{id:'hors-menu',titre:'Outils communs',encre:'#535970',fond:'#e9edf4'}];
const enGroup=m=>enGroups.find(g=>g.id===m.groupe);
const enViews={fiches:['enBook','Les fiches'],parcours:['trail','Parcours'],carte:['enNodes','Connexions'],temps:['enClock','Chronologie'],miaou:['enCat','Le coin du chat']};
const enTabs={apercu:'En bref',demo:'Démo',guide:'Mode d’emploi',science:'Science et calculs',carte:'Connexions',donnees:'Mes données',histoire:'Histoire'};
const enFeatured=['reviewer','adn','chemins','illusions','orientation','labo'];
const enHelpUrl='https://github.com/ugadavid/phd/blob/main/';
const enInitial=()=>({view:'fiches',id:'',tab:'apercu',group:'',profile:'',query:'',center:coEnabled('adn')?'adn':'accueil',focus:'',step:0,solved:false});
let enState=enInitial(),enPause=false,enTimer=0,enCorrect=false,enLast='';
const enFrame=()=>({...enState});
const enCaption=s=>'Encyclopédie · '+(s?.id?enBy.get(s.id)?.titre:enViews[s?.view]?.[1]||'Les fiches');
function enRestore(s){
 enState={...enInitial(),...s};
 if(!enBy.has(enState.center))enState.center=enInitial().center;
 if(!Object.hasOwn(enViews,enState.view)||!Object.hasOwn(enTabs,enState.tab)||enState.id&&!enBy.has(enState.id)||!enBy.has(enState.center))enState=enInitial()
}
function enHash(){
 const {id,view,tab,profile,center}=enState;
 return '#encyclopedie'+(id?'/'+id+(tab==='apercu'?'':'/'+tab):view==='carte'?'/carte-liens/'+center:view==='parcours'?'/parcours/'+(profile||'candidat'):view==='fiches'?'':view==='temps'?'/chronologie':'/'+view)
}
function enRoute(){
 const [name,key,sub]=location.hash.split('/');
 if(name!=='#encyclopedie')return false;
 const st=enInitial();
 if(key==='carte-liens'){st.view='carte';if(enBy.has(sub))st.center=sub}
 else if(key==='parcours'){st.view=key;st.profile=enTours.find(t=>t[0]===sub)?.[0]||'candidat'}
 else if(key==='chronologie')st.view='temps';
 else if(enBy.has(key)){st.id=key;if(Object.hasOwn(enTabs,sub))st.tab=sub}
 else if(Object.hasOwn(enViews,key))st.view=key;
 enRestore(st);setAtlas('encyclopedie');return true
}
function enGo(patch,reset=false,anchor=''){
 rememberHere();enStop();
 enRestore({...reset?enInitial():enState,step:0,solved:false,...patch});
 setAtlas('encyclopedie');
 if(anchor)host.querySelector('.enNav')?.scrollIntoView({block:'start'});
 document.getElementById(anchor||'enTitle')?.focus({preventScroll:true});finishWalk()
}
function enStop(){clearInterval(enTimer);enTimer=0}
const enBtn=(act,t,v='',cl='',attrs='')=>b('en'+act,t,cl,'data-key="'+esc(v)+'" '+attrs);
const enBadge=m=>m.icone==='balloon'?balloonMark:icon(m.icone);
const enMode=(selected)=>'aria-pressed="'+selected+'"';
const enN=(n,w)=>n+' '+w+(n>1?'s':'');
const enTotal=()=>enBooks.reduce((v,m)=>v+m.fonctions.length,0);
const enCats=()=>enBooks.flatMap(m=>m.fonctions.filter(f=>f.chat).map(f=>[m,f]));
const enQuiet=()=>enPause||matchMedia('(prefers-reduced-motion: reduce)').matches;
const enTone=m=>{const g=enGroup(m);return `--ink:${g.encre};--wash:${g.fond}`};
const enLabel=m=>`<span class="enLabel" style="${enTone(m)}">${enGroup(m).titre}</span>`;
function enOpen(m){
 const name=({navigation:'Ouvrir le menu',lecteur:'Lire le DC9',fiche:'Voir le DC9',encyclopedie:'Ouvrir le guide'})[m.id]||'Ouvrir l’outil';
 const extra=['lecteur','fiche'].includes(m.id)?tagAttr(9):m.valeur!==null?'data-val="'+m.valeur+'"':'';
 return b(m.action||'enMenu',name+icon('enArrow'),'enMain',extra)
}
function enCover(m){
 const inks=['#aa4939','#096461','#22578b','#735080','#8d5725','#335e57'];
 const i=enFeatured.includes(m.id)?enFeatured.indexOf(m.id):enBooks.indexOf(m);
 return `<span class="enCover" style="--cloth:${inks[i%inks.length]}" aria-hidden="true"><i></i>${enBadge(m)}<small>HODACE</small></span>`
}
function enHero(){
 return `<section class="enHero">
 ${enBtn('Cat',enLibrary(),'','enIllustration','aria-label="Interroger le Pr. Miaou sur son inventaire SQL" title="Le Pr. Miaou a compté les fiches…"')}
 <div class="enIntro"><div class="enKicker">${icon('enBook')} Bibliothèque · HODACE</div>
 <h1 id="enTitle" tabindex="-1">L’Encyclopédie<br><em>de l’Atlas</em></h1>
 <p>${enN(enBooks.length,'fiche')} · ${enN(enTotal(),'usage')} · ${enN(enTours.length,'parcours conseillé')}</p>
 <div class="enTools">${enBtn('Surprise',icon('enDice')+' Surprends-moi','','enMain')}${enBtn('Tour','Choisir mon parcours '+icon('enArrow'),'candidat','enPlain')}</div></div>
 ${enBtn('Motion',icon(enQuiet()?'enPlay':'enPause'),'','enMotion','aria-label="Animations du décor" '+enMode(!enQuiet()))}</section>
 <nav class="enNav" aria-label="Explorer l’encyclopédie">${Object.entries(enViews).map(([v,[mark,label]])=>enBtn('View',icon(mark)+label,v,'',enMode(v===enState.view))).join('')}</nav>`
}
function enShelves(){
 return `<div class="enFilters"><label class="enField">${icon('search')}<input id="enQuery" type="search" aria-label="Rechercher dans l’encyclopédie" maxlength="120" placeholder="Un mot, un besoin… mémoire, statistiques, oral" value="${esc(enState.query)}"></label>
 <select id="enGroup" aria-label="Rubrique de l’Atlas">${options([['','Toutes les rubriques'],...enGroups.map(g=>[g.id,g.titre])],enState.group)}</select></div>
 <div id="enMatches">${enResults()}</div>`
}
const enTerms=s=>norm(s).split(' ').filter(x=>x&&!['je','les','le','la','de','du','des','un','une','mes','mon','ma','pour','veux','comment','a','sur'].includes(x));
const enMatch=(text,words)=>words.every(w=>text.includes(w));
const enText=m=>norm([m.titre,m.resume,m.id,m.variantes,m.clavier,m.donnees,...enNotes[m.id].slice(2),...m.fonctions.map(f=>f.usage)].join(' '));
function enProjects(words){
 if(!words.length)return '';
 const found=docs.filter(d=>enMatch(d.local,words));
 return `<section class="enProjects"><h2>Dans les doctorats <small>${found.length}</small></h2><p>Recherche distincte dans les synthèses publiques des quinze projets, toutes rubriques confondues.</p>
 ${found.map(d=>b('detail','<strong>'+d.code+'</strong><span>'+esc(d.title)+'</span>'+icon('east'),'enLine',tagAttr(d.id))).join('')}</section>`
}
function enResults(){
 const words=enTerms(enState.query);
 const rows=enBooks.filter(m=>!enState.group||enState.group===m.groupe).map(m=>{
  const note=enNotes[m.id],main=norm(m.titre+' '+m.id),hit=m.fonctions.find(f=>words.length&&enMatch(norm(f.usage),words));
  const ok=enMatch(enText(m),words);
  const score=words.length?(enMatch(main,words)?5:hit?4:enMatch(norm(note[2]),words)?3:1):enFeatured.length-enFeatured.indexOf(m.id);
  return {m,hit,score:!words.length&&!enFeatured.includes(m.id)?0:score,ok}
 }).filter(r=>r.ok).sort((a,b)=>b.score-a.score);
 return `<div class="enCount"><h2 role="status">Dans le guide <small>${rows.length}</small></h2>
 ${enState.query||enState.group?enBtn('Clear','Tout effacer '+icon('x')):'<span>Choisis un livre pour le feuilleter</span>'}</div>
 ${rows.length?'':`<div class="enEmpty">Aucune fiche pour cette recherche. Essaie « oral », « comparer » ou « SQL ».</div>`}
 <div class="enCards">${rows.map(({m,hit})=>enBtn('Read',`${enCover(m)}<span class="enDesc">${enLabel(m)}<strong>${m.titre}</strong><span>${hit?hit.usage:m.resume}</span><small>${enN(m.fonctions.length,'usage')} <i>·</i> ≈ ${enNotes[m.id][0]} min</small></span>${icon('east')}`,m.id,'enCard','data-focus="'+(hit?.id||'')+'"')).join('')}</div>
 ${enProjects(words)}`
}
function enPaths(){
 const [key,title,aim,steps]=enTours.find(t=>t[0]===enState.profile)||enTours[0];
 return `<div class="enCount"><h2>Quel est ton point de départ ?</h2></div>
 <div class="enChips">${enTours.map(([id,n])=>enBtn('Tour',n,id,'',enMode(id===key))).join('')}</div>
 <section class="enPane"><div class="enKicker">${title} · Parcours conseillé</div><h2>${aim}</h2><p>Un itinéraire à essayer dans l’ordre ou à ton rythme, sans inscription.</p>
 ${steps.split(' ').map((k,i)=>{const m=enBy.get(k);return enBtn('Read',`<strong>0${i+1}</strong><span><b>${m.titre}</b><small>${enNotes[k][3]}</small></span>${icon('east')}`,k,'enLine')}).join('')}</section>`
}
const enVersion=m=>m.repere.slice(6).split('.').reduce((n,x)=>n*100+Number(x),0);
function enTimeline(){
 const sorted=[...enBooks].sort((a,b)=>enVersion(b)-enVersion(a));
 return `<section class="enPane"><div class="enKicker">Du premier index à aujourd’hui</div><h2>Les jalons de l’Atlas</h2><p>Versions de référence des outils, de la plus récente à la plus ancienne. Une fiche peut avoir évolué depuis son arrivée.</p>
 ${sorted.map(m=>enBtn('Read',`<strong>${m.repere.slice(6)}</strong><span><b>${m.titre}</b><small>${m.resume}</small></span>${icon('east')}`,m.id,'enLine','data-tab="histoire"')).join('')}</section>`
}
function enAudit(){
 const n=enBooks.reduce((sum,m)=>sum+m.fonctions.length*Math.max(1,m.liens.length),0);
 return `<div class="enAudit"><div><div class="enKicker">Le registre du Pr. Miaou</div><h2>Qui a multiplié mes fiches ?</h2>
 <p>« J’ai relié chaque usage à toutes les sorties de sa fiche. J’ai maintenant ${n} lignes. Est-ce que je peux demander une deuxième bibliothèque ? »</p></div>
 <div class="enQuery"><code>SELECT <b>COUNT(${enCorrect?'DISTINCT u.id':'*'})</b><br>FROM usages u<br>LEFT JOIN liens l<br>ON u.fiche = l.origine</code>
 <p role="status">${enCorrect?enTotal()+' usages distincts. Chaque identifiant ne compte plus qu’une fois.':n+' lignes après jointure, doublons compris.'}</p>
 ${enBtn('Distinct',enCorrect?'Revoir la jointure':'Essayer COUNT(DISTINCT u.id)')}</div></div>
 <section class="enPane"><h2>${enN(enCats().length,'intervention')} à débusquer</h2><p>Le calcul ci-dessus reproduit la jointure sur le catalogue en mémoire. Aucun serveur SQL n’est contacté.</p>
 ${enCats().map(([m,f])=>enBtn('Read',icon('enCat')+'<span><b>'+m.titre+'</b><small>'+f.usage+'</small></span>'+icon('east'),m.id,'enLine','data-focus="'+f.id+'"')).join('')}</section>`
}

// La carte représente des liens dirigés. Un lien de navigation n’implique pas la lecture d’un profil.
function enGraph(m){
 const flow=enFlows.filter(([a,z])=>a===m.id||z===m.id);
 const arrivals=enBooks.filter(d=>d.liens.includes(m.id)).map(d=>d.id);
 const list=(ids,side)=>ids.map(id=>enBtn('Center',enBy.get(id).titre,id,'enNode','title="'+esc(side==='in'?'Vers '+m.titre:'Depuis '+m.titre)+'"')).join('');
 const primary=ids=>ids.filter(k=>k!=='encyclopedie').slice(0,5);
 const left=primary(arrivals),right=primary(m.liens);
 const fill=(ids,x,y)=>ids.map((k,i)=>{const v=(i+.5)*100/ids.length;return `<path d="M${x} ${v} C${(x+y)/2} ${v},${(x+y)/2} 50,${y} 50"/>`}).join('');
 return `<section class="enPane enGraph"><div class="enCount"><h2>De fiche en fiche</h2><select aria-label="Centre de la carte" id="enCenter">${options(enBooks.map(d=>[d.id,d.titre]),m.id)}</select></div>
 <p>Choisis un voisin pour recentrer la carte. Les flèches indiquent le sens de navigation. La carte montre jusqu’à cinq voisins de chaque côté. Déplie la liste pour voir tous les accès.</p>
 <div class="enMap" style="${enTone(m)};--rows:${Math.max(left.length,right.length,2)}">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="var(--ink)" stroke-width=".34" aria-hidden="true">${fill(left,23,42)+fill(right,77,58)}</svg>
 <div class="enNodes">${list(left,'in')||'<small>Voir les entrées ci-dessous</small>'}</div>
 ${enBtn('Read',enBadge(m)+'<b>'+m.titre+'</b><small>Lire la fiche</small>',m.id,'enCore')}
 <div class="enNodes">${list(right,'out')||'<small>Fin du parcours</small>'}</div></div>
 <details><summary>Tous les accès · ${arrivals.length} en entrée, ${m.liens.length} en sortie</summary>
 <h3>On arrive depuis</h3><div class="enChips">${list(arrivals,'in')||'Accès commun'}</div>
 <h3>On peut poursuivre vers</h3><div class="enChips">${list(m.liens,'out')||'Aucune autre destination'}</div></details>
 <h3>Données réutilisées</h3><p>Exemples documentés de réutilisation locale. Les flèches vont de la source à l’outil qui s’en sert.</p>
 ${flow.map(([a,z,t])=>enBtn('Center',icon('enNodes')+'<span><b>'+enBy.get(a).titre+' → '+enBy.get(z).titre+'</b><small>'+t+'</small></span>'+icon('east'),a===m.id?z:a,'enLine')).join('')||'<p>Aucun échange documenté dans cette sélection.</p>'}
 <h3>Ressources indiquées au catalogue</h3><p>Requises · ${m.requis.map(k=>enBy.get(k).titre).join(', ')||'aucune autre fiche'}<br>Facultatives · ${m.facultatifs.map(k=>enBy.get(k).titre).join(', ')||'aucune'}</p></section>`
}
function enDemo(m){
 const r=m.id==='reviewer',note=enNotes[m.id],i=enState.step;
 const [label,body,tag]=r?[
 ['Objection',rvArticles[8].reviews[1].comment,'DC9 · Rapport du Pr. Miaou'],
 ['Lettre',rvArticles[8].reviews[1].choices[enState.solved?0:2],'Les deux autres réponses sont convaincantes.'],
 ['Décision',rvDecisions[rvGrade([0,enState.solved?0:2,0])],enState.solved?'Les trois objections sont traitées.':'Une objection maintenue appelle une révision majeure.']
 ][i]:[['Départ','Observe','À retenir'][i],note[5+i],m.titre];
 return `<section class="enPane enDemo" style="${enTone(m)}"><div class="enKicker">Exemple fictif · Étape ${i+1} sur 3</div>
 <h2>${r?'Du rapport à la décision':m.titre}</h2>
 <div class="enStage">${r?rvScene(i===2?(enState.solved?'ACCEPTÉ':'À REVOIR'):''):`<div class="enDemoArt">${enCover(m)}<div>${[1,2,3].map(n=>`<i class="${i>=n-1?'lit':''}">${n}</i>`).join('')}</div></div>`}
 <div class="enPaper" aria-live="polite"><div class="enKicker">${label}</div><h3>${esc(body)}</h3><p>${esc(tag)}</p>
 ${r&&i?enBtn('Revise',enState.solved?'Revoir la réponse initiale':'Réviser la réponse','','enOutline'):''}</div></div>
 <div class="enTools">${enBtn('Step',icon('west')+' Précédent',i-1,'enOutline',i===0?'disabled':'')}
 ${enBtn('Play',enTimer?icon('enPause')+' Pause':icon('enPlay')+' Lecture','','enPlain')}
 ${enBtn('Step',i===2?'Rejouer':'Suivant '+icon('east'),(i+1)%3,'enMain')}</div>
 <p>Exemple guidé, indépendant de tes réponses. ${r?'Les trois rapports et la lettre complète sont dans l’atelier.':'Ouvre l’outil pour essayer avec tes propres choix.'}</p></section>`
}
function enEdition(m){
 const peers=enBooks.filter(d=>d.repere===m.repere&&d.id!==m.id);
 return `<section class="enPane"><div class="enKicker">Repère · ${m.repere}</div><h2>${m.resume}</h2><p>${enNotes[m.id][3]}</p>
 <p>${peers.length?'Même jalon pour '+peers.map(d=>d.titre).join(', ')+'.':'Cette fiche a son propre jalon dans le catalogue.'} La version actuelle de l’Atlas est ${version}.</p>
 <div class="enTools">${enBtn('View',icon('enClock')+' Chronologie','temps','enOutline')}
 <a href="${enHelpUrl}CHANGELOG.md" target="_blank" rel="noopener noreferrer">Historique GitHub ↗</a></div></section>`
}
function enArticle(m){
 const note=enNotes[m.id],focus=m.fonctions.find(f=>f.id===enState.focus);
 const tips=m.fonctions.filter(f=>f.chat);
 const pro=enTours.filter(t=>t[3].split(' ').includes(m.id));
 const section=(title,body)=>`<section class="enPane"><h2>${title}</h2>${body}</section>`;
 switch(enState.tab){
 case 'demo':return enDemo(m);
 case 'guide':return section('À essayer',`<p>${m.essai}.</p><h3>Raccourcis</h3><p>${m.clavier||'Tab pour choisir une commande, Entrée pour l’activer.'}</p><h3>Vues et variantes</h3><p>${m.variantes}</p>`)+section(enN(m.fonctions.length,'usage'),`<ol class="enUses">${m.fonctions.map(f=>`<li class="${focus===f?'enHit':''}">${f.chat?icon('enCat'):''}${f.usage}</li>`).join('')}</ol>`);
 case 'science':return section(note[3],`<p>${note[4]}</p><h3>Petit essai</h3><p>${m.essai}.</p>${m.id==='reviewer'?'<p>Utilise la démo pour recalculer la décision sur une lettre fictive du DC9.</p>':''}${enBtn('Tab',icon('enPlay')+' Voir la démo','demo','enOutline')}`);
 case 'donnees':return section('Ce que cet outil utilise',`<p>${m.donnees}</p><h3>Dans le guide</h3><p>La recherche reste en mémoire. Les étapes publiques peuvent être retrouvées dans le parcours de l’onglet. Les démonstrations ne modifient ni les réponses ni les documents des ateliers.</p><p>L’adresse de la fiche ne contient ni ta recherche ni ton bilan. Un changement de vue ne recharge pas le pixel de fréquentation.</p>`);
 case 'histoire':return enEdition(m);
 case 'carte':return enGraph(m);
 default:return `<div class="enColumns">${section('Pourquoi l’essayer ?',`<p>${note[3]}</p><h3>Premier geste</h3><p>${m.essai}.</p>${enBtn('Tab',icon('enPlay')+' Voir la démo','demo','enMain')}`)}
 ${section('Repères',`<p>${enN(m.fonctions.length,'usage')} · ${m.nature==='mixte'?'repères et simulation':m.nature==='simulation'?'simulation pédagogique':'outil de consultation ou de travail'}</p><p>Accès · ${m.groupe==='hors-menu'?m.variantes:enGroup(m).titre+' → '+m.titre}</p><p>Public conseillé · ${pro.map(t=>t[1]).join(', ')||'Tout public'}</p><p>Version de référence · ${m.repere}</p>`)}</div>
 ${tips.length?`<aside class="enAside">${icon('enCat')}<div><b>Le mot du Pr. Miaou</b><p>${enQuips[m.id]}</p><small>${tips.map(f=>f.usage).join(' · ')}</small></div></aside>`:''}`
 }
}
function enDetail(m){
 const note=enNotes[m.id],tour=enState.view==='parcours'&&enTours.find(t=>t[0]===enState.profile);
 const seq=tour?tour[3].split(' '):[],next=seq.includes(m.id)?enBy.get(seq[seq.indexOf(m.id)+1]):null;
 const focus=m.fonctions.find(f=>f.id===enState.focus);
 return `<div class="enCrumbs">${enBtn('Shelf',icon('west')+' Encyclopédie','','enPlain')}
 ${tour?enBtn('Tour',tour[1],tour[0],'enPlain'):''}
 <a href="${enHelpUrl}CATALOGUE.md#${m.id}" target="_blank" rel="noopener noreferrer">Fiche technique ↗</a></div>
 <section class="enHeading" style="${enTone(m)}">${enCover(m)}<div>${enLabel(m)}<h1 id="enTitle" tabindex="-1">${m.titre}</h1>
 <p>${m.resume}</p><small>≈ ${note[0]} min · ${['','Prise en main','Intermédiaire','Approfondi'][note[1]]} · Estimation</small></div>${enOpen(m)}</section>
 ${focus?`<aside class="enAside">${icon(focus.chat?'enCat':'enBook')}<span>${focus.usage}</span>${enBtn('Tab','Tous les usages','guide','enPlain')}</aside>`:''}
 <nav class="enNav" aria-label="Chapitres de la fiche">${Object.entries(enTabs).map(([v,t])=>enBtn('Tab',t,v,'',enMode(v===enState.tab))).join('')}</nav>
 <div id="enContent" tabindex="-1">${enArticle(m)}</div>
 <div class="enTools enFoot">${enBtn('Shelf',icon('west')+' Retrouver la sélection','','enPlain')}${next?enBtn('Read','Suite · '+next.titre+icon('east'),next.id,'enOutline'):enBtn('Surprise',icon('enDice')+' Une autre démo','','enOutline')}</div>`
}
function enRender(){
 host.className='enHost';
 const {id,view,center}=enState;
 host.innerHTML=`<div class="enWrap ${enPause?'enPaused':''}">${id?enDetail(enBy.get(id)):enHero()+'<div id="enBody" tabindex="-1">'+(view==='carte'?enGraph(enBy.get(center)):view==='parcours'?enPaths():view==='temps'?enTimeline():view==='miaou'?enAudit():enShelves())+'</div>'}</div>`
}
const enAllGems='decouverte.decor apprenant.cache neri.vols ponts.devis temps.depart gazette.titre galaxie.intersection chemins.inversion labo.pauses fabrique.combine arbre.niveaux reviewer.revision adn.exemple frontieres.carnet'.split(' ');
function enSurprise(){
 const pool=enGems.filter(key=>![enState.id,enLast].includes(key.split('.')[0]));
 if(!pool.length){const alt=enBooks.filter(m=>m.id!==enState.id&&coShown(m.id));return enGo({id:alt[Math.floor(Math.random()*alt.length)].id,tab:'demo',focus:''})}
 const focus=pool[Math.floor(Math.random()*pool.length)];
 enLast=focus.split('.')[0];
 enGo({id:enLast,tab:'demo',focus})
}
function enChangeStep(step,auto=false){
 if(!auto)enStop();
 if(!step)enState.solved=false;
 enState.step=step;
 if(step===2)enStop();
 const box=$('#enContent'),active=box.contains(document.activeElement)?document.activeElement:null;
 const target=active?.classList.contains('enMain')?'.enMain':active?.classList.contains('enOutline')&&active.dataset.act==='enStep'?'[data-act=enStep].enOutline':'[data-act='+(active?.dataset.act||'enPlay')+']';
 box.innerHTML=enDemo(enBy.get(enState.id));rememberHere();
 if(active)(box.querySelector(target+':enabled')||box.querySelector('.enMain')).focus({preventScroll:true})
}
function enAction(a,el){
 const k=el.dataset.key;
 switch(a){
 case 'enHome':return enGo({},true);
 case 'enMenu':guide.querySelector('.gdTrigger').click();guideOpen()?.focus();return;
 case 'enMotion':enPause=!enPause;host.querySelector('.enWrap').classList.toggle('enPaused',enPause);el.innerHTML=icon(enQuiet()?'enPlay':'enPause');el.setAttribute('aria-pressed',String(!enQuiet()));return;
 case 'enView':return enGo({view:k,profile:k==='parcours'?'candidat':'',id:'',tab:'apercu',focus:''},false,'enBody');
 case 'enTour':return enGo({view:'parcours',profile:k,id:'',tab:'apercu',focus:''},false,'enBody');
 case 'enCat':return enGo({view:'miaou',profile:'',id:'',tab:'apercu'},false,'enBody');
 case 'enDistinct':enCorrect=!enCorrect;$('#enBody').innerHTML=enAudit();$('[data-act="enDistinct"]').focus({preventScroll:true});return;
 case 'enSurprise':return enSurprise();
 case 'enRead':return enGo({id:k,tab:el.dataset.tab||'apercu',focus:el.dataset.focus||''});
 case 'enShelf':return enGo({id:'',focus:'',tab:'apercu'},false,'enBody');
 case 'enTab':return enGo({tab:k},false,'enContent');
 case 'enCenter':return enGo({view:'carte',id:'',center:k,tab:'apercu',focus:''},false,'enBody');
 case 'enClear':enState.query='';enState.group='';enRender();$('#enQuery').focus();finishWalk(false);return;
 case 'enStep':return enChangeStep(+k);
 case 'enRevise':enState.solved=!enState.solved;return enChangeStep(enState.step);
 case 'enPlay':
 if(enTimer)return enChangeStep(enState.step);
 if(enState.step===2){enState.step=0;enState.solved=false}
 enTimer=setInterval(()=>enChangeStep(enState.step+1,true),4400);return enChangeStep(enState.step,true)
 }
}
function enFilter(){
 enState.query=$('#enQuery').value;enState.group=$('#enGroup').value;
 $('#enMatches').innerHTML=enResults();rememberHere()
}
host.addEventListener('input',e=>{if(e.target.id==='enQuery')enFilter()});
host.addEventListener('change',e=>{
 if(e.target.id==='enGroup')enFilter();
 if(e.target.id==='enCenter')enAction('enCenter',{dataset:{key:e.target.value}})
});
host.addEventListener('keydown',e=>{
 if(e.target.id==='enQuery'&&e.key==='Escape'){e.preventDefault();e.target.value='';enFilter()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&enTimer)enChangeStep(enState.step)});
window.addEventListener('pagehide',enStop);
