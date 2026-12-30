// Reportages d’anticipation originaux. Les données de la fiche de départ sont lues séparément dans docs.
const uneStories=[
['Vie intérieure','Dans ma tête, le tram parle italien','Un carnet de trajet invite les voyageurs bilingues à surprendre la langue dans laquelle ils pensent. Le plus difficile reste de se souvenir de la première seconde.',
'Le tram freine. Nina cherche ses clés et se dit « le chiavi ». Du moins, elle le croit. Le temps de sortir son crayon, la petite phrase a déjà changé de langue. Dans la marge, elle dessine un point d’interrogation.',
'Sur les banquettes, les carnets distribués ce matin ont trois cases. Une pour les mots, une pour les images, une pour les moments où rien ne vient. À l’arrivée, un voyageur réclame une quatrième case. Il vient de refaire tout le trajet en fredonnant.',
'Le carnet permet de raconter une pensée après coup. Comment savoir ce que le récit a reconstruit ?',
'Le tram parle. La direction dément.','On a retrouvé la petite voix intérieure. Elle réclame un ticket pour deux zones.','CHIAVI'],
['À l’écoute','La seconde où le quai disparaît','Une école transforme des annonces de gare en puzzles sonores. Les élèves marquent le moment précis où ils perdent le fil de l’italien.',
'« Binario… » Dans la salle, six doigts se posent sur pause. Le numéro de voie vient de passer et personne ne sait sur quel quai courir. Le professeur rembobine, sans ralentir la voix.',
'Sur la table, un trait de craie par auditeur indique le début du décrochage. Plusieurs traits se trouvent avant le numéro. Le groupe reprend alors le petit bout de phrase qui précède. À la fin du cours, chacun repart avec ses cinq secondes à réécouter.',
'Le doigt met du temps à rejoindre le bouton. Que mesure vraiment le trait de craie ?',
'Train raté, voyelle interpellée','J’ai demandé le ralenti. Ils ont ralenti le train.','BINARIO'],
['Générations','À Bologne, le cours finit en chanson','Dans un atelier de langue pour personnes âgées, on garde les mots de la semaine dans une boîte à biscuits. Chacun choisit le rythme et la durée de sa séance.',
'La boîte passe de main en main. Ada pioche « fenêtre » et retrouve un refrain en français. Son voisin l’accompagne jusqu’au deuxième couplet, puis demande une pause. Le refrain attendra.',
'Chaque carte porte au dos une indication donnée par la personne qui l’a choisie. « Trop petit », « à refaire à deux », « garder pour jeudi ». Pour préparer le cours suivant, l’animatrice lit les versos avant de sortir le manuel.',
'Le plaisir de revenir et la possibilité de suivre un cours méritent leur place dans le bilan. Une éventuelle portée clinique demanderait des preuves distinctes.',
'Le biscuit était bilingue','La boîte sert aux mots. J’ai pris sur moi de libérer la place.','JEUDI'],
['Mémoire','Une dispute, deux langues, deux récits','Au théâtre de poche, les spectateurs racontent la même scène dans deux langues. Ce qui change tient parfois à un seul pronom.',
'Sur scène, un personnage laisse tomber une valise et accuse son frère. Puis la lumière se rallume. On distribue des cartes aux spectateurs. Chacun doit raconter l’incident comme s’il avait été là.',
'Dans la première version de Sorin, la valise tombe sur « mon » pied. Dans la seconde, elle tombe sur « son » pied. Sur le tableau du foyer, les deux phrases restent côte à côte. Demain, la moitié du public commencera dans l’autre langue.',
'La seconde narration bénéficie déjà d’une répétition. Comment distinguer cet effet de celui de la langue ou de l’âge ?',
'Le suspect change de pronom','Je maintiens ma déposition. La valise était vide quand je suis entré dedans.','EU / IO'],
['Paroles','Le micro attendra son tour','Une radio étudiante rend la main aux invités qui bégaient ou bredouillent. Eux seuls décident quand une prise en langue étrangère est terminée.',
'Le voyant rouge reste allumé. Depuis la régie, le technicien lève un doigt. De l’autre côté de la vitre, Lea secoue doucement la tête et reprend la phrase là où elle l’avait laissée.',
'Au montage, elle garde la première prise en français et la seconde en italien. Sur les deux pistes, elle a entouré les endroits où quelqu’un lui a soufflé la suite. C’est là qu’elle demande de couper.',
'Un montage choisi renseigne sur les préférences de la personne. Le transfert d’un entraînement entre langues exigerait un autre suivi.',
'Silence, on écoute !','La direction m’a demandé de meubler les blancs. J’ai commandé un canapé.','ON AIR'],
['Intercompréhension','Le dictionnaire qui change de sens au retour','Entre le quai et le vaporetto, un glossaire de poche propose deux chemins différents selon la langue du voyageur.',
'Une voyageuse cherche « salir » pour expliquer qu’elle veut sortir. Sur le ponton, son compagnon italien lui montre « salire » et l’invite à monter. Tous deux regardent le bateau s’éloigner.',
'Le livret du kiosque déroule une première liste de mots pour les hispanophones qui écoutent l’italien. En le retournant, on découvre une autre liste, destinée au trajet linguistique inverse. Des lecteurs ont ajouté leurs propres pièges au crayon.',
'Une anecdote amusante ne démontre aucune asymétrie. Il faudrait comparer les reconnaissances dans les deux sens, à mots et contextes comparables.',
'Un faux ami tombe à l’eau','J’avais traduit « embarquement » par « buffet ». Le capitaine a corrigé mon épreuve.','SALIRE'],
['Prononciation','Le mouton qui a raté le bateau','À Barcelone, une classe travaille la prononciation anglaise avec une IA. L’épreuve finale se passe en silence, un crayon à la main.',
'Dans son casque, Alba entend « ship ». Sur la feuille, elle entoure un mouton. Un rire traverse la salle. Au tableau, le professeur dessine quatre pattes sous la coque du navire.',
'La semaine suivante, après un travail sur les voyelles, les dessins ont disparu. Une voix inconnue donne des consignes pour charger un cargo. Alba doit placer les caisses sur un plan. Cette fois, le professeur s’intéresse surtout à ce qu’elle a entendu.',
'Une bonne réponse après entraînement peut venir de la familiarité avec les mots. Que deviendrait le progrès avec de nouvelles voix et des phrases inédites ?',
'Un mouton prend le large','On m’avait demandé un papier sur « ship » et « sheep ». J’ai réservé une cabine avec vue sur pré.','SHIP ?'],
['Voix de synthèse','Le duo dont les deux voix sont à moi','Un studio universitaire prête aux étudiants un double vocal le temps d’une séance. Une fois le casque retiré, le vrai test commence.',
'Il y a un léger retard dans la première phrase. Puis les deux voix se rejoignent sur la dernière syllabe. Inés retire un écouteur. Elle vient de chanter les inflexions d’une question anglaise avec une version synthétique de sa voix.',
'Sur la console, elle peut remplacer son double par une autre voix ou effacer sa piste. Un mois plus tard, on lui demande de laisser un message improvisé. Aucun modèle ne souffle la mélodie cette fois.',
'Une imitation réussie pendant la séance ne suffit pas à établir un progrès durable. Le choix de conserver ou de supprimer la voix est aussi un enjeu.',
'La chanteuse se sépare de son duo','J’ai enregistré un double de moi pour le travail du dimanche. Il a posé ses congés.','ECHO'],
['Dialogue','Le jour où la classe a corrigé son IA','À Forlì, les étudiants peuvent contester les corrections de leur partenaire virtuel. Chaque recours commence par trois tours de conversation.',
'« I left my bag by the bank. » L’agent propose aussitôt une agence bancaire. Giulia fait défiler la conversation jusqu’à la phrase précédente. Elle parlait de la rivière.',
'Le groupe colle les trois répliques sur une grande feuille. En cachant la première ligne, il reproduit le malentendu. Puis les étudiants rejouent la scène avec un camarade et cherchent le moment où chacun a compris qu’il fallait préciser.',
'Une correction discutable ne dit pas ce que l’apprenant en retiendra. Comment suivre ses réemplois et son envie de poursuivre la conversation ?',
'Une IA braque la banque','Correction de dernière minute. La banque était une berge. Nous rendons les billets.','BANK'],
['Évaluation','À qui appartiennent ces trois secondes ?','Une plateforme d’oral permet aux candidats de remonter le fil de leur note. La première contestation concerne un silence.',
'Sur la ligne bleue, la candidate commence une réponse. Sur la ligne orange, son interlocuteur reprend la parole. Entre les deux, trois secondes grises. L’écran demande à qui attribuer cette pause.',
'Le jury relance l’extrait avec le tour précédent. Une question était restée en suspens. Il décide de joindre les deux pistes au dossier et de faire réécouter l’échange avant de trancher.',
'La transparence rend la note discutable au bon sens du terme. Il resterait à vérifier son équité entre tâches et langues premières.',
'Trois secondes portées disparues','J’ai fait une jointure sur les silences. Nous avons maintenant six secondes et deux suspects.','3 SEC'],
['Accessibilité','Le jour où la consigne a changé de mains','Dans un atelier d’anglais, des adultes sourds ou malentendants composent eux-mêmes l’écran qui accompagne la voix.',
'Le premier prototype occupe tout le mur. Le texte défile en bas, les lèvres apparaissent à gauche et une courbe danse à droite. Sam arrête la démonstration. Pour suivre le texte, il perd le visage.',
'Les participants découpent les éléments dans du papier et les déplacent à leur guise. Le soir, deux maquettes quittent la salle. Sur l’une, le texte est fixe. Sur l’autre, une touche permet de revoir un passage à la demande.',
'Une interface configurée par les participants reste à évaluer en situation. Les préférences et les usages peuvent diverger d’une personne à l’autre.',
'Les sous-titres prennent le pouvoir','J’avais tout mis à l’écran. Y compris la notice qui expliquait comment tout enlever.','REVOIR'],
['Vie étudiante','Le vote attendra la fin de la phrase','À Cluj, une assemblée étudiante ouvre une minute d’écriture avant chaque décision. Les propositions peuvent arriver dans plusieurs langues.',
'La main du président se lève pour clore le vote. Sur le mur, une petite carte apparaît. Une étudiante vient de signaler que le dernier bus part avant la fin de la réunion proposée.',
'La carte est rédigée en roumain. Une autre étudiante en reformule le sens en anglais. On décale la réunion et on recommence le vote. À la sortie, chacun peut indiquer à quel moment il a pu intervenir ou y a renoncé.',
'Le nombre de messages ne suffit pas. Quelles contributions ont réellement modifié la décision et qui reste encore en retrait ?',
'Le dernier bus élu président','Son programme tenait sur une ligne. Pour une fois, les horaires étaient clairs.','VOTE'],
['École','Les langues de la maison entrent par la cuisine','Une cour de récréation se transforme en rédaction multilingue. Les élèves y éditent les recettes racontées par leurs familles.',
'Sur le cahier de la classe, « une poignée » porte trois traductions et un dessin de petite main. En marge, une élève a écrit que la main de son grand-père était beaucoup plus grande.',
'À la table voisine, on discute du choix des langues pour la version imprimée. Une famille préfère garder sa recette à la maison. Les enfants lui proposent une page blanche à compléter après la distribution.',
'Comment savoir si le projet donne durablement la parole aux élèves ? Il faudrait confronter le règlement, les pratiques de classe et leurs récits.',
'La cantine demande un interprète','J’ai relu les recettes dans quatre langues. « Laisser reposer » reste ma consigne préférée.','RECETA'],
['Interprétation','Le stylo avait une seconde d’avance','Une consultation jouée devant des caméras devient un film à trois pistes. Les étudiants y suivent une voix, un regard et la pointe d’un stylo.',
'Une interprète regarde le patient au moment où le praticien montre un dessin. Sur le cahier, un cercle semble précéder le geste. À la première projection, la salle lui prête un talent de divination.',
'Un étudiant revient au clap de départ. Le stylo numérique et la caméra n’affichent pas le même temps. Une fois les deux pistes réalignées, le cercle retrouve sa place et toute la salle reprend ses notes.',
'Repérer une coïncidence temporelle ne révèle pas l’intention du geste. Il faut encore demander aux personnes comment elles ont coordonné leurs actions.',
'Le premier stylo qui lit dans l’avenir','Je lui ai demandé les résultats de demain. Il m’a répondu que sa mine était confidentielle.','CLAP'],
['Corps et voix','Avant le premier mot, un pas de côté','À Turin, une salle de langues commence la journée sans tables. Les apprenants essaient différentes façons d’entrer dans une conversation en anglais.',
'Au sol, deux lignes de ruban adhésif dessinent une scène. Marco les traverse, pose ses pieds et lance une question à sa partenaire. Elle lui répond en reprenant le rythme de ses pas.',
'En fin de séance, chacun compare deux enregistrements à ses propres impressions. Marco pensait avoir accéléré. Sur la piste, il découvre surtout une longue pause avant la question. Il décide de la garder.',
'Débit, tension ressentie et volonté de reprendre la parole peuvent évoluer séparément. Que montrerait une comparaison sur deux semestres ?',
'Le parquet décroche son C1','Il connaît tous les pas. À l’oral, en revanche, il grince un peu.','TEMPO']
].map(([section,title,lead,first,last,caveat,rejected,joke,slug],i)=>({id:i+1,section,title,lead,first,last,caveat,rejected,joke,slug}));

