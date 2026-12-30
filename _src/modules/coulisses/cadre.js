// Saisir uniquement la structure publique, avant tout rendu et toute lecture du stockage.
// Le compteur se trouve après le script. Il n’entre jamais dans la copie.
const pvInside=document.currentScript.hasAttribute('data-apercu');
const pvSource=pvInside?null:{
 style:document.getElementById('atlasStyles').textContent,
 body:[...document.body.children].filter(el=>el.matches('header,#prVisit,#walkline,#atlas,section.hero,main,footer,#modal,.toast,#pdfLicense')).map(el=>el.outerHTML).join(''),
 script:document.currentScript.textContent
};
function pvDocument(code,hash){
 const url=prRoot+'?profil='+encodeURIComponent(code)+hash;
 // Les seules variables sont les identifiants validés et un fragment du catalogue.
 return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><style>'+pvSource.style+
  '</sty'+'le><style id="coRules"></sty'+'le></head><body>'+pvSource.body+
  '<scr'+'ipt data-apercu>(function(location){\n'+pvSource.script+'\n})(new URL('+JSON.stringify(url).replaceAll('<','\\u003c')+'))</scr'+'ipt></body></html>'
}
function pvReport(){
 if(!pvInside)return;
 parent.postMessage({type:'atlas-apercu',before:at,after:steps.length-at-1,menu:prSize(coActive),page:caption({...steps[at],q:''})},'*')
}
if(pvInside){
 // Le cadre a une origine opaque. Aucun droit de publication, de navigation parente ou d’accès au stockage.
 window.addEventListener('message',e=>{
  if(e.source!==parent)return;
  if(e.data==='pvBack')stepTo(at-1);
  if(e.data==='pvNext')stepTo(at+1)
 });
 document.addEventListener('click',e=>{
  const el=e.target.closest('a,[data-act]');
  if(!el)return;
  if(el.matches('a:not([href^="#DC"])')||['coHome','prHome','pvHome','pvCheck','pvProfile','pick'].includes(el.dataset.act)){
   e.stopImmediatePropagation();e.preventDefault();tell('Quitte l’aperçu pour utiliser cette commande.')
  }
 },true)
}
