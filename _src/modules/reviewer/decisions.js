const rvArticle=()=>rvArticles[rvN-1],rvLast=d=>d.letters.at(-1),rvComplete=d=>!d.picks.includes(-1);
function rvGrade(picks){
 const weak=picks.filter(k=>k===2).length;
 return weak>1?3:weak?2:picks.includes(1)?1:0
}
const rvLocked=d=>!!rvLast(d)&&!d.editing;
function rvNext(d){
 if(rvLocked(d))return 5;
 if(!d.started)return 0;
 return rvComplete(d)?4:d.picks.indexOf(-1)+1
}
function rvState(d){
 if(rvLocked(d))return rvDecisions[rvGrade(rvLast(d))]+' · v'+d.letters.length;
 if(!d.started)return 'À soumettre';
 return (d.editing?'Révision':'Réponses')+' · '+d.picks.filter(k=>k>=0).length+'/3'
}
const rvDone=()=>rvArticles.filter(a=>rvLast(rvFile(a.n))),rvWarning=()=>rvBad.size?'Stockage local indisponible ou illisible. Sauvegarde ou suppression non confirmée pour DC'+[...rvBad].join(', DC')+'. Copie tes décisions avant de partir.':'Réponses et décisions conservées dans ce navigateur uniquement. Aucun manuscrit ni message envoyé.';
