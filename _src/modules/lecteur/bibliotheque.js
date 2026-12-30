// Private reading library. No file or text uploads.
const savedDocs=new Map(),sessionPos=new Map(),report=[],storageName='ugadavid.phd.hodace.files.v1';
let dbp,parser,workerUrl,loadingFiles=false,reader=null,translator,creatingTranslator,preferred='en',originDoc=0;
const opts={sourceLanguage:'en',targetLanguage:'fr'};
function database(){
 if(!dbp)dbp=new Promise((ok,no)=>{
 const req=indexedDB.open(storageName,1);
 req.onupgradeneeded=()=>req.result.createObjectStore('docs',{keyPath:'id'});
 req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);req.onblocked=()=>no(Error('Base occupée'))});
 return dbp
}
async function dbOp(action,value){
 if(prGuest)throw Error('Visite temporaire');
 const db=await database();return new Promise((ok,no)=>{
 const trans=db.transaction('docs',action.startsWith('get')?'readonly':'readwrite'),os=trans.objectStore('docs');
 const req=value===undefined?os[action]():os[action](value);
 trans.oncomplete=()=>ok(req.result);trans.onabort=()=>no(trans.error);trans.onerror=()=>no(trans.error)
 })}
async function storeCopy(x){
 await dbOp('put',x);const check=await dbOp('get',x.id);
 if(!check||check.stamp!==x.stamp||check.pages.length!==x.pages.length||check.file.size!==x.file.size)throw Error('Échec de la relecture')
}
async function bootLibrary(){
 if(prGuest)return;
 try{for(const r of await dbOp('getAll')){
 if(Number.isInteger(r.id)&&docs[r.id-1]&&r.file instanceof Blob&&Array.isArray(r.pages)&&r.pages.every(p=>Array.isArray(p)&&p.every(z=>typeof z.text==='string')))savedDocs.set(r.id,r)
 }}catch{report.push('Stockage local indisponible. La lecture reste possible pendant cette session.')}
 render();if(current&&modal.open&&!reader)detail(current,true)
}
function sourceLink(){return '<a href="'+call+'" target="_blank" rel="noopener noreferrer">Université Grenoble Alpes · Appel HODACE</a>'}
function pdf(d,p=1,t='p. '+p){let resume=p===1&&t.includes('<svg');
 let ready=savedDocs.has(d.id);
 return b('read',t,'sourcebtn','data-id="'+d.id+'" data-p="'+(resume?0:p)+'" title="'+(ready?'Lire':'Charger le PDF local de')+' '+d.code+(resume?'':' · page '+p)+'" aria-label="'+d.code+' · texte intégral'+(resume?'':' page '+p)+'"')
}
function manage(request=0,page=1){requestPage=page;if(!request)landmark=null;
 current=0;originDoc=request;
 let d=docs[request-1];
 show('Bibliothèque locale','<h2>'+(d?'Ouvrir le texte de '+d.code:'Mes PDF HODACE')+'</h2><p>Depuis '+sourceLink()+', télécharge les fiches de ton choix sur ton ordinateur. Sélectionne ensuite un ou plusieurs PDF. Le lecteur reconnaît chaque sujet et extrait son texte ici.</p><div id="dropbox">'+icon('pdf')+'<strong>Dépose tes fiches HODACE ici</strong><span>De 1 à 15 documents en anglais</span>'+b('pick','Choisir mes PDF','solid')+'<input id="localFiles" type="file" accept=".pdf,application/pdf" multiple hidden></div><label class="remember"><input id="retain" type="checkbox"> Retrouver les fichiers, les notes et les traductions dans ce navigateur</label><p class="fine">Aucun document envoyé au site. Par défaut, le rechargement efface les nouveaux imports. Si tu coches cette option, les données restent sur ce profil de navigateur, dans le stockage partagé par les pages de ugadavid.github.io. Utilise uniquement les fiches HODACE.</p><div id="fileStatus" role="status"></div><div id="collection"></div><p class="fine">© [Université Grenoble Alpes] – All rights reserved. Les originaux restent inchangés. La lecture française automatique est personnelle et non officielle.</p>',request?b('returnDetail','Synthèse','outline','data-id="'+request+'"'):'');
 if(prGuest){
  const keep=$('#retain');keep.disabled=true;keep.checked=false;
  keep.closest('label').style.display='none';
  keep.closest('label').nextElementSibling.textContent='Dans cette visite, les documents et annotations restent en mémoire jusqu’au rechargement.'
 }
 let box=$('#dropbox'),input=$('#localFiles');
 input.onchange=()=>{const files=[...input.files];input.value='';importMany(files,request,page)};
 box.ondragover=e=>{e.preventDefault();box.classList.add('over')};box.ondragleave=()=>box.classList.remove('over');
 box.ondrop=e=>{e.preventDefault();box.classList.remove('over');importMany([...e.dataTransfer.files],request,page)};
 listLibrary()
}
function listLibrary(){
 if(!$('#collection'))return;
 $('#fileStatus').textContent=report.join('\n');$('#dropbox button').disabled=loadingFiles;
 $('#collection').innerHTML='<div class="row"><strong>'+savedDocs.size+' / 15 fiches disponibles</strong>'+(savedDocs.size&&!loadingFiles?b('forget','Tout effacer','outline'):'')+'</div>'+[...savedDocs.keys()].sort((a,b)=>a-b).map(i=>{
 let d=docs[i-1],r=savedDocs.get(i);
 return '<div class="docrow">'+b('read',d.code+' · '+d.title,'','data-id="'+i+'"')+'<span>'+r.pages.length+' p. · '+(r.keep?'Conservé':'Session')+'</span>'+(loadingFiles?'':b('remove',icon('x'),'round','data-id="'+i+'" aria-label="Retirer '+d.code+'"'))+'</div>'}).join('')
}
async function erase(id){
 if(loadingFiles)return;
 const ids=id?[id]:[...savedDocs.keys()];
 if(!confirm(id?'Retirer cette fiche et ses notes et sa traduction de ce navigateur ?':'Effacer tous les PDF importés, leurs notes et leurs traductions sur ce navigateur ? Les favoris et les fichiers de ton ordinateur restent intacts.'))return;
 report.length=0;
 for(const i of ids){
 try{if(savedDocs.get(i)?.keep){await dbOp('delete',i);if(await dbOp('get',i))throw Error()}
 savedDocs.delete(i);sessionPos.delete(i)}
 catch{report.push('Échec du retrait de DC'+i+'. Réessaie après avoir fermé les autres onglets de cet atlas.')}}
 listLibrary();render()
}
