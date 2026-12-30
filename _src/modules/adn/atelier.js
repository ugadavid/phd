// Portrait scientifique. Lecture des indices existants, sans nouvelle sauvegarde.
const dnaLabels=['Envies','Parcours','À l’aveugle','Lectures','Labo'];
const dnaIcons=['needle','univ','moon','book','lab'];
const dnaColors=['#125f99','#00736a','#69499e','#a34a24','#086376'];
const dnaBtn=(act,t,id=0,c='outline',extra='')=>b('dna'+act,t,c,tagAttr(id)+' '+extra);
const dnaName=x=>x.d.code+' · '+nickname[x.d.id-1];
const dnaList=items=>items.join(' · ')||'—';
const dnaN=(n,word,plural=word+'s')=>n+' '+(n>1?plural:word);
let dnaLens=0,dnaPick=0,dnaDemo=false,dnaPasted=null,dnaPause=null,dnaRAF=0;
function dnaProfile(){
 const a=blankProfile();
 a.picks=[[3,4],[5,6],[1],[2,3]];a.track[6]='2';a.track[7]='1';return a
}
function dnaData(example=dnaDemo){
 const ans=example?dnaProfile():dnaPasted||(coUse("orientation")?answers:blankProfile());
 const blindSeen=!example&&coUse('aveugle')&&bd.shown&&!bd.marks.includes(null);
 const blindData=blindSeen?tally(bd):null;
 const refs=example?books.filter(r=>r.dc.includes(15)&&r.t).slice(0,2):coUse('lectures')?books.filter(r=>stackB.has(r.id)):[];
 const sorted=ranking(ans);
 const rows=sorted.map(x=>{
  const id=x.d.id,run=example?({1:{phase:2,vote:2},15:{phase:2,vote:0}})[id]:coUse('carnet')?labBook[id]:null;
  const ballot=blindData?.n?blindData.rows.find(r=>r.d.id===id):null;
  // Une mention probable ne crée pas un lien avec un doctorat.
  const cited=refs.filter(r=>r.s.some(s=>s[0]===id&&!s[3]));
  const done=run?.phase===2;
  return {...x,id,cited,done,opinion:done?labVotes[run.vote]||'':'',ballot,
   rank:x.score==null?null:1+sorted.findIndex(y=>y.score===x.score)}
 });
 const wishes=ans.picks.slice(0,3).flatMap((p,k)=>p.map(i=>pickNames[k][i]));
 const cv=ans.picks[3].map(i=>assets[i]).concat(domains.flatMap((v,i)=>+ans.track[i]?[v+' ('+stages[ans.track[i]]+')']:[]));
 const opinions=rows.filter(x=>x.opinion),finished=rows.filter(x=>x.done).length;
 const countBlind=example||!coUse('aveugle')?0:bd.marks.filter(m=>m!==null).length;
 const status=[wishes.length?dnaN(wishes.length,'choix','choix'):'À renseigner',cv.length?dnaN(cv.length,'acquis','acquis'):'À renseigner',
  example?'Hors exemple':blindData?dnaN(blindData.n,'vote'):countBlind+' / 20 scènes',dnaN(refs.length,'référence'),dnaN(opinions.length,'avis','avis')];
 const ready=[!!wishes.length,!!cv.length,!!blindData?.n,!!refs.length,!!opinions.length];
 const count=ready.filter(Boolean).length;
 return {rows,ans,wishes,cv,refs,opinions,finished,countBlind,blindData,status,count}
}
function dnaFindings(data){
 const {rows,opinions,refs,blindData}=data;
 const out=[],add=(kind,title,text,x)=>out.push({kind,title,text,x});
 const thread=dnaThread(data);
 if(thread)out.push({kind:'Un fil conducteur',...thread});
 const lead=rows[0],has=lead.score!=null,byRank=(a,b)=>a.rank-b.rank;
 const winners=rows.filter(x=>x.rank===1);
 const voted=rows.filter(x=>x.ballot?.rank===1&&blindData.winners.length<4);
 const signed=opinions.filter(x=>x.opinion===labVotes[0]);
 const strong=rows.filter(x=>x.rank!=null&&x.rank<=3&&rows.filter(z=>z.rank===x.rank).length<5);
 const tension=strong.find(x=>x.opinion===labVotes[2]);
 const outside=signed.slice().reverse().find(x=>x.rank>5);
 const joined=strong.find(x=>signed.includes(x)||voted.includes(x));
 if(tension)add('Un écart à explorer','Le sujet ou la manip ?',dnaName(tension)+' obtient '+tension.score+'/100 au questionnaire. Pourtant, tu as coché « Peu pour moi » après « '+labCases[tension.id-1][0]+' ». Est-ce la méthode ou cet exercice précis qui te freine ?',tension);
 if(outside)add('La surprise du labo','Un détour par '+outside.d.city,dnaName(outside)+' arrive au rang '+outside.rank+' du questionnaire. Tu as pourtant répondu « Je signe ! » à la manip. Qu’aimerais-tu refaire dans une vraie étude ?',outside);
 if(joined)add('Convergence',dnaName(joined),joined.score+'/100 au questionnaire et '+(signed.includes(joined)?'« Je signe ! » au labo.':'une première place à l’aveugle parmi les quatre sujets testés.')+' '+joined.p.why,joined);
 if(voted.length){
  const pool=rows.filter(x=>x.ballot),other=voted.find(x=>has&&pool.some(y=>y.score>x.score));
  const x=other||voted[0],tie=voted.length>1?' à égalité':'';
  if(x!==joined||signed.includes(x))add('Parmi quatre projets',other?'Les gestes changent la donne':'Tes choix sans les titres',x.d.code+' arrive en tête'+tie+' avec '+points(x.ballot.score)+(x.ballot.score>1?' points sur ':' point sur ')+blindData.n+' votes.'+(other?' Sur ces mêmes quatre projets, ton questionnaire place '+pool[0].d.code+' devant lui.':'')+(blindData.n<5?' Très peu de votes pour l’instant.':''),x)
 }
 const bookLink=rows.filter(x=>x.cited.length).sort((a,b)=>b.cited.length-a.cited.length||byRank(a,b))[0];
 if(bookLink){
  const n=bookLink.cited.length;
  add('Dans tes lectures',dnaName(bookLink),dnaN(n,'référence sélectionnée','références sélectionnées')+' sur '+refs.length+' '+(n>1?'figurent':'figure')+' dans cette fiche. « '+shortB(bookLink.cited[0])+' » en est un exemple. Qu’est-ce qui a retenu ton attention ?',bookLink)
 }
 if(lead.science!=null&&lead.fit!=null){
  const dif=x=>Math.round(x.science*100)-Math.round(x.fit*100);
  const x=rows.filter(x=>x.science>=.5&&dif(x)>=20).sort((a,b)=>dif(b)-dif(a))[0];
  const z=rows.filter(x=>x.fit>=.5&&dif(x)<=-20).sort((a,b)=>dif(a)-dif(b))[0];
  if(x)add('Une envie d’apprendre ?',dnaName(x),'Envies '+percent(x.science)+', acquis '+percent(x.fit)+'. '+(x.explore.length?'Une piste à vérifier dans ton parcours ou à découvrir en thèse · '+x.explore[0]+'.':'Ton parcours est-il entièrement renseigné ?'),x);
  if(z)add('Savoir faire et aimer faire',dnaName(z),'Tes acquis recoupent cette fiche à '+percent(z.fit)+', tes envies à '+percent(z.science)+'. Quelle partie du travail garderais-tu volontiers ?',z)
 }
 if(winners.length>1&&winners.length<15){
  const [a,z]=winners;
  add('À égalité','Même score, autre quotidien',winners.map(x=>x.d.code).join(', ')+' à '+lead.score+'/100. Essaie de départager '+a.d.code+' et '+z.d.code+' au labo. « '+labCases[a.id-1][1]+' » ou « '+labCases[z.id-1][1]+' » ?',a)
 }
 if(has){
  // Une dimension qui donne exactement la même valeur à tous ne départage personne.
  const flat=metricNames.filter((s,k)=>lead.parts[k]?.w&&rows.every(x=>x.parts[k]?.v===lead.parts[k].v));
  if(flat.length)add('Un angle mort','Ce qui ne départage rien',flat.map(t=>'« '+t+' »').join(' et ')+' · même résultat pour les quinze fiches avec tes réglages. Le poids de ces critères ne départage aucun projet. Essaie un choix plus précis dans le questionnaire.',lead);
  if(winners.length===1)add('Ton premier repère',dnaName(lead),lead.score+'/100 au questionnaire. '+lead.p.why+' Laquelle de ces activités voudrais-tu garder pendant trois ans ?',lead)
 }
 if(signed.length&&!out.some(f=>signed.includes(f.x))){
  const x=signed[0];
  add('Un geste à retenir',dnaName(x),'« Je signe ! » pour « '+labCases[x.id-1][1]+' ». Aurais-tu envie de refaire cette tâche avec d’autres données ?',x)
 }
 if(!out.length&&opinions.length){
  const x=signed[0]||opinions[0];
  add('Dans ton carnet',dnaName(x),'« '+x.opinion+' » après « '+labCases[x.id-1][0]+' ». Compare ce ressenti avec une autre méthode avant de généraliser.',x)
 }
 if(!out.length&&blindData?.n&&blindData.winners.length===4)add('À l’aveugle','Quatre projets à égalité','Tes points se répartissent à parts égales. Quelles activités voudrais-tu essayer au labo ?');
 return out
}
function dnaDetails(x,data){
 const b=x.ballot;
 const match=x.tracks.filter(t=>t.v>0).map(t=>t.name+(t.rel===1?'':' (voisin)'));
 return [
  x.parts.flatMap((p,k)=>p?[metricNames[k]+' '+percent(p.v)+(p.w?'':' (hors score)')+' · '+p.hits.map(h=>h.title+' ('+(h.v===1.5?'partiel':grades[h.v])+')').join(', ')]:[]).join(' / ')||'Non renseignées',
  data.cv.length?dnaList([...x.assetsYes,...match]).replace(/^—$/,'Aucun lien repéré dans la grille'):'Non renseigné',
  b?points(b.score)+' / '+data.blindData.n+' · '+chapters.map((c,i)=>c+' '+points(b.by[i])).join(' · '):data.blindData?.n?'Hors des quatre projets':'Sans résultat disponible',
  x.cited.length?dnaList(x.cited.map(shortB)):'Aucune référence sélectionnée avec un lien confirmé',
  x.done?labCases[x.id-1][0]+' · '+(x.opinion||'avis à préciser'):'Aucun débrief terminé'
 ]
}
function dnaReport(data){
 const {rows,status,ans,cv,refs,blindData}=data;
 return ['HODACE 2027 · Mon ADN scientifique · '+version,
  'Portrait exploratoire. Les pourcentages viennent du questionnaire, les autres indices restent séparés. Aucune prédiction d’admission.',
  dnaPasted?'Orientation reprise depuis un bilan collé.':'Orientation de cet onglet.',
  ...metricNames.map((t,i)=>t+' · '+dnaList(ans.picks[i].map(j=>pickNames[i][j]))+' (poids '+ans.weight[i]+' · '+modeText(i,ans)+')'),
  'Parcours · '+dnaList(cv),'Poids effectif des acquis · '+(rows[0].score==null?'—':rows[0].mix+' %'),
  'À l’aveugle · '+(blindData?status[2]+' sur 20 scènes · '+blindData.split+' partagés · '+blindData.fog+' à clarifier':'sans bilan révélé dans cet onglet'),
  'Lectures sélectionnées · '+dnaList(refs.map(r=>shortB(r)+(r.t?' — '+r.t:''))),
  'Labo · '+data.finished+' débriefs · '+status[4],
  '','PISTES À VÉRIFIER',...dnaFindings(data).map(f=>f.title+' — '+f.text),
  ...dnaScenarios(data).map(c=>'Simulation · '+c.title+' — '+c.text+' '+c.detail),'','LES 15 DOCTORATS · un tiret indique une valeur absente ou non applicable',
  ...rows.map(x=>['',x.d.code+' · '+x.d.title, dnaLine(x,data),...dnaDetails(x,data).map((v,i)=>dnaLabels[i]+' — '+v)].join('\n'))].join('\n')
}
function dnaLine(x,data){
 return 'Questionnaire '+(x.score==null?'—':x.score+'/100 · rang '+x.rank)+' · Envies '+percent(x.science)+' · Acquis '+percent(x.fit)+' · À l’aveugle '+(x.ballot?points(x.ballot.score)+'/'+data.blindData.n:'—')+' · Réf. '+x.cited.length+' · Labo '+(x.opinion||'—')
}

