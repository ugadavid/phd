// Ma vie de doctorant · les clés suivent les villes de rattachement de la carte.
const mvCatSays=[
 'J’ai compté les bulles du téléphérique. Il y en a une qui s’est détachée et qui vole en tissu orange.',
 'Je dors en catalan et je réclame mes croquettes en espagnol. Mon étude sur le bilinguisme avance.',
 'Le musée du cinéma cherche un figurant. Je sais déjà faire le mort quand on m’appelle.',
 'J’ai suivi un séminaire sur la mémoire. Tu m’as déjà donné à manger ? Réfléchis bien.',
 'Ton IA sait tenir une conversation. Moi, avec un seul mot, je fais ouvrir une porte. Et la refermer. Et la rouvrir.',
 'Tu m’avais promis une fenêtre sur la rue. La rue est pleine d’eau.',
 'Je passe du roumain au hongrois sans effort. Dans les deux cas, je fixe la gamelle.'
];
const mvUrls=[["https://international.univ-grenoble-alpes.fr/votre-sejour-a-l-uga/budget/cout-de-la-vie/","https://www.reso-m.fr/804-audio-description-des-lignes-m-reso.htm","https://au-clair-de-lune.fr/","https://www.museedegrenoble.fr/1894-la-collection.htm"],["https://www.upf.edu/documents/d/incoming/factsheet-upf_2026_er-1#page=4","https://www.tmb.cat/en/barcelona/journey-planner","https://teresacarles.com/","https://www.cccb.org/en/visit"],["https://www.polito.it/en/education/international-students/practical-information/cost-of-living","https://www.gtt.to.it/cms/accessibile","https://www.mezzalunatorino.it/","https://www.museocinema.it/it/mole-antonelliana"],["https://www.unibo.it/en/study/life-at-university-and-in-the-city/living-in-the-city/living-costs-in-bologna","https://www.tper.it/accessibilita","https://www.cinquesapori.it/","https://cinetecadibologna.it/luogo/cinema-modernissimo/"],["https://www.unibo.it/it/campus-forli/servizi-di-campus/costo-della-vita-a-forli2019","https://www.startromagna.it/fermate-accessibili-forli-cesena/","https://www.lagranadilla.it/","https://san.comune.forli.fc.it/i-luoghi/san-domenico/"],["https://www.unive.it/pag/12525/?L=0&MP=12525-12518","https://www.comune.venezia.it/it/content/venezia-accessibile-itinerari-senza-barriere","https://www.lateciavegana.com/menu","https://correr.visitmuve.it/fr/informations-pratiques/"],["https://cci.ubbcluj.ro/admission-international-students/practical-information/","https://www.ctpcj.ro/index.php/en/timetables/disabled-persons","https://samsara.ro/en/restaurant-cluj-napoca/","https://clujtourism.ro/en/portfolio/cluj-napoca-art-museum/","https://econ.ubbcluj.ro/international/info-financial.php"]];
const mvFaq='https://www.hodace-msca-dn.eu/call-applications/faq-applicants';
const mvData=[
 {uni:'Université Grenoble Alpes',lang:'Français',src:'UGA',
 rent:'≈ 350 €',kind:'Chambre en colocation. Un studio est donné entre 400 et 600 €. Les charges peuvent s’ajouter.',food:'200 à 300 € par mois',values:[350,250],
 way:'M réso',access:'Écoute la description de la ligne, puis vérifie la distance entre le dernier arrêt et la porte du labo. Le trajet retour peut emprunter un autre quai.',
 veg:'Au Clair de Lune',meal:'Une option végétalienne le midi, sur une carte qui change chaque semaine. Regarde aussi les jours d’ouverture.',
 art:'Musée de Grenoble',out:'Choisis une œuvre dans les collections. Décris-la de mémoire en sortant, puis recommence dans une autre langue.',
 am:'Le tram arrive. Tu le laisses filer pour chronométrer le chemin entre le quai et le bureau. C’est souvent le petit bout qui manque sur la carte.',
 pm:'À table, on te demande ce que tu cherches. Tu as exactement le temps d’expliquer ta thèse avant l’arrivée du plat.',
 eve:'Le tram traverse la ville. Tu descends un arrêt plus tôt, avec un défi pour ta prochaine visite au musée.',
 night:'Sur ton plan, le studio le plus proche du campus et la chambre du centre ont chacun un petit cœur. Tu ajoutes les charges avant de trancher.',
 phrase:'Le loyer comprend-il le chauffage ?',fr:'À préciser sur le bail, avec l’eau et l’électricité.'},
 {uni:'Universitat de Barcelona',lang:'Catalan et espagnol',src:'UPF · guide 2026–2027, p. 4',
 rent:'350 à 500 €',kind:'Chambre en colocation. Repère étudiant de Pompeu Fabra, à confronter aux annonces près de ta faculté.',food:'≈ 300 € par mois',values:[425,300],
 way:'TMB',access:'Dans le calculateur TMB, filtre les stations accessibles. Vérifie les ascenseurs le jour même et garde une solution en bus.',
 veg:'Teresa Carles',meal:'Cuisine végétarienne, carrer de Jovellanos, 2. Repère le plat du jour avant de quitter le campus.',
 art:'CCCB',out:'Le Centre de culture contemporaine de Barcelone publie ses expositions et ses horaires. Choisis une visite à raconter demain au labo.',
 am:'Dans le métro, tu repères les syllabes qui ressortent dans les annonces en catalan. Arrivé dehors, tu les répètes. Première expérience de la journée, sur toi-même.',
 pm:'Une collègue te laisse commander en catalan. Tout se passe bien. Puis arrive la question que tu n’avais pas répétée.',
 eve:'Tu fermes ton ordinateur. En route pour le Raval, une affiche te donne une idée de sortie avec les autres doctorants.',
 night:'Deux annonces, le même loyer. Dans la première, il faut changer deux fois de ligne. Dans la seconde, la chambre donne sur un bar. Tu prépares tes questions.',
 phrase:'Les despeses estan incloses en el lloguer?',fr:'Les charges sont-elles comprises dans le loyer ?',code:'ca'},
 {uni:'Università di Torino',lang:'Italien',src:'Politecnico di Torino',
 rent:'400 à 600 €',kind:'Chambre individuelle. Le Politecnico estime les charges à 70–100 € par mois selon la consommation.',food:'200 à 300 € par mois',values:[500,250],
 way:'GTT',access:'Compare bus, métro et tram sur le portail accessible de GTT. Vérifie le véhicule, le quai et les conditions du retour.',
 veg:'Mezzaluna',meal:'Une table végétale dans le Quadrilatero Romano. Vérifie le service du jour avant de proposer un déjeuner.',
 art:'Musée national du cinéma',out:'À la Mole Antonelliana, choisis un film pour une expérience toute simple. Que reste-t-il du dialogue si tu coupes le son ?',
 am:'Sous les arcades, tu écoutes les pas qui accélèrent quand le tram approche. Tu viens de trouver le rythme de ton premier exemple de la journée.',
 pm:'Le groupe veut réserver pour ce soir. Tu tentes de résumer en italien la différence entre parler vite et parler avec aisance.',
 eve:'Une silhouette dépasse des toits. Un collègue cinéphile te propose de visiter le musée sous la flèche de la Mole.',
 night:'En relisant une annonce, tu repères deux lignes de frais. Tu demandes quelles dépenses sont déjà comprises dans le loyer.',
 phrase:'Il riscaldamento è incluso nell’affitto?',fr:'Le chauffage est-il compris dans le loyer ?',code:'it'},
 {uni:'Università di Bologna',lang:'Italien',src:'Unibo · Bologne',
 rent:'≈ 400 €',kind:'Chambre individuelle en appartement partagé, hors charges. Une place en chambre partagée est estimée à 300 €.',food:'≈ 60 € par semaine de courses',values:[400,260],
 way:'TPER',access:'Consulte les services accessibles de TPER. Si tu as besoin d’une rampe, vérifie la ligne et les deux arrêts du trajet.',
 veg:'Cinque Sapori',meal:'Des plats végétariens et végétaliens côtoient le poisson. Cherche les propositions végétales du jour.',
 art:'Cinema Modernissimo',out:'Regarde la programmation de la Cineteca. Pour une séance en version originale, vérifie la langue des sous-titres.',
 am:'Tu as rendez-vous avec un groupe qui apprend une nouvelle langue. En chemin, tu te demandes quel mot italien tu as toi-même retenu hier.',
 pm:'Tu retrouves un collègue devant le menu. Trois mots nouveaux. Tu paries sur celui dont tu te souviendras demain.',
 eve:'Sous les portiques, tu croises une affiche de cinéma. Une soirée en version originale serait-elle aussi une séance d’apprentissage ?',
 night:'Une annonce dit « doppia ». Tu relis la ligne et comprends pourquoi le prix semblait si doux. Tu comptais avoir ta propre chambre.',
 phrase:'È una camera singola o un posto in doppia?',fr:'Est-ce une chambre individuelle ou une place en chambre double ?',code:'it'},
 {uni:'Università di Bologna · Campus de Forlì',lang:'Italien',src:'Unibo · Forlì',
 rent:'250 à 300 €',kind:'Chambre individuelle, charges comprises dans cet exemple du campus. Demande si le contrat fixe un plafond.',food:'≈ 50 € par semaine de courses',values:[275,217],
 way:'Start Romagna',access:'Consulte la liste des arrêts accessibles de Forlì–Cesena. Repère les deux sens de circulation et vérifie que le bus possède la rampe nécessaire.',
 veg:'La Granadilla',meal:'Pour le déjeuner, vise la bonne adresse parmi les différentes villes du site, via Giorgio Regnoli, 33 à Forlì.',
 art:'San Domenico',out:'Découvre le complexe de San Domenico avant de choisir une exposition. Vérifie les horaires de visite du jour.',
 am:'Sur ton téléphone, tu répètes la demande d’itinéraire que tu as préparée. À l’arrêt, le chauffeur te répond en quatre mots. Ton dialogue en prévoyait vingt.',
 pm:'À la pause, tu essaies de traduire le nom du plat. Deux collègues proposent trois versions. Le carnet de terrain ressort aussitôt.',
 eve:'Tu longes les murs de San Domenico. Un mot italien appris le matin revient dans la conversation. Cette fois, tu le comprends sans traduire.',
 night:'Tu hésites entre deux chambres. L’une inclut les charges, l’autre propose un bail plus souple. Tu ressors les dates de tes séjours de recherche.',
 phrase:'Posso affittare la stanza per pochi mesi?',fr:'Puis-je louer la chambre pour quelques mois ?',code:'it'},
 {uni:'Università Ca’ Foscari Venezia',lang:'Italien',src:'Ca’ Foscari',
 rent:'≈ 550 €',kind:'Chambre individuelle dans le centre historique, hors charges. Sur la terre ferme, le repère passe à 400 €.',food:'50 à 80 € par semaine',values:[550,282],
 way:'Venezia accessibile',access:'Compte les ponts entre la porte et l’embarcadère. Utilise les parcours sans barrières de la ville pour vérifier le dernier tronçon à pied.',
 veg:'La Tecia Vegana',meal:'Cuisine végétalienne. Consulte la carte et vérifie le trajet retour avant de réserver une table.',
 art:'Musée Correr',out:'Place Saint-Marc, prépare ta visite du musée en français. Une fois sur place, amuse-toi à deviner les mots italiens des cartels.',
 am:'Le chemin le plus court traverse plusieurs ponts. Tu dessines une seconde route en vaporetto, puis tu compares le nombre de marches.',
 pm:'Un ami hispanophone te montre la carte. Vous reconnaissez les mêmes mots italiens, mais vous ne commandez pas du tout la même chose.',
 eve:'Sur la place, tu photographies mentalement trois noms. Lesquels comprendrait une personne qui n’a jamais étudié l’italien ?',
 night:'Tu hésites entre les îles et la terre ferme. Une économie sur le loyer vaut combien de minutes de transport chaque matin ?',
 phrase:'Quanti ponti ci sono per arrivare alla fermata?',fr:'Combien de ponts faut-il franchir pour rejoindre l’arrêt ?',code:'it'},
 {uni:'Universitatea Babeș-Bolyai',lang:'Roumain et hongrois',src:'UBB · guide pratique',
 rent:'200 à 350 €',kind:'Deux-pièces entier hors charges. Cette estimation non datée de l’UBB est à vérifier sur annonces récentes. Compare des logements équivalents.',food:'≈ 15 lei le menu sur le campus (FSEGA)',values:[275,null],
 way:'CTP Cluj',access:'Pour les bus, trams et trolleybus, vérifie la ligne auprès de CTP. Son service spécialisé est soumis à conditions, à confirmer avant de compter dessus.',
 veg:'Samsara',meal:'Cuisine végétarienne et végétalienne dans une cour de Cluj. Consulte le menu de cette adresse sur le site.',
 art:'Musée d’art de Cluj-Napoca',out:'Prépare une visite du palais Bánffy. Essaie de raconter une scène peinte en changeant de langue à mi-parcours.',
 am:'Dans le trolleybus, deux passagers changent de langue au milieu d’une phrase. Tu aimerais savoir ce qui a déclenché le changement.',
 pm:'Tu retrouves l’équipe dans une cour au calme. Chacun cherche dans sa langue le souvenir associé à la première bouchée.',
 eve:'En passant devant le palais, tu reconnais une expression entendue à midi. Tu la notes pour la réutiliser demain.',
 night:'Le loyer est annoncé en euros et les factures arrivent en lei. Tu demandes un exemple de facture d’hiver avant de refaire ton calcul.',
 phrase:'Cât costă întreținerea iarna?',fr:'À combien s’élèvent les charges en hiver ?',code:'ro'}
];


