import {ortakKurulum} from "./ortak.js";
import {oku,yaz} from "./depolama.js";
ortakKurulum();
const form=document.querySelector("#rezervasyon-formu"), hataAlani=document.querySelector("#form-hatalari"), basari=document.querySelector("#form-basarisi"), notAlani=document.querySelector("#not"), sayac=document.querySelector("#not-sayaci"), talepAlani=document.querySelector("#talep-listesi");
const alanlar={adSoyad:document.querySelector("#ad-soyad"),eposta:document.querySelector("#eposta"),tarih:document.querySelector("#tarih"),kisiSayisi:document.querySelector("#kisi-sayisi"),not:notAlani,onay:document.querySelector("#onay")};
const bugun=new Date().toLocaleDateString("en-CA");alanlar.tarih.min=bugun;
function talepleriCiz(){talepAlani.replaceChildren();const talepler=oku("marea-talepler",[]);if(!talepler.length){const p=document.createElement("p");p.textContent="Henüz rezervasyon talebiniz yok.";talepAlani.append(p);}talepler.slice(0,5).forEach(t=>{const kart=document.createElement("article");kart.className="talep-karti";const p=document.createElement("p");p.textContent=`${t.adSoyad} · ${t.tarih} · ${t.kisiSayisi} kişi`;const not=document.createElement("p");not.textContent=t.not?"Not: "+t.not:"";const sil=document.createElement("button");sil.type="button";sil.className="cikar-dugmesi";sil.textContent="İptal et";sil.addEventListener("click",()=>{yaz("marea-talepler",oku("marea-talepler",[]).filter(x=>x.id!==t.id));talepleriCiz();});kart.append(p,not,sil);talepAlani.append(kart);});}
notAlani.addEventListener("input",()=>{sayac.textContent=notAlani.value.length+" / 200";sayac.classList.toggle("hatali",notAlani.value.length>200);});
form.addEventListener("submit",e=>{e.preventDefault();hataAlani.replaceChildren();basari.textContent="";Object.values(alanlar).forEach(a=>a.classList?.remove("hatali"));const ad=alanlar.adSoyad.value.trim(),eposta=alanlar.eposta.value.trim(),tarih=alanlar.tarih.value,kisi=Number(alanlar.kisiSayisi.value),not=alanlar.not.value.trim();const hatalar=[];function hata(alan,mesaj){alan.classList.add("hatali");hatalar.push(mesaj);}
if(ad.length<5||!ad.includes(" "))hata(alanlar.adSoyad,"Ad Soyad en az 5 karakter olmalı ve ad ile soyad içermelidir.");
if(!eposta.includes("@")||!eposta.includes("."))hata(alanlar.eposta,"Geçerli bir e-posta adresi girin.");
if(!tarih||tarih<bugun)hata(alanlar.tarih,"Tarih boş olamaz ve bugünden önce olamaz.");
if(!Number.isInteger(kisi)||kisi<1||kisi>12)hata(alanlar.kisiSayisi,"Kişi sayısı 1 ile 12 arasında tam sayı olmalıdır.");
if(not.length>200)hata(alanlar.not,"Not en fazla 200 karakter olabilir.");
if(!alanlar.onay.checked)hata(alanlar.onay,"Kişisel verilerin kullanımı için onay vermelisiniz.");
if(hatalar.length){const baslik=document.createElement("p");baslik.textContent="Lütfen aşağıdaki alanları düzeltin:";const ul=document.createElement("ul");hatalar.forEach(m=>{const li=document.createElement("li");li.textContent=m;ul.append(li);});hataAlani.append(baslik,ul);return;}
const yeni={id:Date.now(),adSoyad:ad,eposta,tarih,kisiSayisi:kisi,not};const talepler=oku("marea-talepler",[]);yaz("marea-talepler",[yeni,...talepler]);basari.textContent=`Sayın ${ad}, ${tarih} tarihi için ${kisi} kişilik masa talebiniz alındı.`;form.reset();sayac.textContent="0 / 200";talepleriCiz();});
talepleriCiz();
