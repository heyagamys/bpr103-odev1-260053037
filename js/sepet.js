export function sepeteEkle(sepet, id) {
  const satir = sepet.find(urun => urun.id === id);
  if (satir && satir.adet >= 10) return sepet;
  return satir ? sepet.map(urun => urun.id === id ? {...urun, adet:urun.adet+1} : urun) : [...sepet,{id,adet:1}];
}
export function adetArtir(sepet,id) {
  const satir = sepet.find(urun => urun.id === id);
  if (!satir || satir.adet >= 10) return sepet;
  return sepet.map(urun => urun.id === id ? {...urun,adet:urun.adet+1} : urun);
}
export function adetAzalt(sepet,id) {
  const satir = sepet.find(urun => urun.id === id);
  if (!satir) return sepet;
  return satir.adet <= 1 ? sepet.filter(urun => urun.id !== id) : sepet.map(urun => urun.id === id ? {...urun,adet:urun.adet-1} : urun);
}
export function urunuCikar(sepet,id) { return sepet.filter(urun => urun.id !== id); }
export function sepetToplami(sepet,menu) {
  let adet=0,tutar=0;
  for (const satir of sepet) { const urun=menu.find(item=>item.id===satir.id); if(urun){adet+=satir.adet;tutar+=urun.fiyat*satir.adet;} }
  return {adet,tutar};
}
