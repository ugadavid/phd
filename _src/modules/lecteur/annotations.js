let utter=null,rate=1,selectedText=null,editNote=null;
function initStudy(a){
 a.r.notes??=[];a.r.marks??=[];a.target=-1;selectedText=null;editNote=null;
 $('.studybar').innerHTML=b('bookmark',icon('save')+' Repère','','title="Placer ou retirer un repère de lecture"')+b('notebook',icon('note')+' Carnet')+b('lexicon',icon('book')+' Lexique')+b('lookup',icon('search')+' Chercher')+b('listen',icon('sound')+' Écouter')+'<select id="speed" aria-label="Vitesse de lecture">'+options([.7,.85,1,1.15,1.35].map(n=>[n,'× '+n]),rate)+'</select>'+b('theater','⤢ Immersion','','aria-pressed="false"');
 $('#speed').onchange=e=>{rate=+e.target.value;if(utter){let i=a.playing;stopSpeech();speak(a,i)}};
 $('#sheets').onmouseup=()=>setTimeout(()=>selectionTools(a),15);
 $('#sheets').onkeyup=e=>{if(e.shiftKey)selectionTools(a)};
 $('#sheets').ontouchend=()=>setTimeout(()=>selectionTools(a),270)
}
function endReading(){
 const a=reader;if(!a)return;
 stopSpeech();selectedText=null;editNote=null;
 if(a.r.keep&&savedDocs.get(a.id)===a.r)storeCopy(a.r).catch(()=>tell('Impossible de conserver la dernière position.'))
}
window.addEventListener('pagehide',endReading);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reader?.r.keep&&savedDocs.get(reader.id)===reader.r)storeCopy(reader.r).catch(()=>statusRead(reader,'Échec de la sauvegarde. Exporte ton carnet.'))});
function showLandmark(a){
 const ref=landmark;landmark=null;
 if(!ref||ref.id!==a.id)return;
 let rec=ref.book&&shelf[ref.book],e=rec?{t:shortB(rec)}:science[ref.index],[pg,ix,w]=rec?[ref.pg,ref.ix,rec.a[0].split(',')[0]]:e.refs[a.id],onPage=a.blocks.filter(z=>z.p===pg),good=z=>z&&norm(z.data.text).includes(norm(w)),z=good(onPage[ix])?onPage[ix]:onPage.find(good)||a.blocks.find(good);
 if(!z){statusRead(a,'Passage non retrouvé dans cette édition du PDF. Vérifie la page '+pg+'.');return}
 if(a.lang==='fr'){a.lang='en';draw(a)}
 goBlock(a,z.i);statusRead(a,e.t+' · passage repéré en anglais, page '+z.p+'.')
}
function goBlock(a,i){
 let z=a.blocks[i];if(!z)return;
 if(a.target>=0)a.blocks[a.target].el.classList.remove('target');
 a.target=i;z.el.classList.add('target');
 modal.scrollTop+=z.el.getBoundingClientRect().top-$('.bartop').getBoundingClientRect().bottom-$('.readnav').offsetHeight-14;
 updatePage(a)
}
function paintText(el,s,notes){
 let edges=[0,s.length],spans=[];
 for(let n of notes){let start=n.start,end=n.start+n.quote.length;if(s.slice(start,end)!==n.quote)continue;edges.push(start,end);spans.push([start,end,n.color])}
 let tokens=terms();
 if(tokens.length)for(let m of s.matchAll(/[\p{L}0-9]+/gu)){
 if(tokens.some(t=>matches(norm(m[0]),t))){edges.push(m.index,m.index+m[0].length);spans.unshift([m.index,m.index+m[0].length,0])}}
 edges=[...new Set(edges)].sort((x,y)=>x-y);
 for(let j=1;j<edges.length;j++){
 let l=edges[j-1],r=edges[j],text=s.slice(l,r),hit=spans.findLast(([x,y])=>x<=l&&y>=r);
 if(!hit)el.append(text);else{let mark=document.createElement('mark');mark.className='hi'+hit[2];mark.textContent=text;el.append(mark)}
 }
}
function displayBlock(a,z){
 let notes=a.r.notes.filter(n=>n.i===z.i),flag=a.r.marks.includes(z.i);
 z.el.innerHTML=b('jot',flag?'◆':notes.length?'✎':String(z.i+1),'jot '+(flag||notes.length?'marked':''),tagAttr(z.i)+' aria-label="Annoter le paragraphe '+(z.i+1)+'" title="Annoter ce paragraphe"');
 for(let lang of a.lang==='both'?['en','fr']:[a.lang]){
 let p=document.createElement(z.data.header?'h3':'p'),s=lang==='fr'?z.data.fr:z.data.text;
 if(!s){p.classList.add('pending');s=a.lang==='both'?'Traduction en attente…':z.data.text;lang='en'}
 p.lang=lang;p.dataset.block=z.i;
 paintText(p,s.replace(/[\uE000-\uF8FF]/g,'•'),notes.filter(n=>n.lang===lang));
 z.el.append(p)
 }
}
function closeDock(){let dock=$('.dock');dock.hidden=true;dock.replaceChildren();selectedText=null;editNote=null}
function openDock(title,html){
 let dock=$('.dock');dock.hidden=false;dock.innerHTML=`<div class="dockhead"><strong>${title}</strong>${b('shut','×','round','aria-label="Fermer le panneau"')}</div><div class="dockbody">${html}</div>`;dock.scrollTop=0
}
function selectionTools(a){
 if(reader!==a||!modal.open)return;
 let sel=getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return;
 let range=sel.getRangeAt(0),start=range.startContainer.parentElement?.closest('[data-block]'),end=range.endContainer.parentElement?.closest('[data-block]');
 if(!start||start!==end||start.classList.contains('pending'))return;
 let prefix=range.cloneRange();prefix.selectNodeContents(start);prefix.setEnd(range.startContainer,range.startOffset);
 let quote=range.toString();if(!quote.trim())return;
 noteEditor(a,{i:+start.dataset.block,start:prefix.toString().length,quote,lang:start.lang,color:1})
}
function noteEditor(a,n,idx=-1){
 selectedText=n;editNote=idx;
 let z=a.blocks[n.i],dict=matchedConcepts(n.quote.trim()).slice(0,3);
 openDock('Page '+z.p+' · § '+(n.i+1),`<blockquote>${esc(n.quote)}</blockquote>
 <div class="swatches">${['Soleil','Menthe','Lilas','Corail'].map((c,i)=>b('paint','●','pen color'+(i+1),tagAttr(i+1)+' aria-label="'+c+'" aria-pressed="'+(i+1===n.color)+'"')).join('')}</div>
 <textarea id="thought" aria-label="Ma note" placeholder="Une question, une idée…">${esc(n.body||'')}</textarea>
 <div class="chips">${b('writeNote',idx<0?'Surligner et noter':'Enregistrer','solid')+b('flag',a.r.marks.includes(n.i)?'Retirer le repère':'Placer un repère','outline',tagAttr(n.i))}</div>
 <p class="smallprint">${a.r.keep?'Conservé avec le PDF dans ce navigateur.':'Session seulement. Exporte ton carnet avant de quitter.'}</p>
 ${b('findQuote','Chercher dans les autres projets','outline')+dict.map(i=>b('meaning',science[i].t,'chip',tagAttr(i))).join('')}<div id="related"></div>`)
}
function matchedConcepts(s){
 let val=norm(s);if(!val)return [];
 return science.map((e,i)=>e.k<=1&&[e.t,e.en,...Object.values(e.refs).map(x=>x[2])].some(w=>norm(w).includes(val)||(' '+val+' ').includes(' '+norm(w)+' '))?i:-1).filter(i=>i>=0)
}
function meaning(i){$('#related').dataset.concept=i;
 let e=science[i],definition=`<h3>${e.t}</h3><em>${e.en}</em><p>${e.desc}</p><div class="chips">${Object.keys(e.refs).map(id=>evidence(docs[id-1],i)).join('')}</div>${b('topic',icon('sky')+' Voir dans la galaxie','outline',tagAttr(i))}`;
 $('#related').innerHTML=definition
}
function lexicon(a){
 openDock('Lexique scientifique',`<input type="search" id="word" placeholder="Notion en français ou en anglais" aria-label="Rechercher une notion"><div id="related"></div><div class="chips" id="ideas"></div>`);
 let load=()=>{
 let val=$('#word').value,arr=val?matchedConcepts(val):science.map((e,i)=>e.k<=1?i:-1).filter(i=>i>=0).sort((i,j)=>!!science[j].refs[a.id]-!!science[i].refs[a.id]);
 $('#ideas').innerHTML=arr.map(i=>b('meaning',science[i].t,'chip',tagAttr(i))).join('')||'Aucune entrée dans le lexique.';
 delete $('#related').dataset.concept;$('#related').innerHTML='';if(arr.length===1)meaning(arr[0])
 };$('#word').oninput=load;load();$('#word').focus()
}
function searchBooks(a,input,others=false){
 let phrase=norm(input),out=$('#related');out.innerHTML='';if(!phrase)return;
 let results=[];
 for(let [id,r] of savedDocs){
 if(others&&id===a.id)continue;let i=-1;
 r.pages.forEach((blocks,p)=>blocks.forEach(z=>{
 i++;let lang=norm(z.text).includes(phrase)?'en':z.fr&&norm(z.fr).includes(phrase)?'fr':'';
 if(!lang)return;
 let s=lang==='en'?z.text:z.fr,at=Math.max(0,norm(s).indexOf(phrase)-38);
 results.push(b('found','<strong>DC'+id+' · p. '+(p+1)+' · '+lang.toUpperCase()+'</strong>'+esc(s.slice(at,at+130)),'result',tagAttr(id)+' data-ix="'+i+'" data-lang="'+lang+'"'))
 }))
 }
 out.innerHTML=`<p>${results.length} passage(s) dans les PDF chargés et les traductions disponibles.</p>`+results.join('');
 if(others&&!results.length)out.innerHTML+=b('general','Chercher les mots dans les 15 fiches','outline')
}
function notebook(a){
 let r=a.r;
 openDock('Carnet · DC'+a.id,`<div class="chips">${b('exportNotes','Exporter en Markdown','outline',r.marks.length||r.notes.length?'':'disabled')}</div><p class="smallprint">${r.keep?'Dans ce navigateur':'Pendant cette session'} · ${r.marks.length} repère(s) et ${r.notes.length} note(s)</p>`+
 r.marks.map(i=>b('locate','◆ p. '+a.blocks[i].p+' · '+esc(a.blocks[i].data.text.slice(0,65)),'result',tagAttr(i))+b('flag','Retirer le repère','back',tagAttr(i))).join('')+
 r.notes.map((n,j)=>`<div class="record">${b('locate','p. '+a.blocks[n.i].p+' · '+n.lang.toUpperCase()+' · '+esc(n.quote.slice(0,160)),'result hi'+n.color,tagAttr(n.i)+' data-lang="'+n.lang+'"')}<p>${esc(n.body)}</p><div class="chips">${b('revise','Modifier','outline',tagAttr(j))+b('removeNote','Supprimer','outline',tagAttr(j))}</div></div>`).join('')+(r.notes.length?'':'<p>Sélectionne des mots ou clique sur le numéro d’un paragraphe pour commencer.</p>'))
}
function exportNotes(a){
 let lines=['# DC'+a.id+' · '+docs[a.id-1].title,'Notes de lecture personnelles','Source · '+docs[a.id-1].url,'© [Université Grenoble Alpes] – All rights reserved.','Les extraits français sont des traductions automatiques.'];
 for(let i of a.r.marks)lines.push('## Repère · page '+a.blocks[i].p+' · § '+(i+1));
 for(let n of a.r.notes)lines.push('## Page '+a.blocks[n.i].p+' · § '+(n.i+1)+' · '+n.lang.toUpperCase(),'> '+n.quote.replaceAll('\n','\n> '),n.body);
 let link=document.createElement('a');link.download='HODACE-DC'+a.id+'-carnet.md';link.href=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/markdown;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
async function remember(a){
 if(!a.r.keep){statusRead(a,'Modifications conservées pour cette session.');return}
 try{
 await storeCopy(a.r);let copy=await dbOp('get',a.id);
 if(JSON.stringify([copy.notes,copy.marks])!==JSON.stringify([a.r.notes,a.r.marks]))throw Error();
 statusRead(a,'Carnet enregistré dans ce navigateur.')
 }catch{statusRead(a,'Enregistrement impossible. Exporte ton carnet avant de quitter.')}
}
function stopSpeech(){if(utter){utter=null;window.speechSynthesis?.cancel()}if(reader){reader.playing=-1;$('.verse.playing')?.classList.remove('playing');let btn=$('[data-act="listen"]');if(btn)btn.innerHTML=icon('sound')+' Écouter'}}
function speak(a,i){
 if(!a.blocks[i]){stopSpeech();return}
 let voice=window.speechSynthesis?.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
 if(!voice){modal.classList.remove('immerse');$('[data-act=theater]').setAttribute('aria-pressed','false');statusRead(a,'Aucune voix anglaise locale disponible. Installe une voix anglaise sur cet appareil, puis réessaie.');return}
 let u=utter=new SpeechSynthesisUtterance(a.blocks[i].data.text);u.voice=voice;u.rate=rate;u.lang=voice.lang;
 $('[data-act="listen"]').textContent='■ Arrêter';a.playing=i;
 $('.playing')?.classList.remove('playing');a.blocks[i].el.classList.add('playing');goBlock(a,i);
 u.onend=()=>{if(utter===u&&reader===a)speak(a,i+1)};u.onerror=()=>{if(utter===u){stopSpeech();statusRead(a,'La lecture audio a été interrompue.')}};
 speechSynthesis.speak(u)
}
function studyActions(act,id,el){
 let a=reader;if(!a)return;
 let r=a.r,idx=anchor(a)?.block??0;
 switch(act){
 case 'shut':closeDock();break;
 case 'lexicon':lexicon(a);break;
 case 'meaning':meaning(id);break;
 case 'lookup':openDock('Dans mes PDF','<input type="search" id="phrase" aria-label="Expression à trouver" placeholder="Expression en anglais ou français"><div id="related"></div>');$('#phrase').oninput=e=>searchBooks(a,e.target.value);$('#phrase').focus();break;
 case 'findQuote':searchBooks(a,selectedText.quote,true);break;
 case 'general':let t=selectedText.quote;hideLayer();exitAtlas();mode='home';reset();q.value=t;render();window.scrollTo(0,0);break;
 case 'found':if(a.id!==id){openReader(id);a=reader}id=+el.dataset.ix;
 case 'locate':closeDock();if(el.dataset.lang&&a.lang!=='both'&&el.dataset.lang!==a.lang){a.lang=el.dataset.lang;draw(a)}goBlock(a,id);break;
 case 'theater':{let pos=anchor(a);el.setAttribute('aria-pressed',modal.classList.toggle('immerse'));restorePos(a,pos);break}
 case 'listen':if(utter)stopSpeech();else speak(a,idx);break;
 case 'bookmark':id=idx;
 case 'flag':if(r.marks.includes(id))r.marks=r.marks.filter(i=>i!==id);else r.marks.push(id);displayBlock(a,a.blocks[id]);remember(a);notebook(a);break;
 case 'notebook':notebook(a);break;
 case 'exportNotes':exportNotes(a);break;
 case 'jot':{let p=a.blocks[id].el.querySelector('[data-block]');noteEditor(a,{i:id,start:0,quote:p.textContent,lang:p.lang,color:1});break}
 case 'revise':noteEditor(a,{...r.notes[id]},id);break;
 case 'paint':selectedText.color=id;all('.pen').forEach(n=>n.setAttribute('aria-pressed',n===el));break;
 case 'writeNote':{let n=selectedText;n.body=$('#thought').value.trim();if(editNote<0)r.notes.push(n);else r.notes[editNote]=n;
 displayBlock(a,a.blocks[n.i]);remember(a);notebook(a);break}
 case 'removeNote':if(confirm('Supprimer cette note et son surlignage ?')){let n=r.notes.splice(id,1)[0];displayBlock(a,a.blocks[n.i]);remember(a);notebook(a)}break
 }
}