function dnaParse(text){
 const raw=text.replace(/\r/g,'').trim().split('\n').map(s=>s.trim());
 if(!raw[0]?.includes('Bilan d’orientation')||!raw.includes('MES RÉPONSES'))return;
 const ans=blankProfile();
 for(let i=0;i<4;i++){
  const label=(i===3?'Compétences':metricNames[i])+' — ';
  const line=raw.find(s=>s.startsWith(label));if(!line)return;
  const val=line.slice(label.length);
  if(val==='non renseigné')continue;
  const seq=val.split(', ').map(s=>pickNames[i].indexOf(s));
  if(seq.includes(-1)||new Set(seq).size!==seq.length||(i<3&&seq.length>3))return;
  ans.picks[i]=seq
 }
 const dom=raw.find(s=>s.startsWith('Domaines déjà travaillés — '))?.split(' — ')[1];
 if(!dom)return;
 if(dom!=='non renseignés')for(const s of dom.split(', ')){
  const i=domains.findIndex(v=>s.startsWith(v+' ('));
  const k=stages.findIndex(t=>s===domains[i]+' ('+t+')');
  if(i<0||k<1||ans.track[i])return;
  ans.track[i]=String(k)
 }
 const ws=raw.find(s=>s.startsWith('Sujets ')&&s.includes('Méthodes ')&&s.includes('Publics ')&&s.includes('('));
 for(let k=0;k<3;k++){
  const m=ws?.match(new RegExp(metricNames[k]+' ([0-5]) \\((Ensemble|Au choix)\\)'));
  if(!m)return;
  ans.weight[k]=+m[1];ans.any[k]=m[2]==='Au choix'
 }
 const mix=raw.find(l=>l.startsWith('Poids effectifs'))?.match(/acquis (\d+) %/);
 if(!mix)return;
 ans.mix=+mix[1];
 if(!validAnswers(ans))return;
 const ranks=ranking(ans);
 if(ranks[0].score==null||ranks.some(x=>!raw.some(l=>l.startsWith((1+ranks.findIndex(y=>y.score===x.score))+'. '+x.d.code+' · '+x.score+'/100 · '))))return;
 return ans
}
// Projection des deux brins opposés. Les segments du fond sont peints en premier.
const dnaMotion=matchMedia('(prefers-reduced-motion: reduce)');
let dnaPhase=.42;
function dnaStopped(){return dnaPause??dnaMotion.matches}
function dnaSpin(){
 cancelAnimationFrame(dnaRAF);
 const canvas=$('#dnaCanvas');if(!canvas||atlas!=='dna'||modal.open||document.hidden)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 let prev=0;
 function draw(t){
  if(!canvas.isConnected||atlas!=='dna'||modal.open||document.hidden)return;
  if(prev&&t-prev<39){dnaRAF=requestAnimationFrame(draw);return}
  if(prev)dnaPhase+=Math.min(t-prev,100)*.00044;
  prev=t;
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,650,222);
  const point=(i,j)=>{
   const a=dnaPhase+i*Math.PI/12+j*Math.PI,z=Math.sin(a);
   return [23+i*10.05+z*4,127-i*.61+Math.cos(a)*63,z]
  };
  const ops=[];
  function line(a,b,w,color){
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
  }
  for(let i=0;i<=60;i++){
   const a=point(i,0),b=point(i,1),k=Math.min(4,Math.floor(i/12)),selected=k===dnaLens;
   if(i%2===0)ops.push([-.02,()=>{
    const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    line(a,b,5.6,'#ffffffcd');line(a,mid,3.8,selected?'#278ca2':'#82b9cb');line(mid,b,3.8,selected?'#d56833':'#e6b692')
   }]);
   for(let j=0;j<2;j++){
    const p=j?b:a,q=point(i+1,j),[x,y,z]=p,w=7+2*z;
    if(i<60)ops.push([(z+q[2])/2,()=>{
     ctx.globalAlpha=.84+z*.16;
     line(p,q,w,j?'#b84224':'#075675');
     line([x,y-1], [q[0],q[1]-1],w*.68,j?'#fa8c42':'#19afae');ctx.globalAlpha=1
    }]);
    if(i%2===0)ops.push([z+.12,()=>{
     const r=(i%12===6?11:7)+z*1.9+(selected?1:0),g=ctx.createRadialGradient(x-.35*r,y-.45*r,.1,x,y,r);
     g.addColorStop(0,'#fff');g.addColorStop(.28,j?'#ffd19b':'#8af5e7');g.addColorStop(.63,j?'#ef7430':'#139baf');g.addColorStop(1,j?'#ae402b':'#054674');
     ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#ffffffd9';ctx.lineWidth=.85;ctx.stroke()
    }])
   }
  }
  ops.sort((a,b)=>a[0]-b[0]).forEach(op=>op[1]());
  if(!dnaStopped())dnaRAF=requestAnimationFrame(draw)
 }
 draw(performance.now())
}
dnaMotion.addEventListener('change',()=>{dnaPause=null;dnaUpdateMotion()});
document.addEventListener('visibilitychange',dnaSpin);
modal.addEventListener('close',dnaSpin);
function dnaUpdateMotion(){
 const el=$('#dnaMotion');if(!el)return;
 $('.dnaArt').classList.toggle('still',dnaStopped());el.textContent=dnaStopped()?'▷ Animer':'Ⅱ Pause';dnaSpin()
}
function dnaHelix(){
 const sky=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('trBalloon','dnaBalloon');
 return `<div class="dnaArt${dnaStopped()?' still':''}">${sky}
 <canvas id="dnaCanvas" width="1300" height="444" aria-hidden="true"></canvas>
 <div class="dnaHit" role="group" aria-label="Segments de la double hélice">${dnaLabels.map((s,i)=>dnaBtn('Lens','<span>'+(i+1)+'</span>',i,'','style="--dx:'+dnaColors[i]+'" aria-label="Segment '+(i+1)+' · '+s+'" aria-pressed="'+(i===dnaLens)+'"')).join('')}</div>
 ${dnaBtn('Motion',dnaStopped()?'▷ Animer':'Ⅱ Pause',0,'','id="dnaMotion"')}</div>`
}
function dnaSource(data){
 const {ans,wishes,cv,refs,opinions,finished,countBlind,blindData}=data;
 const n=dnaLens;
 const names=['Ce que tu as envie de chercher','Ce que tu apportes déjà','Les choix derrière les titres','Les traces de ta curiosité','Ce que tu referais volontiers'];
 let note='',body='',cta='';
 const badge=items=>'<div class="dnaTags">'+items.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
 if(n===0){
  note=wishes.length?'Tes choix sont repris avec les réglages du questionnaire.':'Choisis jusqu’à trois sujets, trois méthodes et trois publics dans le questionnaire.';
  body=ans.picks.slice(0,3).map((v,k)=>v.length?'<p><b>'+metricNames[k]+' · '+(ans.weight[k]?modeText(k,ans)+' · poids '+ans.weight[k]:'hors score')+'</b></p>'+badge(v.map(i=>pickNames[k][i])):'').join('');
  cta=b('qStep','Choisir mes envies →','outline',tagAttr(0))
 }
 if(n===1){
  note=cv.length?'Compétences et domaines déclarés. La grille retient le lien de parcours le plus fort.':'Ajoute tes compétences, tes formations, tes projets professionnels et tes recherches.';
  body=badge(cv);cta=b('qStep','Mon parcours →','outline',tagAttr(3))
 }
 if(n===2){
  if(blindData){
   note=dnaN(blindData.n,'situation avec vote','situations avec vote')+' sur 20. Deux choix se partagent un point. Les scènes passées sont exclues.';
   if(blindData.n)body=badge(blindData.rows.map(r=>dnaName(r)+' · '+points(r.score)+' / '+blindData.n))
  }else note=dnaDemo?'L’exemple respecte le secret des quatre sujets.':countBlind+' / 20 scènes renseignées dans cet onglet. La correspondance avec les doctorats reste secrète jusqu’au bilan du jeu.';
  cta=b('blind',blindData?'Revoir mon aventure →':countBlind?'Reprendre l’aventure →':'Commencer l’aventure →','outline')
 }
 if(n===3){
  note=refs.length?'Chaque référence sélectionnée compte une fois par fiche qui la mentionne. Les liens incertains sont exclus. Une sélection ne prouve ni lecture ni adhésion.':'Ajoute des références à ta sélection dans la bibliographie. Le portrait les reliera aux fiches qui les citent.';
  body=refs.length?'<div class="dnaRefs">'+refs.map(r=>b('bxItem',esc(shortB(r))+' ↗','','data-val="'+esc(r.id)+'" title="'+esc(r.t||'Mention sans titre')+'"')).join('')+'</div>':'';
  cta=b('openB','Bibliographie →','outline')
 }
 if(n===4){
  note=dnaN(finished,'manip terminée','manips terminées')+'. Seul ton avis au débrief indique ton envie de continuer. Tes réponses de méthode restent hors du portrait.';
  body=badge(opinions.map(x=>dnaName(x)+' · '+x.opinion));cta=b('labHome','Essayer au labo →','outline')
 }
 if(dnaDemo)cta='';
 else if(dnaPasted&&n<2)cta=dnaBtn('Clear','Revenir à mon questionnaire');
 return `<div class="dnaSource" style="--dx:${dnaColors[n]}"><div><h2>${names[n]}</h2><p>${note}</p>${body}</div>${cta}</div>`
}
function dnaInspect(x,data){
 const d=x.d;
 const details=dnaDetails(x,data);
 const citations=x.cited.map(r=>b('bxItem',esc(shortB(r))+' ↗','','data-val="'+esc(r.id)+'"')).join('');
 return `<div class="dnaZoom" tabindex="-1"><div class="dnaRow"><span class="trKicker">${d.code} · ${d.city}</span>${dnaBtn('Close','×',0,'round','aria-label="Refermer la fiche du portrait"')}</div>
 <h3>${esc(d.title)}</h3><p>${x.p.why}</p>
 <dl>${details.map((s,i)=>`<div><dt>${icon(dnaIcons[i])}${dnaLabels[i]}</dt><dd>${i===3&&citations?'<div class="dnaRefs">'+citations+'</div>':esc(s)}</dd></div>`).join('')}</dl>
 ${x.ballot?.score?'<details><summary>Retrouver les situations choisies</summary>'+days.map((day,i)=>bd.marks[i]?.includes(x.ballot.j)?'<p><b>'+numDay(i)+' · '+esc(day[0])+'</b> — '+esc(day[x.ballot.j+2])+'</p>':'').join('')+'</details>':''}
 <div class="dnaRow">${b('detail','Fiche du doctorat →','solid',tagAttr(d.id))}${!dnaDemo?kgBtn('From',icon('kgTree')+' Mon arbre',d.id)+labBtn('Open',icon('lab')+' '+labCases[d.id-1][0],d.id):''}</div></div>`
}
function dnaGrid(data){
 const {rows,blindData}=data;
 return `<section class="dnaCompare"><h2>Les 15 doctorats à la loupe</h2><p>Ouvre une ligne pour retrouver tes indices. Le classement reprend le questionnaire${rows[0].score==null?' dès que tu as des critères actifs':' · envies '+(100-rows[0].mix)+' %, acquis '+rows[0].mix+' %'}. Les autres colonnes ne changent pas le score.</p>
 <div class="dnaTable"><div class="dnaCols dnaHeader"><span>Doctorat</span><span>Score /100</span><span>Envies</span><span>Acquis</span><span>À l’aveugle</span><span>Références</span><span>Labo</span><span></span></div>
 ${rows.map(x=>{
  const id=x.id,selected=id===dnaPick;
  const vals=[x.score??'—',percent(x.science),percent(x.fit),x.ballot?points(x.ballot.score)+'/'+blindData.n:'—',x.cited.length,x.opinion||(x.done?'Sans avis':'—')];
  return dnaBtn('Project','<strong><b>'+x.d.code+'</b> '+nickname[id-1]+'</strong>'+vals.map((v,k)=>'<span><small>'+['Score /100','Envies','Acquis','À l’aveugle','Références','Labo'][k]+'</small>'+v+'</span>').join('')+icon('down'),id,'dnaCols','id="dnaRow'+id+'" aria-expanded="'+selected+'" aria-controls="dnaInfo'+id+'"')+
   '<div id="dnaInfo'+id+'"'+(selected?'':' hidden')+'>'+(selected?dnaInspect(x,data):'')+'</div>'
 }).join('')}</div><p>Un tiret indique une valeur absente ou sans objet. Une case vide dans ton parcours ne dit rien de tes capacités. Les contraintes de langue et de mobilité restent dans le questionnaire.</p></section>`
}


