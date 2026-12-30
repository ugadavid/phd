function paragraphes(items){
 const rows=[];
 for(const item of items){
  if(!item.str?.trim())continue;
  const x=item.transform[4],y=item.transform[5],size=Math.max(1,item.height);
  const old=rows.at(-1),str=item.str.replace(/[\u0000-\u001f]/g," ").trim();
  if(old&&Math.abs(old.y-y)<size*.27&&x-old.end<35&&x>=old.end-3){
   old.text+=(x-old.end>1.3?' ':'')+str;
   old.end=x+item.width;
  }else rows.push({x,y,size,end:x+item.width,text:str});
 }
 const out=[];let prev;
 for(const row of rows){
  const list=/^([•●▪◦‣\uE000-\uF8FF]|\d+[.)] )/u.test(row.text);
  const header=/^(Research objectives|Doctoral project description|Candidate profile|Supervision team|Expected results|Methodology and planned|Eligibility and PhD|References|Keywords|Planned secondment)/i.test(row.text);
  const breakBefore=!prev||list||header||prev.header||prev.y-row.y>1.7*row.size||prev.y-row.y<row.size*.5||Math.abs(row.x-prev.x)>28||Math.abs(row.size-prev.size)>1.5;
  if(breakBefore) out.push({text:row.text,header});
  else out.at(-1).text+=(prev.text.endsWith('-')?'':' ')+row.text;
  prev={...row,header};
 }
 return out;
}
