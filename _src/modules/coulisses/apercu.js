let pv=null;
const pvBtn=(op,title,cls='',key='',extra='')=>`<button type="button" class="${cls}" data-pv="${op}" data-key="${key}" ${extra}>${title}</button>`;
function pvOpen(source){
 if(pvInside||pv)return;
 const profile=source==='pvProfile',direct=source==='pvHome';
 const base=coCopy(profile?prDraft:direct?coActive:coDraft);
 const start=profile?prStart:direct?'':coPreview==='dc'?'#DC'+coDC:'';
 const dialog=document.createElement('dialog');
 dialog.id='pvDesk';dialog.setAttribute('aria-labelledby','pvTitle');
 const pick=coConflicts(base).flatMap(m=>coMissing(m,base))[0]||'biblio';
 pv={dialog,base,draft:coCopy(base),profile,direct,start,route:start,pick,dc:Number(start.match(/^#DC(\d+)$/)?.[1])||coDC,
  history:[],mobile:innerWidth<=800,zoom:false,frame:null};
 dialog.innerHTML=`<div class="pvHead"><div><div class="coMini">${icon('pvScreen')} Les Coulisses · Simulation</div>
 <h1 id="pvTitle">Le troisième <em>écran</em></h1></div>
 <button type="button" class="pvJump" data-pv="Jump">Dépendances ↓</button>
 <div class="pvActions">${pvBtn('Undo',icon('west')+' Annuler l’essai','','','id="pvUndo"')}
 ${pvBtn('Take',profile?'Reprendre dans le profil':'Reprendre dans les Coulisses','pvStrong','','id="pvTake"')}
 ${pvBtn('Close',icon('x'),'pvClose','','aria-label="Fermer sans reprendre" title="Fermer sans reprendre" autofocus')}</div></div>
 <div class="pvBody">
 <section class="pvWork" aria-label="Visite interactive">
 <div class="pvTools">
 <div class="pvDevices">${pvBtn('Desktop',icon('pvScreen')+' Ordinateur')+pvBtn('Mobile',icon('pvPhone')+' Mobile')}</div>
 <select id="pvStart" aria-label="Page à essayer">${options(prDestinations(coBlank()),start)}</select>
 ${pvBtn('Reset',icon('pvCycle'),'','','aria-label="Recommencer la visite" title="Recommencer la visite"')}
 ${pvBtn('Zoom','100 %','','','id="pvZoomButton" aria-label="Taille réelle" title="Taille réelle ou adaptée"')}</div>
 <div class="pvTrack"><div>${pvBtn('Back',icon('west'),'','','aria-label="Retour dans l’aperçu" disabled')}
 ${pvBtn('Next',icon('east'),'','','aria-label="Suivant dans l’aperçu" disabled')}</div>
 <span role="status" id="pvPage"></span><small id="pvSize"></small></div>
 <div id="pvStage"><div id="pvMat"></div></div>
 <p class="pvHelp">Explore ce cadre comme un invité. Changer de page dans la liste ou simuler une coupure relance la visite. Rien n’est enregistré.</p>
 </section>
 <aside class="pvSide">
 <button type="button" class="pvJump" data-pv="Top">↑ Revoir l’aperçu</button>
 ${pvBtn('Cat',pvScene(),'pvArt','','aria-label="Lire le rapport SQL du chat aux trois écrans" aria-expanded="false"')}
 <div id="pvJoke" hidden><b>Pr. Miaou · Support informatique</b>
 <code>SELECT TOP (3) * FROM ecrans</code>
 « J’ai bien mes trois écrans. Mais à chaque redémarrage, celui du milieu change de côté. »<br><b>Ticket du DBA</b> · Il manque un ORDER BY. Et un mètre ruban.</div>
 <h2>${icon('pvNode')} Dépendances</h2><p id="pvCount"></p>
 <div id="pvFindings"></div>
 <p class="pvHelp">Reprendre transfère les réglages au brouillon. Fermer les abandonne. Les liens externes et la régie sont bloqués dans le cadre.</p></aside></div>`;
 document.body.append(dialog);
 dialog.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&e.target.tagName!=='SELECT'){e.preventDefault();e.stopPropagation();pvClose()}
 });
 dialog.addEventListener('cancel',e=>{e.preventDefault();pvClose()});
 dialog.addEventListener('click',pvClick);
 dialog.addEventListener('change',e=>{
  if(e.target.id==='pvPick'){pv.pick=e.target.value;pvAnalysis();$('#pvPick').focus({preventScroll:true})}
  if(e.target.id==='pvStart'){
   pv.route=e.target.value;
   if(pv.route.startsWith('#DC'))pv.dc=+pv.route.slice(3);
   pvAnalysis();pvLoad()
  }
 });
 dialog.showModal();
 pv.observer=new ResizeObserver(pvFit);pv.observer.observe($('#pvStage'));
 pvAnalysis();pvLoad()
}
function pvClose(take=false){
 if(!pv||take&&!pv.ready)return;
 const {dialog,observer,timer,profile,direct,draft}=pv;
 clearTimeout(timer);observer.disconnect();dialog.close();dialog.remove();pv=null;
 if(!take)return;
 if(profile){
  if(prEditor)prPending=$('#prName')?.value??null;
  if(prModel()){prTitle=prModel().nom+' · variante';prSelected='draft'}
  prDraft=draft;
  const closed=!prAllowed(draft,prStart);if(closed)prStart='';
  prMessage('Brouillon repris. '+(closed?'Départ rétabli à l’accueil. ':'')+'Enregistre pour le conserver.');
  prRender('prCard')
 }else{
  if(direct)coOpen();
  coDraft=draft;coRender();$('#coTitle').focus({preventScroll:true});
  tell('Brouillon repris. Le menu actif reste inchangé.')
 }
}
function pvClick(e){
 const btn=e.target.closest('[data-pv]');if(!btn)return;
 const op=btn.dataset.pv;
 if(op==='Jump'||op==='Top'){
  const target=op==='Jump'?$('.pvSide'):$('.pvWork');
  target.scrollIntoView({block:'start'});target.querySelector('button').focus({preventScroll:true});return
 }
 if(op==='Close'||op==='Take')return pvClose(op==='Take');
 if(op==='Cat'){
  const box=$('#pvJoke');box.hidden=!box.hidden;btn.setAttribute('aria-expanded',String(!box.hidden));return
 }
 if(op==='Reset')return pvLoad();
 if(op==='Back'||op==='Next')return pv.frame.contentWindow.postMessage('pv'+op,'*');
 if(['Cut','Repair','Show','Disable','Undo'].includes(op))return pvChange(op);
 if(op==='Inspect'){pv.pick=btn.dataset.key;pvAnalysis();$('#pvPick').focus();return}
 if(op==='Zoom')pv.zoom=!pv.zoom;
 else{pv.mobile=op==='Mobile';pv.zoom=false}
 pvFit();$('#pvStage').scrollTo(0,0)
}
function pvFit(){
 if(!pv||!pv.frame)return;
 const stage=$('#pvStage'),mat=$('#pvMat');
 const w=pv.mobile?390:1280,h=pv.mobile?844:840;
 const k=pv.zoom?1:Math.min(1,(stage.clientWidth-24)/w,(stage.clientHeight-24)/h);
 if(k<=0)return;
 mat.style.width=w*k+'px';mat.style.height=h*k+'px';
 pv.frame.width=w;pv.frame.height=h;pv.frame.style.transform='scale('+k+')';
 $('#pvSize').textContent=w+' × '+h+' · '+Math.round(k*100)+' %';
 for(const [op,active] of [['Desktop',!pv.mobile],['Mobile',pv.mobile],['Zoom',pv.zoom]])
  $('[data-pv='+op+']').setAttribute('aria-pressed',String(active));
 $('[data-pv=Zoom]').textContent=pv.zoom?'Ajuster':'100 %'
}
function pvLoad(){
 clearTimeout(pv.timer);
 const frame=document.createElement('iframe'),draft=prEncode(pv.draft);
 const code=pv.profile&&prModel()&&draft===prEncode(pv.base)?prModel().id:draft;
 pv.ready=false;$('#pvTake').disabled=true;
 frame.title='Atlas invité · aperçu interactif';
 frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';
 frame.srcdoc=pvDocument(code,pv.route);
 pv.frame=frame;
 $('#pvPage').textContent='Ouverture de la visite…';
 $('[data-pv=Back]').disabled=$('[data-pv=Next]').disabled=true;
 $('#pvMat').replaceChildren(frame);pvFit();$('#pvStage').scrollTo(0,0);
 pv.timer=setTimeout(()=>{
  if(pv?.frame===frame)$('#pvPage').textContent='Aperçu sans réponse. Utilise la flèche circulaire pour réessayer.'
 },10000)
}
window.addEventListener('message',e=>{
 if(!pv||e.source!==pv.frame.contentWindow||e.data?.type!=='atlas-apercu')return;
 clearTimeout(pv.timer);
 const {page,before,after,menu}=e.data;
 pv.ready=menu===prSize(pv.draft);
 $('#pvTake').disabled=!pv.ready||prEncode(pv.draft)===prEncode(pv.base);
 $('#pvPage').textContent=pv.ready?page:'Menu inattendu. Relance la visite.';
 $('[data-pv=Back]').disabled=!before;
 $('[data-pv=Next]').disabled=!after;
 const match=String(page).match(/^Synthèse · DC(\d+)$/);
 if(match&&pv.dc!==+match[1]){pv.dc=+match[1];pvAnalysis()}
});
window.addEventListener('popstate',()=>pvClose());
