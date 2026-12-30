Object.assign(paths,{needle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 8l-2.5 5.5L8 16l2.5-5.5Z',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',sky:'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6M5 5C-3 19 5 27 19 19S20-2 6 7S5 26 19 13M19 3v5M16.5 5.5h5',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',note:'M5 4h14v16H5zM9 9h6M9 13h5',cross:'M12 3v18M3 12h18'})
const host=$('#atlas'),cities=['Grenoble','Barcelone','Turin','Bologne','Forlì','Venise','Cluj-Napoca','Göteborg','Padoue','Zurich','Lille','Mons','Bolzano','Nouvelle-Aquitaine'];
const coords=[[353,368,272,394],[288,450,243,493],[385,372,360,424],[444,385,432,456],[455,392,509,429],[459,363,543,361],[633,315,688,281],[446,82,518,75],[452,364,541,392],[399,319,350,291],[322,240,265,215],[334,245,371,209],[443,339,504,302],[264,355,160,343]];
const trips=[[[5,22,33]],[[2,22,27]],[[6,18,20],[7,23,25]],[[0,16,27]],[[0,10,12],[8,13,15]],[[0,28,33]],[[0,22,24],[10,28,33]],[[0,12,14],[9,22,24]],[[12,18,20],[0,21,26]],[[3,27,32]],[[11,19,24],[11,33,35],[13,11,11],[13,27,27],[13,35,35]],[[4,16,27]],[[2,19,24]],[[4,18,20],[6,24,29]],[[0,15,26]]];
const nickname=['Parole intérieure','Compréhension','Vieillissement','Mémoire','Bégaiement','Mots transparents','Prononciation','Auto-imitation','Dialogue et IA','Évaluation','Surdité et anglais','Participation','Inclusion scolaire','Interprétation','Corps et voix'];
const tint=['#71dcff','#ffb478','#b6a1ff'],tagAttr=i=>'data-id="'+i+'"', esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let intersect=-1;let atlas='',focusId=0,town=-1,onlyFav=false,topic=-1,kind=0,zoom=1,axisFilter='',landmark=null;
const origin=d=>cities.indexOf(d.city),group=d=>axes.indexOf(d.axis);
const atlasHash=()=>atlas==='visite'?vuHash():atlas==='profils'?'#profils':atlas==='coulisses'?'#coulisses':atlas==='encyclopedie'?enHash():atlas==='reviewer'?rvHash():atlas==='ponts'?pnHash():atlas==='neri'?nrHash():atlas==='illusions'?ilHash():atlas==='brain'?cxHash():atlas==='court'?jtHash():atlas==='accidents'?acHash():atlas==='frontiers'?frHash():atlas==='press'?uneHash():atlas==='factory'?fxHash():atlas==='tree'?kgHash():atlas==='detective'?iqHash():atlas==='life'?mvHash():atlas==='time'?vtHash():atlas==='xvi'?'#seizieme':atlas==='people'?hcHash():atlas==='dna'?'#adn':atlas==='lab'?'#labo'+(labId>0?'-DC'+labId:labId===-1?'-carnet':''):atlas==='trails'?trailHash(trek):atlas==='map'?'#carte':atlas?'#galaxie':'';
function exitAtlas(){atlas='';}
function setAtlas(name,id=0,idx=-1){
 if(coAtlas[name]&&!coEnabled(coAtlas[name]))return coFallback(coAtlas[name]);
 if(modal.open)hideLayer();current=0;intersect=-1;atlas=name;focusId=id;town=-1;topic=idx;axisFilter='';onlyFav=false;zoom=1;
 if(idx>=0)kind=science[idx].k;
 render();window.scrollTo(0,0)
}