function dnaRender(){
 const data=dnaData(),{count,status}=data,ideas=dnaFindings(data);
 const lead=count?dnaN(count,'dimension renseignée','dimensions renseignées')+' sur 5. Sélectionne un segment de l’hélice pour retrouver tes indices.':'Ton portrait commence avec un premier choix. Explore les cinq segments ou essaie un portrait fictif.';
 const demo=dnaDemo?'Exemple fictif · sans tes réponses':'Portrait personnel · dans ce navigateur';
 const modes=dnaDemo?dnaBtn('Demo','← Revenir à mon portrait',0,'solid'):
  (count?dnaBtn('Copy',icon('note')+' Copier mon bilan',0,'solid'):'')+dnaBtn('Demo','Voir un exemple',0,count?'outline':'solid')+
  (dnaPasted?dnaBtn('Clear','Retirer le bilan collé'):dnaBtn('Paste','Coller un bilan',0,'outline','aria-expanded="false" aria-controls="dnaPaste"'));
 const ideasHTML=ideas.length?ideas.map((f,i)=>`<article><div class="trKicker">${f.kind}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>${f.links?dnaBtn('Sky','Voir dans la galaxie →',f.id,''):f.x?dnaBtn('Reveal','Voir les indices de '+f.x.d.code+' →',f.x.id,''):''}</article>`).join(''):
  `<article><div class="trKicker">Première piste</div><h3>Un sujet qui t’attire</h3><p>Choisis un sujet et une méthode pour repérer les doctorats qui les associent.</p>${b('qStep','Ouvrir le questionnaire →','',tagAttr(0))}</article>
  <article><div class="trKicker">À toi de jouer</div><h3>Une activité qui te plaît</h3><p>Essaie une manip et donne ton avis. Le portrait le comparera avec tes affinités.</p>${b('labHome','Entrer au labo →')}</article>
  <article><div class="trKicker">Un indice discret</div><h3>Ce que tu mets de côté</h3><p>Choisis une référence dans la bibliothèque pour retrouver les projets qui la citent.</p>${b('openB','Chercher une lecture →')}</article>`;
 host.innerHTML=`<div class="dnaShell${dnaDemo?' isDemo':''}">
 <section class="dnaHero"><div class="dnaTop"><div class="dnaIntro"><div class="trKicker">${demo}</div><h1 tabindex="-1">${dnaDemo?'Un ADN fictif':'Mon ADN scientifique'}</h1>
 <p>${lead}</p>${!dnaDemo&&coActive.mute.length?`<p>Sources locales écartées dans les Coulisses · ${coActive.mute.map(coTitle).join(", ")}</p>`:""}${dnaPasted&&!dnaDemo?'<p><b>Orientation issue du bilan collé dans cet onglet.</b></p>':''}<div class="dnaRow">${modes}${dnaDemo?'':sxBtn('Home',icon('sxPen')+' Le seizième doctorat')}</div></div>${dnaHelix()}</div>
 <div id="dnaStatus" role="status"></div>
 <div id="dnaPaste" hidden><label for="dnaText">Colle le bilan complet du questionnaire d’orientation</label>
 <p>Le calcul utilise uniquement tes envies, tes acquis et tes réglages. Le texte reste ici. Le portrait reprend ton questionnaire en cours dès que tu retires le bilan ou recharges la page.</p>
 <textarea id="dnaText" autocomplete="off" spellcheck="false" rows="4" placeholder="HODACE 2027 · Bilan d’orientation · …"></textarea><div class="dnaRow">${dnaBtn('Read','Utiliser pour ce portrait',0,'solid')}${dnaBtn('Paste','Annuler')}</div><p role="alert" id="dnaError"></p></div>
 <div class="dnaTabs" role="group" aria-label="Les cinq dimensions">${dnaLabels.map((s,i)=>dnaBtn('Lens','<span>'+icon(dnaIcons[i])+'</span><span>'+s+'<small>'+status[i]+'</small></span>',i,'','style="--dx:'+dnaColors[i]+'" aria-pressed="'+(i===dnaLens)+'" aria-controls="dnaPane"')).join('')}</div>
 <div id="dnaPane" aria-live="polite">${dnaSource(data)}</div></section>
 <section class="dnaThink"><h2>Ce que tu ignores encore de toi</h2><p>${ideas.length?'Des pistes à vérifier à partir de tes choix. Aucun pronostic d’admission.':'Le portrait se précisera au fil de tes choix.'}</p>${dnaWhatIf(data)}<div class="dnaCards">${ideasHTML}</div></section>
 ${count||data.finished?dnaGrid(data):''}
 <details class="dnaMethod"><summary>Comment lire ce portrait ?</summary>
 <p>Chaque segment correspond à une source. La rotation et la taille des perles sont décoratives. Le fil conducteur cherche une notion ou une méthode commune à au moins deux projets parmi tes premiers au questionnaire (jusqu’à trois ex æquo), les premiers à l’aveugle hors égalité générale, tes « Je signe ! » et les fiches liées à tes lectures. Il privilégie le plus grand nombre de projets reliés, puis le thème le plus spécifique. Le questionnaire fournit les affinités et les acquis déclarés. Le jeu à l’aveugle répartit les votes entre quatre projets après révélation. Les lectures indiquent des liens bibliographiques et le labo reprend tes avis explicites. Un essai sans avis ne compte jamais comme un refus.</p>
 <p>Quelques repères pour faire ressortir des contrastes · trois premiers rangs du questionnaire (hors grandes égalités), « Je signe ! » au-delà du cinquième rang ou écart d’au moins 20 points entre envies et acquis avec le plus élevé à 50 % ou plus. Ce sont des choix de présentation, sans valeur de test psychologique.</p>
 <p>Le portrait se recalcule à partir des données disponibles ici. Le jeu à l’aveugle est lié à son onglet. Le questionnaire reste en mémoire tant que la page reste ouverte, sauf si tu as demandé sa sauvegarde. Aucun PDF ni aucune note ne sont lus. Aucune réponse n’est envoyée par le site.</p></details>
 ${!dnaDemo&&count?'<details class="dnaMethod"><summary>Voir le bilan avant de le copier</summary><textarea rows="9" readonly aria-label="Bilan à copier" id="dnaPreview">'+esc(dnaReport(data))+'</textarea>'+dnaBtn('Copy','Copier mon bilan',0,'solid')+'<p role="status" id="dnaBottom"></p></details>':''}</div>`;
 dnaSpin()
}
function dnaGoto(el){
 el?.focus({preventScroll:true});el?.scrollIntoView({block:'nearest'})
}
function dnaAction(a,el){
 const id=+el.dataset.id;
 if(a==='dnaHome'){
  rememberHere();dnaDemo=false;dnaPick=0;dnaLens=0;setAtlas('dna');finishWalk();host.querySelector('h1').focus({preventScroll:true});return
 }
 if(a==='dnaSky'){
  rememberHere();setAtlas('sky',0,id);finishWalk();return
 }
 if(a==='dnaTry'){
  for(const item of host.querySelectorAll('[data-act=dnaTry]'))item.setAttribute('aria-pressed',item===el);
  $('#dnaOutcome').innerHTML=dnaOutcome(dnaScenarios(dnaData())[id]);return
 }
 if(a==='dnaMotion'){
  dnaPause=!dnaStopped();dnaUpdateMotion();return
 }
 if(a==='dnaPaste'){
  const box=$('#dnaPaste');box.hidden=!box.hidden;
  $('#dnaError').textContent='';$('#dnaText').value='';
  const btn=$('[aria-controls=dnaPaste]');btn.setAttribute('aria-expanded',!box.hidden);
  dnaGoto(box.hidden?btn:$('#dnaText'));return
 }
 if(a==='dnaRead'||a==='dnaClear'||a==='dnaDemo'){
  if(a==='dnaRead'){
   const v=dnaParse($('#dnaText').value);
   if(!v){$('#dnaError').textContent='Bilan non reconnu ou classement incompatible. Copie le bilan complet de l’orientation avec ses pondérations et ses 15 scores. Ton portrait reste inchangé.';return}
   dnaPasted=v
  }
  if(a==='dnaClear')dnaPasted=null;
  if(a==='dnaDemo')dnaDemo=!dnaDemo;
  dnaPick=0;dnaLens=0;dnaRender();finishWalk(false);dnaGoto(host.querySelector('h1'));return
 }
 if(a==='dnaCopy'&&!dnaDemo){
  const area=$('#dnaPreview'),msg=el.closest('details')?$('#dnaBottom'):$('#dnaStatus');
  if(!area)return;
  (async()=>{try{await navigator.clipboard.writeText(area.value);msg.textContent='Bilan copié. Tu peux le coller dans notre conversation.'}
   catch{area.closest('details').open=true;dnaGoto(area);area.select();$('#dnaBottom').textContent='Copie automatique indisponible. Utilise Ctrl+C ou ⌘ C.'}})();return
 }
 if(a==='dnaLens'){
  rememberHere();dnaLens=id;
  for(const btn of host.querySelectorAll('[data-act=dnaLens]'))btn.setAttribute('aria-pressed',+btn.dataset.id===id);
  $('#dnaPane').innerHTML=dnaSource(dnaData());dnaSpin();finishWalk();
  $('#dnaPane').scrollIntoView({block:'nearest'});return
 }
 if(['dnaProject','dnaReveal','dnaClose'].includes(a)){
  rememberHere();
  const prev=dnaPick;
  dnaPick=a==='dnaClose'||(a==='dnaProject'&&id===prev)?0:id;
  if(prev){
   $('#dnaInfo'+prev).hidden=true;$('#dnaInfo'+prev).innerHTML='';
   $('#dnaRow'+prev).setAttribute('aria-expanded','false')
  }
  if(dnaPick){
   let data=dnaData(),box=$('#dnaInfo'+id);box.hidden=false;
   box.innerHTML=dnaInspect(data.rows.find(x=>x.id===id),data);
   $('#dnaRow'+id).setAttribute('aria-expanded','true');
   dnaGoto($('.dnaZoom'))
  }else dnaGoto($('#dnaRow'+prev));
  finishWalk()
 }
}


