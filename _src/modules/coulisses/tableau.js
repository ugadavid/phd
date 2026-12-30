let coQ='',coGroup='',coFilter='',coPreview='menu',coDC=9,coCat=false,coStill=false;
const coNames={on:'Visible',quiet:'Discret',off:'Désactivé'},coGroups=catalogueAtlas.groupes;
const coButton=(op,label,k='',cls='',attrs='')=>b('co'+op,label,cls,'data-key="'+esc(k)+'" '+attrs);
const coPressed=on=>'aria-pressed="'+on+'"';
const coChanged=(id,s=coDraft,t=coActive)=>coMode(id,s)!==coMode(id,t)||['hidden','mute'].some(k=>s[k].includes(id)!==t[k].includes(id));
const coDelta=(s,t)=>coModules.filter(m=>coChanged(m.id,s,t)).length;
const coLabel=s=>!coDelta(s,coBlank())?'Atlas intégral':'Sélection locale';
const coCount=(s,fn)=>coMenu.filter(m=>fn(m.id,s)).length;
const coFlag=(id,s)=>!coEnabled(id,s)?'off':coMode(id,s);
function coSummary(){
 const n=coCount(coDraft,coShown),a=coCount(coDraft,coEnabled);
 const uses=coCatalog.reduce((sum,m)=>sum+(coEnabled(m.id,coDraft)?m.fonctions.length:0),0);
 return `<div class="coStats">${[[n,'Au menu','on'],[a-n,'Discrets','quiet'],[coMenu.length-a,'Désactivés','off']].map(([v,label,k])=>coButton('Filter','<i></i><strong>'+v+'</strong>'+label,k,'coStat '+k,coPressed(coFilter===k))).join('')}
 <span><strong>${uses}</strong> / ${coCatalog.reduce((n,m)=>n+m.fonctions.length,0)} usages actifs</span></div>`
}
function coRows(){
 const words=norm(coQ).split(' ').filter(Boolean);
 const rows=coMenu.filter(m=>(!coGroup||m.groupe===coGroup)&&(!coFilter||coFlag(m.id,coDraft)===coFilter)&&words.every(w=>norm(m.titre+' '+m.id+' '+m.resume+' '+m.fonctions.map(f=>f.usage).join(' ')).includes(w)));
 return coGroups.map(g=>{
  const list=rows.filter(m=>m.groupe===g.id);
  if(!list.length)return '';
  return `<section style="--coInk:${g.encre};--coTint:${g.fond}"><h2>${icon(g.icone)}${g.titre} <small>${list.length}</small></h2>${list.map(m=>{
   const id=m.id,missing=coMissing(m,coDraft),has=coBridge.some(b=>b.vers===id),dirty=coChanged(id,coDraft,prEditing?prDraft:coActive),on=coEnabled(id,coDraft);
   const desc=missing.length&&coMode(id,coDraft)!=='off'?'En attente de '+missing.map(coTitle).join(', '):m.resume;
   return `<article class="coModule ${dirty?'coDirty':''}" data-module="${id}">
   <div class="coInfo"><span>${enBadge(m)}</span><div><h3>${m.titre}${dirty?' <em>modifié</em>':''}</h3><p class="${missing.length&&coMode(id,coDraft)!=='off'?'coWarn':''}">${desc}</p></div></div>
   ${id==='accueil'?'<span class="coFixed">Toujours accessible</span>':`<div class="coSegment" role="group" aria-label="${m.titre}">${Object.entries(coNames).map(([v,label])=>coButton('Set',label,id,v,'data-mode="'+v+'" '+coPressed(v===coMode(id,coDraft)))).join('')}</div>`}
   ${has?`<label class="coCheck"><input type="checkbox" data-bridge="${id}" aria-label="${m.titre} sur les fiches" ${on&&!coDraft.hidden.includes(id)?'checked':''} ${!on?'disabled':''}> Sur les fiches ${id==='neri'?'6 et 12':''}</label>`:'<span class="coDash" aria-label="Sans passerelle">—</span>'}
   </article>`
  }).join('')}</section>`
 }).join('')||'<div class="coEmpty">Aucun module avec ces filtres. '+coButton('Clear','Tout afficher')+'</div>'
}
function coSide(){
 const s=coDraft,blocked=coConflicts(s);
 const links=coBridge.filter(b=>(!b.dc.length||b.dc.includes(coDC))&&coInDetail(b.vers,s));
 const tabs=[['menu','Menu'],['dc','Fiches DC']];
 if(!prEditing)tabs.push(['dna','ADN']); // Les autorisations ADN sont personnelles.
 const preview=coPreview==='menu'?coGroups.map(g=>{
  const ids=coMenu.filter(m=>m.groupe===g.id&&coShown(m.id,s));
  return ids.length?`<details ${coGroup===g.id?'open':''}><summary style="color:${g.encre}">${icon(g.icone)}${g.titre}<small>${ids.length}</small></summary>${ids.map(m=>'<p>'+m.titre+'</p>').join('')}</details>`:''
 }).join(''):coPreview==='dc'?`<label>Passerelles de <select id="coDC">${options(docs.map(d=>[d.id,d.code]),coDC)}</select></label><p>${links.length} accès sur la fiche</p><div class="coLinks">${links.map(b=>'<span>'+coTitle(b.vers)+'</span>').join('')}</div>`:
 `<p>Autoriser le portrait à réutiliser ces données locales, même si le module est fermé. Décoche une source pour l’exclure sans l’effacer.</p>${coSources.map(id=>`<label class="coCheck"><input type="checkbox" data-source="${id}" ${s.mute.includes(id)?'':'checked'}>${coTitle(id)}</label>`).join('')}<p>Les exemples fictifs et les bilans collés volontairement restent disponibles.</p>`;
 return `<div class="coPanel"><div class="coMini">Avant application</div><h2>Aperçu de la sélection</h2>
 <div class="coTabs">${tabs.map(([k,t])=>coButton('Preview',t,k,'',coPressed(k===coPreview))).join('')}</div>
 <div class="coPeek">${preview}</div>
 <div class="coAlert ${blocked.length?'coWarn':''}">${blocked.length?'<b>En attente d’un prérequis</b>'+blocked.map(m=>`<p>${m.titre} est suspendu. Réactive ${coMissing(m,s).map(coTitle).join(', ')} pour le retrouver.</p>`).join(''):'✓ Tous les prérequis sont satisfaits.'}</div></div>
 <details class="coPanel coHelp"><summary>Comment régler les accès ?</summary>
 <p><b>Visible</b> · Dans le menu et accessible par lien.</p><p><b>Discret</b> · Hors menu et raccourcis d’accueil. Accessible par lien, guide et autres outils.</p><p><b>Désactivé</b> · Accès fermé, données conservées.</p>
 <p>Les cases « Sur les fiches » règlent les passerelles des doctorats. Les neuf outils communs restent hors du menu. Le lecteur suit Mes PDF.</p><p>« Garder 7 entrées » prépare la visite universitaire. « Atlas intégral » réactive les accès. Les deux conservent les choix de sources ADN. Vérifie l’aperçu puis clique sur Appliquer. Pour sortir, clique sur le logo HODACE.</p></details>`
}
function coBar(){
 const n=coDelta(coDraft,prEditing?prDraft:coActive),different=coLast&&coDelta(coLast,coActive);
 return `<div class="coBarInner"><div role="status"><b>${n?n+' module'+(n>1?'s':'')+' à modifier' :prEditing?'Profil en préparation':'Présentation active'}</b><small>${coLabel(coActive)} · ${coCount(coActive,coShown)} au menu</small></div>
 ${coButton('Restore',icon('west')+' Réglage précédent','','coSecondary',different?'':'disabled')}
 ${coButton('Discard','Annuler','','',n?'':'disabled')}
 ${prEditing?prBtn('Draft','Reprendre le profil','','coPrimary'):coButton('Apply','Appliquer '+icon('east'),'','coPrimary',n?'':'disabled')}</div>`
}
function coRender(focus=''){
 host.className='coHost';
 host.innerHTML=`<div class="coWrap ${coStill?'coStill':''}">
 <section class="coHero">
 <div class="coTop"><div class="coMini"><i></i> ${prEditing?'Préparation du profil':prGuest?'Régie temporaire':coPublicWeb?'Vitrine et réglages locaux':'Régie locale'} · ${version}</div><h1 tabindex="-1" id="coTitle">Les <em>Coulisses</em></h1>
 <p>${coPublicWeb?'Appliquer change ton menu jusqu’au rechargement. Exporte ta sélection pour préparer la publication.':'Choisis ce que tu veux montrer dans ce navigateur. Les autres visiteurs gardent leur Atlas.'}</p>
 <div class="coTools">${coButton('Seven',icon('enPlay')+' Garder 7 entrées','','coPrimary','title="Préparer les sept étapes universitaires"')}${coButton('Reset','Atlas intégral','','coSecondary')}</div></div>
 ${coButton('Cat',coScene(),'','coArt','aria-label="Demander le journal SQL au régisseur" title="Le journal de bord du Pr. Miaou"')}
 ${coButton('Motion',icon(coStill?'enPlay':'enPause'),'','coMotion','aria-label="Animer le décor" '+coPressed(!coStill))}</section>
 <div class="prEntry">${b('pvCheck',icon('pvScreen')+' Prévisualiser','coSecondary')}${prBtn('Home',icon('prMail')+' Profils et partage','','coSecondary')}
 <span>${prEditing?'Ajuste les accès puis reprends le profil sans modifier le menu actif.':'Teste les accès avant de partager.'}</span>
 ${prBtn('Draft',prEditing?'Reprendre le profil':'Partager cette sélection','','coPrimary')}</div>
 ${coCat?`<aside class="coJoke"><b>Pr. Miaou · Régisseur</b> « J’ai bien attribué les droits à tout le monde. »<code>GRANT SELECT ON croquettes TO PUBLIC</code>« Ils sont quatorze à lire le menu. Qui a accordé le DELETE ? » ${coButton('Cat','Fermer')}</aside>`:''}
 ${coWarning?'<p role="alert" class="coAlert coWarn">'+coWarning+'</p>':''}
 ${coPublicPanel()}
 <div id="coSummary">${coSummary()}</div>
 <div class="coGrid"><div class="coList">
 <div class="coFilters"><label>${icon('search')}<input type="search" aria-label="Chercher un module" id="coQ" maxlength="100" placeholder="Chercher un module, un usage…" value="${esc(coQ)}"></label>
 <select aria-label="Rubrique" id="coGroup">${options([['','Toutes les rubriques'],...coGroups.map(g=>[g.id,g.titre])],coGroup)}</select>
 ${coButton('Clear','Effacer')}</div><div id="coRows">${coRows()}</div></div>
 <aside class="coSide">${coSide()}</aside></div>
 <p class="coNote">Les nombres décrivent le projet de présentation. Les noms et les données de travail restent hors des liens. Masquer un outil ne protège pas son contenu. ${prGuest?'Les réglages disparaissent au rechargement.':coPublicWeb?'Au rechargement, le menu publié reprend la main. Les autorisations ADN restent locales.':'Les réglages appliqués seront repris aux prochaines ouvertures dans ce navigateur.'}</p>
 <div class="coBar">${coBar()}</div></div>`;
 if(focus)host.querySelector(focus)?.focus({preventScroll:true})
}
function coOpen(){
 prEditing=false;
 rememberHere();coDraft=coCopy(coActive);coQ=coGroup=coFilter='';coPreview='menu';coCat=false;
 setAtlas('coulisses');finishWalk();$('#coTitle').focus({preventScroll:true})
}
function coAction(a,el){
 const k=el.dataset.key;
 if(a==='coExportPublic')return coExportPublic();
 if(a==='coHome')return coOpen();
 if(a==='coExit'){rememberHere();hideLayer();mode='home';setAtlas('');finishWalk();return}
 if(a==='coApply'){coCommit();if(coWarning)host.querySelector('[role=alert]')?.scrollIntoView({block:'center'});return}
 if(a==='coSet'){
  if(el.dataset.mode==='on')delete coDraft.modes[k];else coDraft.modes[k]=el.dataset.mode
 }
 if(a==='coCat')coCat=!coCat;
 if(a==='coMotion'){
  coStill=!coStill;host.querySelector('.coWrap').classList.toggle('coStill',coStill);
  el.setAttribute('aria-pressed',String(!coStill));el.innerHTML=icon(coStill?'enPlay':'enPause');return
 }
 if(a==='coFilter')coFilter=coFilter===k?'':k;
 if(a==='coPreview'){
  coPreview=k;host.querySelector('.coSide').innerHTML=coSide();
  host.querySelector('[data-act=coPreview][data-key="'+k+'"]').focus({preventScroll:true});return
 }
 if(a==='coDiscard')coDraft=coCopy(prEditing?prDraft:coActive);
 if(a==='coRestore'&&coLast){coDraft=coCopy(coLast);if(prEditing)coDraft.mute=[...coActive.mute]}
 if(a==='coReset'||a==='coSeven'){
  coDraft={...coBlank(),mute:[...coDraft.mute]};coQ=coGroup=coFilter='';coPreview='menu';
  if(a==='coSeven')for(const m of coModules)if(!coSeven.includes(m.id))coDraft.modes[m.id]='off'
 }
 if(a==='coClear')coQ=coGroup=coFilter='';
 coRender('[data-act="'+a+'"][data-key="'+k+'"]'+(el.dataset.mode?'[data-mode="'+el.dataset.mode+'"]':''))
}
host.addEventListener('input',e=>{if(e.target.id==='coQ'){coQ=e.target.value;$('#coRows').innerHTML=coRows()}});
host.addEventListener('change',e=>{
 const el=e.target,{bridge,source}=el.dataset;
 if(el.id==='coGroup'){coGroup=el.value;coRender('#coGroup')}
 if(el.id==='coDC'){coDC=+el.value;coRender('#coDC')}
 if(bridge||source){
  const k=bridge?'hidden':'mute',id=bridge||source;
  coDraft[k]=coDraft[k].filter(v=>v!==id);
  if(!el.checked)coDraft[k].push(id);
  coRender('[data-'+(bridge?'bridge':'source')+'="'+id+'"]')
 }
});