// Même horizon que la machine à voyager dans le temps, imprimé en trame sur le papier du journal.
function uneSky(n){
 const d=docs[n-1],light=[0,2,1,3,0,2,1,2,3,2,1,0,2,1,3][n-1];
 const city=origin(d);
 return vtArt({places:[city],m:n,date:{season:1},light})
 .replace('class="vtArt"','class="uneSky"').replaceAll('mvLight'+city,'uneLight'+n)
 .replace('class="vtAir"','class="uneAir"').replace('class="vtFloat"','class="uneFloat"')
 .replace(/translate\([\d.]+px,[\d.]+px\)/,'translate('+(322+n*31%100)+'px,'+(13+n*7%54)+'px)')
}
function uneDesk(s){
 const ink='#182f3d',paper='#fff2cf',red='#c43e29';
 return `<button type="button" class="uneScene" data-act="uneCat" aria-expanded="false" aria-controls="uneBlunder" aria-label="Découvrir le titre refusé du chat pour le DC${s.id}">
 ${uneSky(s.id)}
 <svg class="uneEditor" viewBox="0 0 720 315" aria-hidden="true">
 <defs>
 <pattern id="uneDots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="2" cy="2" r="1.03" fill="#1e2c32"/></pattern>
 <pattern id="uneWeave" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M2 0V12M6 0V12M0 4H12" fill="none" stroke="#fff9d2" stroke-opacity=".27" stroke-width="2"/></pattern>
 </defs>
 <path d="M0 261H720V315H0Z" fill="#b16741"/><path d="M0 267H720M0 289H720M0 302H720" stroke="#87392b" stroke-width="2"/>
 <g transform="translate(224 8)">
 <path d="M-78 222Q-126 274-163 225C-202 179-136 159-161 133" fill="none" stroke="${ink}" stroke-width="23" stroke-linecap="round"/>
 <path d="M-119 265Q-101 146-37 156L47 157Q106 158 130 271" fill="#377677" stroke="${ink}" stroke-width="5"/>
 <path d="M-57 167L0 251 61 167M-83 169L-100 195 -64 197 -74 210 -9 248M83 171L97 193 65 196 76 212 21 240" fill="${paper}" stroke="${ink}" stroke-width="4"/>
 <path d="M-48 175L4 188 42 167 46 198 7 191-41 209Z" fill="${red}" stroke="${ink}" stroke-width="3"/><circle cx="2" cy="188" r="10" fill="#f3a342" stroke="${ink}" stroke-width="3"/>
 <g class="uneHead">
 <path d="M-92 83L-98 17Q-96 7-86 12L-48 47Q-8 32 51 46L92 13Q104 8 100 37L93 96C113 202-110 209-92 83Z" fill="${ink}"/>
 <path d="M-86 71L-91 26-61 52M65 52L91 27 86 69" fill="#de866b"/>
 <path d="M-76 130L-119 126M-76 139L-121 149M72 131L120 119M74 139L125 145" stroke="${ink}" stroke-width="3.5"/>
 <g class="uneEyes">${[-39,43].map(x=>`<ellipse cx="${x}" cy="111" rx="19" ry="23" fill="#ffda75"/><ellipse cx="${x+6}" cy="112" rx="8" ry="20" fill="${ink}"/><circle cx="${x+10}" cy="102" r="4.5" fill="#fff"/>`).join('')}</g>
 <path d="M-9 135Q1 131 12 135L2 144Z" fill="#f1a885"/><path d="M-11 147Q-2 152 2 144Q8 154 18 143" stroke="${paper}" stroke-width="2.6" fill="none"/>
 <g transform="rotate(-8 0 51)">
 <path d="M-83 61Q-92 10-10 10Q54 3 81 59L67 71-66 78Z" fill="#99754c" stroke="${ink}" stroke-width="4"/>
 <path d="M-83 61Q-92 10-10 10Q54 3 81 59L67 71-66 78Z" fill="url(#uneWeave)"/>
 <path d="M-80 54Q19 68 75 51L85 70Q-9 96-82 68Z" fill="#523f32" stroke="${ink}" stroke-width="3"/>
 <path d="M-58 69Q68 67 86 55L120 68Q60 90-20 87Z" fill="#885d40" stroke="${ink}" stroke-width="4"/>
 <g transform="rotate(15 14 43)"><rect x="-32" y="12" width="97" height="42" rx="2" fill="${paper}" stroke="${ink}" stroke-width="3"/>
 <text x="16" y="41" fill="${red}" font-family="Georgia,serif" text-anchor="middle" font-weight="900" font-size="21">PRESSE</text></g></g>
 <g transform="translate(12 150) rotate(-17)"><rect width="109" height="8" fill="#ffb63f" stroke="${ink}" stroke-width="2"/><path d="M0 0L-14 4 0 8Z" fill="#ffe1a3"/><path d="M-11 4H-16" stroke="${ink}" stroke-width="3"/><rect x="101" width="13" height="8" fill="${red}"/></g></g>
 <g transform="translate(134 195)"><path d="M-74 47L-87 -40Q-87 -54-100 -59H58Q70-58 71-43L82 44Z" fill="${paper}" stroke="${ink}" stroke-width="4"/>
 <text x="-5" y="-22" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="900" fill="${ink}">${s.slug}</text>
 <path d="M-66 -12H54M-66 -4H45M-65 4H58M-65 12H39" stroke="#8a7256" stroke-width="3"/>
 <rect x="-104" y="17" width="202" height="19" rx="7" fill="${ink}"/><rect x="-116" y="21" width="225" height="8" fill="#536371"/>
 <path fill="${red}" stroke="${ink}" stroke-width="5" d="M-95 34H89L116 93H-147Z"/>
 <path fill="#233849" stroke="${ink}" stroke-width="5" d="M-101 48H74L83 75H-123Z"/>
 ${rep(3,j=>rep(12,k=>`<circle cx="${-99-j*5+k*15}" cy="${51+j*10}" r="4" fill="${paper}"/>`))}
 <path d="M-84 83H42" stroke="${ink}" stroke-width="7"/><path d="M-144 96H114" stroke="#192e3c" stroke-width="10"/>
 </g>
 <g class="unePaw"><path d="M-111 234Q-86 256-26 232" stroke="#447c7b" stroke-width="35" fill="none"/><ellipse cx="-18" cy="237" rx="34" ry="18" fill="${ink}"/><path d="M-16 252l-1-8m13 5-2-7" stroke="#4b6672" stroke-width="3"/></g>
 </g>
 <g transform="translate(552 260) rotate(5)"><path d="M-41 8H110L148 36H-30Z" fill="${paper}" stroke="${ink}" stroke-width="3"/><path d="M-18 17H104M-14 24H114M1 30H52" stroke="#6b6d64" stroke-width="3"/></g>
 <g transform="translate(117 223)"><path d="M-25 16Q-58 9-51 28Q-47 40-24 43" fill="none" stroke="${paper}" stroke-width="9"/><path d="M-30 6H29L24 59Q2 68-23 59Z" fill="${paper}" stroke="${ink}" stroke-width="3"/><ellipse cy="6" rx="30" ry="7" fill="#693e28" stroke="${paper}" stroke-width="4"/>
 <text y="46" font-family="Georgia,serif" font-weight="bold" font-size="24" text-anchor="middle" fill="${red}">Nº${s.id}</text><path d="M-6-4q11-10 0-19t0-17M8-7q13-8 4-15" fill="none" stroke="${paper}" stroke-width="3"/></g>
 <rect width="720" height="315" fill="url(#uneDots)" opacity=".23"/>
 </svg></button>`
}

