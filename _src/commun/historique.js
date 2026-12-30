const walkKey='hodace.path.v1.',previous=history.state?.hodaceWalk;
let walk=previous?.key||crypto.randomUUID(),at=previous?.n||0,steps=[],rewinding=false,requestPage=1,readyWalk=false;
try{if(previous)steps=JSON.parse(atlasSession.getItem(walkKey+walk))||[]}catch{}
if(!steps[at]){steps=[];at=0}
history.scrollRestoration='manual';
const nowLayer=()=>!modal.open?'':reader?'lecture':current?'fiche':$('#collection')?'biblio':$('#modalTitle').textContent;
function dockState(){
 if(!reader||$('.dock').hidden)return null;
 let type=$('#phrase')?'find':$('#word')?'lex':$('#thought')?'edit':'book';
 const dock=$('.dock'),draft=type==='edit'?{n:{...selectedText,body:$('#thought').value},index:editNote}:null;
 return {type,draft,query:$('#word')?.value||$('#phrase')?.value||'',meaning:$('#related')?.dataset.concept,y:dock.scrollTop}
}
function frame(){
 let pane=nowLayer(),vp=$('.viewport');
 return {vuStep:atlas==='visite'?vu.step:null,enState:atlas==='encyclopedie'?enFrame():null,reviewerState:atlas==='reviewer'?[rvN,rvStep]:null,pontState:atlas==='ponts'?pnCurrent():null,neriState:atlas==='neri'?nrFrame():null,illusionState:atlas==='illusions'?[ilN,ilView]:null,brainState:atlas==='brain'?cxState():null,courtState:atlas==='court'?[jtN,jtView]:null,accidentState:atlas==='accidents'?[acN,acPage]:null,frontState:atlas==='frontiers'?[frN,frView]:null,pressState:atlas==='press'?[uneN,uneView]:null,fxState:atlas==='factory'?[fxDC,fxPage,fxStamp]:null,kgState:atlas==='tree'?[kgDC,kgPlan,kgBranch,kgLeaf]:null,iqState:atlas==='detective'?[iqN,iqPage]:null,mvState:atlas==='life'?[mvCity,mvOther,mvMode,mvHour]:null,vtState:atlas==='time'?[vtDoc,vtMonth,vtBase]:null,sxState:atlas==='xvi'?[sxN,sxPane]:null,hcState:atlas==='people'?[hcDC,hcID]:null,dnaState:atlas==='dna'?[dnaLens,dnaPick,dnaDemo]:null,labState:atlas==='lab'?[labId,labPage]:null,trek:atlas==='trails'?{...trek}:null,filmPos:film?[film.i,film.t,film.speed]:null,bState:pane===bName?{...bs}:null,round:pane===blindName?bd.stamp:null,stage:pane===blindName?bd.i:pane==='Orientation'?quizPage:null,opened:pane==='Orientation'?all('details.qresult[open]').map(z=>z.dataset.rank):[],pick:pane==='Comparateur'?[...compare]:null,axisPick:compareAxis,diff:diffMode,tableX:$('.compareTable .scroll')?.scrollLeft||0,atlas,focusId,town,onlyFav,topic,kind,zoom,axisFilter,intersect,mode,view,
   filters:filters.map(k=>$('#'+k).value),q:q.value,x:scrollX,y:scrollY,vx:vp?.scrollLeft||0,vy:vp?.scrollTop||0,
   sy:$('.inspector')?.scrollTop||0,tx:$('.times')?.scrollLeft||0,pane,id:reader?.id||current||(pane==='biblio'?originDoc:0),
   page:reader?.p||(pane==='biblio'?requestPage:0),my:modal.scrollTop,
   target:reader?.target,lang:reader?.lang,immersed:modal.classList.contains('immerse'),pin:reader?anchor(reader):null,
   dock:dockState(),mark:pane==='biblio'?landmark:null,stamp:reader?.r.stamp}
}
function caption(f){
 if(!f)return '';
 if(coFrameBlock(f))return 'Module désactivé';
 if(f.pane===filmTitle)return filmTitle+' · '+(filmScenes[f.filmPos?.[0]]?.[1]||'Visite');
 if(f.pane==='lecture')return 'DC'+f.id+' · p. '+f.page+(f.target>=0?' · § '+(f.target+1):'')+({lex:' · Lexique',book:' · Carnet',find:' · Recherche',edit:' · Annotation'}[f.dock?.type]||'');
 if(f.pane===bName)return bCaption(f.bState);if(f.pane===blindName)return f.round!==bd.stamp?'À l’aveugle':f.stage===20?'À l’aveugle · Bilan':'À l’aveugle · '+numDay(f.stage);if(f.pane==='Orientation')return 'Orientation · '+qsteps[f.stage??0];if(f.pane==='fiche')return 'Synthèse · DC'+f.id;
 if(f.pane==='biblio')return 'Mes PDF'+(f.id?' · DC'+f.id:'');
 if(f.pane)return f.pane;
 if(f.atlas==='visite')return 'Visite · '+vuPlan[f.vuStep][0];
 if(f.atlas==='profils')return 'Profils et partage';
 if(f.atlas==='coulisses')return 'Les Coulisses';
 if(f.atlas==='encyclopedie')return enCaption(f.enState);
 if(f.atlas==='reviewer')return 'Reviewer 2 · DC'+f.reviewerState[0]+' · '+rvSteps[f.reviewerState[1]];
 if(f.atlas==='ponts')return ['Pont · DC'+f.pontState[1]+' × DC'+f.pontState[2],'Les 105 ponts','Mes ponts'][f.pontState[0]];
 if(f.atlas==='neri')return nrTabs[f.neriState[0]]+' · '+nrYear(Math.min(nrGame.path.length,f.neriState[1]));
 if(f.atlas==='illusions')return ['Illusions',ilList[f.illusionState[0]].title,'Bilan · '+ilList[f.illusionState[0]].title,'Carnet des illusions'][f.illusionState[1]];
 if(f.atlas==='brain')return 'Apprenant · '+cxScenes[f.brainState[0]].title;
 if(f.atlas==='court')return 'Tribunal · '+jtSteps[f.courtState[1]]+(f.courtState[1]===4?'':' · DC'+f.courtState[0]);
 if(f.atlas==='accidents')return (f.accidentState[1]?'Journal de partie':'Les accidents de la recherche')+' · DC'+f.accidentState[0];
 if(f.atlas==='frontiers')return f.frontState[1]===2?'Mon carnet de débats':(f.frontState[1]?'Les études':'Le débat')+' · DC'+f.frontState[0];
 if(f.atlas==='press')return f.pressState[1]===2?'Le kiosque de 2035':(f.pressState[1]?'Retour en 2027':'La une de 2035')+' · DC'+f.pressState[0];
 if(f.atlas==='factory')return f.fxState[1]===3?'Mes expériences':'Fabrique · DC'+f.fxState[0]+' · '+fxPages[f.fxState[1]];
 if(f.atlas==='tree')return (f.kgState[1]?'Parcours':'Arbre · '+kgNames[f.kgState[2]])+(f.kgState[0]?' · DC'+f.kgState[0]:'');
 if(f.atlas==='detective')return f.iqState[0]?'Affaire '+iqNum(f.iqState[0])+' · '+iqPages[f.iqState[1]]:'Les 15 affaires';
 if(f.atlas==='life')return cities[f.mvState[0]]+' · '+(f.mvState[2]===0?mvHours[f.mvState[3]]:mvModes[f.mvState[2]]+' · '+cities[f.mvState[1]]);
 if(f.atlas==='time')return 'DC'+f.vtState[0]+' · M'+f.vtState[1]+' · '+vtDate(...f.vtState).name;
 if(f.atlas==='xvi')return 'Brouillon '+sxLetters[f.sxState[0]]+' · '+sxTabs[f.sxState[1]];
 if(f.atlas==='people')return 'DC'+f.hcState[0]+' · '+hcPeople[f.hcState[1]][0];
 if(f.atlas==='dna')return (f.dnaState[2]?'Exemple':'Mon ADN')+' · '+dnaLabels[f.dnaState[0]]+(f.dnaState[1]?' · DC'+f.dnaState[1]:'');
 if(f.atlas==='lab')return f.labState[0]>0?'Labo · DC'+f.labState[0]+' · '+labTitles[f.labState[1]]:f.labState[0]===-1?'Carnet de laboratoire':'Laboratoire virtuel';
 if(f.atlas==='trails')return 'Chemins · '+science[f.trek.a].t+' → '+science[f.trek.z].t+' · '+(f.trek.r+1)+' / étape '+(f.trek.n+1);
 if(f.atlas){
 let parts=[f.atlas==='sky'?'Galaxie':'Carte'];
 if(f.onlyFav)parts.push('Favoris');
 if(f.axisFilter)parts.push(f.axisFilter);
 if(f.town>=0)parts.push(cities[f.town]);
 if(f.topic>=0)parts.push(science[f.topic].t);
 else if(f.atlas==='sky'&&f.kind)parts.push(kinds[f.kind]);
 if(f.intersect>=0)parts[parts.length-1]+=' × '+science[f.intersect].t;
 if(f.focusId)parts.push('DC'+f.focusId+' · '+nickname[f.focusId-1]);
 return parts.join(' · ')
 }
 return [f.mode==='favs'?'Favoris':'Explorer',...f.filters,f.q?.slice(0,42)].filter(Boolean).join(' · ')
}
function signature(s){
 const {atlas,focusId,town,onlyFav,topic,kind,axisFilter,intersect,mode,filters,q,pane,id,page,target,dock}=s;
 return JSON.stringify([atlas,atlas?[focusId,town,onlyFav,topic,kind,axisFilter,intersect]:[mode,filters,q],pane,id,page,target,dock?.type,dock?.meaning,dock?.draft?.n.i,s.stage,s.bState,s.trek,s.labState,s.dnaState,s.hcState,s.sxState,s.vtState,s.mvState,s.iqState,s.kgState,s.fxState,s.pressState,s.frontState,s.accidentState,s.courtState,s.brainState,s.illusionState,s.neriState,s.pontState,s.reviewerState,s.enState,s.vuStep])
}
function keepWalk(){
 // Only public catalogue choices survive reload. A private query or draft lives in memory.
 try{
 let clean=steps.map(({q,dock,mark,stamp,opened,pick,...s})=>({...s,enState:s.enState?{...s.enState,query:''}:null,bState:s.bState?{...s.bState,query:""}:null,dock:dock&&dock.type!=='edit'?{type:dock.type,y:dock.y,meaning:dock.meaning,query:''}:null}));
 atlasSession.setItem(walkKey+walk,JSON.stringify(clean))
 }catch{}
}
function address(f){
 let url=new URL(location.href);
 // Conserver la visite vierge au rechargement, même après un détour sans fragment de visite.
 if(prGuest&&!url.searchParams.has('profil')&&/^https?:$/.test(url.protocol))url.searchParams.set('profil','universite');
 url.hash=f.pane===filmTitle?'decouverte'+(f.filmPos?.[0]?'-'+(f.filmPos[0]+1):''):f.pane===bName?bHash(f.bState):f.pane===blindName?'aveugle':f.pane==='Orientation'?'orientation':f.pane==='Comparateur'?'comparer':f.pane==='fiche'||f.pane==='lecture'?'DC'+f.id:atlasHash();
 if(url.searchParams.get('croisement')==='ia-multimodalite'&&(f.topic!==0||f.intersect!==1||f.atlas!=='sky'))url.searchParams.delete('croisement');
 if(f.atlas==='sky'&&f.topic===0&&f.intersect===1)url.searchParams.set('croisement','ia-multimodalite');
 return url
}
function rememberHere(){
 if(!readyWalk||rewinding)return;
 steps[at]=frame()
}
function finishWalk(push=true){
 if(!readyWalk||rewinding)return;
 let next=frame(),move=push&&steps[at]&&signature(next)!==signature(steps[at]);
 if(move){steps.length=at+1;at++}
 steps[at]=next;
 let state={hodaceWalk:{n:at,key:walk}};
 if(pvInside){paintWalk();pvReport();return}
 if(move)history.pushState(state,'',address(next));
 else if(!history.state?.hodaceWalk||history.state.hodaceWalk.n!==at||location.href!==address(next).href)history.replaceState(state,'',address(next));
 keepWalk();paintWalk()
}
function paintWalk(){
 let box=modal.open?$('.bartop .walk'):$('#walk');
 if(!box)return;
 let back=caption(steps[at-1]),ahead=caption(steps[at+1]);
 let control=(rev,desc)=>b(rev?'walkBack':'walkNext',icon(rev?'west':'east')+(rev?'<span>Retour</span>':''),'journey','aria-label="'+(rev?'Retour':'Suivant')+'" title="'+esc(desc||'Aucune autre étape')+'" '+(desc?'':'disabled'));
 let items=steps.map((f,i)=>[i,(i===at?'• ':'')+(i+1)+' · '+caption(f)]);
 box.hidden=steps.length<2;
 box.innerHTML=control(true,back)+control(false,ahead)+`<label class="walkmenu" title="Revenir à une étape">${icon('trail')}<span>Parcours</span><select aria-label="Parcours" data-walk>${options(items,at)}</select></label>`;
 if(!modal.open)$('#walkline').hidden=box.hidden;
}
function stepTo(n){
 if(!steps[n]||n===at)return;
 rememberHere();
 if(pvInside){at=n;replay(steps[at]);paintWalk();pvReport();return}
 keepWalk();history.go(n-at)
}
function restorePanel(f){
 let d=f.dock;if(!d||!reader)return;
 if(d.type==='book')notebook(reader);
 if(d.type==='lex'||d.type==='find'){
 studyActions(d.type==='lex'?'lexicon':'lookup',0,null);
 let field=$('#word')||$('#phrase');field.value=d.query;field.oninput({target:field});
 if(d.meaning!=null)meaning(+d.meaning)
 }
 if(d.type==='edit'&&d.draft&&reader.blocks[d.draft.n.i]){
 noteEditor(reader,d.draft.n,d.draft.index);
 if(d.meaning!=null)meaning(+d.meaning)
 }
 $('.dock').scrollTop=d.y
}
function hideLayer(){
 filmLeave();
 endReading();reader=null;runId++;current=0;landmark=null;
 if(modal.open)modal.close()
}
function replay(f){
 rewinding=true;
 try{
 const closed=coFrameBlock(f);if(closed)return coFallback(closed);
 hideLayer();
 ({atlas,focusId,town,onlyFav,topic,kind,zoom,axisFilter,intersect,mode,view}=f);
 if(f.vuStep!=null)vu.step=f.vuStep;
 if(f.enState)enRestore(f.enState);
 if(f.reviewerState)rvRestore(...f.reviewerState);
 if(f.pontState)pnRestore(f.pontState);
 if(f.neriState)nrRestore(f.neriState);
 if(f.illusionState)ilRestore(...f.illusionState);
 if(f.brainState)cxRestore(...f.brainState);
 if(f.courtState)jtRestore(...f.courtState);
 if(f.accidentState)acRestore(...f.accidentState);
 if(f.frontState)frRestore(...f.frontState);
 if(f.pressState)uneRestore(...f.pressState);
 if(f.fxState)fxRestore(...f.fxState);
 if(f.kgState)kgRestore(...f.kgState);
 if(f.iqState)iqRestore(...f.iqState);
 if(f.mvState)[mvCity,mvOther,mvMode,mvHour]=f.mvState;
 if(f.vtState)[vtDoc,vtMonth,vtBase]=f.vtState;
 if(f.sxState)[sxN,sxPane]=f.sxState;
 if(f.hcState)[hcDC,hcID]=f.hcState;
 if(f.dnaState)[dnaLens,dnaPick,dnaDemo]=f.dnaState;
 if(f.labState)labRestore(...f.labState);
 if(f.trek)trek={...f.trek};
 q.value=f.q||'';filters.forEach((k,i)=>$('#'+k).value=f.filters[i]);render();
 if(f.pane===filmTitle)filmOpen(f.filmPos?.[0]||0,false,f.filmPos?.[1]||0,f.filmPos?.[2]||1);
 else if(f.pane==='fiche')detail(f.id);
 else if(f.pane==='lecture'){
 openReader(f.id,f.page);
 if(reader&&(!f.stamp||f.stamp===reader.r.stamp)){
 let a=reader;
 if(f.lang!=='en'&&a.blocks.some(z=>z.data.fr)){a.lang=f.lang;draw(a)}
 modal.classList.toggle('immerse',f.immersed);$('[data-act=theater]').setAttribute('aria-pressed',String(f.immersed));
 if(a.blocks[f.target]){a.target=f.target;a.blocks[f.target].el.classList.add('target')}
 modal.scrollTop=f.my;
 if(f.pin&&a.blocks[f.pin.block])restorePos(a,f.pin);
 updatePage(a);restorePanel(f)
 }
 }else if(f.pane==='biblio'){landmark=f.mark;manage(f.id,f.page)}
 else if(f.pane==='Aide')help();
 else if(f.pane===bName)bRestore(f);else if(f.pane===blindName)blind(f.round===bd.stamp?f.stage:bd.i);
 else if(f.pane==='Orientation'){quiz(f.stage??0);for(let z of all('details.qresult'))z.open=f.opened?.includes(z.dataset.rank)||false}
 else if(f.pane==='Comparateur'){if(f.pick){compare=[...f.pick];render()}compareAxis=f.axisPick??-1;diffMode=!!f.diff;compareView();if($('.compareTable .scroll'))$('.compareTable .scroll').scrollLeft=f.tableX||0}
 else if(f.pane==='HODACE 2027')apply();
 if(modal.open&&f.pane!=='lecture')modal.scrollTop=f.my;
 paintWalk();
 if(atlas&&atlas!=='visite'&&atlas!=='profils'&&atlas!=='coulisses'&&atlas!=='encyclopedie'&&atlas!=='reviewer'&&atlas!=='ponts'&&atlas!=='neri'&&atlas!=='illusions'&&atlas!=='brain'&&atlas!=='court'&&atlas!=='accidents'&&atlas!=='frontiers'&&atlas!=='press'&&atlas!=='factory'&&atlas!=='tree'&&atlas!=='detective'&&atlas!=='life'&&atlas!=='time'&&atlas!=='xvi'&&atlas!=='people'&&atlas!=='dna'&&atlas!=='trails'&&atlas!=='lab'){$('.viewport').scrollTo(f.vx,f.vy);$('.inspector').scrollTop=f.sy;if($('.times'))$('.times').scrollLeft=f.tx}
 window.scrollTo(f.x,f.y)
 }finally{rewinding=false}
}
function dismiss(){
 if(!modal.open)return;
 let n=at;while(n>0&&steps[n]?.pane)n--;
 if(!steps[n]?.pane&&n<at){stepTo(n);return}
 hideLayer();finishWalk(false)
}
function browseClick(e){
 let el=e.target.closest('[data-act],a[href^="#DC"]');
 if(!el||el.closest('.walkmenu'))return;
 if(el.tagName==='A'&&(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0))return;
 let a=el.dataset.act;
 if(['pvHome','pvCheck','pvProfile'].includes(a))return pvOpen(a);
 if(a&&/^vu[A-Z]/.test(a))return vuAction(a,el);
 if(a&&/^pr[A-Z]/.test(a))return prAction(a,el);
 if(a&&/^co[A-Z]/.test(a))return coAction(a,el);
 if(a?.startsWith('vt'))return vtAction(a,el);
 if(vtFlying)vtStop();
 if(a&&/^en[A-Z]/.test(a))return enAction(a,el);
 if(a?.startsWith('rv'))return rvAction(a,el);
 if(a?.startsWith('pn'))return pnAction(a,el);
 if(a?.startsWith('nr'))return nrAction(a,el);
 if(a?.startsWith('il'))return ilAction(a,el,e);
 if(a?.startsWith('cx'))return cxAction(a,el);
 if(a?.startsWith('jt'))return jtAction(a,el);
 if(a?.startsWith('ac'))return acAction(a,el);
 if(a?.startsWith('fr'))return frAction(a,el);
 if(a?.startsWith('une'))return uneAction(a,el);
 if(a?.startsWith('fx'))return fxAction(a,el);
 if(a?.startsWith('kg'))return kgAction(a,el);
 if(a?.startsWith('iq'))return iqAction(a,el);
 if(a?.startsWith('mv'))return mvAction(a,el);
 if(a?.startsWith('sx'))return sxAction(a,el);
 if(a?.startsWith('hc'))return hcAction(a,el);
 if(a?.startsWith('dna'))return dnaAction(a,el);
 if(a?.startsWith('lab'))return labAction(a,el);
 if(atlas==='lab'&&labTicker){labStop();labRefresh()}
 if(a?.startsWith('tr')&&(host.contains(el)||a==='trEnter'))return trailAction(a,el);
 if(a==='film'){rememberHere();filmOpen();finishWalk();return}
 if(a==='walkBack'||a==='walkNext'){stepTo(at+(a==='walkBack'?-1:1));return}
 if(a==='close'){dismiss();return}
 rememberHere();
 if(!a&&el.matches('a[href^="#DC"]')){e.preventDefault();detail(+el.hash.slice(3))}
 else originalClick(e);
 if(['openB','bxItem','bxWriter','bxSource','bxTab','bxGraph','bxList','bxYear','bxReset','blind','bdEdit','bdNext','bdSkip','bdFog','qStep','orientation','qBest','preset','planet','town','topic','all','only','map','sky','backAtlas','proof','read','detail','apply','manage','compare','help','home','favs','returnDetail','found','locate','pg','general','clear','reset','meaning','lexicon','lookup','notebook','jot','revise'].includes(a)||!a)finishWalk();
 else if(['shut','writeNote','flag','bookmark','theater','grid','list','fav','cmp','fit','plus','minus'].includes(a))finishWalk(false)
}
function startWalk(){
 Object.assign(paths,{west:'M20 12H4m7-7-7 7 7 7',east:'M4 12h16m-7-7 7 7-7 7',trail:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11'});
 readyWalk=true;
 if(steps[at])replay(steps[at]);else{route();finishWalk(false)}
 document.onclick=browseClick;
 document.addEventListener('change',e=>{
 if(e.target.matches('#axis,#country,#uni,#project,#branch,#category,#concept,#cityPick,#andTopic')){
 let prior=steps[at].filters;
 rememberHere();steps[at].filters=prior
 }
 },true);
 document.addEventListener('change',e=>{
 let s=e.target;
 if(s.hasAttribute('data-walk')){let n=+s.value;s.value=at;stepTo(n);return}
 if(s.matches('#axis,#country,#uni,#project,#branch,#category,#concept,#cityPick,#andTopic'))finishWalk()
 });
 document.addEventListener('keydown',e=>{
 let el=e.target.closest('.starbtn');
 if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();rememberHere();atlasActions(el.dataset.act,+el.dataset.id,el);finishWalk()}
 },true);
 modal.oncancel=e=>{e.preventDefault();if(film?.stack.length){filmShut();return}if(reader&&!$('.dock').hidden){closeDock();finishWalk(false)}else dismiss()};
 window.addEventListener('popstate',e=>{
 let p=e.state?.hodaceWalk;
 if(p?.key===walk&&steps[p.n]){rememberHere();at=p.n;replay(steps[at]);keepWalk()}
 else if(!p){rememberHere();hideLayer();atlas='';mode='home';reset();route();steps.length=++at;finishWalk(false)}
 });
 window.addEventListener('pagehide',()=>{rememberHere();keepWalk()});
}
