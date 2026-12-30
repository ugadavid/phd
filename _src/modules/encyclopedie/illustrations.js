Object.assign(paths,{
 enBook:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 1M5 13l4 1M15 10l4-1M15 14l4-1',
 enDice:'M3 6Q3 3 6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18ZM7 7h.5v.5H7ZM16 7h.5v.5H16ZM11.75 11.75h.5v.5h-.5ZM7 16h.5v.5H7ZM16 16h.5v.5H16Z',
 enNodes:'M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 6l5 5M14 11l5-5M6 19l5-5M18 19l-5-5M2 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 enClock:'M3 12a9 9 0 1 0 9-9 10 10 0 0 0-8 4M3 2v6h6M12 7v5l4 3',
 enCat:'M3 11 3 3 9 7Q12 6 15 7L21 3 21 11Q24 21 12 21T3 11ZM5 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0M13 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0M11 13h2',
 enArrow:'M4 12h16M14 6l6 6-6 6',enPlay:'M6 4l13 8L6 20Z',enPause:'M8 5v14M16 5v14'
});
function enLibrary(){
 const palette=['#2f6466','#db7345','#8da789','#eaba60','#365477','#b65447','#f1cd89','#658587'];
 const books=(x,y,n,seed)=>Array.from({length:n},(_,i)=>{
 const h=46+(seed+13*i)%23,w=11+(i*3+seed)%6;
 return `<g transform="translate(${x+i*16} ${y-h})"><rect rx="2" width="${w}" height="${h}" fill="${palette[(seed+i*3)%8]}"/><path stroke="#fff1bc" opacity=".69" stroke-width="2" d="M2 6h${w-4}M2 10h${w-4}M2 ${h-6}h${w-4}"/><path stroke="#ffdfa1" opacity=".8" d="M${w/2} 16v14"/></g>`
 }).join('');
 const stack=(x,y,w,c,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0H${w}Q${w-5} 7 ${w} 14H0Z" fill="#ffefc2"/><path d="M${w} 0H2Q-8 7 2 14H${w}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 5H${w-6}M4 9H${w-8}" stroke="#dbb477"/></g>`;
 return `<svg class="enLibrary" viewBox="0 0 620 324" fill="none" aria-hidden="true">
 <defs>
 <linearGradient id="enSky" x2="0" y2="1"><stop stop-color="#90c6db"/><stop offset="1" stop-color="#fff5ce"/></linearGradient>
 <linearGradient id="enWood" x2="0" y2="1"><stop stop-color="#96563b"/><stop offset="1" stop-color="#59352f"/></linearGradient>
 <linearGradient id="enFade"><stop stop-color="#fff4dd"/><stop offset=".93" stop-color="#fff4dd" stop-opacity="0"/></linearGradient>
 <linearGradient id="enCoat" x2=".8" y2="1"><stop stop-color="#273f59"/><stop offset="1" stop-color="#0b1c34"/></linearGradient>
 <clipPath id="enArch"><path d="M83 249V126a122 122 0 0 1 244 0V249Z"/></clipPath>
 </defs>
 <path d="M0 0H620V324H0Z" fill="#f3d9aa"/>
 <path d="M66 248V126a139 139 0 0 1 278 0V248Z" fill="#e1ae70" stroke="#fff0c9" stroke-width="7"/>
 <g clip-path="url(#enArch)"><path d="M65 0H339V260H65Z" fill="url(#enSky)"/>
 <circle cx="153" cy="106" r="36" fill="#fff5c3"/>
 <path d="M71 99q7-20 23-11 13-27 31-4 22-4 25 15M240 126q8-11 17-8 7-20 26-9 13-5 24 17" fill="#fffbeb" opacity=".9"/>
 <path d="M54 211L121 124 148 157 199 106 233 153 261 137 313 171 344 160V252H54Z" fill="#789bb6"/>
 <path d="M99 152L121 124 143 151 123 143 116 153 114 143ZM164 141L199 106 232 152 201 131 194 147 188 130Z" fill="#fff8e4"/>
 <path d="M54 164L134 191 182 158 253 190 335 152V270H54Z" fill="#588d99"/><path d="M83 183L143 205 201 195 274 210 340 187V259H83Z" fill="#326e75"/>
 ${Array.from({length:12},(_,i)=>`<g transform="translate(${97+i*16} ${210+(i*17)%19})"><rect width="15" height="32" fill="${i%2?'#f6d395':'#fff0cf'}"/><path d="M-2 1L7 -7 17 1Z" fill="#b55b40"/><path d="M4 5v5M10 5v5" stroke="#466373" stroke-width="3"/></g>`).join('')}
 <g class="enFloat"><path d="M239 88C218 68 224 45 248 45S277 69 257 88Z" fill="#da5332"/>
 <path d="M242 88C229 68 232 45 248 45S267 69 254 88Z" fill="#fff1bc"/><path d="M246 88Q238 58 248 45Q258 58 250 88Z" fill="#ff9442"/>
 <path d="M239 88l5 8h8l5-8Z" stroke="#764530"/><path d="M242 95h12l-2 7h-8Z" fill="#754633"/></g>
 <path d="M193 -2V254M79 126H335" stroke="#ffeba8" stroke-width="7"/><path d="M196 0V249M79 129H335" stroke="#a56c4e" stroke-width="2"/>
 </g>
 <path d="M64 248H355V263H64Z" fill="#c2844d"/><path d="M66 249H347" stroke="#ffe0a0" stroke-width="5"/>
 <rect width="201" height="324" x="419" fill="url(#enWood)"/>
 ${[68,150,232,314].map((y,i)=>`<rect x="424" y="${y-71}" width="207" height="69" fill="#412c31"/>${books(425,y,13,i*7+1)}<rect x="413" y="${y}" width="210" height="12" rx="2" fill="#b57142"/><path d="M413 ${y}H620" stroke="#f4b665" stroke-width="4"/>`).join('')}
 <rect x="407" width="17" height="324" fill="#995331"/><path d="M408 0v324M421 0v324" stroke="#df9256" stroke-width="3"/>
 <rect width="192" height="324" fill="url(#enFade)"/>
 <path d="M0 321Q175 292 620 299V324H0Z" fill="#d79c62"/><path d="M73 318Q333 304 615 313" stroke="#996046" stroke-width="3"/>
 <path d="M273 324L306 188H392L431 324M298 242H407M286 287H421" stroke="#864730" stroke-width="14" stroke-linejoin="round"/>
 <path d="M272 324L305 185H391L430 324M298 240H407M286 285H421" stroke="#eeaa52" stroke-width="8" stroke-linejoin="round"/>
 <path d="M319 196l-23 128M378 196l24 128" stroke="#9c5630" stroke-width="7"/>
 <rect x="278" y="185" width="139" height="15" rx="4" fill="#914c2b"/><rect x="276" y="182" width="143" height="10" rx="4" fill="#ffce76"/>
 <g class="enTail"><path d="M402 167C456 176 435 246 480 233S452 169 494 166" stroke="#0c1e35" stroke-width="19" stroke-linecap="round"/><path d="M462 212l-16 7M471 223l-8 16M477 191l16-6" stroke="#33465d" stroke-width="7"/></g>
 <ellipse cx="349" cy="158" rx="62" ry="48" fill="url(#enCoat)"/>
 <path d="M295 166Q288 192 306 212Q319 219 325 206L320 171M391 163Q405 190 389 211Q375 220 368 206L370 173" fill="#13243c"/>
 <g class="enHead"><path d="M284 77L276 11Q293 8 324 36Q349 27 374 35Q394 11 419 9L414 80C442 164 258 166 284 77Z" fill="url(#enCoat)" stroke="#0b1c34" stroke-width="4" stroke-linejoin="round"/>
 <path d="M287 25L292 59 311 43ZM406 23L384 42 407 56Z" fill="#e39082"/>
 <path d="M329 36l8 13M350 33v13M369 36l-7 12" stroke="#435268" stroke-width="6" stroke-linecap="round"/>
 ${[318,376].map(x=>`<g transform="translate(${x} 82)"><g class="enBlink"><ellipse rx="15" ry="18" fill="#ffd867"/><ellipse cx="-4" cy="-1" rx="7" ry="14" fill="#08182c"/><circle cx="-7" cy="-6" r="3" fill="white"/></g><circle cy="6" r="26" fill="#d1ffff" fill-opacity=".09" stroke="#fec55a" stroke-width="4"/><path d="M-19 4Q-16-9-5-12" stroke="#fff9dc" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
 <path d="M344 86Q347 81 350 86M292 85L278 75M402 85L417 75" stroke="#fec55a" stroke-width="4"/>
 <path d="M340 105Q347 101 354 105L347 112Z" fill="#ffa199"/>
 <path d="M347 112q-3 8-11 4m11-4q3 8 11 4M299 107l-39-5m40 11-35 9M394 106l39-5m-38 11 33 8" stroke="#fff4cf" stroke-width="2" stroke-linecap="round"/></g>
 <path d="M321 128L346 135 373 126 371 150 347 141 324 149Z" fill="#e86144"/><circle cx="347" cy="138" r="7" fill="#ffa55c"/>
 <g transform="rotate(-8 350 170)"><path d="M293 141L347 154 402 141V187L347 200 293 187Z" fill="#ffebbc" stroke="#663623" stroke-width="3"/><path d="M290 146L347 158 405 146V190L347 204 290 191Z" fill="#08716c" stroke="#164253" stroke-width="3"/><path d="M347 158V202M296 154L340 163V196L296 185ZM355 163L398 154V184L355 196Z" stroke="#ffcf70" stroke-width="2"/>
 <path d="M375 164l3 7 8 1-7 5 1 7-6-4-7 4 2-8-6-4 8-1Z" fill="#ffdc8c"/>
 <ellipse cx="293" cy="166" rx="12" ry="14" fill="#23374d"/><ellipse cx="402" cy="165" rx="12" ry="14" fill="#23374d"/></g>
 ${stack(127,290,106,'#185368',-1)+stack(141,272,95,'#cb6039',1)+stack(150,255,90,'#46826d',-1)+stack(467,292,135,'#be503d',0)+stack(455,275,126,'#1c5364',-2)+stack(478,254,123,'#d98c37',2)}
 <g stroke="#267469" stroke-width="3"><path d="M113 300Q122 241 81 216M115 276Q119 241 142 218" /><path d="M116 268Q80 273 71 244 98 239 116 268M99 232Q69 229 72 201 96 205 99 232M114 263Q122 215 150 213 155 249 114 263M123 245Q109 221 129 196 143 213 123 245" fill="#418775"/></g>
 <path d="M89 273h48l-6 34H97Z" fill="#d2643f"/><path d="M86 273h54" stroke="#feaa65" stroke-width="8"/>
 <g fill="#fff5b6">${[[268,54],[432,125],[246,178],[468,38],[197,272],[532,243]].map(([x,y])=>`<path class="enSpark" transform="translate(${x} ${y})" d="M0-10Q1-1 8 0 1 1 0 10 -1 1-8 0 -1-1 0-10"/>`).join('')}</g></svg>`
}
