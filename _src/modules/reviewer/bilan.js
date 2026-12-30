function rvReport(list){
 return ['Atlas HODACE · Reviewer 2 · '+version,'Jeu de relecture · manuscrits, résultats, rapports et décisions fictifs.',
 ...list.map(a=>{
 const d=rvFile(a.n);
 return ['','DC'+a.n+' · '+a.title,a.abstract,'Conclusion soumise — '+a.claim,
 ...d.letters.flatMap((picks,i)=>['','Version '+(i+1)+' · '+rvDecisions[rvGrade(picks)],
 ...a.reviews.flatMap((r,j)=>[rvNames[j]+' — '+r.comment,'Ma réponse — '+r.choices[picks[j]],rvLabels[picks[j]]+' · '+r.reason])]),
 'Conclusion proposée par la rédaction — '+a.revision,'https://ugadavid.github.io/phd/#reviewer2-DC'+a.n].join('\n')
 })].join('\n')
}
