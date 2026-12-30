// Les identifiants de destination sont stables. Un nouveau module reste éteint dans un instantané v1.
const prModels=prConfig.modeles,prKey='hodace.presentation.v1',prRoot='https://ugadavid.github.io/phd/';
const prFind=k=>prModels.find(m=>m.id===k);
function prRequire(ok,msg='Sélection non reconnue. Vérifie le format et les modules.'){
 if(!ok)throw new Error(msg)
}
function prFrom(visible,quiet=[],hidden=[]){
 const all=[...visible,...quiet];
 prRequire(all.length===new Set(all).size&&all.every(k=>coModules.some(m=>m.id===k)));
 prRequire(hidden.length===new Set(hidden).size&&hidden.every(k=>coBridge.some(b=>b.vers===k)));
 const s=coBlank();
 for(const {id} of coModules){
  if(quiet.includes(id))s.modes[id]='quiet';
  else if(!visible.includes(id))s.modes[id]='off'
 }
 s.hidden=[...hidden];return s
}
function prDecode(code){
 prRequire(typeof code==='string'&&code.length<=1500);
 const model=prFind(code);
 if(model)return model.modules==='*'?coBlank():prFrom(model.modules);
 const parts=code.split('~');
 prRequire(parts.length===4&&parts.shift()==='v1');
 return prFrom(...parts.map(x=>x?x.split('.'):[]))
}
function prEncode(s){
 const ids=v=>coModules.filter(m=>coMode(m.id,s)===v).map(m=>m.id).join('.');
 return ['v1',ids('on'),ids('quiet'),coBridge.filter(b=>s.hidden.includes(b.vers)).map(b=>b.vers).join('.')].join('~')
}
function prInitial(){
 if(!prGuest)return coSaved?.active||prDecode(prConfig.defaut);
 try{
  prRequire(prParams.length===1);
  const code=prParams[0],s=prDecode(code);
  prVisit=prFind(code)?.nom||'Atlas sur mesure';return s
 }catch{
  prVisit='Lien inconnu ou incomplet · Atlas intégral';return coBlank()
 }
}
let prVisit='';
coActive=prInitial();coDraft=coCopy(coActive);
function prBanner(){
 if(!prGuest)return;
 const bar=$('#prVisit');
 bar.hidden=false;
 bar.innerHTML=`<div class="wrap"><b>${icon('prMail')} ${esc(prVisit)}</b><span>Visite temporaire · Les essais disparaissent au rechargement.</span>${vuReady()?b('vuHome','Visite guidée','outline'):''}</div>`
}
const prDestinations=s=>[['','Accueil de l’Atlas'],...coMenu.filter(m=>m.fragment&&m.id!=='lectures'&&coEnabled(m.id,s)).map(m=>[m.fragment,m.titre]),...docs.map(d=>['#'+d.code,d.code+' · '+d.title])];
const prAllowed=(s,hash)=>prDestinations(s).some(([v])=>v===hash);
const prFold=s=>s.normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/\s+/gu,' ').trim();
function prName(s){
 prRequire(typeof s==='string'&&s.trim().length>0&&s.length<=60&&!/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(s),'Choisis un nom de 1 à 60 caractères, sans chevrons ni caractères de contrôle.');
 return s.trim()
}
const prFormat='hodace.presentation.v1';
function prParse(o){
 prRequire(o&&Object.keys(o).sort().join(',')==='depart,format,nom,selection'&&o.format===prFormat,'Fichier inconnu. Choisis un profil JSON exporté depuis les Coulisses.');
 const s=prDecode(o.selection);
 prRequire(prAllowed(s,o.depart),'Le point de départ est absent ou désactivé.');
 return {format:prFormat,nom:prName(o.nom),depart:o.depart,selection:prEncode(s)}
}
let prFiles=[],prRaw=null,prNotice='',prBlocked=false;
function prLoad(){
 try{
  prRaw=atlasLocal.getItem(prKey);
  if(prRaw===null)return;
  const list=JSON.parse(prRaw);
  prRequire(Array.isArray(list)&&list.length<=100);
  const files=list.map(prParse);
  prRequire(new Set(files.map(x=>prFold(x.nom))).size===files.length);
  prFiles=files
 }catch{
  prBlocked=true;prNotice='Profils locaux illisibles. Écriture suspendue pour les préserver. Les modèles et le partage restent disponibles.'
 }
}
prLoad();
function prStore(list){
 prRequire(!prBlocked,'Écriture suspendue pour préserver les profils illisibles.');
 prRequire(list.length<=100,'Cent profils sont déjà enregistrés. Exporte et retire un profil avant d’en ajouter un autre.');
 const raw=JSON.stringify(list);
 let prior;
 try{prior=atlasLocal.getItem(prKey)}catch{throw Error('Stockage local inaccessible. Exporte ton profil en JSON.')}
 prRequire(prior===prRaw,'Les profils ont changé dans un autre onglet. Recharge avant d’enregistrer.');
 try{
  atlasLocal.setItem(prKey,raw);
  prRequire(atlasLocal.getItem(prKey)===raw)
 }catch{throw Error('Enregistrement impossible. Vérifie le stockage ou exporte le profil en JSON.')}
 prFiles=list;prRaw=raw
}
let prSelected='universite',prDraft=prDecode('universite'),prTitle='',prStart='',prEditor=false,prEditing=false,prError=false;
const prFileIndex=()=>prSelected.startsWith('local-')?+prSelected.slice(6):-1;
const prModel=()=>prFind(prSelected);
const prTitleText=()=>prTitle||prModel()?.nom||'Atlas sur mesure';
const prCode=()=>prModel()?.id||prEncode(prDraft);
function prUrl(preview=false){
 // Ne jamais recopier une recherche, un nom privé, les paramètres d’origine ou le fragment courant.
 const root=preview?location.href.split(/[?#]/)[0]:prRoot;
 return root+'?profil='+encodeURIComponent(prCode())+(prAllowed(prDraft,prStart)?prStart:'')
}
function prSelect(k){
 prSelected=k;prEditor=false;prEditing=false;
 const file=prFiles[prFileIndex()];
 prTitle=file?.nom||'';prStart=file?.depart||'';
 prDraft=prDecode(file?.selection||k);
 prNotice='';prError=false
}
function prFromDraft(){
 const naming=prEditing&&prEditor;
 if(!prEditing){prTitle='';prStart='';prSelected='draft'}
 if(prModel()&&prEncode(prDraft)!==prEncode(coDraft)){prTitle=prModel().nom+' · variante';prSelected='draft'}
 prDraft=prDecode(prEncode(coDraft));
 if(!prAllowed(prDraft,prStart))prStart='';
 prEditing=false;prEditor=naming;
 prNotice='Sélection reprise depuis les Coulisses. Tu peux partager ces accès sans changer ton menu.';prError=false
}
function prEntry(name){
 return prParse({format:prFormat,nom:name,selection:prEncode(prDraft),depart:prStart})
}
function prUnique(name){
 const taken=n=>[...prFiles.map(x=>x.nom),...prModels.map(x=>x.nom)].some(t=>prFold(t)===prFold(n));
 if(!taken(name))return name;
 let i=2;while(taken(name.slice(0,53)+' '+i))i++;
 return name.slice(0,53)+' '+i
}
function prSave(name,replace){
 const entry=prEntry(name),i=replace?prFileIndex():-1;
 prRequire(prFold(entry.nom)&&!prModels.some(m=>prFold(m.nom)===prFold(entry.nom))&&!prFiles.some((f,n)=>n!==i&&prFold(f.nom)===prFold(entry.nom)),'Donne un nom distinct à ce profil.');
 const next=prFiles.slice(),pos=i<0?next.length:i;
 next[pos]=entry;prStore(next);prSelect('local-'+pos)
}
function prMessage(text,error=false){
 prNotice=text;prError=error;
 const p=$('#prStatus');if(p){p.textContent=text;p.classList.toggle('prError',error);if(error&&document.activeElement?.id!=='prUrl')p.scrollIntoView({block:'nearest'})}
}
async function prImport(file){
 if(!file)return;
 try{
  prRequire(file.size<=8192,'Ce fichier dépasse 8 Ko. Choisis un profil JSON de l’Atlas.');
  let obj;
  const raw=await file.text();
  try{obj=JSON.parse(raw)}catch{throw Error('JSON illisible. Le profil en cours est inchangé.')}
  const entry=prParse(obj);
  if(atlas!=='profils')return;
  const name=prUnique(entry.nom);
  prSelected='draft';prDraft=prDecode(entry.selection);prTitle=name;prStart=entry.depart;prEditor=true;prEditing=false;
  prMessage('Import prêt à vérifier. Enregistre pour garder cette copie.');prRender('prName')
 }catch(e){prMessage(e.message,true)}
}