function dnaScenarios({ans,rows}){
 if(rows[0].science==null||rows[0].mix===100)return [];
 const active=metricNames.map((_,i)=>i).filter(i=>ans.picks[i].length);
 if(active.length<2)return [];
 const cases=active.map(i=>{
  const weight=ans.weight.slice(),old=weight[i];
  weight[i]=old===5?1:5;
  const list=ranking({...ans,weight});
  const leaders=list.filter(x=>x.score===list[0].score);
  const former=rows.filter(x=>x.rank===1);
  const codes=ls=>ls.map(x=>x.d.code).join(', ');
  const changed=codes(leaders)!==codes(former);
  const title=metricNames[i]+' · '+old+' → '+weight[i];
  const text=(changed?'Nouvelle tête de classement':'Même tête de classement')+' · '+codes(leaders)+' à '+list[0].score+'/100.';
  const group=[...new Set([...leaders,...former].map(x=>x.d.id))];
  const detail=group.map(id=>{
   const x=rows.find(y=>y.id===id);
   return x.d.code+' · '+x.score+' → '+list.find(y=>y.d.id===id).score+' /100'
  }).join('   •   ');
  return {title,text,detail,changed}
 });
 return cases.sort((a,b)=>Number(b.changed)-Number(a.changed))
}
function dnaWhatIf(data){
 const cases=dnaScenarios(data);
 if(!cases.length)return '';
 return `<div class="dnaWhat"><div><div class="trKicker">Simulation · sans modifier tes réponses</div><h3>Et si tu changeais une priorité ?</h3>
 <div class="dnaRow">${cases.map((c,i)=>dnaBtn('Try',c.title,i,'outline','aria-pressed="'+(i===0)+'"')).join('')}</div></div>
 <div aria-live="polite" id="dnaOutcome">${dnaOutcome(cases[0])}</div></div>`
}
function dnaOutcome(c){return '<b>'+c.text+'</b><p>'+c.detail+'</p>'}


function dnaThread({rows,blindData}){
 const top=rows.filter(x=>x.rank===1),short=top.length<=3;
 const pool=rows.filter(x=>short&&x.rank===1||x.opinion===labVotes[0]||
  x.ballot?.rank===1&&blindData.winners.length<4||x.cited.length);
 if(pool.length<2)return null;
 const matches=science.filter(s=>s.k<2).map(s=>({s,links:pool.filter(x=>s.refs[x.id])}))
  .filter(c=>c.links.length>=2)
  .sort((a,b)=>b.links.length-a.links.length||Object.keys(a.s.refs).length-Object.keys(b.s.refs).length);
 if(!matches.length)return null;
 const {s,links}=matches[0];
 const refs=links.map(x=>x.d.code+' (p. '+s.refs[x.id][0]+')');
 const other=docs.filter(d=>s.refs[d.id]&&!links.some(x=>x.id===d.id));
 return {title:s.t,id:science.indexOf(s),text:'Les fiches '+refs.join(', ')+' partagent '+(s.k?'cette méthode':'cette notion')+'.'+(other.length?' À explorer aussi · '+other.map(d=>d.code).join(', ')+'.':''),links}
}


paths.dna='M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12';
