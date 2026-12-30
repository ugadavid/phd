function route(){
 const tour=location.hash.match(/^#visite(?:-([1-7]))?$/);
 if(tour){
  if(!vuReady())return vuHome();
  vu.step=Number(tour[1]||1)-1;setAtlas('visite');return
 }
 if(location.hash==='#apercu'){setAtlas('coulisses');pvOpen('pvCheck');return}
 if(location.hash==='#profils'){setAtlas('profils');return}
 if(location.hash==='#coulisses'){setAtlas('coulisses');return}
 const closed=coRouteBlock();if(closed)return coFallback(closed);
 if(enRoute())return;if(rvRoute())return;if(pnRoute())return;if(nrRoute())return;if(ilRoute())return;if(cxRoute())return;if(jtRoute())return;if(acRoute())return;if(frRoute())return;if(uneRoute())return;if(fxRoute())return;if(kgRoute())return;if(iqRoute())return;if(mvRoute())return;if(vtRoute())return;if(location.hash==='#seizieme'){sxPane=0;setAtlas('xvi');return}if(hcRoute())return;if(location.hash==='#adn'){dnaLens=dnaPick=0;dnaDemo=false;setAtlas('dna');return}if(labRoute())return;if(trailRoute())return;const match=location.hash.match(/^#decouverte(?:-(\d{1,2}))?$/);if(match){filmOpen(Math.min(filmEnd,Math.max(0,Number(match[1]||1)-1)));return}if(bRoute())return;if(location.hash==='#aveugle'){blind();return}if(location.hash==='#orientation'){quiz();return}if(/^#comparer(?:-(?:[1-9]|1[0-5])){0,3}$/.test(location.hash)){compare=[...new Set(location.hash.split('-').slice(1).map(Number))];render();compareView();return}if(location.hash==='#carte'||location.hash==='#galaxie'){atlas=location.hash==='#carte'?'map':'sky';if(atlas==='sky'&&new URLSearchParams(location.search).get('croisement')==='ia-multimodalite'){topic=0;kind=0;intersect=1}render();return}let id=Number(location.hash.match(/^#DC(\d+)$/)?.[1]);if(docs[id-1])detail(id);else if(modal.open)hideLayer()}


modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
const originalClick=e=>{let el=e.target.closest('[data-act]');if(!el)return;let a=el.dataset.act,id=Number(el.dataset.id);
if(a==='openB'||a.startsWith('bx'))return bAction(a,id,el);dayAction(a,id);orientAction(a,id,el);atlasActions(a,id,el);studyActions(a,id,el);readerActions(a,id,el);
if(a==='detail'){e.preventDefault();detail(id)}
if(a==='close')hideLayer();
if(a==='reset')reset();if(a==='clear'){q.value='';q.focus();render()}
if(a==='home'||a==='favs'){exitAtlas();mode=a;reset();window.scrollTo(0,0)}
if(a==='help')help();if(a==='apply')apply();
if(a==='grid'||a==='list'){view=a;persist(key+'view',view);render()}
if(a==='compare')compareView();
if(a==='fav'||a==='cmp'){let arr=a==='fav'?fav:compare;
if(arr.includes(id))arr.splice(arr.indexOf(id),1);else if(a==='cmp'&&arr.length>=3){if(modal.open){let n=document.createElement('p');n.role='alert';n.textContent='Trois projets déjà sélectionnés. Retire un projet du comparateur.';$('.bartop').after(n);modal.scrollTop=0;setTimeout(()=>n.remove(),3500)}else tell('Trois projets déjà sélectionnés. Retire un projet pour le remplacer.');return}else arr.push(id);
if(a==='fav')persist(key,fav);render();if(current)detail(current,true);else document.querySelector('.card [data-act="'+a+'"][data-id="'+id+'"]')?.focus({preventScroll:true})}}
document.onkeydown=e=>{if(pv){if(e.key==='F1')e.preventDefault();return}if(modal.open){if(modal.classList.contains('bib9')&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('#bQuery')){rememberHere();bChange({tab:0,item:'',writer:''});finishWalk()}$('#bQuery').focus();$('#bQuery').select()}return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(atlas){rememberHere();exitAtlas();mode="home";render();finishWalk()}q.focus();q.select()}if(e.key==='Escape'&&document.activeElement===q){rememberHere();q.value='';render();finishWalk()}if(e.key==='F1'){e.preventDefault();rememberHere();help();finishWalk()}};
