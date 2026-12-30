Object.assign(paths,{
 pvScreen:'M2 4H22V18H2ZM12 18V21M7 21H17',pvPhone:'M6 4Q6 2 8 2H16Q18 2 18 4V20Q18 22 16 22H8Q6 22 6 20ZM11 19H13',
 pvCycle:'M4 10A8.5 8.5 0 1 1 6 18M4 4V10H10',pvNode:'M2 9H8V15H2ZM16 3H22V9H16ZM16 15H22V21H16ZM8 12H12V6H16M12 12V18H16'
});
function pvScene(){
 return `<svg aria-hidden="true" viewBox="0 0 330 136" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <circle cx="163" cy="85" r="84" fill="#cce9ef"/><circle cx="264" cy="44" r="35" fill="#ffe3a3"/>
 <path d="M1 103L67 37 96 65 135 30 220 86 282 52 330 105" fill="#a2c9d5"/>
 <path d="M45 59l22-22 18 18-14-4-3 8-7-8ZM111 52l24-22 32 21-26-8-7 12-6-10Z" fill="#fff"/>
 <path d="M17 106H313" stroke="#214b68" stroke-width="8"/>
 ${[18,122,226].map((x,i)=>`<g transform="translate(${x} ${i===1?10:29}) rotate(${[ -6,0,6 ][i]} 43 40)">
 <path stroke="#17304c" stroke-width="8" d="M43 52V${i===1?89:70}m-14 0h28"/>
 <rect width="86" height="59" rx="8" fill="#193853"/>
 <rect x="5" y="5" width="76" height="47" rx="4" fill="${['#f5fbff','#f2fff8','#21304c'][i]}"/>
 ${i===0?'<path d="M9 42L30 17 45 32 57 23 77 44Z" fill="#80b3cc"/><path d="M9 45L33 32 42 39 61 33 77 46Z" fill="#18837a"/><circle cx="65" cy="15" r="7" fill="#ffb854"/>':i===1?
 '<path stroke="#369185" stroke-width="2.5" d="M21 27H43V15H64M43 27V40H64"/><g fill="#177b71"><circle cx="21" cy="27" r="6"/><circle cx="64" cy="15" r="5"/></g><circle cx="64" cy="40" r="5" fill="#ea805a"/>':
 '<path d="M13 16H35m7 0h8M18 24H30m5 0h26M18 32H45m6 0h14M13 40H26" stroke="#83e9cb" stroke-width="3"/><path d="M57 16H71M34 40H46" stroke="#ffb75d" stroke-width="3"/>'}
 <circle cx="74" cy="55" r="1.5" fill="#8fead7"/></g>`).join('')}
 <g transform="translate(95 54)">
 <path d="M63 61Q101 87 133 63T179 63" stroke="#172c46" stroke-width="12"/>
 <path fill="#172c46" d="M30 82Q25 68 42 56C19 49 18 25 22 0Q24-6 44 12Q58 8 75 13L96 0Q103 31 94 49Q88 57 78 59Q93 68 92 82Z"/>
 <path fill="#f3a681" d="M28 18L27 6 38 15ZM83 15L93 6 92 19Z"/>
 <g stroke="#ffca68" stroke-width="3"><circle cx="43" cy="34" r="13"/><circle cx="77" cy="34" r="13"/><path d="M56 34q4-6 8 0"/></g>
 <g fill="#ffe0a0"><ellipse cx="46" cy="33" rx="4" ry="7"/><ellipse cx="80" cy="33" rx="4" ry="7"/></g>
 <path d="M55 44h10l-5 5Z" fill="#f99686"/><path d="M36 49L9 46m27 7-25 3m73-8 26-3M84 52l24 5" stroke="white" stroke-width="1.6"/>
 <path d="M39 64H84L75 81H48Z" fill="#0c776f"/><path d="M59 66v13m-6-10h13" stroke="#f8cb7d" stroke-width="3"/>
 </g></svg>`
}
