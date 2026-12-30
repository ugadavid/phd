const rvHash=()=>rvStep===6?'#reviewer2-carnet':'#reviewer2-DC'+rvN+(rvStep?'-'+rvStep:'');
function rvRestore(n,s){
 rvN=Number.isInteger(n)&&n>=1&&n<=15?n:9;
 const d=rvFile();
 rvStep=Number.isInteger(s)&&s>=0&&s<=6?s:0;
 if(rvStep===6)return;
 if(rvStep===5&&!rvLast(d)||rvStep===4&&!rvComplete(d)||rvStep>=1&&rvStep<=3&&!d.started)rvStep=rvNext(d)
}
function rvRoute(){
 const m=location.hash.match(/^#reviewer2(?:-(carnet|DC(\d{1,2})(?:-([1-5]))?))?$/i);
 if(!m)return false;
 rvRestore(+m[2],m[1]?.toLowerCase()==='carnet'?6:+m[3]);setAtlas('reviewer');return true
}
function rvGo(n=rvN,s=0,push=true){
 rememberHere();rvRestore(n,s);setAtlas('reviewer');finishWalk(push);
 $('#rvTitle').focus({preventScroll:true});
 if(rvStep>0&&rvStep<6&&innerWidth<800)$('#rvWork').scrollIntoView({block:'start',behavior:'instant'})
}
