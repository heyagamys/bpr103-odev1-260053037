export function oku(anahtar, varsayilan) {
  try { const kayit = localStorage.getItem(anahtar); return kayit ? JSON.parse(kayit) : varsayilan; }
  catch (hata) { console.warn("Bozuk kayıt temizlendi:", anahtar, hata); localStorage.removeItem(anahtar); return varsayilan; }
}
export function yaz(anahtar, deger) { localStorage.setItem(anahtar, JSON.stringify(deger)); }
