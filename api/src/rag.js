// Basit anahtar sözcük eşleşmesiyle parça seçimi (gömme/vektör yok).
// Başlangıç yöntemi: belge sayısı artınca gömme tabanlı aramaya geçilebilir.

const ETKISIZ = new Set(
  'acaba ama bir bu da de daha en gibi hangi ile için ki mi mı mu mü ne nasıl nedir nerede o olan olarak şu ve veya ya var yok ben biz'.split(' '),
);

export function sozcukler(metin) {
  return (metin || '')
    .toLocaleLowerCase('tr')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((s) => s.length > 2 && !ETKISIZ.has(s))
    // Türkçe ekler için kaba kök: ilk 5 harf
    .map((s) => s.slice(0, 5));
}

export function enIyiParcalar(soru, parcalar, adet) {
  const aranan = new Set(sozcukler(soru));
  if (!aranan.size) return [];
  const puanli = [];
  for (const p of parcalar) {
    const govde = sozcukler(p.metin);
    const baslik = new Set(sozcukler(p.baslik));
    let puan = 0;
    for (const s of govde) if (aranan.has(s)) puan += 1;
    for (const s of baslik) if (aranan.has(s)) puan += 3;
    if (puan > 0) puanli.push({ p, puan: puan / Math.sqrt(govde.length + 1) });
  }
  return puanli.sort((a, b) => b.puan - a.puan).slice(0, adet).map((x) => x.p);
}
