import {oku} from "./depolama.js";
export function ortakKurulum() {
  console.log("BPR103 Ödev 1 | Halil İbrahim Bozacı | 260053037 | Bilgisayar Programcılığı");
  const govde=document.body, temaDugmesi=document.querySelector(".tema-dugmesi");
  if(oku("marea-tema","acik")==="koyu") govde.classList.add("koyu");
  function temaYazisi(){temaDugmesi.textContent=govde.classList.contains("koyu")?"Açık tema":"Koyu tema";}
  temaYazisi();
  temaDugmesi?.addEventListener("click",()=>{govde.classList.toggle("koyu");localStorage.setItem("marea-tema",govde.classList.contains("koyu")?"koyu":"acik");temaYazisi();});
  const nav=document.querySelector(".ana-nav"), navDugmesi=document.querySelector(".nav-ac");
  navDugmesi?.addEventListener("click",()=>{const acik=nav.classList.toggle("acik");navDugmesi.setAttribute("aria-expanded",String(acik));});
  const sepet=oku("marea-sepet",[]);
  const adet=sepet.reduce((toplam,satir)=>toplam+satir.adet,0);
  document.querySelectorAll(".sepet-adedi").forEach(el=>el.textContent=adet);
}
