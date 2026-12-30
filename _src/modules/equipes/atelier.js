// Identifiants stables dans les liens. Les questions sont des propositions éditoriales de l’Atlas.
const hcPeople=[
['Hélène Lœvenbruck','CNRS · LPNC · Grenoble','Quand on se parle dans une autre langue, comment distinguer une voix intérieure d’une traduction silencieuse ?'],
['Émilie Cousin','CNRS · LPNC · Grenoble','Comment repérer en IRM le moment précis où une phrase résonne dans la tête, sans demander à la personne de parler ?'],
['Monica Masperi','Université Grenoble Alpes · LIDILEM','Si deux personnes donnent la même réponse fausse, comment savoir à quel moment chacune a perdu le fil ?'],
['Marcela Perrone-Bertolotti','Université Grenoble Alpes · LPNC','Les signaux cérébraux peuvent-ils nous aider à localiser une rupture de compréhension avant que la personne en ait conscience ?'],
['Naouel Zoghlami','Cnam · FoAP · France','Comment fabriquer deux extraits aussi naturels l’un que l’autre en ne faisant varier qu’une difficulté d’écoute ?'],
['Gloria Gagliardi','Université de Bologne','Quel petit changement dans la vie quotidienne d’un participant mériterait d’être suivi pendant toute la durée du cours ?'],
['Andrei C. Miu','Université Babeș-Bolyai · Cluj-Napoca','Si une histoire paraît moins triste dans ma deuxième langue, comment savoir si je l’ai aussi bien comprise ?'],
['Antonio Romano','Université de Turin','Comment repérer un changement de rythme qui se maintient quand le locuteur retrouve sa première langue ?'],
['Marie-Christine Jamet','Ca’ Foscari · Venise','Quel mot paraît transparent à l’écrit entre deux langues romanes et devient méconnaissable à l’oral ?'],
['Andrea Torsello','Ca’ Foscari · Venise','Peut-on donner plus de poids à un seul changement de son quand il suffit à rendre un mot méconnaissable ?'],
['Joan C. Mora','Universitat de Barcelona','Si je prononce mieux un son anglais, est-ce que je le reconnais aussi plus vite dans une conversation à débit naturel ?'],
['Ingrid Mora-Plaza','Universitat Autònoma de Barcelona','Comment savoir si le bénéfice d’un entraînement se transfère à des mots qu’on n’a jamais travaillés ?'],
['Mireia Ortega Duran','Universitat de Barcelona','Si j’entends ma voix corrigée sans savoir que c’est la mienne, l’effet sur ma prononciation reste-t-il le même ?'],
['Adriano Ferraresi','Université de Bologne · Forlì','Comment annoter le moment où un apprenant commence à simplifier sa parole pour se faire comprendre par une machine ?'],
['Maja Miličević Petrović','Université de Bologne · Forlì','Comment comparer une correction explicite de l’agent et une simple reformulation de son interlocuteur humain ?'],
['Solange Rossato','Université Grenoble Alpes','Quand deux personnes se mettent à parler au même rythme, que peut-on encore attribuer à chacune dans l’évaluation ?'],
['Saskia Mugnier','Université Grenoble Alpes · LIDILEM','Si les apprenants sourds ou malentendants dessinaient eux-mêmes la première version de l’outil, par quoi commenceraient-ils ?'],
['Alice Henderson','Université Grenoble Alpes · LIDILEM','Comment vérifier qu’un retour sur la prononciation aide aussi à reconnaître une voix qu’on n’a jamais entendue ?'],
['Cristiana Papahagi','Université Babeș-Bolyai · Cluj-Napoca','À quel moment un groupe prend-il une décision sans s’apercevoir qu’une personne a renoncé à intervenir ?'],
['Cristiana Cervini','Université de Bologne','Comment observer ce que change le passage à une langue commune dans un groupe international déjà constitué ?'],
['Veronica Manole','Université Babeș-Bolyai · Cluj-Napoca','Quels indices permettent de distinguer un silence choisi d’une occasion de parole manquée ?'],
['Encarnación Carrasco Perea','Universitat de Barcelona','Comment suivre le trajet d’une expression familiale depuis la maison jusqu’à une véritable activité en classe ?'],
['Rubén García Montes','Universitat de Barcelona','Que faudrait-il observer dans une classe pour savoir qui a gagné la possibilité de prendre la parole ?'],
['Silvia Minardi','LEND · Italie','Quand une initiative plurilingue passe d’une école à une autre, que les enseignants tiennent-ils à adapter en premier ?'],
['Natacha Niemants','Université de Bologne · Forlì','Comment découper une scène où l’interprète traduit, observe le geste du médecin et rassure le patient en même temps ?'],
['Nicoletta Spinolo','Université de Bologne · Forlì','Que découvre-t-on en synchronisant les notes de l’interprète avec les moments où son regard quitte le papier ?'],
['Pietro Cipresso','Université de Turin','Comment distinguer, dans les mesures physiologiques, l’effort d’un exercice corporel et le trac de parler anglais ?'],
['Francesca Borghesi','The Way Now · Turin','Si le même extrait est difficile à deux endroits, comment relier les réactions du corps à chacun des passages ?'],
['Anamaria Carolina Bodea-Hațegan','Université Babeș-Bolyai · Cluj-Napoca','Comment adapter une séance de langue quand la fatigue varie beaucoup d’un jour à l’autre ?'],
['Dimitrios Kokkinakis','Université de Göteborg','Quelles traces de progrès peut-on repérer dans des productions orales très courtes et espacées dans le temps ?'],
['Monica Baciu','Université Grenoble Alpes · LPNC','Comment comparer les souvenirs évoqués dans deux langues quand l’âge d’acquisition varie entre les participants ?'],
['Isabelle Darcy','Université Grenoble Alpes · LIDILEM','Comment construire un test qui distingue entendre la différence entre deux sons et reconnaître le mot dans une phrase ?'],
['Nathalie Vallée','Université Grenoble Alpes · GIPSA-lab','Qu’est-ce qu’une mesure du mouvement des articulateurs révèle que l’on n’entend pas dans un enregistrement ?'],
['Claudio Zmarich','ISTC-CNR · Padoue','Quelles tâches de parole permettraient de comparer le bégaiement dans deux langues sans rendre une tâche plus stressante que l’autre ?'],
['Vincenzo Galatà','ISTC-CNR · Padoue','Comment aligner les hésitations entendues dans un enregistrement avec les mouvements de la langue ?'],
['Raiza Hanada','Alyx AI · Lille','Si le système hésite sur le son qu’il a reconnu, comment l’indiquer à l’apprenant avant de lui proposer une correction ?'],
['Elisa Pellegrino','Université de Zurich','Quel détail acoustique pourrait trahir une voix de synthèse même si l’apprenant y reconnaît sa propre voix ?'],
['Volker Dellwo','Université de Zurich','Jusqu’où peut-on modifier la prononciation tout en conservant ce qui rend une voix reconnaissable ?'],
['Jennifer Carmen Frey','Eurac Research · Bolzano','Comment rendre un corpus de conversations avec une IA réutilisable quand le modèle évolue entre deux collectes ?'],
['Bruno De Lièvre','Université de Mons','Quel premier prototype pourrait-on tester en classe avant d’intégrer toutes les aides visuelles ?'],
['Charly Gibelind','CESENS · Nouvelle-Aquitaine','Comment repérer le moment où plusieurs aides visuelles simultanées commencent à se gêner ?'],
['Sandra Garbarino','Université de Turin','Quelles pratiques de classe pourrait-on comparer entre la Catalogne et l’Italie malgré les différences de politique scolaire ?'],
['Alina Pelea','Université Babeș-Bolyai · Cluj-Napoca','Que gagne un interprète à reconnaître quelques mots d’une langue proche pendant une consultation simulée ?'],
['Francesca Abbiati','Dialogos · Forlì','Quelle situation de consultation faudrait-il absolument faire jouer aux étudiants avant leur première intervention ?'],
['Fulvia Fabbri','Dialogos · Forlì','À quel moment un interprète expérimenté choisirait-il de demander une pause pour garantir la précision du message ?']
];
const hcVariants={
 '1-8':'Comment faire raconter une expérience de parole intérieure sans suggérer à la personne la langue qu’elle aurait dû entendre ?',
 '4-31':'Comment séparer l’effet de la familiarité avec les sons d’une langue de celui de la charge émotionnelle des mots ?',
 '5-2':'Un apprenant peut-il réutiliser en italien un rythme travaillé en langue étrangère sans même en avoir conscience ?',
 '6-0':'Que pourrait montrer l’EEG quand je reconnais un mot espagnol avant de pouvoir expliquer pourquoi ?',
 '8-10':'L’imitation de sa propre voix modifiée résiste-t-elle mieux au passage du temps que celle d’une autre voix ?',
 '9-15':'Comment distinguer une pause de réflexion de l’attente provoquée par le temps de réponse de l’agent ?',
 '10-2':'Comment s’assurer qu’une évaluation automatique récompense aussi la capacité à faciliter la parole de l’autre ?',
 '10-13':'Une même mesure des tours de parole garde-t-elle son sens avec un partenaire humain et avec un agent vocal ?',
 '11-17':'Comment donner un retour visuel sur la prononciation que chaque apprenant puisse ajuster selon ses besoins ?',
 '12-6':'Comment interroger une personne juste après un échange sur ce qu’elle a ressenti sans lui imposer notre lecture de son silence ?',
 '15-2':'Comment aider les apprenants à retrouver en conversation libre l’aisance éprouvée pendant un exercice de théâtre ?',
 '15-31':'Quels changements de prosodie perdurent quand un apprenant passe d’un exercice corporel à une conversation spontanée ?'
};
// Direction, codirection et encadrement de séjour, dans l’ordre des fiches de l’appel.
const hcTeams=[[[0],[1],[8]],[[2],[3,4],[27]],[[5],[],[28,29]],[[6],[],[30,31]],[[7],[],[2,32,33,34]],[[8],[9],[0]],[[10],[11],[17,31,35]],[[12],[10],[31,36,37]],[[13],[14],[38,15]],[[2],[15],[13]],[[16],[17],[39,40]],[[18],[19,20,6],[19]],[[21,22],[23],[41]],[[24],[25],[43,44,42]],[[7],[26],[2,31]]];
const hcSign={0:'Lœvenbruck, H.',1:'Cousin, E.',2:'Masperi, M.',3:'Perrone-Bertolotti, M.',5:'Gagliardi, G.',7:'Romano, A.',8:'Jamet, M.-C.',10:'Mora, J. C.',11:'Mora-Plaza, I.',13:'Ferraresi, A.',14:'Miličević Petrović, M.',15:'Rossato, S.',19:'Cervini, C.',30:'Baciu, M.',31:'Darcy, I.',32:'Vallée, N.',33:'Zmarich, C.'};

