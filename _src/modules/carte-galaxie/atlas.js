function centerMap(){let v=$('.viewport');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;v.scrollTop=(v.scrollHeight-v.clientHeight)/2}
function entry(d){return b('planet',`<strong>${d.code}</strong><span>${d.title}<small>${d.city} · ${d.country}</small></span><i>›</i>`,'pentry',tagAttr(d.id))}
function linkChip(i){return b('topic',science[i].t,'chip '+(i===topic?'picked':''),tagAttr(i))}
function evidence(d,i){let [p]=science[i].refs[d.id];return b('proof',icon('book')+' '+d.code+' · p. '+p+(intersect>=0?' · '+science[i].t:''),'proof',tagAttr(d.id)+' data-idx="'+i+'"')}
function dsAvailable(e,i){return Object.keys(e.refs).some(id=>science[i].refs[id])}
function panel(ds,d,e,sky){
 let s='';
 if(!ds.length)return '<h2>Aucun résultat</h2><p>'+(onlyFav&&!fav.length?'Ajoute des favoris depuis Explorer.':'Élargis ta sélection pour retrouver les autres sujets.')+'</p>'+b('all','Réinitialiser','solid');
 if(d){
 s=b('backAtlas','‹  '+(sky?'Réseau':'Parcours'),'back')+`<div class="over">${d.code} &nbsp; / &nbsp; ${d.city}</div><h2>${d.title}</h2><p>${d.uni}</p>`;
 s+='<div class="bridge">'+b('detail','Synthèse','solid',tagAttr(d.id))+pdf(d,1,icon('book')+' Lire')+chosen(d,'fav',true)+'</div>';
 if(sky)s+=b('openB',icon('book')+' Bibliographie','outline',tagAttr(d.id));if(!sky)return s+'<h3>Séjours prévus</h3><p>'+d.visit+'</p>'+b('sky',icon('sky')+' Explorer les liens','outline',tagAttr(d.id))+ '<p class="footnote">La frise sous la carte indique les mois de mobilité.</p>';
 if(e)s+='<h3>'+e.t+'</h3>'+evidence(d,topic)+(intersect>=0?evidence(d,intersect):'');
 s+='<p>'+d.question+'</p>';
 kinds.forEach((sct,k)=>{let links=science.map((en,i)=>en.k===k&&en.refs[d.id]?linkChip(i):'').join('');if(links)s+='<h3>'+sct+'</h3><div class="chips">'+links+'</div>'});
 return s
 }
 if(sky&&e){
 let shared=science.map((en,i)=>[i,en.t]).filter(([i])=>i!==topic&&science[i].k<2&&dsAvailable(e,i)).sort((a,b)=>a[1].localeCompare(b[1]));
 s=`<div class="over">${kinds[e.k]}</div><h2>${e.t}</h2><p>${e.desc}</p><select aria-label="Croiser avec une notion ou méthode" id="andTopic">${options([[-1,'Croiser avec…'],...shared],intersect)}</select>`;
 if(intersect>=0)s+='<p>Intersection avec <strong>'+science[intersect].t+'</strong></p>';
 }
 else if(sky)s=`<div class="over">${science.length} entrées · ${science.reduce((n,e)=>n+Object.keys(e.refs).length,0)} liens</div><h2>Par où commencer ?</h2><p>Choisis un astre ou croise les projets autour d’un même sujet.</p><div class="chips">${science.map((e,i)=>e.k===kind?i:-1).filter(i=>i>=0).slice(0,5).map(linkChip).join('')}</div>`;
 else s=`<div class="over">${town<0?'6 universités · 7 villes d’accueil':'Accueil et séjours'}</div><h2>${cities[town]||'Choisis une ville'}</h2><p>${town<0?'Suis les arcs pour découvrir les mobilités. Choisis un doctorat pour afficher ses 36 mois.':'Les doctorats ci-dessous y sont accueillis ou y prévoient un séjour.'}</p>`;
 return s+`<h3>${ds.length} doctorat${ds.length>1?'s':''}</h3>`+ds.map(d=>entry(d)+(e&&sky?evidence(d,topic)+(intersect>=0?evidence(d,intersect):''):'')).join('')
}
function timeline(d){
 const tr=trips[d.id-1];
 return `<section class="timeline"><div class="over">${d.code} · 36 mois à partir du début de la thèse</div><div class="times"><div class="trow"><b>Mobilités</b>${[1,2,3].map(n=>'<span style="grid-column:span 12">Année '+n+'</span>').join('')}</div>${[...new Set(tr.map(t=>t[0]))].map(i=>`<div class="trow"><b>${cities[i]}</b>${tr.filter(t=>t[0]===i).map(([v,f,l])=>`<span class="period" style="grid-column:${f+1}/span ${l-f+1}">M${f}${l>f?'–'+l:''}</span>`).join('')}</div>`).join('')}</div><p>${d.visit}</p>${vtButton('Home',icon('vtClock')+' Vivre ces 36 mois',d.id)}</section>`
}
function atlasActions(a,id,el){
 if(a==='map'||a==='sky')return setAtlas(a,id||0);if(a==='close')landmark=null;
 if(a==='topic'&&!host.contains(el))return setAtlas('sky',0,id);
 let prev=$('.viewport'),pos=prev?[prev.scrollLeft,prev.scrollTop]:[0,0];
 switch(a){
 case 'planet':focusId=focusId===id?0:id;break;
 case 'town':town=town===id?-1:id;focusId=0;break;
 case 'topic':intersect=-1;kind=science[id].k;topic=id;focusId=0;break;
 case 'all':intersect=-1;focusId=0;town=topic=-1;axisFilter='';onlyFav=false;zoom=1;break;
 case 'only':onlyFav=!onlyFav;focusId=0;break;
 case 'backAtlas':focusId=0;break;
 case 'proof':landmark={id,index:+el.dataset.idx};openReader(id,science[landmark.index].refs[id][0]);return;
 case 'plus':case 'minus':case 'fit':zoom=a==='fit'?1:Math.max(1,Math.min(3,zoom+(a==='plus'?.5:-.5)));$('.space').style.width=zoom*100+'%';centerMap();return;
 default:return
 }
 renderAtlas();$('.viewport').scrollTo(...pos);
 if(innerWidth<900&&['town','topic','planet'].includes(a))$('.inspector').scrollIntoView({block:'start'})
}


