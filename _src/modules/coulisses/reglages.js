// Une seule écriture pour la configuration et son point de retour. Aucun état d’atelier.
const coKey='hodace.coulisses.v1',coCatalog=catalogueAtlas.destinations,coBy=new Map(coCatalog.map(m=>[m.id,m]));
const coMenu=coCatalog.filter(m=>m.groupe!=='hors-menu'),coModules=coMenu.filter(m=>m.id!=='accueil');
const coBridge=coBy.get('fiche').passerelles,coSources=['orientation','aveugle','lectures','carnet'];
const coSeven=['accueil','decouverte','carte','galaxie','biblio','comparaison','labo'];
const coBlank=()=>({modes:{},hidden:[],mute:[]});
const coCopy=s=>JSON.parse(JSON.stringify(s)),coSame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function coValid(s){
 return s&&s.modes&&typeof s.modes==='object'&&!Array.isArray(s.modes)&&Object.entries(s.modes).every(([k,v])=>coModules.some(m=>m.id===k)&&['quiet','off'].includes(v))&&
 Array.isArray(s.hidden)&&s.hidden.every(k=>coBridge.some(b=>b.vers===k))&&Array.isArray(s.mute)&&s.mute.every(k=>coSources.includes(k))
}
let coWarning='',coRaw=null;
function coRead(){
 try{
  coRaw=atlasLocal.getItem(coKey);
  if(coRaw===null)return;
  const r=JSON.parse(coRaw);
  if(coValid(r.active)&&coValid(r.last))return r;
  throw Error()
 }catch{coWarning='Réglages illisibles ou stockage indisponible. Atlas intégral chargé. Vérifie le stockage de ce navigateur.'}
}
const coSaved=coRead();
let coActive=coSaved?.active||coBlank(),coLast=coSaved?.last||null,coDraft=coCopy(coActive);
const coMode=(id,s=coActive)=>s.modes[id]||'on';
const coEnabled=(id,s=coActive)=>coMode(id,s)!=='off'&&(coBy.get(id)?.requis||[]).every(k=>coEnabled(k,s));
const coShown=(id,s=coActive)=>coEnabled(id,s)&&coMode(id,s)==='on';
const coInDetail=(id,s=coActive)=>coEnabled(id,s)&&!s.hidden.includes(id);
const coUse=id=>!coActive.mute.includes(id);
const coMissing=(m,s)=>m.requis.filter(k=>!coEnabled(k,s));
const coConflicts=s=>coModules.filter(m=>coMode(m.id,s)!=='off'&&coMissing(m,s).length);
const coTitle=id=>coBy.get(id).titre;
const coAtlas={encyclopedie:'encyclopedie',reviewer:'reviewer',ponts:'ponts',neri:'neri',illusions:'illusions',brain:'apprenant',court:'tribunal',accidents:'accidents',frontiers:'frontieres',press:'gazette',factory:'fabrique',tree:'arbre',detective:'enquetes',life:'vie',time:'temps',xvi:'seizieme',people:'equipes',dna:'adn',map:'carte',sky:'galaxie',trails:'chemins',lab:'labo'};
const coActions=Object.fromEntries([...coMenu.filter(m=>m.action!=='bxTab').map(m=>[m.action,m.id]),...coBridge.map(b=>[b.action,b.vers])]);
Object.assign(coActions,{fav:'favoris',only:'favoris',cmp:'comparaison',preset:'comparaison',qBest:'comparaison',qCmp:'comparaison',qStep:'orientation',read:'lecteur',proof:'lecteur',bxSource:'lecteur',bxItem:'biblio',bxGraph:'citations',bxSave:'lectures',trCites:'citations',trPaper:'biblio',trSky:'galaxie',trTopic:'galaxie',topic:'galaxie',hcTopic:'galaxie',dnaSky:'galaxie',hcVisit:'equipes'});
function coTarget(el){
 const {act,val}=el.dataset;
 if(act==='bxTab')return val==='2'?'citations':val==='3'?'lectures':'biblio';
 return coActions[act]
}
function coRouteBlock(){
 const h=location.hash.toLowerCase(),root=h.split(/[-/]/)[0];
 if(h==='#labo-carnet'&&!coEnabled('carnet'))return 'carnet';
 const m=coMenu.find(m=>m.fragment&&m.fragment.split(/[-/]/)[0].toLowerCase()===root);
 if(m&&!coEnabled(m.id))return m.id;
 if(root==='#encyclopedie'){
  const [,id,k]=h.split('/'),target=id==='carte-liens'?k:id;
  if(coBy.has(target)&&!coEnabled(target))return target
 }
}
function coFrameBlock(f){
 if(!f)return '';
 if(f.atlas==='visite'){const closed=coSeven.find(id=>!coEnabled(id));if(closed)return closed}
 const sub=f.atlas==='encyclopedie'?f.enState?.id||(f.enState?.view==='carte'?f.enState.center:''):'';
 const layer=f.pane===filmTitle?'decouverte':f.pane===bName?({2:'citations',3:'lectures'}[f.bState?.tab]||'biblio'):f.pane===blindName?'aveugle':({Orientation:'orientation',Comparateur:'comparaison',lecture:'lecteur',biblio:'pdf'})[f.pane];
 return [coAtlas[f.atlas],sub,f.atlas==='lab'&&f.labState?.[0]===-1?'carnet':'',layer,!f.atlas&&f.mode==='favs'?'favoris':''].find(k=>k&&!coEnabled(k))
}
function coFallback(id){
 hideLayer();atlas='';mode='home';reset();window.scrollTo(0,0);
 show('Module indisponible','<h2>'+esc(coTitle(id))+'</h2><p>Ce module est désactivé dans cette présentation. Tes données sont conservées. Tu peux revenir à l’accueil ou modifier les réglages de ce navigateur.</p><div class="row">'+b('coHome','Les Coulisses','solid')+b('coExit','Accueil','outline')+'</div>')
}
function coRefresh(){
 // Les commandes permanentes et celles créées après chaque rendu suivent la même politique.
 const rules=Object.entries(coActions).filter(([,id])=>!coEnabled(id)).map(([a])=>'[data-act="'+a+'"]');
 for(const [value,k] of [[2,'citations'],[3,'lectures']])if(!coEnabled(k))rules.push('[data-act=bxTab][data-val="'+value+'"]');
 for(const k of ['orientation','aveugle','decouverte'])if(!coShown(k))rules.push('.quickQ[data-act="'+coBy.get(k).action+'"]');
 if(!coEnabled('lecteur'))rules.push('.readcta');
 if(!coEnabled('comparaison'))rules.push('.tray');
 for(const [a,id] of Object.entries(coActions))if(coActive.hidden.includes(id))rules.push('#modal.coSheet [data-act="'+a+'"]');
 $('#coRules').textContent=rules.length?rules.join(',')+'{display:none!important}':'';
 coIndex();buildGuide()
}
function coGuard(e){
 const el=e.target.closest?.('[data-act]');if(!el)return;
 const id=coTarget(el);
 if(id&&(!coEnabled(id)||el.closest('.coSheet')&&!coInDetail(id)||el.matches('.quickQ')&&!coShown(id))){
  e.preventDefault();e.stopImmediatePropagation();tell('Cet accès est fermé dans cette présentation.')
 }
}
document.addEventListener('click',coGuard,true);
window.addEventListener('storage',e=>{
 if(prGuest)return;
 if(e.key===coKey||e.key===null){
  coWarning='Les réglages ont changé ailleurs. Recharge cet onglet pour les reprendre.';
  if(atlas==='coulisses')coRender()
 }
});
function coCommit(){
 if(coSame(coDraft,coActive))return;
 const encoded=JSON.stringify({active:coDraft,last:coActive});
 try{
  if(atlasLocal.getItem(coKey)!==coRaw){coWarning='Réglages modifiés ailleurs. Recharge cet onglet avant de continuer.';render();return}
  atlasLocal.setItem(coKey,encoded);
  if(atlasLocal.getItem(coKey)!==encoded)throw Error()
 }catch{coWarning='Échec de l’enregistrement local. La présentation active reste inchangée. Vérifie le stockage du navigateur et réessaie.';render();return}
 coRaw=encoded;coLast=coActive;coActive=coCopy(coDraft);coWarning='';
 if(mode==='favs'&&!coEnabled('favoris'))mode='home';
 if(!coEnabled('favoris'))onlyFav=false;
 coRefresh();render();finishWalk(false);tell(prGuest?'Menu appliqué pour cette visite.':'Présentation appliquée dans ce navigateur.')
}
