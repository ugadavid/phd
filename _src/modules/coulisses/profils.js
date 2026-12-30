let prPending=null;
const prBtn=(op,label,k='',cls='',attrs='')=>b('pr'+op,label,cls,'data-key="'+esc(k)+'" '+attrs);
const prSize=s=>coCount(s,coShown);
function prChoices(){
 function line(k,label,n,mark,color){
  return prBtn('Select',`<i style="--ink:${color}">${mark}</i><span>${esc(label)}</span><small>${n}</small>`,k,'prChoice',coPressed(k===prSelected))
 }
 return `<aside class="prList"><div class="prSection"><h2>Modèles</h2><small>Au menu</small></div>
 ${prModels.map(m=>line(m.id,m.nom,prSize(prDecode(m.id)),enBadge(m),m.couleur)).join('')}
 <div class="prSection"><h2>Mes profils</h2>${prBtn('New','+ Créer')}</div>
 ${prFiles.map((f,i)=>line('local-'+i,f.nom,prSize(prDecode(f.selection)),icon('prFolder'),'#17635e')).join('')||'<p>Crée un profil à partir de tes réglages ou duplique un modèle.</p>'}
 ${prBtn('Import',icon('prUpload')+' Importer un JSON','','coSecondary')}<input hidden id="prFile" type="file" accept=".json,application/json">
 </aside>`
}
function prCard(){
 const m=prModel(),i=prFileIndex(),n=prSize(prDraft),quiet=coCount(prDraft,coEnabled)-n;
 const desc=m?.but||'Une sélection à personnaliser pour ta prochaine présentation.';
 const row=group=>coMenu.filter(x=>x.groupe===group.id&&coShown(x.id,prDraft)).map(x=>x.titre);
 const open=prAllowed(prDraft,prStart)?prStart:'';
 const dirty=i>=0&&(prFiles[i].depart!==prStart||prFiles[i].selection!==prEncode(prDraft));
 return `<section class="prCard" id="prCard" tabindex="-1" style="--ink:${m?.couleur||'#12665b'}">
 <div class="prSection"><div class="coMini">${m?'Modèle de l’Atlas':i>=0?(dirty?'Modifications en attente':prGuest?'Copie temporaire':'Profil local'):'Nouvelle sélection'}</div>${prBtn('Duplicate',icon('prCopy')+' Dupliquer')}</div>
 <h2>${esc(prTitleText())}</h2><p>${desc}</p>
 <div class="prStats"><b>${n} au menu</b><span>${quiet} discret${quiet>1?'s':''}</span><span>${coMenu.length-n-quiet} désactivé${coMenu.length-n-quiet>1?'s':''}</span></div>
 <div class="prIndex">${coGroups.map(g=>row(g).length?`<div><b style="color:${g.encre}">${icon(g.icone)}${g.titre}</b><span>${row(g).join(' · ')}</span></div>`:'').join('')}</div>
 ${coConflicts(prDraft).length?'<p class="coAlert coWarn">En attente d’un prérequis · '+coConflicts(prDraft).map(x=>x.titre).join(', ')+'</p>':''}
 <div class="prActions">${b('pvProfile',icon('pvScreen')+' Prévisualiser','coSecondary')}${prBtn('Edit',icon('coKnobs')+' Modifier les accès','','coSecondary')}
 ${i>=0||!m?prBtn('Name',i>=0?'Renommer / enregistrer':'Enregistrer sous…') :''}
 ${i>=0?prBtn('Delete','Supprimer','','prRed'):''}</div>
 ${prEditor?`<form id="prForm"><label for="prName">Nom du profil</label><div><input required maxlength="60" id="prName" value="${esc(prPending??prTitle)}" placeholder="Ex. Séminaire de janvier" autocomplete="off"><button type="submit" class="coPrimary">Enregistrer</button>${prBtn('Cancel','Annuler','','','type="button"')}</div></form>`:''}
 ${prSelected==='universite'&&!prEditor?`<div class="prShare"><h3>${icon('univ')} Visite universitaire · 7 étapes</h3><p>Parcours guidé fixe du modèle universitaire, de la sélection des sujets au labo DC8.</p>${vuInvite()}</div>`:''}
 <div class="prShare">
 <h3>${icon('prMail')} Lien de présentation</h3>
 <label for="prStart">Ouvrir sur</label><select id="prStart">${options(prDestinations(prDraft),open)}</select>
 <div class="prLink"><input aria-label="Adresse publique à partager" id="prUrl" readonly value="${esc(prUrl())}">${prBtn('Copy',icon('prCopy')+' Copier le lien','','coPrimary')}</div>
 <p>Le lien ouvre une visite vierge. Il contient les accès et le point de départ. Le nom personnel, les réponses, les choix ADN et les PDF restent hors du lien.</p>
 <div class="prActions"><a id="prTest" href="${esc(prUrl(true))}" target="_blank" rel="noopener noreferrer">Essayer le lien ↗</a>
 ${prBtn('Export',icon('prDown')+' Exporter en JSON')}</div>
 <small>Le JSON contient aussi le nom affiché du profil.</small>
 </div>
 <div id="prStatus" role="status" class="${prError?'prError':''}">${esc(prNotice)}</div>
 <div class="prBottom"><span>${prGuest?'Pour cette visite seulement':'Dans ce navigateur'}<small>${coCount(coActive,coShown)} entrées actives</small></span>
 ${prBtn('Apply',prGuest?'Utiliser pour la visite':coPublicWeb?'Utiliser jusqu’au rechargement':'Utiliser comme menu par défaut','','coSecondary',prEncode(prDraft)===prEncode(coActive)?'disabled':'')}</div>
 </section>`
}
function prRender(focus=''){
 if(prEditing)prFromDraft();
 if(!prEditor)prPending=null;
 host.className='prHost';
 host.innerHTML=`<div class="coWrap prWrap">
 <section class="prHero"><div><div class="coMini">${icon('prFolder')} Les Coulisses · ${version}</div>
 <h1 tabindex="-1" id="prTitle">Profils <em>et partage</em></h1>
 <p>Choisis un modèle, ajuste le menu et prépare le lien que tes invités ouvriront.</p>
 ${prBtn('Back',icon('west')+' Retour aux Coulisses','','coSecondary')}</div>
 ${prBtn('Cat',prScene(),'','prArt','aria-label="Lire le bordereau SQL du facteur" title="Le facteur a une question…"')}</section>
 <div id="prJoke" hidden class="coJoke"><b>Pr. Miaou · Service postal</b> « J’ai envoyé le même courrier à chacun de mes contacts. »<code>SELECT DISTINCT adresse FROM carnet</code>« Pourquoi les trois chats de la même maison se disputent-ils la seule enveloppe ? »</div>
 ${prGuest?'<p class="coAlert coWarn">Mode visite. Les modifications et les copies locales disparaissent au rechargement. Exporte un fichier pour les garder.</p>':''}
 ${prBlocked?'<p class="coAlert coWarn">Stockage des profils illisible. Les originaux ont été conservés.</p>':''}
 <div class="prGrid">${prChoices()}${prCard()}</div></div>`;
 prPending=null;
 if(focus){
  const el=document.getElementById(focus);
  el?.focus({preventScroll:true});if(focus==='prName')el?.select();
  if(el&&(focus==='prName'||innerWidth<=800||el.getBoundingClientRect().top<60))el.scrollIntoView({block:focus==='prName'?'center':'start'})
 }
}
function prOpen(fromDraft=false){
 rememberHere();
 if(fromDraft||prEditing)prFromDraft();
 setAtlas('profils');finishWalk();$('#prTitle').focus({preventScroll:true})
}
function prEdit(){
 if(prEditor&&$('#prName'))prPending=$('#prName').value;
 rememberHere();prEditing=true;coDraft=coCopy(prDraft);coDraft.mute=[...coActive.mute];
 coQ=coGroup=coFilter='';coPreview='menu';coCat=false;
 setAtlas('coulisses');finishWalk();$('#coTitle').focus({preventScroll:true})
}
function prDownload(file,filename){
 const blob=new Blob([JSON.stringify(file,null,2)+'\n'],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);
 a.download=filename;
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)
}
function prExport(){
 const file=prEntry(prTitleText()),filename='atlas-'+(norm(file.nom).replaceAll(' ','-')||'profil')+'.json';
 prDownload(file,filename);
 prMessage('Fichier préparé · '+filename)
}
async function prAction(a,el){
 const k=el.dataset.key;
 try{
  if(a==='prHome')return prOpen();
  if(a==='prDraft')return prOpen(true);
  if(a==='prBack'){prEditing=false;return coOpen()}
  if(a==='prCat'){$('#prJoke').hidden=!$('#prJoke').hidden;return}
  if(a==='prEdit')return prEdit();
  if(a==='prSelect'){prSelect(k);return prRender('prCard')}
  if(a==='prImport')return $('#prFile').click();
  if(a==='prExport')return prExport();
  if(a==='prCopy'){
   const input=$('#prUrl');
   try{await navigator.clipboard.writeText(input.value);if(input.isConnected)prMessage('Lien copié. Tu peux le coller dans ton message.')}
   catch{if(input.isConnected){input.focus();input.select();prMessage('Copie automatique indisponible. Utilise Ctrl+C ou ⌘ C sur le lien sélectionné.',true)}}
   return
  }
  if(a==='prNew'){
   prDraft=prDecode(prEncode(coActive));prSelected='draft';prTitle='';prStart='';prEditor=true;
   prMessage('La nouvelle sélection reprend le menu actif.');return prRender('prName')
  }
  if(a==='prName'){if(prEditor)return $('#prName').focus();prEditor=true;prMessage('');return prRender('prName')}
  if(a==='prCancel'){prEditor=false;prMessage('Aucun enregistrement.');return prRender('prCard')}
  if(a==='prDuplicate'){
   prSave(prUnique(prTitleText().slice(0,49)+' · copie'),false);prEditor=true;
   prMessage('Copie créée. Tu peux maintenant la renommer.');return prRender('prName')
  }
  if(a==='prDelete'){
   if(!confirm('Supprimer ce profil nommé ? Le menu actif, les liens envoyés et les données des outils resteront intacts.'))return;
   prStore(prFiles.filter((_,i)=>i!==prFileIndex()));prSelect('universite');prMessage('Profil supprimé.');return prRender('prCard')
  }
  if(a==='prApply'){
   coDraft={...coCopy(prDraft),mute:[...coActive.mute]};
   coCommit();prMessage(coWarning||'Menu appliqué. Le point de départ concerne le lien partagé.',!!coWarning);return
  }
 }catch(e){prMessage(e.message,true)}
}
host.addEventListener('submit',e=>{
 if(e.target.id!=='prForm')return;
 e.preventDefault();
 try{prSave($('#prName').value,true);prMessage(prGuest?'Profil gardé pour cette visite.':'Profil enregistré dans ce navigateur.');prRender('prCard')}
 catch(err){prMessage(err.message,true);$('#prStatus').scrollIntoView({block:'nearest'})}
});
host.addEventListener('change',e=>{
 if(e.target.id==='prStart'){
  prStart=e.target.value;
  $('#prUrl').value=prUrl();$('#prTest').href=prUrl(true);
  prMessage(prFileIndex()>=0?'Lien mis à jour. Pour garder ce départ, enregistre le profil.':'Lien mis à jour.')
 }
 if(e.target.id==='prFile'){const file=e.target.files[0];e.target.value='';prImport(file)}
});
