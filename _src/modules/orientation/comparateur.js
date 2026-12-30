const inks=['#00776e','#c04f25','#6746b4'],shortAxes=['IA','Informatique','Linguistique','Psycholinguistique','Neurosciences','Didactique','Inclusion','Expérimentation','Quantitatif','Qualitatif'];
function radar(ds){
 const point=(i,r)=>[280+Math.sin(i*Math.PI/5)*r,218-Math.cos(i*Math.PI/5)*r].map(v=>Math.round(v*10)/10);
 const xy=(i,r)=>point(i,r).join(',');
 const poly=(row)=>row.map((v,i)=>xy(i,v*53)).join(' ');
 let g=[3,2,1].map(n=>`<polygon stroke="#c0d5df" fill="${n%2?'#f0f7fa':'white'}" points="${poly(Array(10).fill(n))}"/>`).join('');
 g+=shortAxes.map((s,i)=>{
 let [x,y]=point(i,159),[tx,ty]=point(i,178);
 let horizontal=tx>285?'start':tx<275?'end':'middle';
 return `<path d="M280 218L${x} ${y}" stroke="#c0d5df"/><text x="${tx}" y="${ty+5}" font-size="13" text-anchor="${horizontal}" fill="#284969" font-weight="600">${s}</text>`
 }).join('');
 ds.forEach((d,j)=>{
 let row=profiles[d.id-1].v,c=inks[j];
 g+=`<g class="curve" data-curve="${j}"><polygon fill="${c}" fill-opacity=".09" stroke="${c}" stroke-width="2.7" stroke-dasharray="${['none','9 4','3 3'][j]}" points="${poly(row)}"/>`;
 row.forEach((v,i)=>{let [x,y]=point(i,v*53);g+=`<circle cx="${x}" cy="${y}" r="4.3" stroke="white" stroke-width="1.5" fill="${c}"><title>${d.code} · ${fields[i]} · ${v}/3</title></circle>`});
 g+='</g>'
 });
 return `<svg class="radar" viewBox="-31 0 622 432" role="img" aria-label="Radar scientifique sur dix dimensions. Les valeurs sont détaillées dans la grille.">${g}</svg>`
}
function compareFields(ds){
 return fields.map((s,i)=>{
 let numbers=ds.map(d=>profiles[d.id-1].v[i]);
 return {s,i,numbers,gap:Math.max(...numbers)-Math.min(...numbers)}
 })
}
const readingKeys=['Rôle des systèmes intelligents dans les activités, les outils ou la modélisation.','Travail informatique de conception, de programmation ou de traitement de données.','Analyse des formes, des langues et des usages en interaction.','Étude des mécanismes de compréhension, de production et de mémoire.','Recours à des mesures cérébrales ou à des modèles neurocognitifs.','Conception de tâches, enseignement et apprentissage des langues.','Prise en compte des obstacles à la participation ou à l’accès aux apprentissages.','Manipulation de conditions ou évaluation par des tâches contrôlées.','Importance des mesures chiffrées, comparaisons et modèles statistiques.','Étude des discours, des pratiques, des expériences et des interactions.'];
function infoAxis(ds,i){
 let part=[0,1,7,8,9].includes(i)?'met':'des';
 return `<h3>${fields[i]}</h3><p>${readingKeys[i]}</p>${ds.map((d,j)=>`<p><b style="color:${inks[j]}">${d.code} · ${grades[profiles[d.id-1].v[i]]}</b> ${facts(d,part)}<br>${part==='met'?d.method:profiles[d.id-1].why}</p>`).join('')}`
}
function connections(ds){
 let shared=science.map((e,i)=>({e,i})).filter(({e})=>ds.every(d=>e.refs[d.id]));
 let common=compareFields(ds).filter(x=>Math.min(...x.numbers)>=2);
 let rows=shared.map(({e,i})=>`<div class="qconnection">${linkChip(i)}<div>${ds.map(d=>evidence(d,i)).join('')}</div></div>`).join('');
 let byPair=[];
 if(ds.length===3){
 for(let j=0;j<3;j++){
 let pair=ds.filter((d,i)=>j!==i),arr=science.map((e,i)=>({e,i})).filter(({e})=>!e.refs[ds[j].id]&&pair.every(d=>e.refs[d.id]));
 if(arr.length)byPair.push(`<div class="qduo"><b>${pair.map(d=>d.code).join(' + ')}</b><div class="chips">${arr.map(({i})=>linkChip(i)).join('')}</div></div>`)
 }}
 return `<section class="affinityLinks"><div class="over">Convergences · ${ds.length} projets</div><h3>Qu’ont-ils en commun ?</h3>
 <p>${common.length?'Dimensions importantes ou centrales pour tous les projets sélectionnés · '+common.map(x=>x.s).join(', ')+'.':'Aucune dimension n’atteint le niveau 2 pour tous les projets.'}</p>
 ${rows||'<p>Aucun lien direct commun dans la sélection documentaire de la galaxie.</p>'}
 ${byPair.length?'<h3>Ce qui relie deux sujets sur trois</h3>'+byPair.join(''):''}
 <p class="smallQ">Les notions et méthodes résultent de notre lecture des fiches. Clique sur un libellé pour explorer la galaxie ou sur une page pour retrouver le passage du PDF.</p></section>`
}
function compareStudy(ds){
 let rows=compareFields(ds),widest=rows.slice().sort((a,b)=>b.gap-a.gap)[0];
 let idx=compareAxis>=0?compareAxis:widest.i;
 return `<div class="radarPanel">
 <div class="leftRadar"><div class="over">Portrait scientifique · 10 dimensions</div>${radar(ds)}<div class="plotkeys">${ds.map((d,i)=>b('spot','<i></i>'+d.code+' · '+nickname[d.id-1],'',tagAttr(i)+' style="--ink:'+inks[i]+'" aria-pressed="false" title="Isoler cette courbe"')).join('')}</div><p class="smallQ">Clique sur une légende pour isoler sa courbe. Clique à nouveau pour les superposer.</p></div>
 <div class="gridScores"><div class="over">${widest.gap?'Écart maximal · '+widest.gap+' sur 3':'Profils proches'}</div><h3>${widest.gap?widest.s:'Des dimensions identiques'}</h3>
 <div style="--n:${ds.length}" class="axesGrid"><div class="axisRow"><span>Choisis un axe</span>${ds.map((d,i)=>'<b style="color:'+inks[i]+'">'+d.code+'</b>').join('')}</div>
 ${rows.map(x=>b('axisQ','<span>'+x.s+'</span>'+x.numbers.map((v,i)=>`<strong style="--ink:${inks[i]};--fill:${v/3*100}%" title="${grades[v]}">${v}</strong>`).join(''),'axisRow',tagAttr(x.i)+' aria-pressed="'+(x.i===idx)+'"')).join('')}</div>
 <p class="smallQ">0 non repéré · 1 secondaire · 2 important · 3 central</p></div></div>
 <div class="axisExplain">${infoAxis(ds,idx)}</div>${methodInfo()+connections(ds)}`
}
function dataTable(ds){
 let rows=Object.entries({city:'Ville de travail',country:'Pays',uni:'Université',question:'Question',team:'Encadrement',lang:'Langues',profile:'Profil',method:'Méthode',visit:'Séjours',result:'Objectif',admission:'Admission',url:'Source'});
 let withScore=scoreProject(ds[0]).score!==null;
 return `<section class="compareTable"><div class="chips"><h3>Comparaison détaillée</h3>${b('diff',diffMode?'Afficher tout':'Différences seules','outline','aria-pressed="'+diffMode+'"')}</div>
 <div class="scroll"><table><thead><tr><th>Projet</th>${ds.map(d=>'<th><a data-act="detail" data-id="'+d.id+'" href="#'+d.code+'">'+d.code+' · '+d.title+'</a></th>').join('')}</tr></thead><tbody>
 ${withScore?'<tr><th>Mes affinités</th>'+ds.map(d=>{let x=scoreProject(d);return '<td><b>'+x.score+'/100</b>'+scoreBar(x)+'<p>'+matchText(x)+'</p>'+alerts(x)+'</td>'}).join('')+'</tr>':''}
 ${rows.filter(([k])=>!diffMode||new Set(ds.map(d=>d[k])).size>1).map(([k,t])=>'<tr><th>'+t+'</th>'+ds.map(d=>'<td>'+(k==='url'?pdf(d,1,'Lire · '+d.code):d[k])+(['method','profile','lang','admission','result'].includes(k)?' '+facts(d,({method:'met',profile:'pro',lang:'lang',admission:'eli',result:'res'})[k]):'')+'</td>').join('')+'</tr>').join('')}</tbody></table></div></section>`
}
function compareView(keep=false){
 current=0;let ds=compare.map(i=>docs[i-1]);
 let slots=[0,1,2].map((i)=>`<label class="slotQ" style="--ink:${inks[i]}"><b>${i+1}</b><select data-slot="${i}" aria-label="Doctorat ${i+1}"><option value="">${ds[i]?'Retirer ce projet':'Ajouter un projet'}</option>${docs.map(d=>'<option value="'+d.id+'" '+(compare[i]===d.id?'selected':compare.includes(d.id)?'disabled':'')+'>'+d.code+' · '+nickname[d.id-1]+'</option>').join('')}</select></label>`).join('');
 let intro=`<div class="over">Atlas HODACE · 15 sujets</div><h2>Comparer les doctorats</h2><p>Choisis deux ou trois projets. Le radar décrit les sujets de recherche. ${b('orientation',icon('needle')+' Mes affinités','qinline')} permet de les rapprocher de tes préférences.</p><div class="slotsQ">${slots}</div>`;
 let empty=ds.length===1?'<div class="qempty"><h3>'+ds[0].code+' · '+ds[0].title+'</h3><p>'+ds[0].question+'</p><p>Ajoute un second projet pour afficher le radar et le tableau.</p></div>':`<div class="qempty"><div>${radar([docs[6],docs[8],docs[10]])}</div><div><div class="over">Exemple · DC7, DC9 et DC11</div><h3>Trois façons d’utiliser l’IA</h3><p>Travailler la prononciation, étudier un dialogue ou faciliter l’accès à l’anglais oral. Comment ces projets se rejoignent-ils ?</p>${b('preset','Essayer cette comparaison','solid','data-best="7,9,11"')}</div></div>`;
 show('Comparateur',`<div class="labQ">${intro}${ds.length>=2?compareStudy(ds)+dataTable(ds):empty}</div>`,'',true,keep);
 all('[data-slot]').forEach(el=>el.onchange=()=>{
 let n=+el.value;if(compare.includes(n))return;
 compare[+el.dataset.slot]=n;compare=compare.filter(Boolean);compareAxis=-1;render();compareView();finishWalk(false)
 })
}
