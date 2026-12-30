function orientAction(a,id,el){
 switch(a){
 case 'orientation':quiz();break;
 case 'qStep':quiz(id);break;
 case 'qPick':{
 let k=+el.dataset.group,v=k===4?answers.places:answers.picks[k],i=v.indexOf(id);
 $('#quizStatus').textContent='';
 if(i>=0)v.splice(i,1);else if(k<3&&v.length>=3){$('#quizStatus').textContent='Trois choix déjà retenus. Retire une réponse pour la remplacer.';return}else v.push(id);
 el.setAttribute('aria-pressed',i<0);el.querySelector('i').textContent=i<0?'✓':'';countChosen();saveAnswers();break}
 case 'qReset':if(confirm('Effacer les réponses et le classement de ce navigateur ? Les favoris, notes et documents seront conservés.')&&unstore()){cachedProfile=null;simulatedMove=false;answers=blankProfile();limitRanks=false;quiz(0);finishWalk(false)}break;
 case 'qCmp':if(compare.includes(id))compare=compare.filter(x=>x!==id);else if(compare.length<3)compare.push(id);else{$('#quizStatus').textContent='Trois projets déjà sélectionnés.';el.textContent='Sélection complète · retire un projet';return}
 render();updateScores();break;
 case 'qBest':case 'preset':compare=el.dataset.best.split(',').map(Number);compareAxis=-1;diffMode=false;render();compareView();break;
 case 'spot':{
 let on=el.getAttribute('aria-pressed')!=='true';
 all('.curve').forEach((e,i)=>e.style.opacity=on&&i!==id?.08:1);all('.plotkeys button').forEach((n,i)=>n.setAttribute('aria-pressed',on&&i===id));break}
 case 'axisQ':compareAxis=id;all('button.axisRow').forEach((n,i)=>n.setAttribute('aria-pressed',i===id));$('.axisExplain').innerHTML=infoAxis(compare.map(i=>docs[i-1]),id);break;
 case 'diff':diffMode=!diffMode;$('.compareTable').outerHTML=dataTable(compare.map(i=>docs[i-1]));break;
 }
}
