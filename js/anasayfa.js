import {ortakKurulum} from "./ortak.js";
import {menu} from "./menuVerisi.js";
ortakKurulum();
const acilis=8,kapanis=23,saat=new Date().getHours(),rozet=document.querySelector("#aciklik-rozeti");
if(saat>=acilis&&saat<kapanis){rozet.textContent="Şu an açığız";rozet.classList.add("rozet-acik");}else{rozet.textContent=`Şu an kapalıyız · ${String(acilis).padStart(2,"0")}.00'de açılıyoruz`;rozet.classList.add("rozet-kapali");}
const oneriAlani=document.querySelector("#gunun-onerisi");let oncekiId=null;
function oneriyiGoster(){let secenekler=menu.filter(u=>u.id!==oncekiId);const urun=secenekler[Math.floor(Math.random()*secenekler.length)];oncekiId=urun.id;oneriAlani.replaceChildren();const img=document.createElement("img");img.src=urun.gorsel;img.alt=urun.ad;const icerik=document.createElement("div");icerik.className="oneri-icerik";const etiket=document.createElement("p");etiket.className="ust-etiket";etiket.textContent="BUGÜNÜN LEZZETİ";const ad=document.createElement("h3");ad.textContent=urun.ad;const aciklama=document.createElement("p");aciklama.textContent=urun.aciklama;const fiyat=document.createElement("strong");fiyat.textContent=urun.fiyat+" TL";icerik.append(etiket,ad,aciklama,fiyat);oneriAlani.append(img,icerik);}
oneriyiGoster();document.querySelector("#baska-oneri").addEventListener("click",oneriyiGoster);
const oneCikanlar=document.querySelector("#one-cikanlar");menu.filter(u=>u.yeni).forEach(u=>{const kart=document.createElement("article");kart.className="urun-karti";const img=document.createElement("img");img.src=u.gorsel;img.alt=u.ad;const ad=document.createElement("h3");ad.textContent=u.ad;const fiyat=document.createElement("p");fiyat.className="urun-fiyat";fiyat.textContent=u.fiyat+" TL";kart.append(img,ad,fiyat);oneCikanlar.append(kart);});
