function bridges(d){const raw='<div class="bridge">'+vtButton('Home',icon('vtClock')+' Mes 36 mois',d.id)+uneLink(d.id)+frLink(d.id)+cxLink(d.id)+ilLink(d.id)+pnBtn('Filter',icon('pnIcon')+' Ses 14 ponts',d.id)+([6,12].includes(d.id)?nrBtn('Home',icon('nrIcon')+' L’évolution d’une langue'):'')+jtLink(d.id)+rvLink(d.id)+acLink(d.id)+mvBtn('Home',icon('mvHouse')+' Ma vie à '+d.city,d.id)+iqBtn('From',icon('iqGlass')+' Enquêter',d.id)+kgBtn('From',icon('kgTree')+' Mes connaissances',d.id)+fxLink(d.id)+b('hcTeam',icon('human')+' Équipe','outline',tagAttr(d.id))+labBtn('Open',icon('lab')+' Essayer au labo',d.id)+b('openB',icon('book')+' Bibliographie','outline',tagAttr(d.id))+b('map',icon('map')+' Voir les séjours','outline',tagAttr(d.id))+b('sky',icon('sky')+' Liens scientifiques','outline',tagAttr(d.id))+'</div>';
 if(!coActive.hidden.length&&!Object.keys(coActive.modes).length)return raw;
 const tmp=document.createElement('template');tmp.innerHTML=raw;
 for(const el of tmp.content.querySelectorAll('[data-act]'))if(!coInDetail(coTarget(el)))el.remove();
 return tmp.content.querySelector('button')?tmp.innerHTML:''
}