const mvOrder=[1,4,0,3,6,2,5],mvSlug=['grenoble','barcelone','turin','bologne','forli','venise','cluj'];
const mvHours=['08 h 15','12 h 30','18 h 00','22 h 00'],mvWhen=['Matin','Midi','Soir','Nuit'],mvModes=['Ma journée','Comparer','Mon budget'],mvPages=['jour','duo','budget'];
const mvNames=['Revenu net','Loyer','Alimentation','Charges en plus','Transports','Autres dépenses'];
const mvTopics=['Logement','Sans voiture','Pause végétarienne','Sortie culturelle'];
const mvIcons=['mvHouse','mvTram','mvLeaf','mvArt'];
Object.assign(paths,{mvHouse:'M3 11 12 3 21 11M5 10v11h14V10M10 21v-7h4v7',mvTram:'M6 3H18Q20 3 20 6V16Q20 18 18 18H6Q4 18 4 16V6Q4 3 6 3ZM4 11H20M12 3V11M8 14v1M16 14v1M8 18L5 22M16 18L19 22',mvLeaf:'M5 18C-2 2 15 8 21 2C21 18 16 22 5 18ZM3 22 15 10',mvArt:'M2 9 12 3 22 9ZM3 21H21M6 12V18M12 12V18M18 12V18',mvWallet:'M20 8V5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h15V8H4M21 12h-6v4h6Z'});
let mvCity=1,mvOther=4,mvHour=0,mvMode=0;
const mvBtn=(a,t,i=0,c='outline',extra='')=>b('mv'+a,t,c,tagAttr(i)+' '+extra);
const mvLink=(url,name)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`;
const mvHash=()=>`#vie-${mvSlug[mvCity]}-${mvPages[mvMode]}-${mvSlug[mvOther]}-${mvHour}`;
function mvRoute(){
 const m=location.hash.match(/^#vie(?:-([a-z]+)(?:-(jour|duo|budget)-([a-z]+)-([0-3]))?)?$/);
 if(!m)return false;
 mvCity=mvSlug.includes(m[1])?mvSlug.indexOf(m[1]):1;
 mvOther=mvSlug.includes(m[3])&&m[3]!==m[1]?mvSlug.indexOf(m[3]):mvCity===1?4:1;
 if(mvOther===mvCity)mvOther=4;
 mvMode=Math.max(0,mvPages.indexOf(m[2]));mvHour=+m[4]||0;setAtlas('life');return true
}
function mvGo(city,other,mode,hour,focus){
 rememberHere();
 if(city===other)other=city===mvCity?(city===1?4:1):mvCity;
 mvCity=city;mvOther=other;mvMode=mode;mvHour=hour;
 if(atlas!=='life'||modal.open)setAtlas('life');else mvRender();
 finishWalk();let t=host.querySelector(focus||'h1');t?.focus({preventScroll:true});
 if(t&&(t.getBoundingClientRect().top<0||t.getBoundingClientRect().bottom>innerHeight))t.scrollIntoView({block:'nearest'});
}
function mvWindow(i,h){
 const dark=h===3;
 let city=vtArt({places:[i],m:[3,12,23,29][h],date:{season:1},light:h});
 const ink='#132f46',cat=dark?'#263b58':'#22445b';
 return `<div class="mvWindow" aria-hidden="true">${city}
 <svg viewBox="0 0 720 315" class="mvLedge">
 <path d="M0 0h19v315H0zM701 0h19v315h-19zM139 0h9v294h-9zM0 54h720v7H0z" fill="#143a54" opacity=".8"/>
 <path d="M0 0h15v315H0zM705 0h15v315h-15zM139 0h4v294h-4zM0 54h720v3H0z" fill="#fff1cd"/>
 <path d="M0 310H720l-23-23H22Z" fill="${dark?'#98766d':'#e9b276'}"/><path d="M0 308h720v7H0z" fill="#9a5039"/>
 <ellipse cx="149" cy="298" rx="120" ry="5" fill="#532923" opacity=".24"/>
 <g transform="translate(52 292)"><path d="M32-27q-4-48 18-68M30-26Q27-66 1-72" fill="none" stroke="#154d48" stroke-width="4"/>
 <path d="M32-46Q7-36-14-61 16-65 32-46M33-62Q44-96 77-85 67-65 33-62M36-81Q26-114 54-122 60-103 36-81" fill="#115b55"/>
 <path d="M30-50Q52-74 78-49 57-40 30-50M26-60Q0-60-8-94 24-89 26-60" fill="#33816e"/>
 <path d="M5-39h56L53 0H13Z" fill="#bb563b"/><path d="M2-42h62v10H2zM12-16h43v4H12z" fill="#ffb057"/></g>
 <g transform="translate(154 294)"><path d="M0-12h110V0H0Z" fill="#23465c"/><path d="M10-25h113v13H10Z" fill="#c45235"/><path d="M3-6h87M17-19h90" stroke="#ffe0a2" stroke-width="7"/>
 <path d="M30-62h41v25q0 12-12 12H42Q30-25 30-37Z" fill="#fff3d7"/><path d="M70-56q28-2 2 19" fill="none" stroke="#fff3d7" stroke-width="6"/><ellipse cx="50" cy="-62" rx="20" ry="4" fill="#80432d"/>
 <path class="mvSteam" d="M45-70q-9-8 1-18t-1-18M57-70q-8-7 0-14t0-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 <g transform="translate(591 292)" fill="${cat}"><ellipse cx="19" cy="4" rx="67" ry="6" fill="#412b31" opacity=".24"/>
 <path class="mvTail" d="M24-7Q83 10 92-17Q99-35 86-35" stroke="${cat}" fill="none" stroke-width="13" stroke-linecap="round"/>
 <path d="M-31 0q-9-17 1-40l8-21q-12-10-9-26l-3-24 19 13q10-3 22 1l17-14-2 28q0 13-9 19Q59-23 39 0Z"/>
 <path d="M-21-60q15 7 37-1" fill="none" stroke="#ff924d" stroke-width="6"/><circle cx="-5" cy="-56" r="4" fill="#ffdb7b"/>
 <path d="${dark?'M-24-81q5 5 10 0M-1-81q5 5 10 0':'M-24-81h10M0-81h10'}" stroke="#ffdc8c" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M-11-76h6l-3 4z" fill="#ffbe92"/><path d="M-20-74l-23-1m25 5-23 5M3-74l23-1M4-70l22 4" stroke="${ink}" stroke-width="1.7"/></g>
 </svg></div>`
}
const mvDocs=i=>docs.filter(d=>origin(d)===i);
const mvTags=i=>mvDocs(i).map(d=>b('detail',d.code+' · '+nickname[d.id-1],'vtPill',tagAttr(d.id))).join('');
function mvTopic(i,j){
 let c=mvData[i],urls=mvUrls[i],title=[c.rent+' / mois',c.way,c.veg,c.art][j],body=[c.kind,c.access,c.meal,c.out][j];
 return `<section class="mvTopic"><div class="mvCap">${icon(mvIcons[j])}${mvTopics[j]}</div>
 <h3>${title}</h3><p>${body}</p>
 ${j===0?`<p><b>Alimentation</b> · ${i===6?mvLink(urls[4],c.food):c.food}</p>`:''}
 ${mvLink(urls[j],[c.src,'Trajet et accessibilité','Voir le restaurant','Préparer la visite'][j])}</section>`
}
function mvDay(){
 const i=mvCity,c=mvData[i],h=mvHour,key=['am','pm','eve','night'][h],j=[1,2,3,0][h];
 return `<section class="vtDeck mvDay">
 <div><div class="mvSky">${mvWindow(i,h)}
 <button class="mvCat" data-act="mvCat" aria-label="Lire les pensées du chat de la fenêtre" aria-expanded="false" aria-controls="mvMeow" title="Qu’en pense le chat ?"></button>
 <div id="mvMeow" role="status" hidden></div></div>
 <div class="mvHours" role="group" aria-label="Moment de la journée">${mvHours.map((t,n)=>mvBtn('Hour',`<b>${t}</b><span>${mvWhen[n]}</span>`,n,'mvHour',`aria-pressed="${h===n}"`)).join('')}</div></div>
 <div class="mvStory" aria-live="polite">
 <div class="trKicker">${vtLocations[i]} · ${mvHours[h]} · Scène imaginée</div>
 <h2>${cities[i]}</h2><strong>${c.uni}</strong><p>${c[key]}</p>
 <div class="mvNow">${icon(mvIcons[j])}${mvLink(mvUrls[i][j],[c.way,c.veg,c.art,'Logement · '+c.src][h])}</div>
 <div class="vtRow">${mvBtn('Hour',h===3?'Retour au matin ↻':mvHours[h+1]+' · '+['À table','Après le labo','Retour à la maison'][h]+' →',(h+1)%4,'solid','data-mv-next')}</div></div></section>
 <div class="mvRibbon"><div><div class="mvCap">Dans la ville · ${c.lang}</div>
 <h3 lang="${c.code||'fr'}">« ${c.phrase} »</h3><span>${c.fr}</span></div>
 <div><div class="mvCap">Les doctorats sur place</div><div class="vtRow">${mvTags(i)}</div></div></div>
 <div class="mvTopics">${rep(4,n=>mvTopic(i,n))}</div>`
}
function mvPair(){
 return `<div class="mvPair">${[mvCity,mvOther].map((i,n)=>`<label>${n?'Comparer avec':'Ma ville'}<select id="mvPick${n}">${options(mvOrder.filter(x=>!n||x!==mvCity).map(x=>[x,cities[x]]),i)}</select></label>`).join('')}</div>`
}
function mvDuo(){
 return mvPair()+`<div class="mvGrid">
 ${[mvCity,mvOther].map(i=>`<div class="mvCol"><div class="mvMini">${mvWindow(i,1)}</div><h2>${cities[i]}</h2><b>${mvData[i].uni}</b><p>${mvData[i].lang}</p><div class="vtRow">${mvTags(i)}</div></div>`).join('')}
 ${rep(4,j=>[mvCity,mvOther].map(i=>mvTopic(i,j)).join(''))}
 ${[mvCity,mvOther].map(i=>mvBtn('Visit','Vivre à '+cities[i],i)).join('')}</div>`
}


// Montants en centimes. Une case vide est inconnue, y compris pour le revenu.
const mvKey='hodace.vie.budgets.1',mvBlank=()=>Array(6).fill('');
function mvRead(){
 let cache;
 try{cache=JSON.parse(sessionStorage.getItem(mvKey))}catch{}
 return mvData.map((_,i)=>mvBlank().map((_,j)=>typeof cache?.[i]?.[j]==='string'?cache[i][j].slice(0,12):''))
}
let mvCash=mvRead();
function mvSave(){
 try{sessionStorage.setItem(mvKey,JSON.stringify(mvCash));return sessionStorage.getItem(mvKey)===JSON.stringify(mvCash)}catch{return false}
}
const mvCents=v=>{
 let s=v.trim().replace(/[\u00a0\u202f]/g,' ').replace(',','.');
 if(!s)return null;
 if(!/^(?:\d{1,7}|\d{1,3}(?: \d{3}){1,2})(?:\.\d{1,2})?$/.test(s))return NaN;
 return Math.round(Number(s.replaceAll(' ',''))*100)
};
const mvMoney=n=>(n/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%100?2:0});
function mvTotal(i){
 const a=mvCash[i].map(mvCents),bad=a.some(Number.isNaN),count=a.slice(1).filter(Number.isFinite).length;
 const spent=a.slice(1).reduce((s,x)=>s+(x||0),0),net=a[0],left=!bad&&net!==null&&count===5?net-spent:null;
 return {bad,count,spent,net,left}
}
function mvSum(i){
 const {bad,count,spent,net,left}=mvTotal(i);
 if(bad)return '<b>Montant à corriger</b><span>Nombre positif ou nul, deux décimales au maximum.</span>';
 const title=left===null?(count===5?'Dépenses mensuelles':'Dépenses partielles'):left<0?'Déficit mensuel':'Reste mensuel';
 const desc=left!==null?mvMoney(spent)+' de dépenses':count<5?count+' sur 5 postes remplis':'Renseigne ton revenu net.';
 return `<span>${title}</span><strong class="${left<0?'mvRed':''}">${!count?'—':mvMoney(left??spent)}</strong><span>${desc}</span>`
}
function mvDelta(){
 const [a,b]=[mvCity,mvOther].map(mvTotal);
 if(a.bad||b.bad)return 'Corrige les montants signalés pour reprendre la comparaison.';
 if(a.count<5||b.count<5)return 'Complète les cinq postes de dépenses de chaque ville pour comparer. Saisis 0 si le poste est déjà inclus.';
 const income=a.left!==null&&b.left!==null;
 const diff=income?a.left-b.left:b.spent-a.spent;
 const note=[mvCity,mvOther].includes(6)?' Vérifie que les logements sont comparables. Le repère de Cluj concerne un deux-pièces.':'';
 return (diff===0?(income?'Même reste mensuel dans les deux villes.':'Même total de dépenses dans les deux villes.'):
 `Avec tes chiffres, ${cities[diff>0?mvCity:mvOther]} ${income?'te laisse':'coûte'} ${mvMoney(Math.abs(diff))} de ${income?'plus':'moins'} par mois. ${income?'':'Comparaison des dépenses seules.'}`)+note
}
function mvUpdate(){
 for(const i of [mvCity,mvOther]){
  $('#mvOut'+i).innerHTML=mvSum(i);
  mvCash[i].forEach((v,j)=>$('#mvIn'+i+'x'+j).setAttribute('aria-invalid',String(Number.isNaN(mvCents(v)))))
 }
 $('#mvDelta').textContent=mvDelta();
}
function mvBudget(){
 return mvPair()+`<section class="mvCalc">
 <div class="mvGrid">${[mvCity,mvOther].map(i=>{
 const c=mvData[i];return `<section class="mvAccount"><h2>${cities[i]}</h2><p>${c.rent} · ${c.kind}</p>
 <p>${i===6?mvLink(mvUrls[i][4],c.food):c.food}</p>
 <div class="mvSmall">${mvLink(mvUrls[i][0],c.src)}</div>
 ${mvBtn('Seed','Utiliser les repères',i,'outline','aria-label="Utiliser les repères de '+cities[i]+'"')}
 <div class="mvAck" id="mvAck${i}" role="status"></div><div class="mvInputs">${mvNames.map((n,j)=>`<label>${n}<input inputmode="decimal" autocomplete="off" placeholder="—" maxlength="12" data-cash="${i}" data-slot="${j}" id="mvIn${i}x${j}" aria-label="${n} à ${cities[i]} en euros par mois" value="${esc(mvCash[i][j])}"></label>`).join('')}</div>
 <div class="mvSum" id="mvOut${i}" aria-live="polite"></div>
 <details><summary>Effacer ce budget</summary>${mvBtn('Clear','Confirmer pour '+cities[i],i)}</details></section>`}).join('')}</div>
 <div id="mvDelta" role="status"></div>
 <div class="mvNote" role="status" id="mvNote"></div>
 <p>En euros par mois. À Cluj, convertis tes propres montants en lei vers l’euro avant de les saisir. Les cases vides restent inconnues.</p>
 <p>« Utiliser les repères » remplit uniquement les cases vides de loyer et d’alimentation. Le calcul prend le milieu de chaque fourchette, convertit les semaines sur 52 ÷ 12 et arrondit à l’euro. À Cluj, seul le loyer est proposé. Vérifie les charges déjà incluses, notamment à Forlì.</p>
 <p>Tes montants restent dans cet onglet pendant la session. Le lien du voyage ne les contient jamais.</p></section>`
}
function mvRender(){
 host.innerHTML=`<div class="vtWrap mvWrap">
 <div class="vtHead"><div><div class="trKicker">Explorer · 7 villes d’accueil</div><h1 tabindex="-1">Ma vie de doctorant</h1></div>
 <div class="vtRow">${mvBtn('Random',icon('magic')+' Surprends-moi') }${mvBtn('Copy',icon('routeLink')+' Copier le lien')}</div></div>
 <div id="mvMsg" role="status"></div>
 <div class="mvSwitch" role="group" aria-label="Explorer le quotidien">${mvModes.map((s,i)=>mvBtn('Tab',icon(['mvHouse','map','mvWallet'][i])+s,i,'mvTab',`aria-pressed="${i===mvMode}"`)).join('')}</div>
 ${mvMode===0?`<div class="mvCities" role="group" aria-label="Ville d’accueil">${mvOrder.map(i=>mvBtn('Visit',cities[i],i,'mvCity',`aria-pressed="${mvCity===i}"`)).join('')}</div>`:''}
 ${[mvDay,mvDuo,mvBudget][mvMode]()}
 <section class="mvFunds"><div><div class="trKicker">Rémunération · HODACE</div><h2>Quel montant mettre dans ton budget ?</h2><p>Utilise un revenu net mensuel que tu souhaites tester. Demande à l’établissement une estimation adaptée à ton contrat avant de t’engager.</p>
 ${mvLink(mvFaq,'FAQ officielle · rémunération')}</div>
 <div><p>La contribution de référence de <b>4 010 €</b> par mois est ajustée au pays. S’y ajoutent <b>710 €</b> pour la mobilité et, si les conditions sont remplies, <b>660 €</b> pour la famille. Les cotisations, la fiscalité et le contrat déterminent le net. Le calculateur ne les additionne pas à ton revenu.</p>
 ${mvMode!==2?mvBtn('Tab','Simuler mon budget →',2):''}</div></section>
 <p class="mvFoot">Repères consultés le 29 décembre 2026. Les universités utilisent des logements et des périodes de référence différents. Ces exemples étudiants ne prédisent ni les prix de 2027 ni tes droits à des réductions. Confirme les horaires et l’accessibilité auprès des lieux. Les illustrations et les scènes sont imaginées.</p>
 </div>`;
 if(mvMode===2)mvUpdate()
}
function mvAction(a,el){
 const id=+el.dataset.id;
 if(a==='mvCat'){
  const box=$('#mvMeow');box.hidden=!box.hidden;
  box.textContent=box.hidden?'':(mvHour===3?'Chut… La montgolfière croit que je dors.':mvCatSays[mvCity]);
  el.setAttribute('aria-expanded',String(!box.hidden));el.classList.toggle('mvAwake',!box.hidden);return
 }
 if(a==='mvHome')return mvGo(id?origin(docs[id-1]):1,mvOther,0,0);
 if(a==='mvVisit')return mvGo(id,mvOther,0,mvHour,mvMode===0?'.mvCity[aria-pressed=true]':'h1');
 if(a==='mvTab')return mvGo(mvCity,mvOther,id,mvHour,'.mvTab[aria-pressed=true]');
 if(a==='mvHour')return mvGo(mvCity,mvOther,0,id,el.hasAttribute('data-mv-next')?'[data-mv-next]':'.mvHour[aria-pressed=true]');
 if(a==='mvRandom')return mvGo((mvCity+1+Math.floor(Math.random()*6))%7,mvOther,0,Math.floor(Math.random()*4),'[data-act=mvRandom]');
 if(a==='mvCopy'){
  const url=location.href.split(/[?#]/)[0]+mvHash(),box=$('#mvMsg');
  (async()=>{try{await navigator.clipboard.writeText(url);box.textContent='Lien copié, sans les montants.'}catch{box.innerHTML='<label>Lien à copier <input readonly></label>';const t=box.querySelector('input');t.value=url;t.select()}})();return
 }
 if(a==='mvSeed'||a==='mvClear'){
  let msg='Budget effacé';
  if(a==='mvClear'){mvCash[id]=mvBlank();el.closest('details').open=false}
  else{
   let n=0;
   mvData[id].values.forEach((v,j)=>{if(v!==null&&!mvCash[id][j+1].trim()){mvCash[id][j+1]=String(v);n++}});
   msg=n?'Repères ajoutés':'Déjà renseigné';
  }
  mvCash[id].forEach((v,j)=>$('#mvIn'+id+'x'+j).value=v);
  mvUpdate();const saved=mvSave();
  $('#mvAck'+id).textContent=saved?msg:'Stockage indisponible';
  $('#mvNote').textContent=saved?'':'Stockage indisponible. Modification en mémoire uniquement, rechargement déconseillé.';
  if(a==='mvClear')$('#mvIn'+id+'x0').focus({preventScroll:true})
 }
}
host.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='mvPick0')mvGo(+t.value,mvOther,mvMode,mvHour,'#mvPick0');
 if(t.id==='mvPick1')mvGo(mvCity,+t.value,mvMode,mvHour,'#mvPick1')
});
host.addEventListener('input',e=>{
 const t=e.target;if(!t.matches('[data-cash]'))return;
 mvCash[+t.dataset.cash][+t.dataset.slot]=t.value;$('#mvAck'+t.dataset.cash).textContent='';mvUpdate();
 $('#mvNote').textContent=mvSave()?'':'Stockage indisponible. Montants en mémoire uniquement.'
});
