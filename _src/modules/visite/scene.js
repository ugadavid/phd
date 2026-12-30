// Le professeur, son amphithéâtre alpin et un passager clandestin.
function vuProfessor(){
 return `<button type="button" class="vuProf" data-act="vuCat" aria-expanded="false" aria-controls="vuAside" aria-label="Le mot du professeur Chat">
 <svg viewBox="0 0 360 142" aria-hidden="true">
 <circle cx="216" cy="79" r="73" fill="#ffe2aa"/>
 <path fill="#bddce0" d="M0 142 89 56 113 78 144 37 215 103 285 46 360 108V142Z"/>
 <path fill="#fffdf5" d="M60 85 89 56 113 78 144 37 180 71 149 56 140 70 134 61 113 86 89 70 88 78Z"/>
 <path fill="#7fb6bb" d="M4 142 103 99 128 111 195 76 252 92 320 63 360 81V142Z"/>
 <path fill="#32797e" d="M93 142Q127 113 181 116T287 99L360 85V142Z"/>
 <g class="vuFlight" transform="translate(48 28)"><path fill="#db592b" d="M-9 20C-49-25 49-25 9 20Z"/><path fill="#fff2ca" d="M-4 20Q-15-13 0-13T4 20Z"/><path d="M-7 20L-4 28H4L7 20M-4 31H4" fill="none" stroke="#67432d" stroke-width="2"/></g>
 <g fill="#18354b" stroke-linecap="round">
 <path d="M186 136Q185 87 221 82Q259 79 267 136Z"/><path fill="#fff" d="M203 91L222 119 239 91Z"/>
 <path fill="#dd6534" d="M209 94L234 105V93L209 105Z"/>
 <path d="M179 66L173 22 198 39Q215 33 233 39L258 22 253 69C258 108 171 106 179 66Z"/>
 <path d="M180 36L191 46 182 51M251 36L241 46 250 51" fill="#ee967b"/>
 <path d="M189 30V17H244V32Q216 24 189 30M161 15L215 1 270 16 215 27Z"/>
 <path d="M215 14L263 16V41" fill="none" stroke="#efa62d" stroke-width="2"/><path fill="#efa62d" d="M259 46L263 33 267 46Z"/>
 ${[199,234].map(x=>`<circle cx="${x}" cy="63" r="15" stroke="#ffca59" stroke-width="2.8"/><ellipse cx="${x}" cy="62" rx="8" ry="9" fill="#fff5ce"/><ellipse cx="${x-2}" cy="63" rx="4" ry="6"/><circle cx="${x}" cy="60" r="1.7" fill="white"/>`).join('')}
 <path stroke="#ffca59" stroke-width="3" d="M214 62H219"/><path fill="#ffae91" d="M211 76H222L216 81Z"/>
 <path d="M216 81Q212 87 207 82M216 81Q220 87 225 82M189 77L165 73M189 81L168 86M244 77L267 73M244 81L267 86" fill="none" stroke="#fff1d2" stroke-width="1.7"/>
 <path stroke="#18354b" stroke-width="14" d="M203 113Q177 122 159 99" fill="none"/>
 <path stroke="#86412e" stroke-width="3" d="M164 109L86 50"/><circle cx="86" cy="50" r="4" fill="#d85327"/><circle cx="156" cy="101" r="10"/>
 <path fill="#af542d" d="M171 122H274V142H171Z"/><path stroke="#eb9552" stroke-width="7" d="M166 121H279"/>
 <circle cx="248" cy="119" r="9"/><path d="M212 135Q218 132 223 136Q228 132 234 135" stroke="#ffdc90" stroke-width="3" fill="none"/>
 </g></svg></button>`
}
function vuMap(stops,travel=false){
 const close=!!stops,marks=stops||cities.slice(0,7).map((_,i)=>i);
 const bg=geo.map(([code,path])=>`<path fill="${['ESP','FRA','ITA','ROU'].includes(code)?'#b7dbce':'#dae4dc'}" stroke="#fff" fill-rule="evenodd" d="${path}"/>`).join('');
 function arc(a,b,active){
  const [x,y]=coords[a],[u,v]=coords[b];
  return `<path d="M${x} ${y} Q${(x+u)/2-52} ${(y+v)/2-8} ${u} ${v}" fill="none" stroke="${active?'#ba441d':'#256080'}" stroke-width="${active?4:2}" stroke-dasharray="6 4"/>`
 }
 const arcs=close?marks.slice(1).map((n,i)=>arc(marks[0],n,i+1===vu.stop)).join(''):travel?trips.map((t,i)=>t.map(([n])=>arc(origin(docs[i]),n,true)).join('')).join(''):'';
 return `<svg class="vuMap" viewBox="${close?'103 188 433 304':travel?'100 40 692 484':'136 166 660 410'}" role="img" aria-label="${close?'Mobilités du DC7 depuis Barcelone':'Réseau européen HODACE'}">${bg}${arcs}
 ${marks.map((n,i)=>{
 const [x,y,lx,ly]=coords[n],on=close&&i===vu.stop;
 return `<circle cx="${x}" cy="${y}" r="${on?10:6}" fill="${on?'#c9491c':'#174769'}" stroke="white" stroke-width="2"/>${close||[0,1,6].includes(n)?`<text x="${close?x+17:lx}" y="${close?y+6:ly}" text-anchor="${close?'start':'middle'}" fill="#183951" stroke="#f9fcff" stroke-width="5" paint-order="stroke" font-size="${close?18:26}" font-weight="700">${cities[n]}</text>`:''}`
 }).join('')}</svg>`
}
function vuSky(ids){
 return `<svg class="vuSky" viewBox="0 0 440 224" role="img" aria-label="Projets en commun · ${ids.map(i=>'DC'+i).join(', ')}">
 ${rep(88,i=>`<circle fill="#c4e7fa" cx="${(i*181)%439}" cy="${i*i*71%224}" opacity=".57" r="${.4+i%4*.3}"/>`)}
 <g stroke-width="2" fill="none"><ellipse rx="135" ry="81" cx="156" cy="112" stroke="#62d8c6"/><ellipse rx="135" ry="81" cx="284" cy="112" stroke="#ffb057"/></g>
 <g fill="white" text-anchor="middle" font-size="17" font-weight="bold"><text x="88" y="118">IA</text><text x="350" y="118">Méthode</text>
 ${ids.map((n,i)=>`<g transform="translate(220 ${112+46*(i-(ids.length-1)/2)})"><rect x="-32" y="-19" width="64" height="38" rx="19" fill="#fff4cc"/><text y="6" fill="#113651">DC${n}</text></g>`).join('')}</g></svg>`
}
