// Une invitation reproductible. Les gestes ne quittent jamais cette page.
const vuLink=prRoot+'?profil=universite#visite';
const vuLocal=code=>esc(location.href.split(/[?#]/)[0]+'?profil='+code);
const vuFresh=()=>({step:0,filter:0,scene:0,stop:0,method:33,answer:-1,field:0,rate:75,pitch:24,end:false});
let vu=vuFresh();
const vuHash=()=>vu.step?'#visite-'+(vu.step+1):'#visite';
const vuReady=()=>prParams.length===1&&prParams[0]==='universite'&&!coDelta(coActive,prDecode('universite'));
const vuPlan=[
 ['Sujets','Quinze dossiers, une question','Comment repérer les projets qui utilisent l’IA pour travailler la prononciation ? Affinez la sélection en deux clics.','Voir les 15 fiches',vuDocs],
 ['Découverte','Un réseau à l’échelle de l’Europe','DC7 et DC8 sont tous deux à Barcelone. Changez de scène pour découvrir le réseau qui les entoure.','Ouvrir le film en pause',vuFilm],
 ['Carte','Où mène la piste du DC7 ?','Depuis Barcelone, deux séjours de recherche sont prévus. Sélectionnez une ville pour situer sa place dans le calendrier.','Explorer la carte',vuTrip],
 ['Galaxie','L’IA, plusieurs méthodes','Croisez l’intelligence artificielle avec une méthode. Quels doctorats restent à l’intersection ?','Explorer la galaxie',vuGalaxy],
 ['Sources','Une référence en commun ?','Les deux fiches mentionnent Mora en 2026. Examinez les indices avant de trancher.','Examiner la notice',vuSource],
 ['Comparaison','Mieux comprendre ou mieux imiter ?','À Barcelone, les deux équipes travaillent sur la prononciation. Comparez ce qu’elles cherchent à mesurer.','Ouvrir le comparateur',vuCompare],
 ['Labo','À vous de faire coïncider les voix','Ajustez la durée et la hauteur de la copie orange en pointillés pour retrouver la mélodie du modèle bleu.','Essayer le labo DC8',vuLab]
];
const vuButton=(act,label,value='',attrs='')=>`<button type="button" data-act="vu${act}" data-vu="${value}" ${attrs}>${label}</button>`;
const vuTabs=(key,choices)=>`<div class="vuTabs">${choices.map((c,i)=>{
 const [n,label]=Array.isArray(c)?c:[i,c];
 return vuButton('Set',label,n,`data-field="${key}" aria-pressed="${vu[key]===n}"`)
}).join('')}</div>`;
function vuInvite(){
 return `<div class="vuInvite"><a href="${vuLocal('universite#visite')}" target="_blank" rel="noopener noreferrer">Ouvrir la visite guidée ↗</a>${vuCopyBar()}</div>`
}
function vuCopyBar(){
 return `<div class="vuShare">${vuButton('Copy',icon('prCopy')+' Copier l’invitation')}<span role="status"></span><input aria-label="Lien de la visite guidée" readonly hidden value="${vuLink}"></div>`
}
function vuHome(){
 if(vuReady())return vuGo(vu.step);
 current=0;show('Visite universitaire',`<h2>De quinze sujets à deux voix</h2><p>En cinq minutes environ, suivez deux doctorats de Barcelone jusqu’à une expérience sur la voix. La visite démarre dans un nouvel onglet vierge. Elle ne modifie aucun réglage local.</p>${vuInvite()}`)
}
const vuBoth=n=>Object.keys(science[0].refs).filter(i=>science[n].refs[i]);
function vuDocs(){
 const pool=docs.filter(d=>!vu.filter||science[0].refs[d.id]&&(vu.filter===1||science[6].refs[d.id]));
 return vuTabs('filter',['Tous les sujets','Intelligence artificielle','IA + prononciation'])+`<div class="vuDeck">${pool.map(d=>`<button type="button" data-act="vuDetail" data-vu="${d.id}" style="${colors(d)}">${d.art}<span><b>${d.code}</b> ${nickname[d.id-1]}</span></button>`).join('')}</div>
 <p class="vuNote" role="status"><b>${pool.length} sur ${docs.length}.</b> ${['Chaque carte ouvre la synthèse du doctorat. Essayez le filtre « Intelligence artificielle ».','Ajoutez la prononciation pour resserrer la recherche.','DC7 et DC8 ont un point commun de plus. Ils sont tous les deux à Barcelone.'][vu.filter]}</p>`
}
function vuFilm(){
 const [,title,story]=filmScenes[1+vu.scene];
 return `<div class="vuPair">${vu.scene<2?vuMap(null,vu.scene===1):`<div class="vuAxes">${axes.map((a,i)=>`<div>${a}<div>${docs.filter(d=>group(d)===i).map(d=>`<b style="${colors(d)}">${d.code}</b>`).join('')}</div></div>`).join('')}</div>`}
 <div>${vuTabs('scene',['Villes','Séjours','Axes'])}<h2>${title}</h2><p>${story}</p></div></div>`
}
function vuTrip(){
 const dc=docs[6],list=[[origin(dc)],...trips[dc.id-1]],[n,a,z]=list[vu.stop];
 return `<div class="vuPair">${vuMap(list.map(t=>t[0]))}<div>
 ${vuTabs('stop',list.map(([i])=>cities[i]))}<h2>${cities[n]}</h2><p>${a?`Du mois <b>${a}</b> au mois <b>${z}</b> de la thèse, soit ${z-a+1} mois prévus.`:dc.uni+' · Établissement d’accueil du DC7.'}</p>
 <p class="vuNote">${dc.visit}</p></div></div>`
}
function vuGalaxy(){
 const ids=vuBoth(vu.method);
 return `<div class="vuPair">${vuSky(ids)}<div>${vuTabs('method',[33,27,29].map(i=>[i,science[i].t]))}
 <h2>${ids.length} projet${ids.length>1?'s':''} en commun</h2><p>Repères dans les fiches, dans l’ordre IA puis méthode</p>
 ${ids.map(n=>`<div><b>DC${n}</b> · p. ${science[0].refs[n][0]} et p. ${science[vu.method].refs[n][0]}</div>`).join('')}</div></div>`
}
function vuSource(){
 const r=shelf['7j'];
 return `<div class="vuPair"><div class="vuPaper"><b>${esc(r.a.join(', '))} · ${r.y}</b><h2 lang="en">${esc(r.t)}</h2><i>${esc(r.j)}</i><p>DOI · ${esc(r.d)}</p></div>
 <div>${r.s.map(([n,p,line,guess])=>`<p><b>DC${n} · p. ${p}</b> · ${guess?'Auteur et année, titre absent':p===6?'Notice avec titre':'Renvoi dans le texte'}</p>`).join('')}
 <strong>DC8 cite-t-il cet article précis ?</strong>${vuTabs('answer',['Oui, certainement','C’est plausible','Non, impossible'])}
 <p class="vuNote" role="status">${vu.answer<0?'Quel indice manque dans le DC8 ?':(vu.answer===1?'Bien vu ! ':'Prudence. ')+'Le titre manque dans le DC8. Le rapprochement avec la notice du DC7 reste probable.'}</p></div></div>`
}
function vuCompare(){
 const k=['question','method','result'][vu.field];
 return vuTabs('field',['Question','Méthode','Résultat visé'])+`<div class="vuPair">${docs.slice(6,8).map(d=>`<div class="vuPaper" style="${colors(d)}"><b>${d.code} · ${d.city}</b><h2>${d.title}</h2><p>${d[k]}</p></div>`).join('')}</div><p class="vuNote">DC7 suit le passage de la production à l’écoute. DC8 change la voix qui sert de modèle. Ce sont des projets de recherche, les résultats restent à établir.</p>`
}
function vuFeedback(){
 return vu.rate===100&&!vu.pitch?'Les contours coïncident ! Que reste-t-il à vérifier ?':`Écart de durée · ${Math.abs(vu.rate-100)} % &nbsp; Écart de hauteur · ${Math.abs(vu.pitch)} Hz`
}
function vuLab(){
 const slider=(k,title,min,max,step,u)=>`<label class="vuSlider" for="vu-${k}">${title} <output aria-hidden="true">${vu[k]} ${u}</output><input id="vu-${k}" aria-label="${title} (${u})" type="range" min="${min}" max="${max}" step="${step}" value="${vu[k]}" data-vocal="${k}" data-unit="${u}"></label>`;
 return `<div class="vuPair"><div><div id="vuCurve">${labCurve(vu.rate,vu.pitch)}</div><b>Simulation du DC8 · Deux tracés fictifs</b></div>
 <div>${slider('rate','Durée relative',70,125,5,'%')}${slider('pitch','Décalage de hauteur',-36,36,3,'Hz')}<p role="status" id="vuFeedback">${vuFeedback()}</p>
 <div class="vuTabs">${vuButton('Align','Voir la solution')}${vuButton('Reset','Réessayer')}</div></div></div>
 ${vu.end?`<section class="vuFinal" tabindex="-1"><h2>Deux courbes identiques. Et les voyelles ?</h2>
 <p>À 100 % et 0 Hz, la mélodie se superpose. On ignore encore si les voyelles sont bien articulées. Pour vérifier ce qui reste de l’entraînement, on pourrait proposer des phrases inédites quelques semaines plus tard.</p>
 <div class="vuTabs">${pvInside?'Quittez l’aperçu pour explorer les Coulisses.':`${b('pvHome','Prévisualiser dans les Coulisses','outline')}<a target="_blank" rel="noopener noreferrer" href="${vuLocal('integral')}">Explorer l’Atlas intégral ↗</a>`}${vuButton('Restart','Recommencer la visite')}</div></section>`:''}`
}
host.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.vocal;
 if(atlas!=='visite'||!['pitch','rate'].includes(k))return;
 vu[k]=el.valueAsNumber;el.parentNode.querySelector('output').value=vu[k]+' '+el.dataset.unit;
 $('#vuCurve').innerHTML=labCurve(vu.rate,vu.pitch);$('#vuFeedback').innerHTML=vuFeedback()
});
function vuRender(){
 const i=vu.step,[,title,intro,dive,draw]=vuPlan[i];
 host.innerHTML=`<div role="main" class="vuWrap wrap">
 <div class="vuTop"><b>${icon('univ')} Visite universitaire · ≈ 5 min</b>${vuCopyBar()}</div>
 <nav class="vuRail" aria-label="Étapes de la visite">${vuPlan.map(([label],n)=>vuButton('Step',`<b>${n+1}</b><span>${label}</span>`,n,`aria-label="${n+1}. ${label}" ${i===n?'aria-current="step"':''}`)).join('')}</nav>
 <section class="vuStage"><div class="vuIntro"><div>
 <strong>Étape ${i+1} / 7 · ${coBy.get(coSeven[i]).titre}</strong>
 <h1 tabindex="-1">${title}</h1><p>${intro}</p></div>${vuProfessor()}</div>
 <div id="vuAside" hidden><b>Le Pr. Miaou</b> « J’ai promis une place au premier rang à chacun des 120 profs. » <code>DENSE_RANK() OVER (ORDER BY date_du_seminaire)</code> « Même date, même rang. Le DBA a validé ma requête. L’architecte refuse d’élargir l’amphi. »</div>
 <div id="vuBody">${draw()}</div>
 <div class="vuFoot">${i?vuButton('Step','← Précédent',i-1):''}
 ${vuButton('Dive',dive,'','class="vuDive"')}
 ${i<6?vuButton('Step',vuPlan[i+1][0]+' →',i+1,'class="vuNext"'):vuButton('End','Conclure →','','class="vuNext"')}</div>
 </section></div>`
}
function vuGo(n,restart=false){
 rememberHere();if(restart)vu=vuFresh();vu.step=n;setAtlas('visite');finishWalk();$('.vuIntro h1').focus({preventScroll:true})
}
function vuDive(){
 if(!vuReady())return vuHome();
 if(vu.step===6)return labGo(8);
 rememberHere();
 switch(vu.step){
 case 0:mode='home';setAtlas('');reset();break;
 case 1:filmOpen(vu.scene+1,false);break;
 case 2:setAtlas('map',7);break;
 case 3:setAtlas('sky',0,0);intersect=vu.method;render();break;
 case 4:bs={...defaultB(),item:'7j'};showB();break;
 case 5:compareAxis=-1;diffMode=false;compare=[7,8];render();compareView();break
 }
 finishWalk()
}
async function vuAction(a,el){
 const n=Number(el.dataset.vu);
 if(a==='vuHome')return vuHome();
 if(a==='vuCopy'){
  const wrap=el.closest('.vuShare'),msg=wrap.querySelector('span'),field=wrap.querySelector('input');
  try{await navigator.clipboard.writeText(vuLink);field.hidden=true;msg.textContent='Invitation copiée · Départ à l’étape 1.'}
  catch{field.hidden=false;field.select();msg.textContent='Copie automatique indisponible. Copiez cette adresse.'}
  return
 }
 if(a==='vuCat'){
  const box=$('#vuAside');box.hidden=!box.hidden;el.setAttribute('aria-expanded',!box.hidden);return
 }
 if(a==='vuStep')return vuGo(n);
 if(a==='vuDive')return vuDive();
 if(a==='vuDetail'){rememberHere();detail(n);finishWalk();return}
 if(a==='vuRestart')return vuGo(0,true);
 if(a==='vuEnd')vu.end=true;
 if(a==='vuSet')vu[el.dataset.field]=n;
 if(a==='vuAlign'||a==='vuReset')Object.assign(vu,a==='vuAlign'?{rate:100,pitch:0}:{rate:75,pitch:24,end:false});
 const body=$('#vuBody');body.innerHTML=vuPlan[vu.step][4]();
 const target=a==='vuEnd'?$('.vuFinal'):body.querySelector(`[data-act="${a}"][data-vu="${el.dataset.vu}"]`);
 target?.focus({preventScroll:a!=='vuEnd'})
}