const hcWeb=["https://lpnc.univ-grenoble-alpes.fr/fr/helene-loevenbruck","https://lpnc.univ-grenoble-alpes.fr/fr/recherche-0/plateformes-recherche/cellule-neuro-imagerie-fonctionnelle","https://lidilem.univ-grenoble-alpes.fr/monica-masperi","https://lpnc.univ-grenoble-alpes.fr/fr/marcela-perrone-bertolotti","https://foap.cnam.fr/laboratoire/membres/naouel-zoghlami--1400994.kjsp?RH=1304502835059&versiontexte=true","https://www.unibo.it/sitoweb/gloria.gagliardi/en","https://psychology.psiedu.ubbcluj.ro/en/research/laboratoare-si-grupuri-de-cercetare/108-laboratorul-de-neurostiinte-cognitive","https://www.lfsag.unito.it/antonio_romano/index_en.html","https://www.unive.it/data/persone/5592821/pubblicazionitutte","https://www.unive.it/data/people/5590629","https://sira.ub.edu/static/fitxes/FilologiaComunicacio.html?id=mora.ub.edu&lang=en","https://portalrecerca.uab.cat/en/persons/ingrid-mora-plaza/","https://sira.ub.edu/static/fitxes/FilologiaComunicacio.html?id=m.ortega.ub.edu&lang=es","https://www.unibo.it/sitoweb/adriano.ferraresi","https://www.unibo.it/sitoweb/maja.milicevic2/en","","https://lidilem.univ-grenoble-alpes.fr/saskia-mugnier","https://lidilem.univ-grenoble-alpes.fr/alice-henderson","","https://www.unibo.it/sitoweb/cristiana.cervini/en","https://lett.ubbcluj.ro/departamente/departamentul-de-limbi-si-literaturi-romanice/veronica-manole/","https://sira.ub.edu/fitxes/Educacio.html?id=encarnicarrasco.ub.edu&lang=es","https://www.ub.edu/rimda/node/2182","https://www.italia.lend.it/index.php/associazione/segreteria-nazionale.html","https://www.unibo.it/sitoweb/natacha.niemants/en","https://www.unibo.it/sitoweb/nicoletta.spinolo/en","https://unifind.unito.it/resource/person/395314?language=en-US","","https://doctorat.ubbcluj.ro/ro/bodea-hategan-anamaria-carolina/","https://www.gu.se/en/about/find-staff/dimitrioskokkinakis","https://lpnc.univ-grenoble-alpes.fr/fr/monica-baciu","https://lidilem.univ-grenoble-alpes.fr/formation/doctorat-au-lidilem/liste-directeurs-theses-lidilem","https://g-ulsid.univ-grenoble-alpes.fr/","https://istc.cnr.it/en/people/claudio-zmarich","https://www.istc.cnr.it/en/people/vincenzo-galata","","https://cl.uzh.ch/de/about-us/people/team/phonetics/epelle.html","https://www.cl.uzh.ch/de/about-us/people/team/phonetics/vdellw.html","https://www.eurac.edu/en/people/jennifer-carmen-frey","https://web.umons.ac.be/spin/equipe/bruno-de-lievre/","","https://unifind.unito.it/individual?uri=http%3A%2F%2Firises.unito.it%2Fresource%2Fperson%2F90012","https://masteric.lett.ubbcluj.ro/en/contact-en/","",""];

