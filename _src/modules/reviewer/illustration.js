paths.rvIcon='M14 3H4V21H20V12M8 8H12M8 12H10M8 16H11M13 14L14 10L20 4Q22 2 23 5L17 12Z';
function rvScene(decision=''){
 const sheet=(x,y,n)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x+(i%3)*3} ${y-10*i})"><rect rx="3" width="154" height="11" fill="${i%4?'#fff5cd':'#73bfbe'}" stroke="#99624b" stroke-width="1.2"/><path d="M10 5h64m8 0h22" stroke="#d6b990" stroke-width="1.5"/></g>`).join('');
 return `<svg class="rvScene" viewBox="0 0 760 460" aria-hidden="true">
 <defs>
 <linearGradient id="rvWall" x2="0.9" y2="1"><stop stop-color="#155274"/><stop offset="1" stop-color="#091f42"/></linearGradient>
 <linearGradient id="rvSun" x2="0" y2="1"><stop stop-color="#7b97c7"/><stop offset=".46" stop-color="#ffad83"/><stop offset=".78" stop-color="#ffdc99"/></linearGradient>
 <radialGradient id="rvLight"><stop stop-color="#ffd76a" stop-opacity=".45"/><stop offset="1" stop-color="#ffdf90" stop-opacity="0"/></radialGradient>
 <clipPath id="rvWin"><rect width="255" height="234" rx="90" x="30" y="13"/></clipPath>
 </defs>
 <rect width="760" height="460" fill="url(#rvWall)"/>
 <rect width="270" height="254" rx="99" x="22" y="5" fill="#0c253f"/>
 <g clip-path="url(#rvWin)">
 <rect width="310" height="265" fill="url(#rvSun)"/>
 <circle cx="171" cy="127" r="44" fill="#ffebbc"/>
 <path fill="#94779e" d="M0 148L64 112L118 154L199 85L268 144L300 112V236H0Z"/>
 <path fill="#ffe2c4" d="M162 116L199 85L239 119L200 101L207 117L189 104Z"/>
 <path fill="#545986" d="M0 167L49 123L125 184L159 149L189 175L260 132L328 201V266H0Z"/>
 <path fill="#2f466e" d="M0 163L47 182L85 153L206 202L265 165L314 206V263H0Z"/>
 <path stroke="#422b4a" stroke-width="7" d="M25 129H280M149 6v226"/>
 <g class="rvBalloon"><path d="M79 84L87 110H98L107 84" stroke="#68432e" stroke-width="2" fill="none"/>
 <path d="M80 89C24 10 162 12 105 89Z" fill="#eb5240"/><path d="M86 89Q60 43 92 33Q124 44 99 89Z" fill="#ffc140"/><path d="M91 89Q80 49 92 33Q103 49 95 89Z" fill="#fff1d2"/><rect x="85" y="103" width="15" height="12" rx="3" fill="#6c3c2a"/></g>
 </g>
 <path d="M0 239H314M502 114H760M528 228H760" stroke="#081e36" stroke-width="19"/>
 ${Array.from({length:11},(_,i)=>`<g transform="translate(${543+i*20} 104)"><rect y="-${65+i*7%30}" width="19" height="${65+i*7%30}" rx="2" fill="${['#bf5f52','#409593','#e5a450','#4976a8'][i%4]}"/><path d="M2 -54h15M2 -41h15M3 -12h13" stroke="#fddc99" stroke-width="2"/></g>`).join('')}
 <circle cx="635" cy="218" r="225" fill="url(#rvLight)"/>
 <path fill="none" stroke="#ef9c45" stroke-width="12" d="M725 304L738 180L650 121"/><path fill="#116760" d="M578 194Q560 124 619 113Q670 99 690 152Z" stroke="#ffc65f" stroke-width="6"/><ellipse cx="634" cy="174" rx="59" ry="10" transform="rotate(-20 634 174)" fill="#ffedaa"/>
 <path d="M692 151L578 191L505 324H760Z" fill="#ffe48e" opacity=".16"/>
 <path d="M0 313H760V460H0Z" fill="#a55340"/><path d="M0 333H760M0 378H760M0 437H760" stroke="#7f4037" stroke-width="3"/><path d="M0 323H760" stroke="#d97d4b" stroke-width="10"/>
 <path d="M262 316Q259 209 384 218Q518 197 548 323Z" fill="#674361"/>
 <path d="M265 316L285 252L332 226L384 317ZM517 312L493 241L434 233L400 320" fill="#973f49"/>
 <path fill="#fff0d9" d="M336 232L392 319L433 234Z"/>
 <path fill="#efb43e" d="M356 243L390 255L422 243L420 279L388 267L354 279Z"/>
 <path d="M254 158L245 36Q279 41 328 84Q373 64 438 80Q480 41 521 35L510 153C552 290 207 289 254 158Z" fill="#0b1c34" stroke="#34506b" stroke-width="3"/>
 <path d="M267 111L260 56L309 89ZM466 88L507 55L494 109Z" fill="#d87978"/>
 <g class="rvGlare">
 ${[321,440].map(x=>`<g transform="translate(${x} 153)"><ellipse rx="28" ry="31" fill="#ffd567"/><ellipse class="rvIris" rx="11" ry="24" fill="#071729"/><circle cx="-6" cy="-12" r="5" fill="#fff"/></g>`).join('')}
 <path d="M282 112L350 136L350 107H283ZM410 136L483 112V102H409Z" fill="#0b1c34"/>
 <path d="M284 116L347 136M415 136L478 116" stroke="#516581" stroke-linecap="round" stroke-width="6"/></g>
 <g fill="#bcfaff" fill-opacity=".09" stroke="#f9bf5a" stroke-width="6"><circle cx="324" cy="182" r="39"/><circle cx="438" cy="182" r="39"/><path d="M363 178Q380 163 399 178M284 169L242 146M478 169L519 145" fill="none"/></g>
 <path d="M296 183Q297 165 313 155M410 183Q411 165 427 155" fill="none" stroke="white" opacity=".56" stroke-width="5" stroke-linecap="round"/>
 <path d="M367 193Q381 185 395 193L381 205Z" fill="#ff9890"/>
 <path d="M368 218Q381 209 393 218" stroke="#ffedd1" stroke-width="3" fill="none"/>
 <path d="M280 195l-69 -8m73 17l-62 12M480 195l70 -8m-71 18l61 14" stroke="#ffe6cb" stroke-width="3" stroke-linecap="round"/>
 ${sheet(12,338,10)}${sheet(593,359,6)}
 <g transform="translate(35 291) rotate(-5)"><rect width="124" height="44" rx="4" fill="#ffe09b"/><text x="62" y="30" text-anchor="middle" fill="#8b382b" font-size="21" font-family="Georgia" font-weight="bold">URGENT</text></g>
 <g transform="translate(616 219)"><path d="M80 19Q147 1 124 48Q117 66 86 65" fill="none" stroke="#fff4e2" stroke-width="12"/><path d="M0 0H98Q98 88 77 88H22Q0 88 0 0" fill="#fff4e2"/><ellipse cx="49" rx="49" ry="10" fill="#d8ae6d"/><ellipse cy="2" cx="49" rx="42" ry="7" fill="#4a2731"/>
 <path class="rvSteam" d="M33 -18q-16 -12 0 -29t0 -29m28 55q-14 -14 0 -27t0 -30" fill="none" stroke="#fffae5" stroke-width="6" stroke-linecap="round" opacity=".7"/>
 <text x="49" y="54" text-anchor="middle" font-family="monospace" font-size="22" fill="#a32b2f" font-weight="bold">R. 2</text></g>
 <g transform="rotate(-6 364 372)"><rect x="185" y="305" width="362" height="149" fill="#ecbb76"/><rect x="175" y="297" width="362" height="149" fill="#fffbe8"/>
 <path d="M206 327H356M206 347H505M206 366H423M206 387H464M206 407H384" stroke="#91a5b4" stroke-width="7"/>
 <path class="rvSlash" pathLength="1" d="M250 375L415 352L303 371L427 369" stroke="#c63038" stroke-width="5" fill="none"/>
 </g>
 <ellipse cx="237" cy="307" rx="37" ry="29" fill="#112c49"/>
 <g class="rvPen"><path d="M399 337L572 217" stroke="#ffb238" stroke-width="26"/><path d="M393 343L574 217" stroke="#b01e31" stroke-width="19"/><path d="M402 342L369 360L391 332Z" fill="#ffde9a"/><path d="M369 360L383 348" stroke="#a42036" stroke-width="5"/><path d="M541 225L557 249" stroke="#fbce74" stroke-width="6"/></g>
 <ellipse cx="482" cy="286" rx="44" ry="32" fill="#142e49"/><path d="M216 316v13m19 -13v16M463 299l-3 13m21 -12v12" stroke="#506886" stroke-width="5" stroke-linecap="round"/>
 <g transform="rotate(-12 531 386)"><g class="rvSeal"><rect x="431" y="357" width="222" height="57" rx="6" fill="#fff6de" stroke="${decision==='ACCEPTÉ'?'#057663':'#bd2735'}" stroke-width="5"/>
 <text x="542" y="396" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="32" fill="${decision==='ACCEPTÉ'?'#057663':'#bd2735'}">${decision||'À RELIRE'}</text></g></g>
 </svg>`
}
