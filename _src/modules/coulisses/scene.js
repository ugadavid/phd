Object.assign(paths,{coKnobs:'M4 3v9m0 5v4M12 3v4m0 5v9M20 3v10m0 5v3M1 12h6v5H1ZM9 7h6v5H9Zm8 6h6v5h-6Z'});
function coScene(){
 const lights=['#79dbc3','#fbbe65','#ee8768','#79dbc3','#f9d487','#80cbe3','#ef7856'];
 return `<svg viewBox="0 0 620 270" aria-hidden="true" fill="none">
 <defs>
 <linearGradient id="coSky" x2="0" y2="1"><stop stop-color="#122f50"/><stop offset="1" stop-color="#4f98aa"/></linearGradient>
 <linearGradient id="coVelvet"><stop stop-color="#882943"/><stop offset=".46" stop-color="#de634b"/><stop offset="1" stop-color="#76283d"/></linearGradient>
 <linearGradient id="coBlend"><stop stop-color="#fff3dc"/><stop offset="1" stop-color="#fff3dc" stop-opacity="0"/></linearGradient>
 <linearGradient id="coLight" x2="0" y2="1"><stop stop-color="#ffeac1" stop-opacity=".55"/><stop offset="1" stop-color="#ffeac1" stop-opacity="0"/></linearGradient>
 </defs>
 <path fill="url(#coSky)" d="M0 0h620v270H0z"/>
 ${Array.from({length:34},(_,i)=>`<circle cx="${(i*137)%602}" cy="${(i*31)%145}" r="${i%3*.55+.6}" fill="#fbe7b3"/>`).join('')}
 <circle cx="203" cy="97" r="52" fill="#ffe1a0" opacity=".14"/><circle cx="203" cy="97" r="40" fill="#ffdfa1"/>
 <path fill="#94b8bf" d="M0 167 104 73 145 116 171 84 225 145 269 107 382 181H0"/>
 <path fill="#fff5da" d="m138 124 33-40 29 33-20-10-12 8-5-14-10 18zM239 133l30-26 26 18-21-3-7 7-5-10z"/>
 <path fill="#38697c" d="M0 185 103 138 162 169 256 133 332 183 516 117 620 146V270H0Z"/>
 <path fill="#204961" d="M0 162Q130 153 240 184T540 145V270H0Z"/>
 <g class="coBall"><path fill="#ea6a40" d="M217 32a23 23 0 1 1 43-3q-2 12-16 24h-11q-13-11-16-21"/><path fill="#fff5cf" d="M238 1q-26 10-4 52h9q23-41-5-52"/><path fill="#f8a044" d="M238 1q-10 13-2 52h5q9-40-3-52"/><path d="m233 52 3 8h6l3-8" stroke="#fff1d2"/><path fill="#9e5534" d="M234 59h10l-2 7h-6Z"/></g>
 <path d="M0 0H620V12H0z" fill="#0c223d"/>
 <g transform="translate(144 13) rotate(-23)"><path fill="url(#coLight)" d="m0 15-46 171h157L31 15Z"/><rect width="34" height="22" rx="4" fill="#15243a"/><rect y="20" width="34" height="6" rx="3" fill="#ffe5ab"/></g>
 <g fill="url(#coVelvet)">${[0,1,2,3].map(i=>`<path transform="translate(${496+i*33} 0)" d="M-20 0H40Q22 110 68 144L34 151Q-10 80-20 0"/>`).join('')}
 <path d="M541 138Q487 194 478 270H620V92Z"/><path d="M560 134Q511 215 524 270H620V109Z"/><path d="M584 103Q552 198 578 270H620V90Z"/></g>
 <path d="M539 142Q586 151 628 117" stroke="#ebb856" stroke-width="14"/><path d="M549 137Q512 153 534 204" stroke="#ffe0a2" stroke-width="4"/><path d="m534 192-5 25 18-6Z" fill="#ffd484"/>
 <path fill="url(#coBlend)" d="M0 0H167V270H0Z"/>
 <path d="M427 219C502 240 479 161 510 173" stroke="#112640" stroke-width="22" stroke-linecap="round"/>
 <path fill="#10243d" d="M302 230Q300 142 349 119H396Q442 148 448 224Z"/>
 <path fill="#22978d" d="m336 148 37 22 33-24-9 68-46-2Z"/>
 <path fill="#ed6b42" d="m352 156 23 10 24-12-2 24-22-9-24 10Z"/><circle fill="#ffc365" cx="375" cy="167" r="6"/>
 <g class="coHead">
 <path d="M298 65Q364-19 447 62" stroke="#0a1c30" stroke-width="15"/>
 <path d="M298 65Q364-19 447 62" stroke="#e69f4c" stroke-width="6"/>
 <path fill="#102138" stroke="#071a2d" stroke-width="4" stroke-linejoin="round" d="M293 72 286 10Q312 13 339 46Q370 35 405 45 423 20 455 10L450 83C471 185 267 183 293 72Z"/>
 <path fill="#e28272" d="m297 24 30 25-26 13zm148 0-30 25 26 13Z"/>
 <path stroke="#33445a" stroke-width="5" stroke-linecap="round" d="m357 45 5 10m10-12v10m13-9-4 10"/>
 ${[334,407].map(x=>`<g transform="translate(${x} 88)"><g class="coEyes"><ellipse rx="23" ry="25" fill="#ffd776"/><ellipse cx="-5" cy="2" rx="12" ry="20" fill="#0b1c31"/><circle cx="-10" cy="-7" r="6" fill="white"/><circle cx="-1" cy="7" r="2" fill="white"/></g><circle r="30" stroke="#ffbb55" stroke-width="4"/></g>`).join('')}
 <path d="M364 88Q370 79 377 88M304 89l-16-10m149 10 16-11" stroke="#ffbb55" stroke-width="4"/>
 <path d="m363 105q7-4 15 0l-8 7Z" fill="#ff9388"/>
 <path stroke="#ffedcd" stroke-width="2.4" d="M359 116q6 5 11-2 5 7 11 2m-65-5-51-6m56 13-49 10m153-17 52-6m-57 13 47 10"/>
 ${[279,440].map(x=>`<rect x="${x}" y="66" width="25" height="46" rx="12" fill="#da8340" stroke="#09192b" stroke-width="5"/><rect x="${x+6}" y="74" width="10" height="30" rx="5" fill="#f9bd65"/>`).join('')}
 <path d="M451 108Q447 135 401 130" stroke="#06172d" stroke-width="6"/><rect x="387" y="123" width="24" height="13" rx="6" fill="#435b6d" stroke="#071c31" stroke-width="3"/></g>
 <path fill="#9e5032" d="m166 213 47-22h262l78 42-5 37H172Z"/>
 <path fill="#213954" stroke="#df9257" stroke-width="5" d="m162 231 48-39h267l75 45Z"/>
 <path fill="#132a44" d="M167 234 553 239V270H167Z"/>
 ${lights.map((color,i)=>`<g transform="translate(${224+i*40} 201)"><circle cy="47" r="5" fill="${color}"/><path stroke="#0a1b2f" stroke-width="6" stroke-linecap="round" d="m0 4-6 18"/><rect fill="${color}" x="-12" y="${i%3*6+3}" width="19" height="8" rx="3"/></g>`).join('')}
 <g fill="#132942"><ellipse cx="314" cy="194" rx="28" ry="18"/><ellipse cx="437" cy="195" rx="25" ry="18"/></g><path stroke="#405570" stroke-width="3" d="m304 202 1 8m8-7v9m116-9v8m10-9v9"/>
 <path stroke="#f4dcbb" stroke-width="5" d="m493 219-9-37"/><circle cx="484" cy="181" r="13" fill="#ef6248"/><circle cx="480" cy="176" r="4" fill="#ffb38b"/>
 </svg>`
}
