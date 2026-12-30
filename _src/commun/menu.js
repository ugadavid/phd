// L’adaptateur conserve les paramètres, l’ordre et la présentation des menus.
let guideGroups;
const coMenus=()=>catalogueAtlas.groupes.map(g=>[
 g.titre,g.icone,g.encre,g.fond,
 catalogueAtlas.destinations.filter(d=>d.groupe===g.id&&coShown(d.id)).map(d=>
  [d.action,d.icone,d.titre,d.resume,...(d.valeur===null?[]:[d.valeur])])
]).filter(g=>g[4].length);
const guide=$('#nav'), compactGuide=matchMedia('(max-width: 930px)');
const balloonMark='<svg class="ico" viewBox="0 0 28 30" aria-hidden="true" fill="none" style="stroke:none;width:24px;height:26px"><path fill="#f5894c" d="M11 22C9 19 4 15 4 11a10 10 0 0 1 20 0c0 4-5 8-7 11Z"/><path fill="#fff5da" d="M12 22C8 13 7 4 14 1c7 3 6 12 2 21Z"/><path fill="#de6232" d="M13.5 22Q11 9 14 1q3 8 .5 21Z"/><path stroke="#375575" stroke-width="1.2" d="M10 21h8m-7 0 1 5m5-5-1 5"/><path fill="#805134" d="M11 25h6l-1 4h-4z"/></svg>';
function buildGuide(){
 guideGroups=coMenus();
 const compact=compactGuide.matches;
 guide.innerHTML=(compact?'<button class="gdTrigger" aria-controls="gdList" aria-expanded="false">'+icon('bars')+icon('x')+'Menu</button>':'')+
 '<div id="gdList"'+(compact?' hidden':'')+'>'+guideGroups.map(([label,mark,ink,tint,entries],i)=>{
  const title=compact?'<h2>'+label+'</h2>':'<button class="gdTrigger" aria-controls="gd'+i+'" aria-expanded="false">'+icon(mark)+label+icon('down')+'</button>';
  return '<div class="gdGroup" style="--gdInk:'+ink+';--gdTint:'+tint+'">'+title+'<div class="gdItems" id="gd'+i+'"'+(compact?'':' hidden')+'>'+
    entries.map(([act,pic,name,tip,val])=>b(act,
     '<span class="gdPic">'+(pic==='balloon'?balloonMark:icon(pic))+'</span><span>'+name+'<small>'+tip+'</small></span><span class="gdCount" hidden></span>',
     'gdLink',(val?'data-val="'+val+'"':'')+(act==='manage'?' id="library"':''))).join('')+'</div></div>'
 }).join('')+'</div>';
 refreshGuide()
}
function refreshGuide(){
 const active=({encyclopedie:'enHome',reviewer:'rvHome',ponts:'pnHome',neri:'nrHome',illusions:'ilHome',brain:'cxHome',court:'jtHome',accidents:'acHome',frontiers:'frHome',press:'uneHome',factory:'fxHome',tree:'kgHome',detective:'iqHome',life:'mvHome',time:'vtHome',xvi:'sxHome',people:'hcHome',dna:'dnaHome',map:'map',sky:'sky',trails:'trEnter',lab:labId===-1?'labBook':'labHome'})[atlas]||(atlas?'':mode);
 const counts={favs:fav.length,compare:compare.length,manage:savedDocs.size,labBook:labDone().length};
 for(const item of guide.querySelectorAll('.gdLink')){
  const {act,val}=item.dataset, count=val==='3'?stackB.size:counts[act],badge=item.lastElementChild;
  badge.hidden=count===undefined;
  if(!badge.hidden)badge.textContent=count+(act==='labBook'?'/15':'');
  if(act===active)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current')
 }
}
function guideOpen(){return guide.querySelector('[aria-expanded="true"]')}
function guideClose(restore=false){
 const trigger=guideOpen();if(!trigger)return;
 trigger.setAttribute('aria-expanded','false');
 document.getElementById(trigger.getAttribute('aria-controls')).hidden=true;
 if(restore)trigger.focus({preventScroll:true})
}
function guideShow(trigger){
 guideClose();refreshGuide();
 const panel=document.getElementById(trigger.getAttribute('aria-controls'));
 panel.hidden=false;panel.scrollTop=0;trigger.setAttribute('aria-expanded','true');
 return panel
}
guide.addEventListener('click',e=>{
 const trigger=e.target.closest('.gdTrigger');
 if(trigger){if(trigger===guideOpen())guideClose();else guideShow(trigger)}
 if(e.target.closest('.gdLink'))guideClose(true)
});
guide.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const key=e.key,trigger=guideOpen(),head=e.target.closest('.gdTrigger');
 if(key==='Escape'&&trigger){e.preventDefault();guideClose(true);return}
 if(!compactGuide.matches&&['ArrowLeft','ArrowRight'].includes(key)){
  const tabs=[...guide.querySelectorAll('.gdTrigger')],idx=tabs.indexOf(head||trigger);
  const next=tabs[(idx+(key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length];
  e.preventDefault();next.focus();if(trigger)guideShow(next);return
 }
 if(!['ArrowDown','ArrowUp','Home','End'].includes(key))return;
 e.preventDefault();
 const panel=head?guideShow(head):document.getElementById(trigger.getAttribute('aria-controls'));
 const items=[...panel.querySelectorAll('button')],i=items.indexOf(e.target),last=items.length-1;
 items[key==='Home'?0:key==='End'?last:key==='ArrowUp'?(i<=0?last:i-1):(i+1)%items.length].focus()
});
document.addEventListener('click',e=>{if(!guide.contains(e.target))guideClose()},true);
document.addEventListener('focusin',e=>{
 const trigger=guideOpen();
 if(trigger&&!trigger.parentElement.contains(e.target))guideClose()
});
window.addEventListener('popstate',()=>guideClose());
window.addEventListener('pageshow',()=>guideClose());
compactGuide.addEventListener('change',buildGuide);
