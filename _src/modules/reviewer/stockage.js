const rvKey=n=>'hodace.reviewer.1.'+n,rvEmpty=()=>({started:false,picks:[-1,-1,-1],letters:[],editing:false});
const rvFiles=[],rvBad=new Set();
let rvN=9,rvStep=0,rvQuiet=false;
function rvValid(d){
 const trio=(a,min)=>Array.isArray(a)&&a.length===3&&a.every(k=>Number.isInteger(k)&&k>=min&&k<3);
 return !!d&&typeof d.started==='boolean'&&typeof d.editing==='boolean'&&trio(d.picks,-1)&&Array.isArray(d.letters)&&d.letters.every(a=>trio(a,0))&&
 (d.started||(!d.letters.length&&d.picks.every(k=>k===-1)))&&(!d.editing||d.letters.length>0)
}
function rvFile(n=rvN){
 if(!rvFiles[n]){
 try{
 const raw=localStorage.getItem(rvKey(n)),d=raw===null?rvEmpty():JSON.parse(raw);
 if(!rvValid(d))throw Error();
 rvFiles[n]=d
 }catch{rvBad.add(n);rvFiles[n]=rvEmpty()}
 }
 return rvFiles[n]
}
function rvSave(n=rvN,remove=false){
 try{
 const s=remove?null:JSON.stringify(rvFile(n));
 if(remove)localStorage.removeItem(rvKey(n));else localStorage.setItem(rvKey(n),s);
 if(localStorage.getItem(rvKey(n))!==s)throw Error();rvBad.delete(n)
 }catch{rvBad.add(n)}
}
