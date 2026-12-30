function options(arr,sel){return arr.map(([i,s])=>`<option value="${i}" ${String(i)===String(sel)?'selected':''}>${esc(s)}</option>`).join('')}
function renderAtlas(){
 enStop();ilHalt();
 vtStop();
 labStop();if(atlas==='lab'){document.body.classList.add('exploring');host.hidden=false;labRender();return}
 document.body.classList.toggle('exploring',!!atlas);host.hidden=!atlas;
 if(!atlas){host.innerHTML='';return}
 if(atlas==='visite')return vuRender();
 if(atlas==='profils')return prRender();
 if(atlas==='coulisses')return coRender();
 if(atlas==='encyclopedie')return enRender();
 if(atlas==='reviewer')return rvRender();
 if(atlas==='ponts')return pnRender();
 if(atlas==='neri')return nrRender();
 if(atlas==='illusions')return ilRender();
 if(atlas==='brain')return cxRender();
 if(atlas==='court')return jtRender();
 if(atlas==='accidents')return acRender();
 if(atlas==='frontiers')return frRender();
 if(atlas==='press')return uneRender();
 if(atlas==='factory')return fxRender();
 if(atlas==='tree')return kgRender();
 if(atlas==='detective')return iqRender();
 if(atlas==='life')return mvRender();
 if(atlas==='time')return vtRender();
 if(atlas==='xvi')return sxRender();
 if(atlas==='people')return hcRender();
 if(atlas==='dna')return dnaRender();
 if(atlas==='trails')return trailRender();
 const sky=atlas==='sky',entity=science[topic];
 let ds=docs.filter(d=>(!onlyFav||fav.includes(d.id))&&(!axisFilter||d.axis===axisFilter));
 if(sky&&entity)ds=ds.filter(d=>entity.refs[d.id]&&(intersect<0||science[intersect].refs[d.id]));
 if(!sky&&town>=0)ds=ds.filter(d=>origin(d)===town||trips[d.id-1].some(t=>t[0]===town));
 if(focusId&&!ds.some(d=>d.id===focusId))focusId=0;
 let d=docs[focusId-1];
 let filter=`<select aria-label="Choisir un doctorat" id="project">${options([[0,'Tous les doctorats'],...docs.map(d=>[d.id,d.code+' · '+nickname[d.id-1]])],focusId)}</select>`;
 let cats=`<select aria-label="Choisir un axe" id="branch">${options([['','Tous les axes'],...axes.map(s=>[s,s])],axisFilter)}</select>`;
 let choose=sky?`<select id="category" aria-label="Type de lien">${options(kinds.map((s,i)=>[i,s]),kind)}</select><select id="concept" aria-label="Explorer un lien">${options([[-1,'Tout explorer'],...science.map((e,i)=>[i,e.t]).filter(([i])=>science[i].k===kind).sort((a,b)=>a[1].localeCompare(b[1],'fr'))],topic)}</select>`:`<select id="cityPick" aria-label="Choisir une destination">${options([[-1,'Toutes les villes'],...cities.map((s,i)=>[i,s]).sort((a,b)=>a[1].localeCompare(b[1]))],town)}</select>`;
 host.className=atlas;
 host.innerHTML=`<div class="observatory"><div class="ahead"><div><div class="over">HODACE &nbsp; / &nbsp; ${sky?'Réseau des savoirs':'Mobilités doctorales'}</div><h1>${sky?'Galaxie scientifique':'Les parcours en Europe'}</h1></div><div class="atools">${(sky?b('trEnter',icon('paths')+' Chemins','outline',topic>=0?tagAttr(topic):''):'')+b('only',icon('save')+' Favoris','outline '+(onlyFav?'picked':''),'aria-pressed="'+onlyFav+'"')}${b('all','Tout voir','outline')}${b(sky?'map':'sky',icon(sky?'map':'sky')+(sky?'Carte':'Galaxie'),'solid',tagAttr(focusId))}</div></div><div class="afilters">${filter+choose+cats}</div><div class="board"><div class="visual"><div class="viewport"><div class="space" style="width:${zoom*100}%">${sky?cosmos(ds,d,entity):europe(ds,d)}</div></div><div class="azoom">${b('plus','+','','aria-label="Agrandir"')+b('minus','−','','aria-label="Réduire"')+b('fit','⤢','','aria-label="Vue entière"')}</div>
 <div class="legend">${sky&&d?'<span>Les satellites indiquent les liens de ce doctorat.</span>':sky?axes.map((s,i)=>`<span><i style="background:${tint[i]}"></i>${s}</span>`).join(''):'<span><i></i>Ville d’accueil</span><span><i style="background:#d76336"></i>Séjour</span><span>Fond Natural Earth</span>'}</div></div><aside class="inspector" aria-live="polite">${panel(ds,d,entity,sky)}</aside></div>
 ${!sky&&d?timeline(d):''}
 <p class="footnote">${sky?'Les liens thématiques sont des rapprochements éditoriaux. Chaque renvoi indique un passage repéré dans le PDF anglais. La taille des astres ne représente aucun classement.':'Les arcs relient le site principal à chaque séjour annoncé. Les positions sont indicatives. Le CESENS est localisé à l’échelle régionale et le DIT de Bologne à Forlì.'}</p></div>`;
 $('#project').onchange=e=>{intersect=-1;focusId=+e.target.value;town=topic=-1;onlyFav=false;axisFilter='';renderAtlas()};
 $('#branch').onchange=e=>{axisFilter=e.target.value;focusId=0;renderAtlas()};
 if(sky){
 $('#category').onchange=e=>{intersect=-1;kind=+e.target.value;topic=-1;renderAtlas()};
 $('#concept').onchange=e=>{intersect=-1;topic=+e.target.value;focusId=0;renderAtlas()}
 }else $('#cityPick').onchange=e=>{town=+e.target.value;focusId=0;renderAtlas()};
 all('#atlas [role=button]').forEach(n=>n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();atlasActions(n.dataset.act,+n.dataset.id,n)}});
 if($('#andTopic'))$('#andTopic').onchange=ev=>{intersect=+ev.target.value;focusId=0;renderAtlas()};if(zoom>1||innerWidth<660)centerMap();
}
