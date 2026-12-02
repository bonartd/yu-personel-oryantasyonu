# RAG kaynakları

AsistanYU'nun yanıt verirken dayandığı belgeler burada durur: yönetmelikler ve kampüs bilgisi.

**Şu an boş (yer tutucu).** Kaynak eklenene kadar asistan "elimde kaynak yok" diye yanıt verir.

## Kaynak ekleme

1. Her belge için bir `.md` dosyası ekle (ör. `izin-yonetmeligi.md`, `kampus-ulasim.md`).
2. İlk satır belge adı: `# Belge Adı`. Bölümler `## Bölüm başlığı` ile ayrılır.
3. Derle: `node scripts/rag-derle.mjs` → `rag/parcalar.json` güncellenir. İkisini birlikte commit et.
4. Worker yeniden yayınlanana kadar canlı asistan yeni kaynağı görmez (`cd api && npm run deploy`, proje sahibine sorulur).

## Dikkat

- **Depo herkese açık.** Buraya yalnız herkese açık olabilecek belgeler girer; kişisel veri, iç yazışma, gizli belge girmez.
- Belgenin resmî ve güncel sürümünü kullan; kaynağını (adres, tarih) dosyanın başına not et.
- PDF/Word doğrudan okunmaz; metni Markdown'a çevirip ekle.