const hcStays={
 '1-8':'À Venise, étudier la voix intérieure quand on lit ou écoute une langue voisine.',
 '2-27':'À Turin, recueillir des données auprès de personnes qui apprennent l’italien en immersion.',
 '3-28':'À Cluj-Napoca, se former aux modèles psycholinguistiques qui combinent plusieurs niveaux d’analyse.',
 '3-29':'À Göteborg, étudier les indices de réserve cognitive grâce au traitement automatique des langues.',
 '4-30':'À Grenoble, rapprocher les comportements observés des données d’imagerie cérébrale.',
 '5-2':'À Grenoble, se former à la phonétique et à l’acquisition des langues secondes.',
 '5-33':'À Padoue, suivre le mouvement des articulateurs par articulographie électromagnétique.',
 '6-0':'À Grenoble, se former à l’EEG pour observer la reconnaissance des mots à l’oral.',
 '7-17':'À Grenoble, mettre au point les exercices de prononciation et les tests avant la collecte à Barcelone.',
 '7-35':'À Lille, concevoir un retour sur la prononciation avec l’IA et recueillir l’avis des utilisateurs.',
 '8-31':'À Grenoble, construire et essayer des tests de perception de la parole.',
 '8-36':'À Zurich, créer puis évaluer des modèles de voix personnalisés pour travailler la prononciation.',
 '9-38':'À Bolzano, préparer la description, le dépôt et la réutilisation du corpus.',
 '9-15':'À Grenoble, concevoir le corpus et recueillir les conversations avec l’équipe de DC10.',
 '10-13':'À Bologne, enregistrer des conversations en anglais de personnes de langue première italienne.',
 '11-39':'À Mons, s’appuyer sur l’ingénierie pédagogique pour concevoir un outil d’apprentissage numérique.',
 '11-40':'Au CESENS, observer les cours et recueillir les expériences des professionnels et des apprenants.',
 '12-19':'À l’Université de Bologne, recueillir des données et se former avec les équipes de recherche.',
 '13-41':'À Turin, explorer la place des langues des élèves dans la prise de parole en classe.',
 '14-43':'À Forlì, interroger des interprètes et des médiateurs et leur proposer des consultations simulées.',
 '14-42':'À Cluj-Napoca, rencontrer des professionnels de l’interprétation et de la santé.',
 '15-2':'À Grenoble, recueillir des données auprès d’étudiants qui ont appris l’anglais avec la méthode THEMPPO.'
};
for(const [d,a,b] of [[4,30,31],[5,2,32],[5,33,34],[7,17,31],[8,36,37],[14,43,44],[15,2,31]])hcStays[d+'-'+b]=hcStays[d+'-'+a];
const hcRoles=['Direction','Codirection','Accueil en séjour'];
const hcMembers=d=>[...new Set(hcTeams[d-1].flat())];
const hcJobs=(d,i)=>hcTeams[d-1].flatMap((a,k)=>a.includes(i)?[k]:[]);
const hcRole=(d,i)=>hcJobs(d,i).map(j=>hcRoles[j]).join(' · ');
const hcProjects=i=>docs.filter(d=>hcMembers(d.id).includes(i));
const hcInitials=i=>hcPeople[i][0].split(' ').filter((x,j,a)=>!j||j===a.length-1).map(w=>w[0]).join('');
const hcThemes=d=>science.filter(s=>s.k<2&&s.refs[d]);
const hcAsk=(d,i)=>hcVariants[d+'-'+i]||hcPeople[i][2];
const hcGo=(d,i,label,cls='outline',extra='')=>b('hcVisit',label,cls,tagAttr(d)+' data-person="'+i+'" '+extra);
const hcTitle=d=>'DC'+d+' · '+nickname[d-1];
let hcDC=7,hcID=10,hcQuery='',hcFilter=-1,hcStill=false;
function hcRoute(){
 const m=location.hash.match(/^#constellation(?:-DC(\d{1,2})(?:-(\d{1,2}))?)?$/);
 if(!m)return false;
 hcDC=docs[+m[1]-1]?+m[1]:7;
 hcID=hcMembers(hcDC).includes(+m[2]-1)?+m[2]-1:hcMembers(hcDC)[0];
 setAtlas('people');return true
}
const hcHash=()=>`#constellation-DC${hcDC}-${hcID+1}`;
const hcLayout={
 3:[[50,14],[19,58],[81,58]],
 4:[[19,13],[81,13],[19,61],[81,61]],
 5:[[50,12],[17,34],[83,34],[29,68],[71,68]]
};
function hcChart(d){
 const ids=hcMembers(d),pos=hcLayout[ids.length];
 const points=ids.map((i,k)=>{
  const [x,y]=pos[k],jobs=hcJobs(d,i),name=esc(hcPeople[i][0]);
  return hcGo(d,i,`<span>${hcInitials(i)}</span><strong>${name}</strong>`,'hcNode hcR'+jobs[0],`aria-label="${name} · ${hcRole(d,i)}" aria-pressed="${i===hcID}" style="left:${x}%;top:${y}%"`)
 }).join('');
 const links=ids.map((i,k)=>hcJobs(d,i).map(j=>`<line class="hcR${j}" x1="50" y1="44" x2="${pos[k][0]+(j===2&&hcJobs(d,i).length===2?3:0)}" y2="${pos[k][1]}" stroke="var(--star)" vector-effect="non-scaling-stroke" stroke-width="${i===hcID?2.7:1.55}" stroke-dasharray="${['none','9 5','2 5'][j]}" stroke-linecap="round"/>`).join('')).join('');
 const stars=Array.from({length:110},(_,i)=>`<circle cx="${(i*487+17)%997}" cy="${i*i*113%419}" r="${i%4*.55+.6}" opacity="${.28+i%6*.12}"/>`).join('');
 const balloon=trailPan.slice(trailPan.lastIndexOf('<svg')).replace('trBalloon','hcBalloon');
 return `<div class="hcNight${hcStill?' hcStill':''}" role="group" aria-label="Équipe de DC${d}. Choisis un nom.">
 <svg class="hcSky" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="#fffae2" aria-hidden="true">${stars}
 <path d="M22 184L98 114L167 127L241 55M758 118L827 59L886 103L981 73M720 347L796 367L858 321L988 383" fill="none" stroke="#abd3e6" stroke-opacity=".3" stroke-width="1.5"/>
 ${[[22,184],[98,114],[167,127],[241,55],[758,118],[827,59],[886,103],[981,73],[720,347],[796,367],[858,321],[988,383]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -8Q0 0 7 0Q0 0 0 8Q0 0 -7 0Q0 0 0 -8"/>`).join('')}</svg>
 <div class="hcPeaks" aria-hidden="true">${trailPan.slice(0,trailPan.indexOf('</svg>')+6).replace(/<defs>[\s\S]*?<circle [^>]+\/>/,'').replace('trLand','hcLand')}</div>
 ${balloon}
 <svg class="hcSky" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${links}</svg>
 ${b('detail',`<strong>DC${d}</strong><span>${docs[d-1].city}</span>`,'hcSun',tagAttr(d)+' aria-label="Ouvrir la fiche DC'+d+'"')}${points}
 ${b('hcPause',hcStill?'▶':'Ⅱ','hcPause','aria-label="'+(hcStill?'Relancer':'Arrêter')+' la montgolfière"')}
 </div><div class="hcKey">${hcRoles.map((s,j)=>`<span class="hcR${j}">${s}</span>`).join('')}</div>`
}
function hcPortrait(d,i){
 const [name,org]=hcPeople[i],web=hcWeb[i],others=hcProjects(i).filter(x=>x.id!==d);
 const pins=others.map(x=>hcGo(x.id,i,`<span>${hcTitle(x.id)}<small>${hcRole(x.id,i)} · Projet à ${x.city}</small></span> →`,'hcNext')).join('');
 const refs=books.filter(r=>hcSign[i]&&r.a.includes(hcSign[i]));
 return `<aside class="hcBio" aria-live="polite" aria-labelledby="hcName"><div class="trKicker">${hcRole(d,i)} · DC${d}</div>
 <h2 tabindex="-1" id="hcName">${esc(name)}</h2><p>${esc(org)}</p>
 ${web?`<a href="${esc(web)}" target="_blank" rel="noopener noreferrer">Page institutionnelle ↗</a>`:''}
 <p class="hcMission"><b>${hcStays[d+'-'+i]?'Pendant le séjour':'Question du projet'}</b> ${esc(hcStays[d+'-'+i]||docs[d-1].question)}</p>
 <div class="hcAsk"><strong>Pour briser la glace</strong><p>${esc(hcAsk(d,i))}</p></div>
 ${pins?`<h3>Retrouve ${esc(name.split(' ')[0])} ailleurs</h3>${pins}`:''}
 ${refs.length?`<details><summary>${refs.length} référence${refs.length>1?'s':''} à vérifier</summary><p>La signature « ${esc(hcSign[i])} » correspond au nom et aux initiales. Une homonymie reste possible.</p>${refs.map(r=>b('bxItem',`<span>${esc(shortB(r))} · ${esc(r.t||'Notice')}</span> →`,'hcNext','data-val="'+esc(r.id)+'"')).join('')}</details>`:''}
 <div class="hcRow">${b('openB',icon('book')+' Lectures de DC'+d,'outline',tagAttr(d))}${pdf(docs[d-1],1,'PDF local · p. 1')}</div></aside>`
}
function hcList(){
 const terms=norm(hcQuery).split(' ');
 const people=hcPeople.map(([name,org],i)=>{
  const ds=hcProjects(i).filter(({id,city,title})=>{
   const hay=norm([name,org,hcRole(id,i),title,city,hcTitle(id),hcAsk(id,i),hcStays[id+'-'+i],...hcThemes(id).flatMap(s=>[s.t,s.en])].join(' '));
   return (hcFilter<0||hcJobs(id,i).includes(hcFilter))&&terms.every(t=>/^dc\d+$/.test(t)?t==='dc'+id:hay.includes(t))
  });
  return {i,name,org,ds}
 }).filter(p=>p.ds.length).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
 $('#hcCount').textContent=people.length+' / '+hcPeople.length;
 $('#hcNames').innerHTML=people.map(({i,name,org,ds})=>hcGo(ds[0].id,i,`<span class="hcMono">${hcInitials(i)}</span><span>${esc(name)}<small>${esc(org)}</small><em>${ds.map(x=>x.code).join(' · ')}</em></span>`,'hcPerson')).join('')||'<p>Aucune rencontre. Essaie un thème plus large ou efface les filtres.</p>'
}
function hcRender(){
 const d=docs[hcDC-1],topics=hcThemes(hcDC);
 const rel=docs.filter(x=>x!==d).map(x=>({x,shared:topics.filter(t=>t.refs[x.id])})).filter(a=>a.shared.length).sort((a,b)=>b.shared.length-a.shared.length);
 const connected=hcMembers(hcDC).flatMap(i=>hcProjects(i).filter(x=>x!==d).map(x=>hcGo(x.id,i,`<span>${esc(hcPeople[i][0])}<small>${hcRole(hcDC,i)} → ${hcRole(x.id,i)}</small></span><b>DC${x.id} →</b>`,'hcNext')));
 host.innerHTML=`<div class="hcWrap">
 <div class="hcTop"><div><div class="trKicker">Explorer · 15 doctorats · ${hcPeople.length} personnes</div>
 <h1 tabindex="-1">La constellation humaine</h1></div>
 <div class="hcRow">${b('hcDirectory',icon('search')+' Annuaire','outline')}${b('hcRandom',icon('magic')+' Rencontre surprise','solid')}</div></div>
 <section class="hcPanel" id="hcPanel">
 <div class="hcBar"><select aria-label="Choisir un doctorat" id="hcSelect">${options(docs.map(x=>[x.id,hcTitle(x.id)+' · '+x.city]),hcDC)}</select>
 ${b('detail','Fiche de '+d.code+' →','',tagAttr(hcDC))}</div>
 <div class="hcPair"><div class="hcPlot">${hcChart(hcDC)}</div>${hcPortrait(hcDC,hcID)}</div>
 </section>
 <div class="hcPairs"><section><div class="trKicker">Dans l’équipe</div><h2>Qui relie les projets ?</h2>
 ${connected.join('')||'<p>Les membres de cette équipe apparaissent uniquement dans cette fiche. Explore les thèmes en commun pour changer d’horizon.</p>'}
 <details><summary>Où se déroulent les séjours ?</summary><p>${esc(d.visit)}</p>${b('map',icon('map')+' Carte des séjours','outline',tagAttr(hcDC))}</details>
 </section><section><div class="trKicker">Affinités scientifiques</div><h2>À qui en parler aussi ?</h2>
 <p>Les thèmes et méthodes en commun suggèrent des rencontres, sans présumer d’une collaboration.</p>
 ${rel.slice(0,3).map(({x,shared})=>hcGo(x.id,hcMembers(x.id)[0],`<span>${esc(hcPeople[hcMembers(x.id)[0]][0])} · ${x.code}<small>${shared.map(t=>esc(t.t)).join(' · ')}</small></span>→`,'hcNext')).join('')}
 <div class="hcRow">${topics.map(t=>b('hcTopic',esc(t.t),'hcChip',tagAttr(science.indexOf(t))+' title="Explorer dans la galaxie"')).join('')}</div></section></div>
 <section id="hcDirectory"><div class="trKicker">Annuaire des équipes</div><h2>Fais connaissance <span id="hcCount" role="status"></span></h2>
 <div class="hcSearch"><input type="search" aria-label="Chercher dans les équipes" id="hcQuery" placeholder="Nom, établissement, DC, thème…" value="${esc(hcQuery)}"><select id="hcFilter" aria-label="Filtrer par rôle">${options([[-1,'Tous les rôles'],...hcRoles.map((s,k)=>[k,s])],hcFilter)}</select>${b('hcClear','Effacer','outline')}</div>
 <div id="hcNames"></div></section>
 <details class="hcInfo"><summary>Comment lire la constellation ? · Sources et limites</summary>
 <p>Chaque étoile correspond à une personne nommée dans l’une des 15 fiches de <a href="${esc(call)}" target="_blank" rel="noopener noreferrer">l’appel HODACE ↗</a> (rubriques d’encadrement et de séjour, p. 1 et suivantes). Les équipes et séjours sont ceux annoncés dans l’appel. Les futurs doctorants ne figurent pas dans cet annuaire.</p>
 <p>Les pages institutionnelles ouvrent un profil, une équipe ou un projet quand une page a pu être identifiée. Les variantes Andrei Miu et Andrei C. Miu à Babeș-Bolyai sont regroupées. La double fonction de Cristiana Cervini apparaît sur sa fiche. Les questions sont imaginées par l’Atlas. Les rapprochements thématiques comptent les notions et méthodes communes dans la galaxie. Les signatures abrégées sont des pistes à vérifier.</p></details></div>`;
 hcList()
}
function hcPick(d,i,origin){
 rememberHere();hcDC=d;hcID=i;
 if(origin==='home'||atlas!=='people'){setAtlas('people');host.querySelector('h1').focus({preventScroll:true})}
 else{
  hcRender();
  const node=origin==='node',target=node?$('.hcNode[aria-pressed=true]'):origin==='select'?$('#hcSelect'):$('#hcName');
  target.focus({preventScroll:true});
  if(node&&matchMedia('(max-width:850px)').matches)$('#hcName').scrollIntoView({block:'center'});
  else if(!node)$('#hcPanel').scrollIntoView({block:'start'})
 }
 finishWalk()
}
function hcAction(a,el){
 const id=+el.dataset.id;
 if(a==='hcHome')return hcPick(7,10,'home');
 if(a==='hcTeam')return hcPick(id,hcMembers(id)[0],'home');
 if(a==='hcVisit')return hcPick(id,+el.dataset.person,el.classList.contains('hcNode')?'node':'card');
 if(a==='hcRandom'){
  const i=(hcID+1+Math.floor(Math.random()*(hcPeople.length-1)))%hcPeople.length;
  return hcPick(hcProjects(i)[0].id,i,'random')
 }
 if(a==='hcTopic'){rememberHere();setAtlas('sky',0,id);finishWalk();return}
 if(a==='hcPause'){
  hcStill=!hcStill;$('.hcNight').classList.toggle('hcStill',hcStill);
  el.textContent=hcStill?'▶':'Ⅱ';el.setAttribute('aria-label',(hcStill?'Relancer':'Arrêter')+' la montgolfière');return
 }
 if(a==='hcClear'){hcQuery=$('#hcQuery').value='';hcFilter=-1;$('#hcFilter').value='-1';hcList()}
 if(a==='hcDirectory'||a==='hcClear'){$('#hcQuery').focus({preventScroll:true});$('#hcDirectory').scrollIntoView()}
}
host.addEventListener('input',e=>{if(e.target.id==='hcQuery'){hcQuery=e.target.value;hcList()}});
host.addEventListener('change',e=>{
 if(e.target.id==='hcFilter'){hcFilter=+e.target.value;hcList()}
 if(e.target.id==='hcSelect'){const d=+e.target.value;hcPick(d,hcMembers(d)[0],'select')}
});
