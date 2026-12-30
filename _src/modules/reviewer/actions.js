async function rvAction(k,el){
 const id=+el.dataset.id,d=rvFile();
 if(k==='rvHome')return rvGo(9,0);
 if(k==='rvFrom')return rvGo(id,0);
 if(k==='rvBook')return rvGo(rvN,6);
 if(k==='rvPick')return rvGo(id,rvNext(rvFile(id)));
 if(k==='rvLast')return rvGo(id,5);
 if(k==='rvPage')return rvGo(rvN,id);
 if(k==='rvMotion'){
 rvQuiet=!rvQuiet;$('.rvWrap').classList.toggle('rvQuiet',rvQuiet);el.setAttribute('aria-pressed',String(rvQuiet));el.textContent=rvQuiet?'Animer':'Pause';return
 }
 if(k==='rvSql'){
 const panel=el.closest('details'),count=panel.querySelector('pre b'),fix=count.textContent==='*';
 count.textContent=fix?'p.id':'*';
 panel.querySelector('[aria-live]').textContent=fix?'Résultat · 0 plainte. Le LEFT JOIN garde le manuscrit même sans plainte. COUNT(p.id) ignore le NULL. Je retire donc ma plainte contre le manuscrit et je porte plainte contre NULL.':'Résultat · 1 plainte. Je transmets au tribunal.';
 el.textContent=fix?'Rétablir COUNT(*)':'Essayer COUNT(p.id)';return
 }
 if(k==='rvRandom'){
 const all=rvArticles.filter(a=>a.n!==rvN),newOnes=all.filter(a=>!rvFile(a.n).started),pool=newOnes.length?newOnes:all;
 return rvGo(pool[Math.floor(Math.random()*pool.length)].n,0)
 }
 if(k==='rvReset'){
 if(!confirm('Recommencer DC'+id+' ? Le brouillon et les décisions de ce manuscrit seront effacés dans ce navigateur.'))return;
 rvFiles[id]=rvEmpty();rvSave(id,true);
 if(rvStep===6){rvRender();return}return rvGo(id,0,false)
 }
 if(k==='rvSubmit'&&!d.started){d.started=true;rvSave();return rvGo(rvN,1)}
 if(k==='rvAnswer'&&rvStep>=1&&rvStep<=3&&!rvLocked(d)){
 d.picks[rvStep-1]=id;rvSave();
 all('.rvOption').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===el)));
 const next=$('.rvLetter .solid');next.disabled=false;
 if(rvStep===3){next.dataset.id=rvComplete(d)?4:rvNext(d);next.textContent=rvComplete(d)?'Relire la lettre':'Avis restant'}
 $('.rvNav [aria-current]').textContent='✓ Rapport '+rvStep;$('.rvNav [data-id="4"]').disabled=!rvComplete(d);
 $('#rvLocal').textContent=rvWarning();return
 }
 if(k==='rvSend'&&rvStep===4&&rvComplete(d)&&!rvLocked(d)){
 d.letters.push([...d.picks]);d.editing=false;rvSave();return rvGo(rvN,5)
 }
 if(k==='rvRevise'&&rvLocked(d)){
 d.editing=true;d.picks=rvLast(d).map(v=>v===0?0:-1);rvSave();return rvGo(rvN,id||rvNext(d))
 }
 if(k==='rvDismiss'){$('#rvCopyBox').hidden=true;return}
 if(k==='rvCopy'){
 const list=rvStep===6?rvDone():[rvArticle()],text=rvReport(list);
 const msg=$('#rvMessage'),box=$('#rvCopyBox'),out=$('#rvText');out.hidden=true;
 try{await navigator.clipboard.writeText(text);box.hidden=false;msg.textContent='Bilan copié avec les versions envoyées.'}
 catch{out.value=text;box.hidden=false;out.hidden=false;out.focus();out.select();msg.textContent='Copie le bilan avec Ctrl+C ou ⌘C.'}
 }
}
document.addEventListener('change',e=>{if(e.target.id==='rvDoc')rvGo(+e.target.value,0)});
