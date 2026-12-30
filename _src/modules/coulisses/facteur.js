Object.assign(paths,{
 prMail:'M2 5H22V19H2ZM2 5L12 13 22 5M3 18L9 11M21 18L15 11',
 prFolder:'M2 19V5H9L12 8H22V19ZM2 10H22',
 prCopy:'M8 8H20V21H8ZM4 16V3H15',
 prDown:'M12 3V16M7 11L12 16L17 11M3 16V21H21V16',
 prUpload:'M12 16V3M7 8L12 3L17 8M3 16V21H21V16'
});
function prScene(){
 return `<svg viewBox="0 0 540 240" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <defs>
 <linearGradient id="prMist"><stop stop-color="#dfF3ed"/><stop offset="1" stop-color="#dff3ed" stop-opacity="0"/></linearGradient>
 <g id="prFir" fill="#418581"><path d="M0 0l-10 23h5l-10 19h11l-16 20h40L5 42h10L5 23h5Z"/></g>
 </defs>
 <circle cx="358" cy="111" r="95" fill="#ffe5ab"/>
 <path fill="#fffdf3" d="M121 61q0-13 18-11 16-32 39-2 17-2 20 13ZM447 115q2-9 12-10 16-24 34-1 14 0 18 11Z"/>
 <path fill="#a2cfc7" d="M0 208L124 114 179 143 242 97 387 177 459 126 486 143 540 94V240H0Z"/>
 <path fill="#fffdf3" d="M79 148l45-34 45 24-25-3-7 12-15-16-18 17 2-12ZM415 157l44-31 27 17-22-5-3 10-10-11ZM504 127l36-33v27l-6-8-10 16 1-10Z"/>
 <path fill="#75b0a7" d="M0 171Q77 148 169 203Q241 151 350 191Q454 208 540 149V240H0Z"/>
 <path fill="#418581" d="M0 222Q94 182 225 220T540 191V240H0Z"/>
 <use href="#prFir" x="144" y="185"/><use href="#prFir" x="480" y="176"/><use href="#prFir" x="512" y="154"/>
 <path fill="url(#prMist)" d="M0 108H103V240H0Z"/>
 <path stroke="#367d79" stroke-width="1.8" stroke-dasharray="4 6" d="M256 155C113 193 75 84 127 92S103 166 48 94"/>
 <g transform="translate(22 51) rotate(12)" stroke="#276865" stroke-width="2"><path fill="#fffcf0" d="M0 0l60 11-27 10-6 15-6-12Z"/><path fill="#fcb888" d="M27 36l-6-12 17 3Z"/><path d="M1 1L33 21"/></g>
 <g class="prFlight" transform="translate(449 22)"><path stroke="#864730" stroke-width="2" d="M-9 49l5 14h8l6-14"/><path fill="#c67739" d="M-7 59H7L5 68H-5Z"/>
 <path fill="#df5837" d="M-9 53C-79-18 79-18 9 53Z"/><path fill="#fff0c7" d="M-6 53C-45-18 45-18 6 53Z"/><path fill="#ed7148" d="M-2 53C-16-18 16-18 2 53Z"/></g>
 <g fill="#172f44">
 <path d="M227 240Q208 168 270 139L348 144Q388 151 392 240Z"/>
 <path d="M252 200C166 228 209 149 173 156S188 243 253 225" stroke="#172f44" stroke-width="15"/>
 <path d="M237 97L226 36Q223 19 245 33L279 57H336L378 30Q390 23 388 41L380 98C403 192 208 195 237 97Z"/>
 </g>
 <path fill="#ed9983" d="M244 75l-8-35 33 24ZM354 62l25-20-5 34Z"/>
 <g transform="rotate(-7 306 61)" stroke="#162e46" stroke-width="3">
 <path fill="#157c7b" d="M250 57C193 11 403-12 364 52L355 69H264Z"/>
 <path fill="#174560" d="M253 52Q300 39 362 50L359 65H257Z"/>
 <path fill="#192d41" d="M254 64Q291 55 360 63Q330 90 254 64Z"/>
 <path stroke="#f8b745" d="M257 57Q296 45 361 56"/>
 <circle fill="#ffd47a" cx="307" cy="40" r="16"/><path stroke-width="2" d="M297 34H317V47H297ZM297 34L307 42 317 34"/></g>
 ${[274,339].map(x=>`<g transform="translate(${x} 104)"><circle r="19" fill="#ffce6f"/><ellipse cx="-3" rx="8" ry="15" fill="#11253b"/><circle cx="-6" cy="-6" r="3" fill="white"/></g>`).join('')}
 <path fill="#f29278" d="M298 118Q307 114 315 118L306 126Z"/>
 <path stroke="#fff1d2" stroke-width="2.3" d="M306 125q-4 12-14 3M306 125q4 12 14 3M258 125l-46-8m47 15-42 6M353 126l48-10m-48 18 47 5"/>
 <g transform="translate(202 153) rotate(-5 106 60)" stroke="#bd773e" stroke-width="2.5">
 <rect width="214" height="122" rx="7" fill="#fff8e6"/><path d="M2 118L106 39 212 118" fill="#ffeac3"/>
 <path d="M2 4L98 73Q107 80 116 73L212 4" fill="#fffdf7"/>
 <g transform="translate(107 68)" fill="#ffdfa1" stroke="none"><circle r="21" fill="#b63f30"/><circle cy="-2" r="17" fill="#dc5841"/>
 <path d="M-8 5Q0-11 8 5Q10 10 0 8Q-10 10-8 5"/><circle cx="-9" cy="-3" r="3"/><circle cx="9" cy="-3" r="3"/><circle cx="-3" cy="-8" r="3"/><circle cx="3" cy="-8" r="3"/></g></g>
 ${[239,376].map((x,i)=>`<g transform="translate(${x} ${i?146:158})"><rect rx="17" x="-22" y="-13" width="44" height="32" fill="#1d384d"/><path stroke="#547282" stroke-width="2" d="M-8 17V9M6 17V9"/></g>`).join('')}
 </svg>`
}
