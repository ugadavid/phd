async function parseLocal(file,keep){
 if(file.size>35*1024*1024)throw Error('fichier supérieur à 35 Mo');
 let lib=await pdfLibrary(),job=lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true,disableFontFace:true,stopAtErrors:true,isOffscreenCanvasSupported:false});
 try{
 const doc=await job.promise;
 if(doc.numPages>20)throw Error('ce document ne correspond pas à une fiche HODACE');
 let id,pages=[];
 for(let n=1;n<=doc.numPages;n++){
  let page=await doc.getPage(n);let {items}=await page.getTextContent();
  let paragraphs=paragraphes(items);
  if(!paragraphs.length)throw Error('aucun texte extractible en page '+n+' (document numérisé ?)');
  if(n===1){
   const text=norm(paragraphs.map(o=>o.text).join(' '));
   let m=text.match(/\bdc\s*0?(\d{1,2})\b/);
   id=m?Number(m[1]):Number(file.name.match(/^0?(\d{1,2})[_ -]/)?.[1]);
   if(!docs[id-1]){
    let choices=docs.filter(doc=>text.includes(norm(doc.english)));
    if(choices.length===1)id=choices[0].id;
   }
   let d=docs[id-1];
   if(!d)throw Error('numéro de thèse introuvable');
   const words=norm(d.english).split(' ').filter(t=>t.length>=4);
   if(words.filter(w=>text.includes(w)).length<Math.ceil(words.length*.62))throw Error('le titre ne correspond pas à '+d.code);
  }
  pages.push(paragraphs);page.cleanup()
 }
 return {id,pages,file,keep,stamp:Date.now()}
 }finally{await job.destroy()}
}
async function importMany(files,request,page){
 if(loadingFiles||!files.length)return;
 if(files.length>15){report.splice(0,report.length,'Choisis au plus 15 fichiers par import.');listLibrary();return}
 loadingFiles=true;let keep=!prGuest&&$('#retain').checked;report.length=0;let accepted=[];
 for(const file of files){
 report.push('Lecture de '+file.name+'…');listLibrary();
 try{
 let item=await parseLocal(file,keep),id=item.id,d=docs[id-1],prev=savedDocs.get(id);
 if(prev&&!confirm('Remplacer '+d.code+' , ses notes et ses traductions dans le lecteur local ?')){report[report.length-1]=d.code+' · original conservé.';continue}
 if(keep){try{await storeCopy(item)}catch{if(prev?.keep)throw Error('échec du remplacement local. Vérifie le stockage du navigateur');item.keep=false}}
 else if(prev?.keep){await dbOp('delete',id);if(await dbOp('get',id))throw Error('impossible de retirer la copie précédente')}
 savedDocs.set(id,item);sessionPos.delete(id);accepted.push(id);
 report[report.length-1]=d.code+' · '+item.pages.length+' pages · '+(item.keep?'enregistré sur ce navigateur':keep?'échec de sauvegarde, disponible pour la session':'disponible pour la session')+(item.pages.length!==d.keywords.length?' · pagination différente de l’index':'');
 }catch(e){let reason=e.name==='PasswordException'?'document protégé':e.name==='InvalidPDFException'?'PDF invalide':e.message;report[report.length-1]=file.name+' · '+reason}
 listLibrary()
 }
 loadingFiles=false;render();listLibrary();
 if(modal.open&&$('#collection')&&accepted.length===files.length&&(!keep||accepted.every(i=>savedDocs.get(i).keep))){
 if(accepted.includes(request))openReader(request,page);else if(!request&&files.length===1)openReader(accepted[0],1);finishWalk(false)}
}
let runId=0;
function sectionButtons(d){return '<div class="readcta">'+pdf(d,1,icon('book')+' Lire le texte intégral')+'<span>'+(savedDocs.has(d.id)?'Anglais · Français':'Depuis ton PDF · EN / FR')+'</span></div>'}
function openReader(id,asked=0){
 if(!savedDocs.has(id)){manage(id,asked||1);return}
 let d=docs[id-1],r=savedDocs.get(id);current=0;runId++;
 
 let a={id,r,lang:'en',blocks:[],p:1,busy:false};
 let pagetabs=r.pages.map((p,i)=>b('pg',''+(i+1),'','data-p="'+(i+1)+'" aria-label="Page '+(i+1)+'"')).join('');
 show(d.code+' · Lecture', '<div id="reading" translate="no"><div class="readHead"><div class="topic" style="'+colors(d)+'">'+d.axis+'</div><h2></h2><p>'+d.uni+' · '+d.city+'</p></div><div class="readnav"><div class="pages"><small>Page</small>'+pagetabs+'</div><div class="row">'+b('original',icon('pdf')+' Original','outline')+b('manage','Mes PDF','outline')+'</div><div class="studybar"></div><div id="tradStatus" role="status"></div></div><aside class="dock" hidden></aside><div id="sheets"></div><div class="credit"></div></div>',b('returnDetail','Synthèse','outline','data-id="'+id+'"')+'<div class="seg language">'+b('en','EN','','lang="en" aria-label="English"')+b('both','EN + FR','','aria-label="Anglais et français"')+b('fr','FR','','aria-label="Français"')+'</div>',true);
 reader=a;modal.classList.add('reader');
 r.pages.forEach((blocks,i)=>{
 let sect=document.createElement('section');sect.id='part'+(i+1);sect.className='pagepart';
 sect.innerHTML='<div class="pagename">Page '+(i+1)+' / '+r.pages.length+'</div>';$('#sheets').append(sect);
 blocks.forEach(data=>{
 let el=document.createElement('div');el.className='verse';sect.append(el);
 a.blocks.push({data,el,p:i+1,i:a.blocks.length})
 })});
 $('.credit').innerHTML='© [Université Grenoble Alpes] – All rights reserved.<br>'+sourceLink()+'<br>';
 const source=document.createElement('small');source.textContent='Source du PDF · '+d.url;$('.credit').append(source);
 a.lang=preferred!=='en'&&a.blocks.every(z=>z.data.fr)?preferred:'en';initStudy(a);
 draw(a);let pos=asked?{pg:asked}:sessionPos.get(id)||r.position;
 if(pos?.pg>1)jump(pos.pg);else if(pos?.block!=null&&a.blocks[pos.block])goBlock(a,pos.block);
 updatePage(a);showLandmark(a);
}
function draw(a){
 modal.classList.toggle('parallel',a.lang==='both');const d=docs[a.id-1],fr=a.lang==='fr';
 $('.readHead h2').textContent=fr?d.title:d.english;
 $('.readHead h2').lang=a.lang;
 for(let btn of all('.language button')){let active=btn.dataset.act===a.lang;btn.setAttribute('aria-pressed',active);btn.classList.toggle('active',active)}
 a.blocks.forEach(z=>displayBlock(a,z));statusRead(a)
}
function statusRead(a,message=''){if(!a)return;
 if(a!==reader||!$('#tradStatus'))return;
 $('#tradStatus').textContent=message||(a.lang!=='en'?'Traduction automatique locale · Vérifie les formulations importantes dans la version anglaise.':'Texte extrait du PDF local · Mise en page adaptée. Le bouton FR lance la traduction dans Chrome.')
}
function anchor(a){
 const edge=$('.bartop').getBoundingClientRect().bottom+$('.readnav').offsetHeight+12;
 if(modal.scrollTop<35)return null;
 let i=a.blocks.findIndex(z=>z.el.getBoundingClientRect().bottom>edge);if(i<0)i=a.blocks.length-1;
 return {block:i,offset:a.blocks[i].el.getBoundingClientRect().top-edge}
}
function restorePos(a,pos){if(!pos)return;
 const edge=$('.bartop').getBoundingClientRect().bottom+$('.readnav').offsetHeight+12;
 modal.scrollTop+=a.blocks[pos.block].el.getBoundingClientRect().top-edge-pos.offset}
