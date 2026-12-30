// Ce choix intervient avant la première lecture d’un atelier, même avec une adresse invalide.
const prParams=new URLSearchParams(location.search).getAll('profil'),prGuest=prParams.length>0;
function prStorage(key){
 if(!prGuest)return {
  getItem:k=>window[key].getItem(k),setItem:(k,v)=>window[key].setItem(k,v),removeItem:k=>window[key].removeItem(k)
 };
 const data=new Map();
 return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}
}
const atlasLocal=prStorage('localStorage'),atlasSession=prStorage('sessionStorage');
