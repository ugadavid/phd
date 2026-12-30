// Seule la page HTTP ordinaire suit le fichier publié. Les invitations, le cadre
// de prévisualisation et l’exemplaire autonome gardent leur démarrage synchrone.
const coPublicFile='atlas-public.json';
const coPublicWeb=!prGuest&&!pvInside&&/^https?:$/.test(location.protocol);
let coPublicFallback=false;

async function coReadPublic(){
 const cancel=new AbortController(),timer=setTimeout(()=>cancel.abort(),2500);
 try{
  const response=await fetch('./'+coPublicFile,{cache:'no-store',credentials:'omit',
   mode:'same-origin',redirect:'error',referrerPolicy:'no-referrer',signal:cancel.signal});
  if(!response.ok)throw Error();
  const raw=await response.text();
  prRequire(new Blob([raw]).size<=8192);
  return prParse(JSON.parse(raw))
 }catch{
  coPublicFallback=true;
  return {selection:'universite',depart:''}
 }finally{clearTimeout(timer)}
}
async function coLaunch(start){
 if(coPublicWeb){
  document.body.inert=true;
  document.body.setAttribute('aria-busy','true');
  try{
   const entry=await coReadPublic(),s=prDecode(entry.selection);
   // Le fichier ne décide jamais de la réutilisation locale des réponses.
   s.mute=[...coActive.mute];
   if(coSaved&&!coSame(coSaved.active,s))coLast=coCopy(coSaved.active);
   coActive=s;coDraft=coCopy(s);
   if(entry.depart&&!location.hash&&!steps[at])history.replaceState(history.state,'',entry.depart)
  }finally{
   document.body.inert=false;
   document.body.removeAttribute('aria-busy')
  }
 }
 start()
}

function coExportPublic(){
 // Construire une liste blanche. Ne jamais sérialiser le brouillon ou le profil privé.
 const file=prParse({format:prFormat,nom:'Vitrine publique',depart:'',selection:prEncode(coDraft)});
 prDownload(file,coPublicFile);
 tell('atlas-public.json préparé. La vitrine en ligne reste inchangée.')
}
function coPublicPanel(){
 return `<section class="coPublic" aria-labelledby="coPublicTitle"><div>
 <h2 id="coPublicTitle">Vitrine publique</h2>
 <p>Exporte les accès de ton brouillon, sans nom personnel ni réponses. Pour publier, remplace <strong>atlas-public.json</strong> à la racine du dépôt GitHub.</p>
 ${coPublicFallback?'<p role="status"><b>Configuration indisponible ou invalide.</b> Menu universitaire de secours chargé.</p>':''}</div>
 ${coButton('ExportPublic',icon('prDown')+' Exporter la configuration publique','','coPrimary')}</section>`
}
