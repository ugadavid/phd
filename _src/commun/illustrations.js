const paths={
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',save:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',compare:'M3 4H10V20H3ZM14 4H21V20H14Z',calendar:'M3 6Q3 5 5 5H19Q21 5 21 6V20H3ZM3 10H21M8 3V7M16 3V7',help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12Q12 12.5 12 14M12 17v.1',search:'M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5M16 16l5.5 5.5',x:'M6 6L18 18M6 18L18 6',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',down:'M6 9L12 15L18 9',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',pdf:'M5 3h9l5 5v13H5ZM14 3V9H19M9 13H15M9 17H14',check:'M4 13l5 5L20 6',univ:'M2 9L12 3L22 9ZM3 21H21M5 12V18M10 12V18M14 12V18M19 12V18'};
function icon(k){return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),P=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>',line=(d,c,w=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
let seed=94;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function panorama(){
let ink='#183f60',s='<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter></defs><circle cx="618" cy="127" r="77" fill="#f3a277"/>';
for(let [x,y,w] of [[420,82,120],[620,145,145],[317,114,80],[730,53,112]])s+=P('M'+x+' '+y+'q'+w*.31+' -5 '+w*.4+' -6q20 -14 33 0l'+w*.36+' 6Z','#ffffff9c');
function ridge(x,y,peaks,c,rough=3){let d='M'+x+' '+y;for(let [u,v] of peaks){let n=Math.max(2,Math.round((u-x)/3));for(let j=1;j<=n;j++)d+='L'+(x+(u-x)*j/n).toFixed(1)+' '+(y+(v-y)*j/n+(rand()-.5)*rough).toFixed(1);x=u;y=v}return P(d+'V326H0Z',c)}
s+=ridge(0,218,[[255,155],[280,175],[368,113],[394,134],[418,119],[468,162],[520,115],[541,131],[556,112],[562,119],[585,102],[630,147],[667,128],[700,158],[800,90],[861,165]],'#bbcfdf',6);
s+=ridge(0,245,[[245,209],[329,171],[345,173],[391,145],[425,171],[462,140],[484,130],[500,139],[515,124],[531,141],[565,164],[579,159],[642,185],[716,143],[756,152],[868,91]],'#82a7c2',6);
for(let [x,y] of [[391,145],[484,130],[515,124],[716,143],[585,102],[368,113]])s+=P('M'+x+' '+y+'l-33 33 24 -14 5 -11 6 7 -3 -12 23 14Z','#eff5f8');
s+=ridge(0,251,[[250,240],[338,214],[351,218],[412,191],[466,205],[552,173],[613,206],[638,198],[670,209],[780,146],[860,147]],'#5a87aa',4);
s+=ridge(0,286,[[290,256],[382,241],[466,215],[517,208],[583,236],[659,218],[800,175],[864,156]],'#406b8f');
s+=P('M0 282Q500 233 850 241V320H0Z','#acc9d8');
for(let i=0;i<156;i++){let x=235+rand()*610,y=246+rand()*75;s+=line('M'+x+' '+y+'h'+(rand()*54),['#f5f8ff','#80abc8','#c3dce9'][i%3],rand()*1.7)}
function houses(x,y,n){for(let i=0;i<n;i++){let w=10+rand()*23,h=10+rand()*29,c=['#fbe5c8','#f1b08a','#eed4bb','#f9ece1'][i%4];s+='<g transform="translate('+x+' '+y+')">'+P('M0 0v-'+h+'h'+w+'v'+h+'Z',c)+P('M0 0v-'+h+'h'+w*.25+'v'+h+'Z','#30516a69')+P('M-2 '+(-h)+'l5 -5h'+(w-6)+'l5 5Z',i%3?'#ac5840':ink)+rep(Math.floor(h/8),k=>rep(Math.floor(w/6),j=>'<rect x="'+(4+j*6)+'" y="'+(-7-k*8)+'" width="2.3" height="4.3" fill="'+ink+'"/>'))+'</g>';x+=w}}
houses(284,251,25);houses(456,266,16);
s+='<g transform="translate(568 185)"><path fill="#f8eadd" d="M-32 58V11H32V58Z"/><path fill="#224f69" d="M-31 13Q-30-14-4-25V-33H4V-25Q30-14 31 13Z"/><path fill="none" stroke="#7193a0" stroke-width="2" d="M-21 13Q-20-14 0-25Q20-14 21 13M0-24V12"/><path fill="#da9770" d="M-36 19H36L0 5Z"/><path stroke="#334f5e" d="M0-32V-44M-4-41H4"/>'+rep(7,i=>P('M'+(-27+i*8)+' 46v-19q2-6 5 0v19Z',ink))+'</g>';
s+='<g transform="translate(661 105)">'+P('M-12 147V22H12V147Z','#d17955')+P('M3 147V22H12V147Z','#884a3b')+P('M-14 23V0H14V23Z','#ffeed7')+P('M-16 0L0 -47L16 0Z',ink)+P('M0 -47L0 0H16Z','#387182')+rep(4,i=>P('M'+(-11+i*6)+' 18V7q2-6 4 0V18Z',ink))+line('M0 -45V-55M-4 -52H4',ink,1.3)+line('M-16 24H16M-16 0H16',ink,3)+'</g>';
houses(635,257,12);s+=P('M850 106Q768 174 726 194T615 274L523 320H850Z','#204968');
for(let j=0;j<93;j++){let x=580+rand()*300,y=323-(x-533)*.53+rand()*32,h=rand()*55+15;s+='<g transform="translate('+x+' '+y+') scale('+h/60+')">'+P('M0-60l-6 23 3-2-7 18 4-2-7 21H12L6-23l3 2-6-18 3 2Z',j%3?'#133857':'#295978')+'</g>'}
s+=P('M0 266Q319 237 490 320H0Z','#417793')+P('M0 273Q290 247 452 320H0Z','#2a5676');
for(let i=0;i<7;i++){let x=387+rand()*160,y=33+rand()*56;s+=line('M'+x+' '+y+'q6 -1 9 4q2-6 9-7',ink,1.45)}
s+=line('M314 205Q595 131 870 -5',ink,1.7);
for(let i=0;i<3;i++){let t=.77+.06*i,x=314+562*t-6*t*t,y=205-148*t-62*t*t;s+='<g transform="translate('+x+' '+y+') rotate(-3)"><path d="M0 0V12M-6 3L5-2" stroke="'+ink+'" stroke-width="2"/><circle cy="25" r="15" fill="#fcf1d8" stroke="'+ink+'" stroke-width="1.5"/><path d="M-14 28Q-15 19 -9 16H9Q15 19 14 28Z" fill="'+ink+'"/><path d="M-7 15L-9 29M5 15L6 29" stroke="#fff2dc"/><path d="M-13 31Q0 47 13 31Z" fill="#e47850"/></g>'}
return s+'<rect width="100%" height="100%" filter="url(#grain)" opacity=".115" style="mix-blend-mode:multiply"/>'}
$('#scene').innerHTML=panorama();
const axes=['Neurosciences et cognition','IA et technologies','Plurilinguisme et inclusion'];
const univs=[
['Université Grenoble Alpes','France','École doctorale LLSH. Master ou équivalent reconnu, moyenne de master de 12/20 minimum et mémoire à 14/20 minimum. Français B2 à C1. Validation de l’école doctorale nécessaire.'],
['Université de Bologne','Italie','Le diplôme doit être obtenu à la clôture et dater de six ans au plus. Joindre les justificatifs d’équivalence pour un diplôme étranger. Début le 1ᵉʳ novembre 2027, soutenance normalement en mars ou avril après les trois années financées.'],
['Université Babeș-Bolyai','Roumanie','300 ECTS, accord préalable de la direction de thèse, reconnaissance des diplômes selon la nationalité, écrit et entretien. Le cursus dure quatre ans pour trois ans financés. Soutenir après trois ans exige l’accord du Sénat universitaire. Un financement personnel peut être nécessaire au-delà.'],
['Université de Turin','Italie','Master universitaire de deuxième cycle donnant accès au doctorat, obtenu dans les délais de l’appel turinois. Les diplômes étrangers exigent des justificatifs d’authenticité et de comparabilité à l’inscription.'],
['Ca’ Foscari de Venise','Italie','Diplôme de deuxième cycle ou équivalent étranger. Consulter les règles de certification en anglais et les éventuelles dispenses. Dans le parcours Modern Languages, Cultures and Societies, préciser deux langues admises dans le CV.'],
['Université de Barcelone','Espagne','En général, licence et master officiels totalisant au moins 300 ECTS ou niveau 7 européen ouvrant le doctorat. La commission examine la formation à la recherche, le dossier, la motivation et les recommandations. Les exigences linguistiques du sujet s’appliquent aussi.']];
const palettes=[['#dfe9fd','#2e5696','#7c9cd8'],['#d8f1eb','#03665f','#5baf9c'],['#fbe5d6','#944525','#dc916c'],['#eae4fa','#654593','#aa8bd8'],['#dceef6','#205b81','#7eaac1'],['#f8e6e1','#914051','#d08888']];
docs.forEach((d,i)=>{d.id=i+1;d.code='DC'+(i+1);d.axis=axes[i<6?0:i<10?1:2];[d.uni,d.country,d.admission]=univs[[0,0,1,2,3,4,5,5,1,0,0,2,5,1,3][i]];if(!i)d.admission='École doctorale ISCE. Master avec formation à la recherche ou équivalent étranger reconnu par la commission CD3. Les notes, le classement et la pertinence du parcours sont examinés. Passage en CD3 entre 10 et 11,99/20.';d.colors=palettes[i%6]});
function colors(d){return '--paper:'+d.colors[0]+';--tone:'+d.colors[1]}
function banner(d){let [bg,ink,mid]=d.colors,k=d.id,s='<svg viewBox="0 0 390 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">',sin=Math.sin,cos=Math.cos;
s+='<g opacity=".5">'+rep(31,i=>line('M-25 '+(88+i*3)+'Q60 '+(26+i*1.8)+' 152 '+(82+i*1.7)+'T405 '+(9+i*3),mid,.8))+'</g>';
s+='<circle cx="195" cy="65" r="52" fill="'+bg+'" opacity=".95"/><circle cx="195" cy="65" r="53" fill="none" stroke="'+mid+'" stroke-dasharray="2 4"/>';
s+='<g transform="translate(195 66)" stroke-linejoin="round" stroke-linecap="round">';
switch(k){
case 6:s+='<g font-family="Georgia,serif" text-anchor="middle" fill="'+ink+'"><text x="-18" y="12" font-size="50">A</text><text x="20" y="22" font-size="51">à</text></g>'+line('M-42 22Q-24 34 8 24M-2-26Q19-38 39-12',ink,1.4);break;
case 8:s+=rep(2,i=>'<g transform="scale('+(i?-1:1)+' 1) translate(-26 0)">'+P('M-13 30Q-26 8 -22 -12Q-10 -40 10 -23L20 -3L14 -1L13 13L4 13L5 30Z',mid+'88')+line('M-13 30Q-26 8 -22 -12Q-10 -40 10 -23L20 -3L14 -1L13 13L4 13L5 30',ink,2)+'</g>');break;
case 9:case 12:s+=rep(2,i=>'<g transform="translate('+(i*29-15)+' '+(i*28-16)+') scale('+(i?-1:1)+' 1)">'+P('M-26 -17H24V16H-8L-19 25V16H-26Z',i?ink:mid)+rep(3,j=>'<circle cx="'+(j*10-10)+'" r="2.4" fill="white"/>')+'</g>');break;
case 10:s+=rep(5,i=>line('M'+(-34+17*i)+' 28v-'+[12,34,25,48,68][i],i%2?mid:ink,9));break;
case 13:s+=line('M0 29Q-16 16 -39 21V-24Q-20-30 0-15Q20-30 39-24V21Q16 16 0 29V-15',ink,2)+rep(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+rep(4,j=>line('M9 '+(j*8-12)+'q11-5 23-4',mid,2))+'</g>');break;
case 14:s+=line('M-10-33H10V-10H33V10H10V33H-10V10H-33V-10H-10Z',ink,2)+line('M-44 0H-15L-9-5L-5 6L1-20L8 16L13 0H44',mid,2.4);break;
case 15:s+=rep(15,i=>line('M-74 '+(i-7)+'C-2 '+(-114+i*8)+' -15 '+(100-i*3)+' 74 0',i%2?ink:mid,1.2));break;
case 11:
case 1:
s+=P('M-15 41L-17 26Q-43 5 -34 -19C-20 -51 24 -41 27 -14L26 -8L35 6L27 8L25 22Q24 27 9 25L8 41Z',mid+'63')+line('M-15 41L-17 26Q-43 5 -34 -19C-20 -51 24 -41 27 -14L26 -8L35 6L27 8L25 22Q24 27 9 25L8 41',ink,2)+rep(9,i=>'<ellipse cx="-5" cy="-7" rx="'+(22-i*1.45)+'" ry="'+(11+i*1.35)+'" transform="rotate('+(i*19)+' -5 -7)" stroke="'+ink+'" fill="none" stroke-width=".95"/>');break;
case 7:case 2:
s+=rep(55,i=>{let x=(i-27)*3,h=2+Math.exp(-x*x/1800)*(23+16*sin(.26*x+k)+5*cos(.7*x));return line('M'+x+' '+(-h)+'V'+h,Math.abs(x)<40?ink:mid,1.9)});break;
case 3:
function tree(x,y,a,l,n){let X=x+cos(a)*l,Y=y+sin(a)*l;s+=line('M'+x+' '+y+'Q'+(x+cos(a)*l*.3)+' '+(y+sin(a)*l*.6)+' '+X+' '+Y,ink,n*.45+.45);if(n){tree(X,Y,a-.27-rand()*.5,l*.71,n-1);tree(X,Y,a+.27+rand()*.45,l*.71,n-1)}else s+='<ellipse cx="'+X+'" cy="'+Y+'" rx="2.7" ry="5.3" transform="rotate('+(a*57+90)+' '+X+' '+Y+')" fill="'+(rand()>.5?ink:mid)+'"/>'}
tree(0,40,-1.57,26,5);s+=line('M-21 41H21',ink,1.5);break;
case 4:s+=rep(30,i=>'<ellipse rx="39" ry="'+(12+4*cos(i))+'" stroke="'+ink+'" stroke-width=".95" fill="none" transform="rotate('+(i*6)+')"/>');break;
default:s+=rep(3,i=>'<g transform="translate('+(i*22-24)+' '+(i%2*17-11)+')"><circle r="23" stroke="'+ink+'" stroke-width="1.6" fill="'+mid+'50"/>'+rep(3,j=>'<circle cx="'+(j*8-8)+'" r="2" fill="'+ink+'"/>')+'</g>');}
s+='</g>';return s+'</svg>'}
docs.forEach(d=>d.art=banner(d));