paths.unePress='M5 5h16v14a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V9h3v9M9 9h4v4H9zM16 9h2m-2 4h2M9 17h9';
paths.unePrint='M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1';
const uneBtn=(a,t,id=0,c='outline',x='')=>b('une'+a,t,c,tagAttr(id)+' '+x);
const uneLink=n=>uneBtn('Read',icon('unePress')+' La une de 2035',n);
const uneName='La Gazette des langues',uneIssue=n=>String(n).padStart(2,'0');
const uneDate=n=>new Date(Date.UTC(2035,0,6+21*(n-1))).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
let uneN=7,uneView=0;
function uneRestore(n,v){
 uneN=Number.isInteger(n)&&docs[n-1]?n:7;uneView=[0,1,2].includes(v)?v:0
}
function uneRoute(){
 const m=location.hash.match(/^#une(?:-(kiosque|DC(?:[1-9]|1[0-5])(?:-sources)?))?$/i);
 if(!m)return false;
 const a=(m[1]||'').toLowerCase();
 uneRestore(parseInt(a.slice(2),10),a==='kiosque'?2:a.endsWith('-sources')?1:0);
 setAtlas('press');return true
}
const uneHash=()=>uneView===2?'#une-kiosque':'#une-DC'+uneN+(uneView?'-sources':'');
function uneGo(n,v=0,focus=''){
 rememberHere();uneRestore(n,v);setAtlas('press');finishWalk();
 const t=focus?$('.uneTools [data-act="une'+focus+'"]'):$('#uneTitle');
 t?.focus({preventScroll:true})
}
const uneSource=(d,s)=>`<section class="uneSources">
 <div class="uneColumn">
 <div class="uneLabel">2027 · Fiche du projet DC${d.id}</div>
 <h2>${esc(d.question)}</h2>
 <h3>Méthode envisagée</h3><p>${esc(d.method)}</p>
 <h3>Objectif du projet</h3><p>${esc(d.result)}</p>
 <div class="vtRow">${b('detail','Fiche '+d.code,'solid',tagAttr(d.id))+b('openB',icon('book')+' Bibliographie','outline',tagAttr(d.id))+fxLink(d.id)+frLink(d.id)}</div></div>
 <div class="uneColumn"><div class="uneLabel">2035 · Projection fictive</div>
 <h2>${s.title}</h2><p>${s.lead}</p><h3>Le saut dans le temps</h3>
 <p>La rédaction a imaginé cette scène, ses personnages et ses usages. La fiche de départ décrit ce que l’équipe cherche à comprendre. Elle ne permet pas de prédire cette histoire.</p>
 <h3>Ce qui reste à vérifier</h3><p>${s.caveat}</p>
 <div class="vtRow">${uneLink(d.id)+vtButton('Home',icon('vtClock')+' Mes 36 mois',d.id)}</div></div></section>`;
function unePaper(d,s){
 return `<article class="unePaper">
 <div class="uneMast"><div class="uneEyebrow"><span>Nº ${uneIssue(d.id)} · ${d.code}</span><strong>Fiction · 2035</strong><span>${uneDate(d.id)}</span></div>
 <div class="uneBrand">La Gazette <i>des</i> langues</div>
 <div class="uneDateline"><span>${esc(d.city)}</span><span>✦ &nbsp; Édition imaginaire de l’Atlas &nbsp; ✦</span><span>${s.section}</span></div></div>
 <div class="uneHero"><div><div class="uneLabel">Reportage · ${s.section}</div>
 <h2>${s.title}</h2><p class="uneLead">${s.lead}</p></div>
 <figure>${uneDesk(s)}<figcaption>${uneBtn('Cat','Le titre refusé du chat <b>+</b>',0,'uneCaption','aria-expanded="false" aria-controls="uneBlunder"')}</figcaption></figure></div>
 <aside class="uneBlunder" id="uneBlunder" hidden role="status"><strong>Refusé</strong><div><h3>« ${s.rejected} »</h3><p>${s.joke}</p></div></aside>
 <div class="uneBody"><p class="uneDrop">${s.first}</p><p>${s.last}</p><aside><div class="uneLabel">Le regard critique</div><p>${s.caveat}</p>
 ${uneBtn('Sources','Retour en 2027 '+icon('east'),d.id,'uneBack')}</aside></div>
 <footer class="uneFoot">Récit fictif inspiré du projet ${d.code} · Les événements et personnages sont inventés. Aucun résultat de recherche annoncé.</footer></article>`
}
function uneKiosk(){
 return `<section class="uneRack"><div class="uneLine"><h2>Le kiosque de 2035</h2>${uneBtn('Read','Reprendre le nº '+uneIssue(uneN),uneN)}</div>
 <p>Quinze reportages de fiction inspirés des questions de recherche de l’Atlas.</p>
 <div class="uneCovers">${uneStories.map(s=>{
 const d=docs[s.id-1];
 return uneBtn('Read',`<span class="uneLabel">Nº ${uneIssue(s.id)} · ${esc(d.city)} · ${d.code}</span>
 <span class="uneThumb">${uneSky(s.id)}</span><strong>${s.title}</strong><span class="uneWhen">${uneDate(s.id)} · Fiction</span>`,s.id,'uneCover')
 }).join('')}</div></section>`
}
function uneText(d,s){
 return [uneName+' · Nº '+uneIssue(d.id)+' · '+uneDate(d.id),'FICTION · Récit d’anticipation de l’Atlas HODACE. Personnages et événements inventés.','',d.city+' · '+s.section,s.title,s.lead,'',s.first,'',s.last,'','Le regard critique',s.caveat,'','Retour en 2027 · '+d.code+' · Question de départ',d.question,'https://ugadavid.github.io/phd/#une-DC'+d.id].join('\n')
}
function uneRender(){
 const d=docs[uneN-1],s=uneStories[uneN-1];
 host.className='uneHost';
 host.innerHTML=`<div class="vtWrap uneWrap">
 <div class="vtHead"><div><div class="trKicker">Explorer · Presse d’anticipation</div><h1 id="uneTitle" tabindex="-1">La une de demain</h1></div>
 <div class="vtRow">${uneView!==2?uneBtn('Kiosk',icon('unePress')+' Le kiosque · 15'):''}${uneBtn('Random',icon('magic')+' Surprends-moi !',0,'solid')}</div></div>
 ${uneView===2?uneKiosk():`<div class="uneTools">
 ${uneBtn('Prev',icon('west'),0,'outline','aria-label="Numéro précédent" title="Numéro précédent"')}
 <select id="uneDC" aria-label="Choisir une édition">${options(uneStories.map(x=>[x.id,'DC'+x.id+' · '+docs[x.id-1].city+' · '+x.section]),uneN)}</select>
 ${uneBtn('Next',icon('east'),0,'outline','aria-label="Numéro suivant" title="Numéro suivant"')}
 <div class="vtRow">${uneView?uneBtn('Read','La une de 2035',uneN,'solid'):uneBtn('Sources',icon('vtClock')+' Retour en 2027',uneN)+uneBtn('Copy',icon('note')+' Copier la une')+uneBtn('Print',icon('unePrint')+' Imprimer')}</div>
 </div><div id="uneMsg" role="status"></div><textarea hidden readonly id="uneCopy" aria-label="Article fictif à copier" rows="5"></textarea>
 ${uneView?uneSource(d,s):unePaper(d,s)}
 <div class="uneAfter">${uneBtn('Prev',icon('west')+' Précédent')+uneBtn('Kiosk','Les 15 unes')+uneBtn('Next','Suivant '+icon('east'))}</div>`}</div>`;
 if($('#uneDC'))$('#uneDC').onchange=e=>{uneGo(+e.target.value,uneView);$('#uneDC').focus({preventScroll:true})}
}
async function uneAction(a,el){
 const id=+el.dataset.id;
 if(a==='uneHome')return uneGo(uneN);
 if(a==='uneRead')return uneGo(id);
 if(a==='uneKiosk')return uneGo(uneN,2);
 if(a==='uneSources')return uneGo(uneN,1);
 if(a==='unePrev'||a==='uneNext')return uneGo(1+(uneN+(a==='uneNext'?0:13))%15,uneView,a.slice(3));
 if(a==='uneRandom')return uneGo(1+(uneN+Math.floor(Math.random()*14))%15);
 if(a==='unePrint'){window.print();return}
 if(a==='uneCat'){
 const out=$('#uneBlunder');out.hidden=!out.hidden;
 for(const t of all('[data-act=uneCat]'))t.setAttribute('aria-expanded',String(!out.hidden));
 $('.uneCaption b').textContent=out.hidden?'+':'−';
 if(!out.hidden)out.scrollIntoView({block:'nearest'});
 return
 }
 if(a==='uneCopy'){
 const txt=uneText(docs[uneN-1],uneStories[uneN-1]),msg=$('#uneMsg'),out=$('#uneCopy');
 out.hidden=true;
 try{await navigator.clipboard.writeText(txt);msg.textContent='Article et mention de fiction copiés.'}
 catch{out.value=txt;out.hidden=false;out.focus();out.select();msg.textContent='Texte prêt à copier avec Ctrl+C ou ⌘C.'}
 }
}
