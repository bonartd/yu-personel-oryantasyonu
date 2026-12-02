#!/usr/bin/env node
// rag/kaynaklar/*.md dosyalarını parçalara böler ve rag/parcalar.json üretir.
// Kullanım: node scripts/rag-derle.mjs   (bağımlılık yok)
// Parçalama: "## " başlıklarına göre; uzun bölümler ~1200 karakterlik paragraf gruplarına ayrılır.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const klasor = join(kok, 'rag', 'kaynaklar');
const EN_FAZLA = 1200;

const parcalar = [];
for (const dosya of readdirSync(klasor).filter((d) => d.endsWith('.md') && d !== 'README.md').sort()) {
  const metin = readFileSync(join(klasor, dosya), 'utf8');
  const belge = (metin.match(/^# (.+)$/m) || [null, dosya.replace(/\.md$/, '')])[1].trim();
  const bolumler = metin.split(/^## /m);
  bolumler.forEach((bolum, i) => {
    const satirlar = bolum.split('\n');
    const baslik = i === 0 ? belge : `${belge} — ${satirlar.shift().trim()}`;
    const govde = (i === 0 ? satirlar.filter((s) => !s.startsWith('# ')) : satirlar).join('\n').trim();
    if (!govde) return;
    let tampon = '';
    for (const paragraf of govde.split(/\n\s*\n/)) {
      if (tampon && tampon.length + paragraf.length > EN_FAZLA) {
        parcalar.push({ baslik, kaynak: dosya, metin: tampon.trim() });
        tampon = '';
      }
      tampon += paragraf + '\n\n';
    }
    if (tampon.trim()) parcalar.push({ baslik, kaynak: dosya, metin: tampon.trim() });
  });
}
writeFileSync(join(kok, 'rag', 'parcalar.json'), JSON.stringify(parcalar, null, 1) + '\n');
console.log(`rag/parcalar.json: ${parcalar.length} parça`);
