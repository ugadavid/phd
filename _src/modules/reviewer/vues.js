const rvBtn=(k,t,i=0,c='outline',extra='')=>b('rv'+k,t,c,tagAttr(i)+' '+extra);
const rvTag=n=>'DC'+n+' · '+esc(docs[n-1].city),rvLink=n=>rvBtn('From',icon('rvIcon')+' Reviewer 2',n);
const rvDesk=()=>rvBtn('Page',icon('west')+' Le manuscrit',0),rvCopy=t=>rvBtn('Copy',icon('note')+' '+t);
function rvSql(){
 return `<details class="rvSql"><summary>Le carnet SQL du Pr. Miaou</summary>
 <p>Un manuscrit, aucune plainte. Pourtant, j’ai déjà reçu une plainte. La preuve…</p>
 <pre>SELECT COUNT(<b>*</b>) AS plaintes
FROM manuscrits AS m
LEFT JOIN plaintes AS p
  ON p.article = m.id
WHERE m.id = ${rvN};</pre>
 <p aria-live="polite">Résultat · 1 plainte. Je transmets au tribunal.</p>
 ${rvBtn('Sql','Essayer COUNT(p.id)')}</details>`
}
function rvFigure(seal,quip){
 return `<aside class="vtDeck rvFigure"><div>${rvScene(seal)}${rvBtn('Motion',rvQuiet?'Animer':'Pause',0,'rvMotion','aria-pressed="'+rvQuiet+'"')}</div>
 <div class="rvQuip"><b>Pr. Miaou</b> « ${quip} »</div>${rvSql()}</aside>`
}
function rvPaper(a,full=true){
 return `<article class="vtCard rvPaper">
 <div class="rvTop"><b>La Revue des langues</b><span>${rvTag(a.n)} · Fiction</span></div>
 <h2>${a.title}</h2><p>${a.abstract}</p>
 <div class="rvClaim"><small>Conclusion soumise</small><p>« ${a.claim} »</p></div>
 ${full?rvButtons(rvFile(a.n)):''}</article>`
}
function rvButtons(d){
 return `<div class="vtRow">${!d.started?rvBtn('Submit','Soumettre à la revue '+icon('east'),0,'solid'):
 rvBtn('Page',rvLocked(d)?'Relire la décision':d.editing?'Reprendre ma révision':'Reprendre ma réponse',rvNext(d),'solid')+
 (d.editing?rvBtn('Page','Décision précédente',5):'')}
 ${b('detail','Fiche DC'+rvN,'outline',tagAttr(rvN))}</div>`
}
function rvHome(a,d){
 return `<div class="rvSelect"><label for="rvDoc">Choisis ton article</label><select id="rvDoc">${rvArticles.map(x=>`<option value="${x.n}" ${x.n===rvN?'selected':''}>DC${x.n} · ${x.title}</option>`).join('')}</select><strong>${rvState(d)}</strong></div>
 <div class="rvSplit">${rvFigure(rvLocked(d)?['ACCEPTÉ','À PRÉCISER','À REVOIR','REFUSÉ'][rvGrade(rvLast(d))]:'',rvQuips[a.n-1])}${rvPaper(a)}</div>
 <section class="vtCard rvHow"><div class="trKicker">Jeu de relecture · trois rapports</div>
 <h2>Jusqu’où défendre ta conclusion ?</h2><p>Tu es l’auteur de ce manuscrit fictif. Lis les trois avis, réponds à chacun et relis ta lettre avant la décision. Tu peux contester une demande, corriger une affirmation ou proposer un autre essai. Après le verdict, une nouvelle version est possible.</p>
 <p>Les données, avis et décisions sont inventés pour le jeu. Seul le thème vient de la fiche du doctorat. La soumission se joue entièrement dans cet onglet.</p></section>`
}
function rvNav(d){
 return `<nav class="rvNav" aria-label="Étapes de la relecture">${rvSteps.slice(0,6).map((t,j)=>rvBtn('Page',(j>=1&&j<=3&&d.picks[j-1]>=0?'✓ ':'')+t,j,'outline',j===rvStep?'aria-current="step"':(j===4&&!rvComplete(d)||j===5&&!rvLast(d)?'disabled':''))).join('')}</nav>`
}
function rvReview(a,d,j){
 const r=a.reviews[j],locked=rvLocked(d),v=d.picks[j],order=[[1,0,2],[2,1,0],[0,2,1],[2,0,1],[0,1,2],[1,2,0]][(a.n*5+j*7+Math.floor(a.n/3))%6];
 return `<div class="rvSplit rvRead">
 <div>${rvPaper(a,false)}${j===1?rvFigure('OBJECTION','J’ai sorti le stylo rouge. Le correcteur orthographique a demandé sa mutation.'):''}</div>
 <section class="vtCard rvLetter"><div class="trKicker">Rapport ${j+1} sur 3 · ${rvTag(a.n)}</div>
 <h2>${rvNames[j]}</h2><blockquote>« ${r.comment} »</blockquote>
 ${d.editing?`<details><summary>Relire mon échange précédent</summary><p>${r.choices[rvLast(d)[j]]}</p><p>${r.reason}</p></details>`:''}
 <h3>${locked?'Ta réponse envoyée':'Quelle réponse signes-tu ?'}</h3>
 ${locked?`<p>${r.choices[v]}</p>`:order.map((k,i)=>rvBtn('Answer',`<b>${'ABC'[i]}</b><span>${r.choices[k]}</span>`,k,'rvOption','aria-pressed="'+(v===k)+'"')).join('')}
 <div class="vtRow">${rvBtn('Page',j===0?'Revoir le texte':'Précédent',j)}
 ${rvBtn('Page',j===2?(rvComplete(d)?'Relire la lettre':'Avis restant'):j===0?'Affronter le Pr. Miaou':'Rapport suivant',j===2&& !rvComplete(d)?rvNext(d):j+2,'solid',v<0?'disabled':'')}</div></section></div>`
}
function rvLetter(a,d){
 const locked=rvLocked(d);
 return `<section class="vtCard rvLetter rvSolo"><div class="trKicker">Lettre à la rédaction · version ${d.letters.length+(locked?0:1)}</div><h2>${a.title}</h2>
 <p>Chère rédaction, merci pour ces trois avis. Voici nos réponses point par point.</p>
 ${a.reviews.map((r,j)=>`<div class="rvEntry"><div class="rvTop"><b>${rvNames[j]}</b>${!locked?rvBtn('Page','Modifier',j+1):''}</div><p>« ${r.comment} »</p><p class="rvMy">${r.choices[d.picks[j]]}</p></div>`).join('')}
 <div class="vtRow">${rvBtn('Page','Revoir le dernier avis',3)}
 ${locked?rvBtn('Page','Relire la décision',5,'solid'):rvBtn('Send','Envoyer ma réponse fictive '+icon('east'),0,'solid')}</div></section>`
}
function rvResult(a,d){
 const picks=rvLast(d),grade=rvGrade(picks);
 return `<div class="rvSplit"><section class="vtCard rvDecision"><div class="trKicker">Décision fictive · DC${a.n} · version ${d.letters.length}</div><h2>${rvDecisions[grade]}</h2>
 <p><b>${a.title}</b></p><p>${rvGrades[grade]}</p>
 <div class="vtRow">${d.editing?rvBtn('Page','Reprendre ma révision',rvNext(d),'solid'):grade?rvBtn('Revise','Réviser mes réponses',0,'solid'):rvBtn('Random','Un autre article',0,'solid')}
 ${rvCopy('Copier mon bilan')}</div>
 <details><summary>Comprendre la décision</summary><p>Dans cette simulation, trois réponses convaincantes donnent l’acceptation. Des précisions manquantes appellent une révision mineure. Une objection maintenue entraîne une révision majeure, deux ou trois un refus. Ces règles sont propres au jeu.</p></details>
 </section>${rvFigure(['ACCEPTÉ','À PRÉCISER','À REVOIR','REFUSÉ'][grade],[
 'J’avais écrit REJECT en majuscules. La rédaction vient de me retirer les droits en écriture.',
 'Une petite précision et je range le stylo. Enfin, le premier.',
 'Votre conclusion a tenté de s’évader du tableau de résultats. Je l’ai rattrapée dans le résumé.',
 'J’ai tapé ROLLBACK. La rédaction vous autorise à recommencer. Moi aussi, apparemment.'
 ][grade])}</div>
 <section class="vtCard rvHow"><div class="trKicker">Proposition de la rédaction</div><h2>Ce que les données permettent de dire</h2>
 <p><del>${a.claim}</del></p><p class="rvNew">${a.revision}</p>
 ${a.reviews.map((r,j)=>`<div class="rvEntry"><div class="rvTop"><h3>${rvNames[j]}</h3><span class="rvFlag rvFlag${picks[j]}">${rvLabels[picks[j]]}</span></div>
 <p>« ${r.comment} »</p><p class="rvMy">${r.choices[picks[j]]}</p><p>${r.reason}</p>
 ${d.letters.length>1?`<details><summary>Versions antérieures</summary>${d.letters.slice(0,-1).map((v,i)=>`<p><b>V${i+1} · ${rvLabels[v[j]]}</b> · ${r.choices[v[j]]}</p>`).join('')}</details>`:''}
 ${picks[j]&&!d.editing?rvBtn('Revise','Retravailler ce point',j+1):''}</div>`).join('')}
 <div class="vtRow">${rvDesk()+rvBtn('Book','Mes articles')+rvBtn('Reset','Recommencer cet article',a.n,'rvReset')}</div></section>`
}
function rvBook(){
 const count=rvDone().length;
 return `<section class="vtCard"><div class="rvTop"><h2>Mes articles · ${count}/15 avec décision</h2>
 ${rvBtn('Copy','Copier toutes les décisions',0,'solid',count?'':'disabled')}</div><p>La copie comprend toutes les versions envoyées dans le jeu. Les brouillons restent dans ton navigateur.</p>
 ${rvArticles.map(a=>{
 const d=rvFile(a.n);
 return `<div class="rvEntry rvTop"><div><strong>DC${a.n} · ${a.title}</strong><p>${rvState(d)}</p></div>
 <div class="vtRow">${rvBtn('Pick',d.started?rvLocked(d)?'Bilan':'Reprendre':'Lire',a.n)}
 ${rvLast(d)&&!rvLocked(d)?rvBtn('Last','Décision',a.n):''}${d.started||rvBad.has(a.n)?rvBtn('Reset','Effacer',a.n,'rvReset'):''}</div></div>`
 }).join('')}</section>`
}
function rvRender(){
 const a=rvArticle(),d=rvFile();
 host.className='rvHost';
 host.innerHTML=`<div class="vtWrap rvWrap ${rvQuiet?'rvQuiet':''}"><div class="vtHead"><div>
 <div class="trKicker">S’orienter · 15 manuscrits fictifs</div><h1 id="rvTitle" tabindex="-1">Reviewer 2</h1></div>
 <div class="vtRow">${rvStep===6?rvDesk():rvBtn('Book',icon('book')+' Mes articles · '+rvDone().length+'/15')}
 ${rvBtn('Random',icon('magic')+' Surprends-moi !',0,'solid')}</div></div>
 ${rvStep>0&&rvStep<6?rvNav(d):''}
 <div id="rvWork">${rvStep===6?rvBook():rvStep===5?rvResult(a,d):rvStep===4?rvLetter(a,d):rvStep===0?rvHome(a,d):rvReview(a,d,rvStep-1)}</div>
 <p id="rvLocal" role="status">${rvWarning()}</p>
 <div id="rvCopyBox" hidden><span id="rvMessage" role="status"></span><textarea rows="7" hidden readonly aria-label="Bilan à copier" id="rvText"></textarea>${rvBtn('Dismiss','Fermer',0,'outline')}</div></div>`
}
