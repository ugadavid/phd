// Une coupure conserve les préférences des modules en aval tant qu’on ne les modifie pas.
const pvParents=coModules.filter(m=>coCatalog.some(x=>x.requis.includes(m.id)));
const pvNeeds=id=>coCatalog.filter(x=>x.requis.includes(id));
const pvOptional=id=>coCatalog.filter(x=>x.facultatifs.includes(id));
const pvEnabled=id=>coEnabled(id,pv.draft);
const pvBroken=()=>coConflicts(pv.draft);
const pvPlural=(n,one,many=one+'s')=>n+' '+(n>1?many:one);
const pvLabel=id=>id==='lecteur'?(pvEnabled(id)?'Accessible':'Fermé') :pvEnabled(id)?coNames[coMode(id,pv.draft)]:coMode(id,pv.draft)==='off'?'Désactivé':'Suspendu';
function pvDelta(){
 const flags=(id,s)=>coEnabled(id,s)?coMode(id,s):'off';
 return coCatalog.filter(m=>flags(m.id,coActive)!==flags(m.id,pv.draft)||coChanged(m.id,pv.draft,coActive))
}
function pvRelations(){
 const id=pv.pick,need=pvNeeds(id),opt=pvOptional(id).filter(m=>pvEnabled(m.id)),on=pvEnabled(id);
 const blocked=need.filter(m=>m.groupe!=='hors-menu'&&coMode(m.id,pv.draft)!=='off'&&!pvEnabled(m.id));
 return `<section class="pvRelations">
 <label for="pvPick">Examiner un prérequis</label>
 <select id="pvPick">${options(pvParents.map(m=>[m.id,m.titre]),id)}</select>
 <div class="pvChain"><div class="pvSource" data-state="${on?'ok':'off'}">${enBadge(coBy.get(id))}<b>${coTitle(id)}</b><small>${pvLabel(id)}</small></div>
 <div class="pvLeaves">${need.map(m=>`<span class="${pvEnabled(m.id)?'':coMode(m.id,pv.draft)==='off'?'pvMuted':'pvBlocked'}"><b>${m.titre}</b><small>${pvLabel(m.id)}</small></span>`).join('')}</div></div>
 <p>${id==='pdf'?'Le lecteur suit automatiquement Mes PDF. Les fichiers conservés dans le navigateur restent intacts.':on?'Couper ce prérequis suspend les outils reliés encore actifs. Leurs réglages sont conservés.':blocked.length?'Ces accès sont fermés, même par lien direct. Le mode discret rétablit le prérequis sans le mettre au menu.':'Les outils reliés sont déjà désactivés.'}</p>
 <div class="pvActions">${on?pvBtn('Cut','Simuler la coupure','pvWarn'):pvBtn('Repair','Rétablir en discret','pvStrong')+pvBtn('Show','Rendre visible')}
 ${blocked.length?pvBtn('Disable','Désactiver aussi les outils suspendus'):''}</div>
 ${opt.length?`<details><summary>Liens facultatifs · ${opt.length}</summary><p>${opt.map(m=>m.titre).join(' · ')}</p><p>Ces outils restent accessibles sans ce prérequis. Certaines options peuvent manquer.</p></details>`:''}
 </section>`
}
function pvAnalysis(note=''){
 const broken=pvBroken(),delta=pvDelta(),n=prSize(pv.draft),startBlocked=!prAllowed(pv.draft,pv.start);
 const conflicts=[...new Set(broken.flatMap(m=>coMissing(m,pv.draft)))];
 const affected=pvBridgeList(pv.dc),diff=prEncode(pv.draft)!==prEncode(pv.base);
 $('#pvCount').textContent=n+' au menu · '+pvPlural(broken.length,'suspension');
 $('#pvUndo').disabled=!pv.history.length;
 $('#pvTake').disabled=!diff||!pv.ready;
 $('#pvFindings').innerHTML=`<div role="status" class="pvFlag ${broken.length||startBlocked?'pvBlocked':''}">
 <strong>${broken.length?pvPlural(broken.length,'outil suspendu','outils suspendus'):'Tous les prérequis sont satisfaits'}</strong>
 ${conflicts.map(id=>pvBtn('Inspect',coTitle(id)+' → '+broken.filter(m=>m.requis.includes(id)).map(m=>m.titre).join(', '),'',id)).join('')}
 ${startBlocked?'<p>Départ indisponible. Le lien du profil reviendra à l’accueil.</p>':''}
 ${note?'<p>'+esc(note)+'</p>':''}</div>
 ${pvRelations()}
 <details class="pvChanges"><summary>Écarts avec le menu actif · ${delta.length}</summary>
 ${delta.map(m=>`<p><b>${m.titre}</b> · ${coNames[coFlag(m.id,coActive)]} → ${pvLabel(m.id)}${coActive.hidden.includes(m.id)!==pv.draft.hidden.includes(m.id)?pv.draft.hidden.includes(m.id)?' · retiré des fiches':' · rétabli sur les fiches si actif':''}</p>`).join('')||'<p>Les accès sont identiques.</p>'}
 </details>
 <details class="pvChanges"><summary>Passerelles de DC${pv.dc} · ${affected.filter(b=>coInDetail(b.vers,pv.draft)).length} sur ${affected.length}</summary>
 ${affected.map(({vers:id})=>`<p><b>${coTitle(id)}</b> · ${!pvEnabled(id)?pvLabel(id):!coInDetail(id,pv.draft)?'Masqué sur la fiche':coShown(id,pv.draft)?'Visible':'Discret, accessible ici'}</p>`).join('')}
 </details>`
}
function pvBridgeList(id){
 return coBridge.filter(b=>!b.dc.length||b.dc.includes(id))
}
function pvChange(op){
 const id=pv.pick;
 if(op==='Undo'){
  if(!pv.history.length)return;
  ({draft:pv.draft,pick:pv.pick}=pv.history.pop())
 }else{
  pv.history.push({draft:coCopy(pv.draft),pick:id});
  if(op==='Cut')pv.draft.modes[id]='off';
  if(op==='Repair')pv.draft.modes[id]='quiet';
  if(op==='Show')delete pv.draft.modes[id];
  if(op==='Disable')for(const m of pvNeeds(id))if(m.groupe!=='hors-menu'&&!pvEnabled(m.id))pv.draft.modes[m.id]='off'
 }
 pvAnalysis(op==='Undo'?'Dernier essai annulé.':'Simulation uniquement. Le menu actif reste inchangé.');
 pvLoad();$('#pvPick').focus({preventScroll:true})
}
