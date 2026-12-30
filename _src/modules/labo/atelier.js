// Laboratoire virtuel · ateliers originaux. Les séries chiffrées sont fictives.
// Titre, geste, durée indicative, entrée de la galaxie, décision et retour méthodologique.
const labCases=[
 ['La voix sans micro','Décrire sa parole intérieure',2,9,'Tu veux comparer les langues de la pensée. Que faut-il varier ?',
 ['Le contexte, en changeant aussi de personne à chaque fois','Le contexte, chez les mêmes personnes et dans des ordres différents','Seulement la durée de la consigne'],1,
 'Reprendre plusieurs situations chez chaque personne aide à séparer les habitudes individuelles du contexte. La langue des consignes peut elle-même amorcer une réponse. Une auto-observation reste un récit de l’expérience.'],
 ['Le train que tu as failli rater','Repérer une rupture de compréhension',2,5,'Pour isoler l’effet du débit sur la compréhension, que ferais-tu écouter ?',
 ['Des annonces équivalentes, à débits différents et dans un ordre équilibré','Une deuxième écoute de la même annonce, toujours plus lente','Des annonces rapides en italien et lentes en français'],0,
 'Une seconde écoute bénéficie de la première. Il faut répartir les versions entre participants et contrôler le vocabulaire. Le dévoilement écrit du labo donne un aperçu du découpage de la tâche. Ici, aucun signal cérébral ou pupillaire n’est mesuré.'],
 ['Les absents de la courbe','Comparer deux suivis longitudinaux',3,29,'Comment présenter le changement observé dans le groupe ?',
 ['Donner seulement la moyenne finale','Attribuer zéro à chaque personne absente','Montrer les trajectoires disponibles et documenter les absences'],2,
 'Une moyenne peut monter parce que la composition du groupe change. Même avec des données appariées, il faut rechercher les raisons des absences et prévoir une comparaison avant de conclure à un effet du cours.'],
 ['Une scène, deux langues','Réévaluer un même souvenir fictif',2,3,'Que changerais-tu pour étudier un effet de langue ?',
 ['Présenter toujours le français en premier','Alterner l’ordre et vérifier que les deux formulations évoquent la même scène','Écarter les réponses identiques'],1,
 'La deuxième version peut sembler moins intense simplement parce que la scène est connue. Il faut aussi tenir compte de la maîtrise de chaque langue. Ces deux jugements ponctuels ne mesurent ni la mémoire ni l’effet de l’âge.'],
 ['Le silence entre les sons','Régler un détecteur de pauses',3,27,'Avant de comparer deux enregistrements, comment valider ton détecteur ?',
 ['Vérifier ses limites sur des passages annotés à l’oreille, avec plusieurs seuils','Choisir le seuil qui donne le plus de pauses','Assimiler chaque silence à un blocage'],0,
 'Selon le seuil, une même interruption change de catégorie. Confronter les mesures au contexte et aux annotations humaines évite de confondre pauses et disfluences. Cette enveloppe synthétique ne permet aucun diagnostic.'],
 ['Les faux amis du café','Reconnaître des mots entre langues romanes',3,32,'Pour distinguer ressemblance et effet du contexte, quelle comparaison garder ?',
 ['Tous les mots faciles seuls et les difficiles en phrase','Les mêmes mots toujours vus deux fois dans le même ordre','Deux listes équilibrées, chaque mot étant testé avec et sans indice chez des personnes différentes'],2,
 'La distance de Levenshtein compte insertions, suppressions et substitutions entre deux graphies. Elle ignore le sens. Il faudrait aussi contrôler la fréquence, la familiarité, les sons et le sens de traduction. La fiche prévoit notamment des stimuli oraux.'],
 ['Deux voyelles, deux histoires','Distinguer des mots anglais',2,6,'Comment tester si un entraînement à prononcer aide aussi à comprendre ?',
 ['Ne noter que la qualité de la production','Comparer avant et après sur des phrases inédites, avec un groupe de comparaison','Reprendre exactement les trois mots appris'],1,
 'Réussir sur des mots entraînés peut refléter la mémorisation. Des voix et énoncés nouveaux permettent de chercher un transfert vers la compréhension. Le mode écrit du labo exerce le décodage phonétique.'],
 ['Dans le sillage de ta voix','Aligner deux contours mélodiques',3,21,'Comment séparer un effet de la voix modèle d’un effet de répétition ?',
 ['Comparer deux modèles avec le même temps de pratique, puis refaire le test à distance','Donner plus de temps au groupe qui utilise sa propre voix','Demander uniquement quelle voix plaît le plus'],0,
 'À entraînement égal, un test différé aide à distinguer imitation immédiate et acquis durable. Ici tu ajustes des courbes synthétiques. Le labo ne capte ni ne reproduit ta voix.'],
 ['L’IA a-t-elle été comprise ?','Annoter les tours d’un dialogue',3,24,'Deux personnes ne classent pas la même réplique de la même façon. Que faire ?',
 ['Garder l’étiquette la plus flatteuse pour l’agent','Effacer les passages ambigus','Préciser les critères, puis recoder indépendamment un échantillon commun'],2,
 'Un désaccord révèle parfois une catégorie trop vague. On mesure l’accord avant de trancher ensemble. Réutiliser une forme immédiatement après une correction ne démontre pas son acquisition durable.'],
 ['À qui appartient le silence ?','Mesurer les tours de parole',3,14,'Lequel de ces contrôles est indispensable avant de faire noter une conversation par une IA ?',
 ['Remplacer chaque chevauchement par une pause','Comparer les erreurs du modèle selon les tâches et les langues premières','Additionner tous les silences et les attribuer au premier locuteur'],1,
 'L’intervalle entre deux voix dépend des deux interlocuteurs. Une pause interne est un autre phénomène. Une note de niveau fondée sur ces seules durées serait injustifiée.'],
 ['Une consigne à plusieurs voix','Composer une aide visuelle',2,11,'Comment savoir si cette aide fonctionne en classe ?',
 ['La tester avec les adultes concernés, sur plusieurs tâches, et recueillir leurs stratégies','Compter uniquement les clics','Demander aux concepteurs de juger sa lisibilité'],0,
 'Une consigne peut être claire pour une personne et surcharger une autre. Le choix des aides se construit avec les apprenants. Cette maquette explore l’accès à une information, sans simuler la surdité ni traduire une langue des signes.'],
 ['Le tour de table invisible','Coder une décision de groupe',3,10,'Que faudrait-il ajouter pour interpréter le silence d’une personne ?',
 ['Déduire son anxiété de son nombre de tours','Ne compter que les interventions dans la langue majoritaire','Croiser les enregistrements, les invitations à parler et un retour juste après la séance'],2,
 'Un tour de table révèle des occasions de parler et des contributions. Les raisons d’un retrait demandent le point de vue des personnes. Le choix de la langue de codage change ce qu’on rend visible.'],
 ['La classe aux trois récits','Croiser trois sources de terrain',2,11,'Que faire si la règle affichée et les pratiques semblent diverger ?',
 ['Ne retenir que le règlement','Comparer plusieurs séances et demander aux acteurs comment ils comprennent la règle','Traiter une observation comme la politique de toute l’école'],1,
 'Un document prescrit, une observation décrit, un entretien donne accès à un point de vue. L’écart entre eux est une question de recherche. Ces trois traces ont été inventées pour l’atelier.'],
 ['Les yeux et le stylo','Synchroniser regard et prise de notes',3,30,'Au même instant, le regard quitte le carnet et le stylo continue. Comment l’expliquer ?',
 ['Synchroniser les trois traces et vérifier la scène avant d’inférer une stratégie','Conclure que la personne a cessé d’écouter','Supposer qu’elle écrit forcément ce qu’elle regarde'],0,
 'Le point indique une fixation simulée. La parole, le regard et le tracé du stylo peuvent être décalés. Leur synchronisation donne une chronologie, sans révéler à elle seule l’attention ou l’intention.'],
 ['Quand le corps prend la parole','Comparer des évolutions de groupe',3,34,'Le ressenti change plus que les mesures corporelles. Que peux-tu en conclure ?',
 ['La mesure physique invalide toujours le ressenti','La baisse du débit suffit à prouver un effet','Comparer séparément les changements des deux groupes pour chaque mesure'],2,
 'Ces indices décrivent des dimensions différentes. Comparer les changements évite de confondre un effet avec un écart présent au départ. Avec ces seules moyennes fictives, ni la variabilité ni un effet causal ne sont établis.']
];
const labKey='phd.hodace.lab.1',labVotes=['Je signe !','À creuser','Peu pour moi'];
let labBook=read(labKey),labId=0,labPage=0,labVoice=null,labTicker=0,labStoreOK=true;
if(!labBook||typeof labBook!=='object'||Array.isArray(labBook))labBook={};
const labNew=()=>({values:{},phase:0,answer:-1,vote:-1});
for(const [id,r] of Object.entries(labBook)){
 if(!docs[+id-1]||!r||!r.values||typeof r.values!=='object'||!Object.values(r.values).every(Number.isFinite)||![0,1,2].includes(r.phase)||![-1,0,1,2].includes(r.vote)||![-1,0,1,2].includes(r.answer))delete labBook[id]
}
const labRun=id=>labBook[id]||(labBook[id]=labNew());
const labDone=()=>docs.filter(d=>labBook[d.id]?.phase===2);
function labSave(){
 try{localStorage.setItem(labKey,JSON.stringify(labBook));labStoreOK=localStorage.getItem(labKey)===JSON.stringify(labBook)}catch{labStoreOK=false}
 if($('#lbAlert'))$('#lbAlert').textContent=labStoreOK?'':'Stockage local indisponible. Le carnet reste dans cet onglet seulement.'
}
function labStop(){
 clearInterval(labTicker);labTicker=0;
 if(labVoice){labVoice=null;window.speechSynthesis?.cancel()}
}
const labBtn=(a,t,id=0,c='outline',extra='')=>b('lab'+a,t,c,tagAttr(id)+' '+extra);
const labProof=id=>{const i=labCases[id-1][3],e=science[i];return b('proof',icon('book')+' DC'+id+' · p. '+e.refs[id][0]+' · '+esc(e.t),'outline',tagAttr(id)+' data-idx="'+i+'"')};
const labNum=n=>Number(n.toFixed(2)).toLocaleString('fr-FR');
function labLev(a,z){
 let row=Array.from({length:z.length+1},(_,j)=>j);
 for(const ch of a){
  const next=[row[0]+1];
  for(let j=1;j<=z.length;j++)next.push(Math.min(next[j-1]+1,row[j]+1,row[j-1]+(ch===z[j-1]?0:1)));
  row=next
 }
 return row[z.length]
}
const labAudio=['ship','seat','leave'];
function labSay(index){
 labStop();
 host.querySelectorAll('.lbAudioMsg').forEach(el=>el.textContent='');
 const status=host.querySelectorAll('.lbAudioMsg')[index],s=window.speechSynthesis;
 const voice=s?.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
 const fail=()=>{status.textContent='Voix anglaise locale indisponible. Utilise la transcription phonétique.';labVoice=null};
 if(!voice||!window.SpeechSynthesisUtterance){fail();return}
 const u=new SpeechSynthesisUtterance(labAudio[index]);labVoice=u;u.voice=voice;u.lang=voice.lang;u.rate=.88;
 u.onerror=()=>{if(labVoice===u)fail()};u.onend=()=>{if(labVoice===u){labVoice=null;status.textContent='Écoute terminée.'}};
 status.textContent='Lecture locale en anglais…';try{s.speak(u)}catch{fail()}
}
const labGaze=[
 ['Interprète','Accueil de la famille','—',49,24],
 ['Parent','« On se retrouve jeudi ? »','—',16,33],
 ['Carnet','« Oui, à dix heures. »','Jeu.',50,80],
 ['Soignant','« Dans la salle bleue. »','Jeu. 10 h',84,34],
 ['Carnet','« Vous avez le plan ? »','Jeu. 10 h • bleue',50,80],
 ['Parent','« Oui, merci. »','Jeu. 10 h • bleue',16,33]
];
function labGauge(i){
 const g=labGaze[i];
 return `<div class="lbRoom">${['Parent','Interprète','Soignant'].map((name,k)=>`<div class="lbFace" style="--coat:${['#bf603e','#126e68','#355f9c'][k]}"> <svg viewBox="0 0 90 84" aria-hidden="true"><path d="M5 84Q6 47 45 47T85 84" fill="var(--coat)"/><circle cx="45" cy="31" r="23" fill="${['#cb835f','#efbd93','#b66e56'][k]}"/><path d="M20 33Q14 2 44 3T69 33L53 17Q45 26 20 33" fill="#163956"/><path d="M34 33h3m14 0h3m-14 8q5 4 10 0" fill="none" stroke="#183451" stroke-width="2.7" stroke-linecap="round"/></svg>${name}</div>`).join('')}<div class="lbPad">${g[2]}</div><span class="lbEye" style="left:${g[3]}%;top:${g[4]}%"></span></div><p>${i} s · Regard vers <b>${g[0]}</b> · ${g[1]}</p>`
}
function labBars(rows,max){
 return '<div class="lbBars">'+rows.map(([t,x,y])=>`<div><span>${t}</span><div>${[x,y].map((n,i)=>n===undefined?'':n===null?'<small>Absent</small>':`<div class="lbMeasure"><i style="width:${n/max*81}%;background:${i?'#b35530':'#137770'}"></i>${labNum(n)}</div>`).join('')}</div></div>`).join('')+'</div>'
}
function labCurve(rate,offset){
 const points=(a,o)=>rep(101,i=>{let t=i/100,x=24+t*a*4.6,y=143-46*Math.sin(t*5)-35*Math.sin(13*t)-o;return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)});
 return `<svg class="lbChart" viewBox="0 0 620 264" aria-label="Courbes de hauteur simulées" role="img">${rep(6,i=>line('M24 '+(28+i*40)+'h572','#d4e4eb',1))}<path d="${points(100,0)}" stroke="#135883" stroke-width="7" fill="none"/><path d="${points(rate,offset)}" stroke="#cb5c29" stroke-dasharray="10 5" stroke-width="4" fill="none"/><text x="24" y="249">Début</text><text x="510" y="249">Temps →</text></svg>`
}
// Une seule fonction fournit le rendu, la condition de fin et la trace du carnet.
function labView(id,v){
 let html='',notes=[],ready=false,hint='',brief='';
 const has=k=>Number.isFinite(v[k]),seen=keys=>keys.every(has);
 const call=t=>'<p class="lbCall">'+t+'</p>';
 const row=(k,options)=>'<div class="lbRow">'+options.map((t,i)=>labBtn('Set',t,i,'lbChoice','data-key="'+k+'" aria-pressed="'+(v[k]===i)+'"')).join('')+'</div>';
 const range=(k,title,min,max,step,value,unit='')=>`<label class="lbRange"><span>${title}<b>${labNum(value)}${unit}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-lab="${k}"></label>`;
 const tap=(k,t,i=1)=>labBtn('Set',t,i,'outline','data-key="'+k+'"');
 const trial=(i,s)=>'<div class="lbTrial"><span>Essai '+(i+1)+' / 3</span>'+s+'</div>';
 const series=(rows,opts,answers,why)=>{
  html+=rows.map((t,i)=>trial(i,call(t)+row('q'+i,opts))).join('');
  ready=seen(['q0','q1','q2']);
  notes=rows.flatMap((_,i)=>has('q'+i)?['Essai '+(i+1)+' · '+opts[v['q'+i]]]:[]);
  if(answers&&ready)brief='Grille de lecture · '+answers.map(i=>opts[i]).join(' / ')+'. '+why;
  hint='Renseigne les trois essais.'
 };
 switch(id){
 case 1:{
  html='Imagine chaque scène quelques secondes. Formule mentalement ta réponse avant de choisir la langue qui t’est venue.';
  series(['Tu as oublié tes clés. Que te dis-tu en revenant sur tes pas ?','Un proche qui parle une autre langue va t’appeler. Prépare ta première phrase.','Tu dois calculer 17 + 26 de tête. Comment t’y prends-tu ?'],['Français','Autre langue','Plusieurs','Sans mots']);
  brief='Tu as signalé '+new Set(notes.map(t=>t.split(' · ')[1])).size+' mode(s) de réponse. Un entretien permettrait de préciser si tu entendais une voix, des fragments de mots ou autre chose.';break
 }
 case 2:{
  const pieces=['Il treno per Torino','previsto alle nove','partirà con venti minuti di ritardo','dal binario sette','anziché dal binario tre.'],i=v.part||0;
  html='Lis cette annonce italienne, fragment par fragment. Signale la première difficulté ou poursuis jusqu’au bout.'+call(pieces[i])+
   '<div class="lbRow">'+(!has('lost')?tap('lost','Je perds le fil ici',i):'')+(i<4?tap('part','Fragment suivant →',i+1):'')+'</div>';
  if(i===4)html+='<h3>De quel quai part le train ?</h3>'+row('quai',['3','7','9','Impossible à dire']);
  notes=[has('lost')?'Première difficulté · fragment '+(v.lost+1):'Aucune difficulté signalée',i+1+' fragments sur 5'];ready=i===4&&has('quai');hint='Termine l’annonce et choisis le quai.';
  if(ready){notes.push('Quai choisi · '+['3','7','9','Indéterminé'][v.quai]);brief=pieces.join(' ')+' Le train part du quai 7 au lieu du 3. Le dernier fragment corrige une attente. Une bonne réponse peut coexister avec une difficulté en cours de lecture.'}break
 }
 case 3:{
  const paired=v.kind===1;
  html='Quatre personnes suivent un cours. Voici le nombre de mots différents dans des échantillons de même longueur. Compare les moyennes avec puis sans les absents.'+row('kind',['Tous les relevés','Mêmes personnes'])+
  '<p><b>Bleu-vert</b> au départ · <b>Orange</b> trois mois après</p>'+labBars([['A',12,13],['B',18,17],...(paired?[]:[['C',6,null]]),['D',21,21]],24);
  notes=[paired?'Départ · 17 mots (3 personnes)':'Départ · 14,25 mots (4 personnes)','Fin · 17 mots (3 personnes)','Écart · '+(paired?'0':'+2,75')+' mots'];
  ready=!!v.saw1;hint='Affiche « Mêmes personnes ».';
  brief='À effectif constant, la moyenne reste à 17. A gagne un mot, B en perd un et D reste stable. Le changement de moyenne brute vient ici de l’absence de C.';break
 }
 case 4:{
  const scenes=['Tu entres dans la salle. Tout le monde se tait.','You walk into the room. Everyone falls silent.'];
  html='Lis la scène et imagine que les autres préparaient une surprise. Quelle tension reste-t-il dans chaque version ?';
  scenes.forEach((s,i)=>{if(!i||has('f'))html+=call(s)+range(i?'e':'f',i?'En anglais':'En français',0,10,1,v[i?'e':'f']??5,' / 10')+tap(i?'e':'f','Retenir cette valeur',v[i?'e':'f']??5)});
  ready=seen(['e','f']);hint='Indique ou confirme les deux intensités.';
  notes=['FR · '+(v.f??'—')+' / 10','EN · '+(v.e??'—')+' / 10'];if(ready)brief='Écart absolu de '+Math.abs(v.e-v.f)+' point(s) sur cette scène. La première lecture a pu préparer la seconde.';break
 }
 case 5:{
  const gaps=[90,220,410,160,320],threshold=v.ms??200;
  let t=0,art='',n=0,total=0;
  [270,340,380,210,310,290].forEach((len,i)=>{
   art+=rep(Math.round(len/11),j=>{const x=t+j*11,h=12+98*Math.sin(Math.PI*(j+1)*11/len)**2*(.55+.45*Math.sin(j*15+i)**2);return line('M'+x+' '+(145-h)+'v'+2*h,'#187a80',6)});
   t+=len;
   if(i<5){let g=gaps[i];if(g>=threshold){n++;total+=g;art+='<rect x="'+t+'" y="0" width="'+g+'" height="290" fill="#f3a27788"/>'}t+=g}
  });
  html='Déplace le seuil. Toute interruption au moins aussi longue devient une pause orange. Le signal est une illustration inventée.'+`<svg role="img" aria-label="Enveloppe de parole avec cinq interruptions" class="lbChart" viewBox="0 0 ${t} 300">${art}</svg>`+
   '<p>Intervalles en ms · '+gaps.join(' · ')+'</p>'+range('ms','Seuil minimal',50,450,10,threshold,' ms')+row('preset',['100 ms','250 ms','400 ms']);
  notes=['Seuil · '+threshold+' ms',n+' pause(s) retenue(s)','Durée cumulée · '+total+' ms'];ready=has('ms')&&threshold!==200;hint='Teste un autre seuil que 200 ms.';
  brief='À 200 ms, trois intervalles totalisent 950 ms. Avec ton seuil, on en garde '+n+'. Le changement vient de la règle de mesure, sur un signal identique.';break
 }
 case 6:{
  const words=[['notte','Di notte si vedono le stelle.',['nube','noche','nota'],1],['burro','Spalmo il burro sul pane.',['burro','pan','mantequilla'],2],['sale','Metto il sale nella zuppa.',['sal','salida','sala'],0]];
  html='Pour chaque mot italien, choisis son sens en espagnol. Tu peux demander la phrase avant de te décider.';
  let good=0;
  words.forEach(([w,context,options,key],i)=>{
   const used=!!v['hint'+i],k='q'+i;
   html+=trial(i,call(used?context:w)+(!used&&!has(k)?tap('hint'+i,'Voir en contexte'):'')+row(k,options));
   if(has(k)){good+=+(v[k]===key);notes.push(w+' → '+options[v[k]]+(used?' · avec phrase':' · isolé'))}
  });
  ready=notes.length===3;hint='Choisis une traduction pour les trois mots.';
  if(ready)brief=good+' sur 3. '+words.map(([w,,o,k])=>w+' → '+o[k]+' (distance '+labLev(w,o[k])+')').join(', ')+'. Le piège est burro. Les deux graphies sont identiques, mais en italien le mot désigne le beurre, en espagnol un âne.';break
 }
 case 7:{
  const pairs=[['sheep','ship'],['seat','sit'],['live (habiter)','leave']],ipa=['/ʃɪp/','/siːt/','/liːv/'];
  html='Écoute chaque mot avec une voix anglaise locale ou dévoile sa transcription phonétique. Sélectionne ce que tu reconnais. Aucun son ne démarre seul.';
  pairs.forEach((o,i)=>{
   html+=trial(i,'<div class="lbRow">'+labBtn('Say','Écouter',i)+(v['ipa'+i]?'<b>'+ipa[i]+'</b>':tap('ipa'+i,'Voir en phonétique'))+'</div><div class="lbAudioMsg" role="status"></div>'+row('q'+i,o));
   if(has('q'+i))notes.push('Mot '+(i+1)+' · '+o[v['q'+i]]+(v['ipa'+i]?' · transcription':''))
  });
  ready=notes.length===3;hint='Identifie les trois mots.';
  brief='Les cibles étaient ship, seat et leave. '+[1,0,1].filter((x,i)=>v['q'+i]===x).length+' sur 3 retrouvées. La transcription donne un indice supplémentaire. Garde cette différence de condition dans ton interprétation.';break
 }
 case 8:{
  const speed=v.rate??75,offset=v.pitch??24;
  html='Deux tracés fictifs représentent une même phrase. Superpose la copie orange au modèle bleu en réglant sa durée et sa hauteur. Les pointillés laissent voir le bleu quand les courbes coïncident.'+labCurve(speed,offset)+range('rate','Durée relative',70,125,5,speed,' %')+range('pitch','Décalage de hauteur',-36,36,3,offset,' Hz');
  notes=['Écart de durée · '+Math.abs(speed-100)+' %','Écart de hauteur · '+Math.abs(offset)+' Hz'];ready=seen(['rate','pitch']);hint='Manipule les deux curseurs.';
  brief=(speed===100&&!offset?'Les deux contours coïncident.':'L’alignement exact se trouve à 100 % et 0 Hz.')+' Un alignement de la mélodie ne dit rien à lui seul sur l’articulation des voyelles.';break
 }
 case 9:{
  html='Une personne apprend l’anglais avec un agent vocal. Annote la dernière réplique. « Reprise » exige que la forme corrigée soit effectivement réutilisée.';
  series(['A — I go yesterday.<br>IA — You went yesterday?<br>A — Yes, I went yesterday.','A — A ticket for two.<br>IA — Two tickets?<br>A — No, one ticket for two people.','IA — You mean “I saw”?<br>A — Anyway, what time is it?'],['Reprise','Clarification','Changement de sujet'],[0,1,2],'Dans le deuxième échange, la personne précise le nombre de billets sans reprendre la formulation proposée.');break
 }
 case 10:{
  const gap=v.gap??300,x=2100+gap;
  html='La première personne s’arrête à 2,1 s. Fais glisser le début de la réponse. Cherche le point où le silence devient un chevauchement.'+
   `<svg class="lbChart" viewBox="0 0 490 142" role="img" aria-label="Deux pistes de conversation, de zéro à quatre secondes"><rect x="45" y="24" width="210" height="32" rx="8" fill="#1d7780"/><rect x="${45+x/10}" y="66" width="130" height="32" rx="8" fill="#c36239"/><path stroke="#102e4c" stroke-dasharray="3 3" d="M255 10v100"/><text x="12" y="45">A</text><text x="12" y="88">B</text>${rep(5,i=>'<text x="'+(42+i*100)+'" y="128">'+i+' s</text>')}</svg>`+range('gap','Décalage de B',-600,600,50,gap,' ms');
  notes=['Début de B · '+labNum(x/1000)+' s',gap<0?'Chevauchement · '+(-gap)+' ms':gap?'Silence · '+gap+' ms':'Passage sans intervalle'];ready=has('gap')&&gap<=0;hint='Amène B à 0 ms ou avant.';
  brief='La différence entre le début de B et la fin de A est de '+gap+' ms. À zéro, le passage de parole est immédiat. En dessous de zéro, les deux voix sont présentes ensemble. Cela peut aussi être une marque d’écoute.';break
 }
 case 11:{
  const captions=v.captions===1,visual=v.visual===1,plain=v.plain===1;
  html='Une classe doit exécuter une consigne en anglais. Active les aides de ton choix sur cette maquette, puis sélectionne l’objet à déplacer.'+
   '<div class="lbRow">'+[['captions','Texte intégral'],['plain','Mots clés'],['visual','Schéma']].map(([k,t])=>labBtn('Set',t,+!v[k],'lbChoice','data-key="'+k+'" aria-pressed="'+!!v[k]+'"')).join('')+'</div>'+
   call((captions?'Move the blue circle to the left of the square.':plain?'blue · circle · left · square':'Move the … to the … of the …')+(visual?'<br><span style="color:#1761a9" aria-label="cercle bleu">●</span> ← □':''))+
   row('object',['Carré orange','Cercle bleu','Cercle orange']);
  const aids=[captions?'Texte':'',plain?'Mots clés':'',visual?'Schéma':''].filter(Boolean);
  notes=['Aides · '+(aids.join(', ')||'aucune')];if(has('object'))notes.push('Objet · '+['Carré orange','Cercle bleu','Cercle orange'][v.object]);
  ready=!!aids.length&&has('object');hint='Active une aide et sélectionne un objet.';
  brief='La cible était le cercle bleu. Le texte donne la consigne entière, les mots clés isolent les indices et le schéma fournit directement une partie de la réponse. Il faudrait vérifier aussi le geste de placement.';break
 }
 case 12:{
  const turns=[['Lina','EN','Tuesday?'],['Pau','ES','El martes trabajo.'],['Lina','EN','How about Friday?'],['Nora','FR','Vendredi, oui.'],['Pau','ES','El viernes sí.'],['Lina','EN','Friday it is.']];
  html='Une équipe internationale choisit un jour de réunion. Modifie la règle de transcription pour retrouver les personnes qui ont participé.'+row('kind',['Anglais uniquement','Toutes les langues'])+
   '<div class="lbTalk">'+turns.map(([who,lang,t])=>'<p class="'+(!v.kind&&lang!=='EN'?'lbOmit':'')+'"><b>'+who+' · '+lang+'</b> '+t+'</p>').join('')+'</div>';
  notes=['Tours retenus · '+(v.kind?6:3)+' sur 6','Voix distinctes · '+(v.kind?3:1)+' sur 3'];ready=!!v.saw1;hint='Essaie le relevé plurilingue.';
  brief='Seule Lina intervient en anglais. Pourtant, la décision change après l’objection de Pau en espagnol et Nora confirme en français. Compter les tours dans une seule langue efface leurs contributions.';break
 }
 case 13:{
  html='Trois traces fictives viennent de la même école. Classe-les selon ce qu’elles peuvent documenter.';
  series(['Règlement · « Les langues familiales ont leur place dans les travaux de groupe. »','Journal de classe · « À 9 h 12, deux élèves préparent la réponse en arabe, puis la présentent en catalan. »','Entretien · « Je préfère ne pas parler la langue de la maison quand la maîtresse écoute. »'],['Pratique observée','Règle écrite','Vécu rapporté'],[1,0,2],'Une pratique observée et un témoignage différent peuvent coexister, même dans une seule classe.');break
 }
 case 14:{
  const i=v.frame||0;
  html='Suis le cercle orange du regard simulé et la note manuscrite. À quel instant une nouvelle note apparaît-elle pendant que le regard se porte sur le soignant ?'+labGauge(i)+
   range('frame','Temps',0,5,1,i,' s')+'<div class="lbRow">'+labBtn('Play',labTicker?'Pause':'Lire la scène')+tap('answer','Marquer '+i+' s',i)+'</div>';
  notes=['Regard à '+i+' s · '+labGaze[i][0],'Note · '+labGaze[i][2],has('answer')?'Instant retenu · '+v.answer+' s':'Instant à repérer'];ready=has('answer');hint='Marque un instant sur la scène.';
  brief='À 3 s, « 10 h » apparaît tandis que le point rejoint le soignant. Les positions et les notes sont scénarisées. Aucun suivi de tes yeux ni accès à la caméra.';break
 }
 case 15:{
  const k=v.kind||0,table=[['Tension ressentie sur 10',7,4,6,5,10],['Débit en syllabes par seconde',3,4,3.2,3.7,5],['Réponses électrodermales par minute',8,7,9,8,12]];
  let [unit,a,b,c,d,max]=table[k];
  html='Compare les changements dans deux groupes fictifs. L’atelier travaille le corps et la voix. Le groupe témoin suit son cours habituel.'+row('kind',['Ressenti','Débit','Peau'])+'<h3>'+unit+'</h3><p>Bleu-vert au départ · Orange après deux semestres</p>'+labBars([['Atelier',a,b],['Témoin',c,d]],max);
  notes=[unit,'Variation atelier · '+labNum(b-a),'Variation témoin · '+labNum(d-c),'Différence des variations · '+labNum(b-a-d+c)];ready=!!v.saw1&&!!v.saw2;hint='Observe aussi le débit et la peau.';
  brief='La tension baisse de trois points contre un. Le débit gagne une syllabe par seconde contre un demi. Les deux groupes enregistrent une réponse électrodermale de moins par minute. Les trois évolutions ne se confondent pas.';break
 }
 }
 return {html,notes,ready,hint,brief}
}
// Illustration de la paillasse et des instruments.
function labWindow(){
 const mountains=$('#scene').cloneNode(true);
 mountains.removeAttribute('id');mountains.removeAttribute('class');mountains.setAttribute('viewBox','286 0 564 320');mountains.setAttribute('width','425');mountains.setAttribute('height','225');mountains.querySelector('defs').remove();mountains.querySelector('[filter]').remove();
 return `<svg class="lbArt" aria-hidden="true" viewBox="0 0 710 294">
 <defs>
 <clipPath id="lbPane"><rect x="163" y="-15" width="428" height="222" rx="8"/></clipPath>
 <linearGradient id="lbGlass" x2="1" y2="0"><stop stop-color="#e7f8ff"/><stop offset=".45" stop-color="#bee6eb"/><stop offset="1" stop-color="#85b9cd"/></linearGradient>
 </defs>
 <rect x="154" y="-20" width="446" height="238" fill="#7199b0" rx="9"/>
 <g clip-path="url(#lbPane)"><rect x="163" width="429" height="208" fill="#d0e7f6"/><g transform="translate(163 0)">${mountains.outerHTML}</g>
 <g transform="translate(201 20) scale(.5)">${trailPan.slice(trailPan.lastIndexOf('<svg')).replace('class="trBalloon"','class="lbBalloon" width="62" height="87"')}</g>
 <path d="M206 0l-47 132V0M240 0l-60 181h12L256 0" fill="#ffffff38"/></g>
 <path d="M298 0v210M576 0v215" fill="none" stroke="#f4f8fa" stroke-width="9"/>
 <path d="M160 205h435" stroke="#faf9f2" stroke-width="14"/>
 <path d="M97 216H740v57H28Z" fill="#eac398"/><path d="M28 273h694v21H28Z" fill="#be7852"/>
 <g transform="translate(77 118)">
 <ellipse cx="93" cy="127" rx="99" ry="9" fill="#a9634540"/>
 <path d="M82 89v24l-23 5h72l-21-5V89" fill="#406a84"/>
 <rect width="189" height="103" rx="8" fill="#173955"/>
 <rect x="7" y="7" width="175" height="87" rx="4" fill="#0c2b43"/>
 <g stroke="#36627b" stroke-width=".6">${rep(13,i=>'<path d="M'+(13+i*13)+' 9v82"/>')}${rep(6,i=>'<path d="M9 '+(17+i*13)+'h170"/>')}</g>
 <g stroke="#70d6cc" stroke-width="2.1" stroke-linecap="round">${rep(53,i=>{let h=2+Math.sin(i*.22)**4*(12+18*Math.sin(i*1.6)**2);return '<path d="M'+(16+i*3)+' '+(51-h)+'v'+2*h+'"/>'})}</g>
 <path class="lbScan" stroke="#ffb881" stroke-width="2" d="M18 10v80"/></g>
 <ellipse cx="393" cy="259" rx="111" ry="10" fill="#ad673c45"/>
 <g stroke="#163957" stroke-linejoin="round">
 <path d="M394 97C519 94 501 237 405 238" fill="none" stroke-width="27"/><path d="M394 97C519 94 501 237 405 238" fill="none" stroke="#2f6580" stroke-width="17"/>
 <path d="M372 185h58v54h-58Z" fill="#174662"/><path d="M328 237h123l25 19H308Z" fill="#1e5372" stroke-width="4"/>
 <rect x="315" y="171" width="125" height="12" rx="4" fill="#112d4d"/>
 <g transform="rotate(32 387 92)"><path d="M377 20h20v48h-20Z" fill="#245875"/><rect x="372" y="13" width="30" height="14" rx="3" fill="#122d42"/><rect x="366" y="43" width="42" height="76" rx="6" fill="#fcf1d8" stroke-width="3"/><path d="M394 45h11v71h-11Z" fill="#dfb37e" stroke="none"/>
 <path d="M360 111h54v14h-54Z" fill="#163853"/><path d="M364 125h13v22h-13ZM382 125h12v29h-12ZM401 125h11v19h-11Z" fill="#e69150" stroke-width="2"/></g>
 <circle cx="411" cy="106" r="20" fill="#15354f"/><circle cx="411" cy="106" r="14" fill="#f1ac6c"/><circle cx="411" cy="106" r="8" fill="#b45434"/>
 <path d="M323 166h56" stroke="#97e2e0" stroke-width="6"/><path d="M345 163h22" stroke="#dd6d45" stroke-width="4"/>
 </g>
 <g transform="translate(509 125)"><path d="M24 13v43L-2 109q-4 9 8 9h66q11 0 6-10L52 56V13Z" stroke="#245679" stroke-width="3" fill="url(#lbGlass)"/><path d="M21 71q15-6 34 0l20 40q1 4-5 4H7q-7 0-5-5Z" fill="#118b8a"/><rect x="19" y="7" width="39" height="9" rx="3" fill="#edf8fc" stroke="#38617c" stroke-width="3"/>
 <path d="M32 22v31l-22 49" stroke="white" opacity=".7" stroke-width="5" fill="none"/>
 ${rep(5,i=>'<circle class="lbPop" style="animation-delay:-'+i*.67+'s" cx="'+(23+i*7)+'" cy="106" r="'+(i%3+2)+'" fill="#c6ffeb"/>')}</g>
 <g transform="translate(593 182) rotate(-5)">${['#1e5273','#be5937','#126961'].map((c,i)=>'<g transform="translate('+(-i*7)+' '+i*22+')"><rect width="124" height="23" rx="6" fill="'+c+'"/><path d="M23 5h100v13H23q-6-5 0-13" fill="#fff1cd"/><path d="M34 10h79" stroke="#bc9879"/></g>').join('')}</g>
 <path d="M138 267l39-15 76 1 36 16Z" fill="#fff6de"/><path d="M167 265l68-17" stroke="#c9532a" stroke-width="5" stroke-linecap="round"/></svg>`
}
const labTitles=['La manip','L’analyse','Le débrief'];
function labHome(){
 const done=labDone().length;
 const hero=`<section class="lbHero"><div class="lbIntro"><div class="trKicker">Atlas HODACE · 15 expériences</div><h1>Le laboratoire virtuel</h1>
 <p>Un mot trompeur, un regard, un silence… Essaie une méthode de recherche, puis décide ce que tes observations permettent de dire.</p>
 <div class="lbRow">${labBtn('Random',icon('lab')+' Surprends-moi',0,'lbStrong')}${labBtn('Book',icon('book')+' Mon carnet · '+done+'/15')}</div></div>${labWindow()}</section>`;
 return hero+`<div class="lbHead"><h2>Choisis ta manip</h2><span>Simulations pédagogiques · Données fictives · Sans micro ni caméra</span></div>
 <div class="lbGrid">${docs.map(d=>{
  const id=d.id,[title,act,time]=labCases[id-1],run=labBook[id],done=run?.phase===2;
  const started=run&&(Object.keys(run.values).length||run.phase);
  return labBtn('Open',`<span class="lbGlyph">${d.art.replace('0 0 390 130','130 0 130 130')}</span><span class="lbCardText"><span class="lbMeta">DC${id} · ${d.city} · ≈ ${time} min</span><strong>${title}</strong><span>${act}</span><b>${done?'✓ '+(labVotes[run.vote]||'Revoir le débrief'):started?'Reprendre →':'Essayer →'}</b></span>`,id,'lbCard','style="'+colors(d)+'"')
 }).join('')}</div>`
}
function labReport(){
 return ['Atlas HODACE · Laboratoire virtuel · '+version,'Mon ressenti après les simulations pédagogiques. Données fictives, aucune estimation des chances d’admission.',...labDone().map(d=>{
  const run=labRun(d.id),[title,act,,,question,opts]=labCases[d.id-1],obs=labView(d.id,run.values);
  return ['','DC'+d.id+' · '+d.title,title+' · '+act,'Observations · '+obs.notes.join(' / '),question,'Mon choix · '+opts[run.answer],'Envie de poursuivre · '+(labVotes[run.vote]||'à préciser')].join('\n')
 })].join('\n')
}
function labBookPage(){
 const done=labDone();
 return `<div class="lbHead">${labBtn('Home','← Les 15 manips')}${done.length?labBtn('Copy',icon('book')+' Copier mon bilan',0,'lbStrong'):''}</div><div class="lbPage"><div class="trKicker">Laboratoire · ${done.length} / 15</div><h1>Mon carnet de laboratoire</h1>
 <p>Les manips terminées sont regroupées par envie de poursuivre. Tu peux reprendre les autres depuis le labo. Le bilan reste dans ce navigateur et inclut tes réponses si tu le copies.</p>
 ${dnaBtn('Home',icon('dna')+' Mon ADN scientifique')}<div id="lbCopy" role="status"></div>
 ${[0,1,2,-1].map(k=>{
  const list=done.filter(d=>labBook[d.id].vote===k);
  return list.length?'<h2>'+ (labVotes[k]||'À préciser')+'</h2>'+list.map(d=>labBtn('Open','<b>'+d.code+'</b><span>'+labCases[d.id-1][0]+' · '+labCases[d.id-1][1]+'</span>'+icon('east'),d.id,'lbEntry')).join(''):''
 }).join('')}
 ${!done.length?'<h2>Ta première page est encore blanche.</h2>'+labBtn('Random','Choisir une expérience',0,'lbStrong'):''}
 </div>`
}
function labPhase(id){
 const run=labRun(id),[title,act,,topic,q,opts,right,feedback]=labCases[id-1],obs=labView(id,run.values),d=docs[id-1];
 const log=`<aside class="lbNote"><div class="trKicker">Mes observations</div><h3>${act}</h3><div id="lbNotes" aria-live="polite">${obs.notes.length?obs.notes.map(t=>'<p>'+esc(t)+'</p>').join(''):'<p>Ta première observation apparaîtra ici.</p>'}</div>
 ${labPage===0?'<p class="lbHint">'+(obs.ready?'Tu as de quoi passer à l’analyse.':obs.hint)+'</p>'+labBtn('Page','Passer à l’analyse →',1,'lbStrong',obs.ready?'':'disabled'):'<p>'+esc(obs.brief)+'</p>'}
 </aside>`;
 let main='';
 if(labPage===0)main=(run.phase===2?'<p class="lbHint">Modifier la manip rouvrira l’analyse. Ton avis sera conservé.</p>':'')+'<div class="lbTest">'+obs.html+'</div>';
 if(labPage===1)main=`<div class="trKicker">À toi de décider</div><h2>${q}</h2><p>Choisis la piste qui te paraît la plus solide pour poursuivre la recherche.</p>
 ${opts.map((t,i)=>labBtn('Answer','<b>'+['A','B','C'][i]+'</b>'+esc(t),i,'lbAnswer','aria-pressed="'+(run.answer===i)+'"')).join('')}
 ${labBtn('Finish','Découvrir le débrief →',0,'lbStrong',run.answer<0?'disabled':'')}`;
 if(labPage===2)main=`<div class="trKicker">Le choix de méthode</div><h2>${run.answer===right?'Tu as identifié le point clé.':'Une autre piste à envisager'}</h2>
 <p>Tu as choisi « ${opts[run.answer]} ».</p>
 ${run.answer===right?'':'<p><b>Piste proposée</b> · '+opts[right]+'</p>'}
 <p>${feedback}</p>
 <div class="lbVerdict"><h3>Ça te plairait d’en faire une thèse ?</h3><div class="lbRow">${labVotes.map((t,i)=>labBtn('Vote',t,i,'lbChoice','aria-pressed="'+(run.vote===i)+'"')).join('')}</div><small role="status">${run.vote>=0?'Choix inscrit dans ton carnet.':'Ton avis est facultatif.'}</small></div>
 <h2>Et dans le vrai doctorat ?</h2><h3>${d.code} · ${esc(d.title)}</h3><p>${esc(d.method)}</p>
 <div class="lbRow">${fxLink(id)+iqBtn('From',icon('iqGlass')+' Enquêter',id)+labBtn('Detail','Ouvrir la fiche',id)+labProof(id)+b('openB','Bibliographie','outline',tagAttr(id))}</div>
 <div class="lbRow">${labBtn('Random','Une autre manip →',0,'lbStrong')+labBtn('Restart','Recommencer',id)}</div>`;
 return `<div class="lbHead">${labBtn('Home','← Les 15 manips')}${labBtn('Book',icon('book')+' Mon carnet · '+labDone().length+'/15')}</div>
 <div class="lbBench" style="${colors(d)}"><div class="lbTitle"><span class="lbGlyph">${d.art.replace('0 0 390 130','130 0 130 130')}</span><div><div class="trKicker">DC${id} · ${d.city} · Simulation pédagogique</div><h1>${title}</h1></div></div>
 <div class="lbSteps">${labTitles.map((t,i)=>labBtn('Page','<b>'+(i+1)+'</b>'+t,i,'',(i>run.phase&&!(i===1&&obs.ready)?'disabled ':'')+(labPage===i?'aria-current="step"':''))).join('')}</div>
 <div class="lbWork" data-phase="${labPage}"><article>${main}</article>${log}</div></div>
 <p class="lbCaveat">Exercice inventé à partir de la fiche DC${id}. Les exemples et les mesures sont fictifs. Les réponses et le carnet restent dans ton navigateur.</p>`
}
function labRender(){
 host.className='lbHost';
 host.innerHTML='<div class="lbShell"><div id="lbAlert" role="status">'+(labStoreOK?'':'Stockage local indisponible. Le carnet reste dans cet onglet seulement.')+'</div>'+(labId===-1?labBookPage():labId?labPhase(labId):labHome())+'</div>';
 if(labId===7)window.speechSynthesis?.getVoices()
}
function labRestore(id,phase){
 labId=id;
 labPage=id>0?Math.min(labRun(id).phase,phase??labRun(id).phase):0
}
function labRoute(){
 const m=location.hash.match(/^#labo(?:-(carnet|DC(?:[1-9]|1[0-5])))?$/i);
 if(!m)return false;
 labRestore(!m[1]?0:m[1].toLowerCase()==='carnet'?-1:+m[1].slice(2));
 setAtlas('lab');return true
}
function labGo(id,phase){
 rememberHere();labStop();labRestore(id,phase);setAtlas('lab');finishWalk();
 const h=host.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})
}
function labRefresh(key,rolling=false){
 const y=scrollY,el=document.activeElement,scope=$('.lbShell');
 const tmp=document.createElement('div');tmp.innerHTML=labPhase(labId);
 scope.querySelector('.lbHead [data-act="labBook"]').innerHTML=tmp.querySelector('.lbHead [data-act="labBook"]').innerHTML;
 if(rolling){
  scope.querySelector('.lbSteps').replaceWith(tmp.querySelector('.lbSteps'));
  const before=scope.querySelector('.lbTest'),after=tmp.querySelector('.lbTest');
  for(const name of ['.lbChart','.lbRoom','.lbRoom + p']){
   const a=before.querySelector(name),z=after.querySelector(name);if(a&&z)a.replaceWith(z)
  }
  for(const input of before.querySelectorAll('input')){
   const fresh=after.querySelector('[data-lab="'+input.dataset.lab+'"]');
   input.previousElementSibling.innerHTML=fresh.previousElementSibling.innerHTML;
   input.value=fresh.value
  }
  if(labId===14){
   const current=before.lastElementChild,fresh=after.lastElementChild;
   current.firstElementChild.textContent=fresh.firstElementChild.textContent;
   current.lastElementChild.textContent=fresh.lastElementChild.textContent;
   current.lastElementChild.dataset.id=fresh.lastElementChild.dataset.id
  }
  scope.querySelector('.lbNote').replaceWith(tmp.querySelector('.lbNote'));
  if(labId===5)before.querySelector('.lbRow').replaceWith(after.querySelector('.lbRow'))
 }else{
  scope.querySelector('.lbBench').replaceWith(tmp.querySelector('.lbBench'));
  const focus=key&&scope.querySelector(key);if(focus)focus.focus({preventScroll:true});
  if(el!==document.body)window.scrollTo(0,y)
 }
}
function labChange(k,x,focus,rolling=false){
 const r=labRun(labId),v=r.values;
 if(r.phase){r.phase=0;r.answer=-1}
 if(k==='kind')v['saw'+x]=1;
 if(k==='preset')v.ms=[100,250,400][x];
 if(k==='ms')delete v.preset;
 v[k]=x;labSave();labRefresh(focus,rolling)
}
host.addEventListener('input',e=>{
 const k=e.target.dataset.lab;if(!k||atlas!=='lab')return;
 labStop();labChange(k,+e.target.value,null,true)
});
host.addEventListener('change',e=>{
 const k=e.target.dataset.lab;if(k&&atlas==='lab')labRefresh('[data-lab="'+k+'"]')
});
function labPlay(){
 const v=labRun(14).values;
 if(labTicker){labStop();labRefresh('[data-act=labPlay]');return}
 if(v.frame===5)v.frame=0;
 labTicker=setInterval(()=>{
  if(atlas!=='lab'||labId!==14||labPage!==0||modal.open){labStop();return}
  const i=(v.frame||0)+1;
  if(i>=5)labStop();
  labChange('frame',i,null,true)
 },1000);
 labChange('frame',v.frame||0,null,true)
}
function labAction(a,el){
 const id=+el.dataset.id,k=el.dataset.key;
 if(a==='labHome')return labGo(0);
 if(a==='labBook')return labGo(-1);
 if(a==='labOpen')return labGo(id);
 if(a==='labRandom'){
  const all=docs.filter(d=>d.id!==labId),left=all.filter(d=>labBook[d.id]?.phase!==2),pool=left.length?left:all;
  return labGo(pool[Math.floor(Math.random()*pool.length)].id)
 }
 if(a==='labCopy'){
  const t=labReport(),msg=$('#lbCopy');
  (async()=>{try{await navigator.clipboard.writeText(t);msg.textContent='Bilan copié. Tu peux le coller dans notre conversation.'}
  catch{msg.innerHTML='<label>Copie le bilan avec Ctrl+C ou ⌘ C<textarea readonly></textarea></label>';const area=msg.querySelector('textarea');area.value=t;area.select()}})();return
 }
 const r=labRun(labId);
 if(a==='labSay')return labSay(id);
 if(a==='labPlay')return labPlay();
 labStop();
 if(a==='labSet')return labChange(k,id,'[data-key="'+k+'"][data-id="'+id+'"]');
 if(a==='labPage'){
  if(id===labPage)return;
  if(id===1&&labView(labId,r.values).ready){r.phase=Math.max(1,r.phase);labSave()}
  if(id<=r.phase)labGo(labId,id);return
 }
 if(a==='labAnswer'||a==='labVote'){
  if(a==='labAnswer')r.answer=id;else r.vote=id;
  labSave();labRefresh('[data-act="'+a+'"][data-id="'+id+'"]');return
 }
 if(a==='labFinish'&&r.answer>=0){r.phase=2;labSave();labGo(labId,2);return}
 if(a==='labDetail'){rememberHere();detail(id);finishWalk();return}
 if(a==='labRestart'&&confirm('Remplacer cet essai et son avis dans ton carnet ?')){
  labBook[labId]=labNew();labSave();labGo(labId,0)
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&atlas==='lab'){labStop();if(labId===14&&!labPage)labRefresh()}});
window.addEventListener('pagehide',labStop);