function clickable(a,i,label,xy,inside,cls=''){return `<g class="starbtn ${cls}" role="button" tabindex="0" data-act="${a}" data-id="${i}" aria-label="${esc(label)}" transform="translate(${xy[0]} ${xy[1]})"><title>${esc(label)}</title>${inside}</g>`}
function europe(ds,d){
 let v=`<svg viewBox="0 0 840 600" aria-label="Carte interactive des mobilités"><defs><linearGradient id="ocean" x2="0.8" y2="1"><stop stop-color="#b5dce7"/><stop offset="1" stop-color="#e1eff0"/></linearGradient><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#6c9695" opacity=".18"/></pattern><filter id="shore" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#3d7c92" flood-opacity=".35"/></filter></defs><rect width="840" height="600" fill="url(#ocean)"/><g filter="url(#shore)">`;
 for(let [k,path] of geo)v+=`<path d="${path}" fill="${['FRA','ITA','ROU','ESP'].includes(k)?'#f9f2d9':['SWE','CHE','BEL'].includes(k)?'#e5ebd7':'#f5f6ee'}" stroke="#bccbc4" stroke-width=".92"/>`;
 v+='</g><rect width="840" height="600" fill="url(#dots)"/><g fill="none" stroke="#45889b" opacity=".1">';
 for(let i=0;i<9;i++)v+=`<path d="M${i*125-93} 0l${(i-4)*62} 600 M0 ${i*96-94}q420 141 840 0"/>`;
 v+='</g>';
 v+=`<g class="oceantext"><text x="74" y="290">Atlantique</text><text x="324" y="562">Méditerranée</text><text x="185" y="120">Mer du Nord</text></g><g transform="translate(767 77)" fill="#2f5668"><circle r="29" stroke="#437084" stroke-width=".75" fill="none"/><path d="M0-38L6-5L27 0L6 5L0 34L-6 5L-27 0L-6-5Z"/><path d="M0 0V-38L6-5ZM0 0V34L-6 5Z" fill="#e48452"/><text x="0" y="-44" text-anchor="middle" font-size="12">N</text></g>`;
 let points=new Set(),routes=new Set();
 for(let item of d?[d]:ds){
 let i=origin(item);points.add(i);
 for(let [j] of trips[item.id-1]){
 points.add(j);if(i===j||routes.has(i+'-'+j))continue;routes.add(i+'-'+j);
 let [x,y]=coords[i],[u,w]=coords[j],bend=Math.min(105,Math.max(30,Math.hypot(u-x,w-y)*.34));
 let path=`M${x} ${y} Q${(x+u)/2+(w-y)*.1} ${(y+w)/2-bend} ${u} ${w}`;
 v+=`<path d="${path}" fill="none" stroke="${d?'#db6031':'#337493'}" stroke-width="${d?3.5:1.75}" opacity="${d?1:.66}"/><circle r="${d?4:2.6}" fill="${d?'#a43316':'#e26d33'}" stroke="white" stroke-width="1"><animateMotion path="${path}" dur="${d?'3.5':'6'}s" repeatCount="indefinite" begin="-${i*.6+j*.4}s"/></circle>`
 }}
 coords.forEach(([x,y,u,w],i)=>{
 let base=d?origin(d)===i:i<7;let r=base?7:4.7,col=base?'#155476':'#c75028',active=d?i===origin(d):town===i,wide=cities[i].length*7.9+21;
 if(!points.has(i))return;
 v+=clickable('town',i,cities[i],[x,y],`<path d="M0 0L${u-x} ${w-y}" stroke="${col}" stroke-width="1.2" fill="none"/><circle r="${r+5}" fill="${col}" opacity=".16"/><circle r="${r}" fill="${col}" stroke="white" stroke-width="2"/><g transform="translate(${u-x} ${w-y})"><rect class="place" x="${-wide/2}" y="-14" width="${wide}" height="28" rx="8" fill="${active?col:'#fffefa'}" stroke="${col}" stroke-opacity=".34"/><text y="5" text-anchor="middle" fill="${active?'white':col}" font-size="14" font-weight="650">${cities[i]}</text></g>`)
 });
 return v+'</svg>'
}
const positions=[[152,124],[310,76],[444,122],[583,69],[699,143],[603,208],[730,282],[643,386],[694,495],[512,512],[355,493],[203,525],[104,398],[226,333],[119,236]];
function cosmos(ds,d,e){
 let spaceSeed=274,r=()=>((spaceSeed=spaceSeed*16807%2147483647)/2147483647);
 let v=`<svg viewBox="0 0 840 600" aria-label="Réseau des liens scientifiques"><defs><radialGradient id="sun" cx="30%" cy="20%" r="80%"><stop stop-color="#fff"/><stop offset=".45" stop-color="#ffdc96"/><stop offset="1" stop-color="#ce693e"/></radialGradient>${tint.map((c,i)=>`<radialGradient id="pl${i}" cx="30%" cy="22%" r="78%"><stop stop-color="white"/><stop offset=".35" stop-color="${c}"/><stop offset=".8" stop-color="${['#25859e','#c97040','#7659cf'][i]}"/><stop offset="1" stop-color="#1b2445"/></radialGradient>`).join('')}</defs>`;
 for(let i=0;i<450;i++){let x=r()*840,y=r()*600;v+=i%25?`<circle cx="${~~x}" cy="${~~y}" r="${(.28+r()*1.04).toFixed(2)}" fill="#dbedff" opacity="${(.25+r()*.65).toFixed(1)}"/>`:`<path d="M${~~x} ${~~y}h9m-4.5-4.5v9" stroke="#baddff" opacity=".7"/>`}
 for(let i=1;i<=5;i++)v+=`<ellipse cx="420" cy="285" rx="${i*75}" ry="${i*52}" stroke="#c7dcff" opacity=".2" stroke-dasharray="${i%2?'3 7':'none'}" transform="rotate(-13 420 285)" fill="none"/>`;
 let nodes=[];
 if(d){
 let list=science.map((en,i)=>[en,i]).filter(([en])=>en.refs[d.id]).sort(([a],[b])=>(b.k===kind)-(a.k===kind));
 nodes=list.map(([en,i])=>({name:en.t,act:'topic',id:i,color:[0,1,2,1,0][en.k],tag:['Notion','Méthode','Équipe','Université','Citation'][en.k]}))
 }else nodes=ds.map(z=>({name:nickname[z.id-1],act:'planet',id:z.id,color:group(z),tag:z.code}));
 let links='',planets='';
 nodes.forEach(({name,act,id,color,tag},n)=>{
 let angle=2*Math.PI*n/nodes.length-Math.PI/2;
 let [x,y]=nodes.length===16&&n===15?[263,209]:nodes.length>9?positions[Math.floor(n*15/Math.min(nodes.length,15))]:[420+287*Math.cos(angle),282+202*Math.sin(angle)];
 let radius=17+(n*7%8),c=tint[color],label=esc(name),font=Math.min(14,230/name.length);
 links+=`<path class="orbit" d="M420 280 Q${(420+x)/2+(280-y)*.22} ${(280+y)/2+(x-420)*.22} ${x} ${y}" fill="none" stroke="${c}" stroke-opacity=".42" stroke-width="1.2" stroke-dasharray="4 5"/>`;
 let ball=`<circle r="${radius+8}" fill="${c}" opacity=".08"/><circle r="${radius}" fill="url(#pl${color})" class="orb" style="--shine:${c}"/>`;
 if(n%3===0)ball+=`<ellipse rx="${radius*1.6}" ry="6" fill="none" stroke="${c}" stroke-width="2" opacity=".85" transform="rotate(-22)"/>`;
 planets+=clickable(act,id,tag+' · '+name,[x,y],ball+`<text class="astro" font-size="12" font-weight="bold" y="${radius+16}" fill="${c}">${tag}</text><text class="astro" font-size="${font}" y="${radius+33}" fill="white">${label}</text>`)
 });
 let title=d?d.code:e&&intersect>=0?'Intersection':e?e.t:'HODACE';
 v+=links+`<g transform="translate(420 280)"><circle r="59" stroke="#ffcf89" stroke-opacity=".23" fill="#ffc16b" fill-opacity=".08"/><circle r="42" class="orb" style="--shine:#ffb36a" fill="url(#sun)"/><text class="astro" font-family="Georgia" y="81" font-size="${Math.min(23,320/title.length)}" font-weight="bold" fill="#ffe5ae">${esc(title)}</text></g>`+planets;
 return v+'</svg>'
}