function jump(n){
 if(!reader)return;
 let section=$('#part'+Math.max(1,Math.min(n,reader.r.pages.length)));
 if(section)modal.scrollTop+=section.getBoundingClientRect().top-$('.bartop').getBoundingClientRect().bottom-$('.readnav').offsetHeight-5;
 updatePage(reader)
}
function updatePage(a){
 if(reader!==a||!modal.open||!$('.readnav'))return;
 const y=$('.readnav').getBoundingClientRect().bottom+54;
 a.p=all('.pagepart').filter(z=>z.getBoundingClientRect().top<y).length||1;
 for(let bt of all('.pages button')){bt.classList.toggle('active',+bt.dataset.p===a.p);bt.setAttribute('aria-current',+bt.dataset.p===a.p?'page':'false')}
 let pin=anchor(a);sessionPos.set(a.id,pin);a.r.position=pin;
}
modal.addEventListener('scroll',()=>{if(reader&&modal.open)updatePage(reader)},{passive:true});
function showOriginal(){
 if(!reader)return;let url=URL.createObjectURL(reader.r.file);
 let link=document.createElement('a');link.href=url+'#page='+reader.p;link.target='_blank';link.rel='noopener noreferrer';link.click();setTimeout(()=>URL.revokeObjectURL(url),120000)
}
async function getTranslator(){
 if(translator)return translator;
 if(!('Translator' in self))throw Error('La traduction locale est indisponible ici. Ouvre l’atlas dans une version récente de Chrome sur ordinateur.');
 if(!creatingTranslator)creatingTranslator=(async()=>{
 const state=await Translator.availability(opts);
 if(state==='unavailable')throw Error('Chrome ne peut pas utiliser la traduction anglais–français sur cet appareil. Vérifie la langue, les autorisations et le stockage disponible.');
 return await Translator.create({...opts,monitor(m){m.addEventListener('downloadprogress',e=>{if(reader?.busy)statusRead(reader,'Téléchargement du module de langue de Chrome · '+Math.round(e.loaded*100)+' %')})}})
 })();
 try{return translator=await creatingTranslator}finally{creatingTranslator=null}
}
async function translateBlock(tr,s){
 if(!/[a-zA-Z]{2}/.test(s)||/^https?:\/\/\S+$/.test(s)||/^HODACE\s*[·|]/.test(s))return s;
 let rest=s.replace(/[\uE000-\uF8FF]/g,'•'),out=[];
 while(rest.length){
 let end=Math.min(rest.length,900);
 if(rest.length>end){let k=rest.lastIndexOf(' ',end);if(k>200)end=k}
 let source=rest.slice(0,end).trim();rest=rest.slice(end).trimStart();if(!source)continue;
 let t=(await tr.translate(source)).trim();if(!t)throw Error('Bloc sans traduction. Appuie sur FR pour réessayer.');
 out.push(t)
 }
 return out.join(' ')
}
async function changeLang(lang){
 let a=reader;if(!a||lang!=='en'&&a.busy)return;
 let n=++runId,live=()=>reader===a&&n===runId&&modal.open;
 a.busy=false;
 const swap=to=>{let pos=anchor(a);a.lang=preferred=to;draw(a);restorePos(a,pos);updatePage(a)};
 if(lang==='en'||a.blocks.every(z=>z.data.fr)){swap(lang);return}
 a.busy=true;statusRead(a,'Préparation du module anglais–français de Chrome…');
 try{
 const tr=await getTranslator();if(!live())return;swap(lang);
 let done=a.blocks.filter(z=>z.data.fr).length;
 let page=a.p;
 const pending=a.blocks.filter(z=>!z.data.fr).sort((x,y)=>(x.p<page)-(y.p<page));
 for(const z of pending){
 if(!live())return;
 statusRead(a,'Traduction locale · '+done+' / '+a.blocks.length+' blocs. Les passages en attente restent en anglais.');
 let french=await translateBlock(tr,z.data.text);if(!live())return;
 let pos=anchor(a);z.data.fr=french;displayBlock(a,z);restorePos(a,pos);done++;
 }
 statusRead(a);
 if(a.r.keep&&savedDocs.get(a.id)===a.r){try{await storeCopy(a.r)}catch{if(live())statusRead(a,'Traduction terminée, sauvegarde impossible. Elle reste disponible dans cet onglet.')}}
 }catch(e){if(!live())return;
 const partial=a.lang!=='en';let msg=e.name==='NotAllowedError'?'Autorise le téléchargement du module dans Chrome, puis clique de nouveau sur FR.':(e instanceof DOMException||/unable to create translator/i.test(e.message))?'Chrome n’a pas pu lancer la traduction locale. Vérifie la connexion pour le premier téléchargement et la disponibilité du module anglais–français dans Chrome sur ordinateur.':e.message;
 statusRead(a,(partial?'Traduction incomplète. Les blocs restants sont en anglais. ':'')+msg+' Tu peux réessayer avec FR.');
 }finally{if(live())a.busy=false}
}
function readerActions(a,id,el){
 switch(a){
 case 'manage':manage();break;
 case 'pick':$('#localFiles').click();break;
 case 'read':openReader(id,Number(el.dataset.p)||0);break;
 case 'pg':jump(Number(el.dataset.p));break;
 case 'both':case 'en':case 'fr':changeLang(a);break;
 case 'forget':erase(0);break;
 case 'remove':erase(id);break;
 case 'returnDetail':detail(id);break;
 case 'original':showOriginal();break;
 }
}
