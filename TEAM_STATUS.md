# TEAM_STATUS.md — Ekibin ortak çalışma defteri

> Bu dosya ekibin **ortak hafızası**dır. Kurallar: [AGENTS.md](AGENTS.md).
> İşe başlamadan önce baştan sona oku. İşe başlarken "Aktif Çalışma"ya satır ekle, bitince sil.
> "Kayıt Defteri"ne **yalnız en alta ekle**; eski kayıtları asla silme ya da değiştirme.

---

## Aktif Çalışma

Kim hangi dosyalar üzerinde çalışıyor? Burada başkasının adına kayıtlı bir dosyaya dokunma.

| Kim | Araç | Dosyalar | Başlangıç (YYYY-AA-GG SS:DD) |
|---|---|---|---|
| | | | |

<!-- Satır örneği:
| Ayşe | Cursor | asistan/sohbet.js, asistan/sohbet.css | 2026-12-03 10:15 |
-->

---

## Kayıt Defteri

En yeni kayıt **en altta**. Append-only: yalnız ekle, silme.

### Kayıt şablonu (kopyala, en alta yapıştır, doldur)

```markdown
### YYYY-AA-GG SS:DD — <Ad> (<Araç>)
- **Durum:** Tamamlandı | Devam ediyor | Bloke
- **Dosyalar:** <dokunulan dosyalar>
- **Yapılan iş:** <kısa açıklama>
- **Sıradaki adım:** <bir sonraki kişi/oturum ne yapmalı>
- **Commit:** <kısa hash>
```

---

### 2026-12-02 09:20 — Cenk (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** TEAM_STATUS.md, AGENTS.md, CLAUDE.md, .cursorrules, .github/copilot-instructions.md, README.md, docs/EKIP_KURULUM.md, surum.json
- **Yapılan iş:** Ekip çalışma altyapısı kuruldu: ortak defter (bu dosya), bağlayıcı kurallar (AGENTS.md), araç köprüleri (Claude Code, Cursor, Copilot), README ve ekip kurulum belgesi (açıklama metni + hazır prompt + SSS). Mevcut `index.html` ve `.nojekyll`'e dokunulmadı. GitHub Pages zaten açıktı: https://bonartd.github.io/yu-personel-oryantasyonu/
- **Yer tutucular / açık kararlar:**
  - **Teknoloji:** PHP mi, statik ön yüz + Cloudflare Worker mı? GitHub Pages PHP çalıştırmaz; AGENTS.md'de öneri statik + Worker + AI for YU olarak yazıldı, karar bekliyor.
  - **Depo görünürlüğü:** Depo şu an **public**. Private yapılırsa GitHub Pages için bonartd hesabında ücretli plan (Pro) gerekir; yoksa yayın durur. Karar bekliyor.
  - **Site kaynağı:** `index.html` şifrelenmiş üretilmiş çıktı; şifrelenmemiş kaynak ve şifreleme betiği depoda yok. bonartd'ın eklemesi gerekiyor (`src/`, `scripts/`).
  - **Planlanan dizinler** (`src/`, `asistan/`, `api/`, `rag/`, `scripts/`) henüz oluşturulmadı; AGENTS.md'deki düzen öneridir.
  - **RAG kaynakları:** Hangi yönetmelikler ve kampüs belgeleri kullanılacak, herkese açık olabilirler mi? Belirlenmedi.
- **Sıradaki adım:** (1) Teknoloji ve depo görünürlüğü kararını verin. (2) bonartd şifrelenmemiş kaynağı ve şifreleme betiğini depoya eklesin. (3) AsistanYU sohbet penceresi (sol alt) için ön yüz iskeleti. (4) AI for YU API anahtarı açılıp Worker sırrı olarak girilsin; RAG belgeleri toplansın.
- **Commit:** c4784cf

### 2026-12-02 10:40 — Cenk (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** api/ (wrangler.toml, package.json, .dev.vars.example, src/index.js, src/rag.js, test.mjs), asistan/ (asistan.js, asistan.css, deneme.html), rag/ (kaynaklar/README.md, parcalar.json), scripts/rag-derle.mjs, .gitignore, surum.json, AGENTS.md, README.md, TEAM_STATUS.md
- **Yapılan iş:** Teknoloji kararı verildi: statik ön yüz + Cloudflare Worker + AI for YU (PHP yok). AsistanYU arka ucu (Worker: `POST /sohbet`, `GET /saglik`; köken, hız ve boyut sınırları; anahtar sözcükle RAG) ve sol alttaki sohbet penceresi yazıldı. `npm test` (sahte AI for YU ile) geçti; pencere yerelde sahte arka uçla tarayıcıda denendi. Sürüm 0.2.0.
- **Yer tutucular / yapılmayanlar:**
  - Worker **yayınlanmadı**; gerçek AI for YU ile hiç denenmedi. `api/wrangler.toml`'da `AIFORYU_BASE_URL` ve `AIFORYU_MODEL` boş; `AIFORYU_API_KEY` sırrı girilmedi.
  - `rag/kaynaklar/` boş: asistan şu an her soruya "kaynak yok" der.
  - Pencere `index.html`'e bağlı değil (şifreli çıktının kaynağı depoda yok). `asistan/deneme.html` yalnız deneme sayfasıdır; `data-api` yerel adresi gösterir.
  - Hız sınırı bellek içi ve yaklaşık. Worker uçları site şifresinin arkasında değil; yalnız köken ve hız sınırıyla korunuyor.
- **Sıradaki adım:** (1) Hesap sahibi aiforyu.com → API'de "YU Personel Oryantasyonu" için anahtar açsın; taban adres ve model `wrangler.toml`'a, anahtar `wrangler secret put` ile girilsin; sonra `cd api && npm run deploy`. (2) Yönetmelik ve kampüs belgeleri `rag/kaynaklar/`'a Markdown olarak eklensin (depo public: yalnız herkese açık belgeler). (3) bonartd site kaynağını eklesin ve pencereyi sayfaya bağlasın (`data-api` = Worker adresi). (4) Depo görünürlüğü kararı hâlâ açık.
- **Commit:** 6f15689

### 2026-12-02 09:30 — Burçin (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** index.html (şifreli çıktı), TEAM_STATUS.md
- **Yapılan iş:** Oryantasyon sayfası güncellendi ve yayına alındı:
  - Duraklar "Personel Oryantasyonu Seslendirme Metni - TAM" belgesindeki blok/kat bilgilerine göre 9 başlık altında yeniden gruplandı (Y Blok, Sağlık Kültür Spor Binası, S Blok, E Blok, A Blok, B Blok, C Blok, M Blok, Öğrenci Yurdu). Oda numaraları birim görev tanımı belgelerinden eklendi.
  - Videodaki tıklanabilir etiketler artık dış siteye gitmiyor: video duraklıyor, sayfa ilgili birim kartına (İK → E Blok, BİM → M Blok) kayıyor, kart vurgulanıyor ve etiketle ilgili form/bağlantı öne çıkıyor; "Videoya dön" düğmesi ekli.
  - Her durak kartının altında "Belgeler · Formlar · Siteler" bağlantıları var (birim belgelerindeki erişim adresleri ve İK formları).
  - Şifre girişine ek olarak tek kişiye özel, şifre sormayan bir erişim bağlantısı desteği eklendi. Bağlantı kodu depoda yok; içerik iki ayrı anahtar yuvasıyla şifreleniyor, şifre değişse de bağlantı çalışır.
- **Yer tutucular / açık kararlar:**
  - **Site kaynağı depoya eklenmedi:** Depo public olduğu için şifrelenmemiş kaynak buraya konursa site içeriği herkese açık olur ve şifre anlamını yitirir. Öneri: kaynak ve şifreleme betiği için ayrı **private** depo + GitHub Actions ile bu depoya şifreli çıktının otomatik yüklenmesi. Karar bekliyor.
  - YÜTAM konumu TAM metne göre "Y Blok, -2. kat" yazıldı; birim belgesinde "2. Kat" geçiyor, teyit bekliyor.
  - Enerji Yönetim Sistemi eğitimi için üniversite sitesinde sayfa bulunamadı; video etiketi İK kartındaki "Farkındalık eğitimleri"ni vurguluyor.
- **Sıradaki adım:** (1) Private kaynak deposu kararı verilsin; verilince kaynak + betik oraya taşınsın. (2) AsistanYU penceresi sayfaya bağlanacaksa bu, kaynak üzerinden yapılmalı (şifreli `index.html` elle düzenlenemez).
- **Commit:** a54750e, 4b0da54, 59d1eaf, 4667942

### 2026-12-02 09:37 — Burçin (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** index.html (şifreli çıktı), TEAM_STATUS.md
- **Yapılan iş:**
  - Durak kartları yatay tasarıma geçti: solda durak no, birim adı ve konum; sağda "Personel Oryantasyonu Seslendirme Metni - TAM" belgesindeki birim metni. Tur geçiş ifadeleri ("ilk durağımız", "sırada", "burası", "şimdi … geçiyoruz" vb.) çıkarılıp cümleler birim adıyla başlayacak şekilde düzenlendi.
  - Her kartta "Detay" düğmesi: birim web sayfası, belgeler/formlar/siteler ve e-posta açılır panelde. Videodaki etikete tıklanınca ilgili kartın Detay paneli otomatik açılıyor ve ilgili bağlantı vurgulanıyor.
  - Vurgulanan kartta parıltının iki kez geçmesi düzeltildi (tek geçiş).
  - YÜTAM konumu teyit edildi: **Y Blok, -2. kat** (önceki kayıttaki açık soru kapandı).
- **Sıradaki adım:** Önceki kayıttaki "private kaynak deposu" kararı hâlâ açık.
- **Commit:** b178c70, 553972b

### 2026-12-02 09:48 — Burçin (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** index.html (şifreli çıktı), TEAM_STATUS.md
- **Yapılan iş:**
  - Belgeler/formlar/siteler bağlantıları artık her durak kartında Detay'a basmadan görünüyor (metnin altında).
  - Sayfa altındaki ayrı "İnsan Kaynakları Müdürlüğü" ve "Bilgi İşlem Müdürlüğü" bölümleri kaldırıldı; bu ayrıntılı birim sayfaları ilgili durak kartında "Detay" ile kartın hemen altında açılıyor. Diğer birimlerde Detay; konum, e-posta ve web bilgisini gösteriyor.
  - Sayfa sonunda yalnız İlk hafta kontrol listesi, SSS ve Kapanış kaldı. Menüdeki İK/BİM bağlantıları ilgili kartı açıyor.
  - Footer: "Örnek birimler" sütunu ve "Hızlı bağlantılar" başlığı kaldırıldı.
- **Sıradaki adım:** Private kaynak deposu kararı hâlâ açık.
- **Commit:** e5bd987, d3c5785

### 2026-12-02 11:45 — Cenk (Claude Code)
- **Durum:** Devam ediyor (hesap sahibinin adımı bekleniyor)
- **Dosyalar:** api/wrangler.toml, AGENTS.md, TEAM_STATUS.md
- **Yapılan iş:** Asistanı gerçek AI for YU'ya bağlama başladı. `api/wrangler.toml`'a AI for YU taban adresi ve model (`qwen3.5:4b`, AI for YU belgelerindeki örnek; henüz `/v1/models` ile doğrulanmadı) yazıldı. AI for YU `/health` yanıt veriyor. `npm test` geçti.
- **Yapılmayanlar:** Worker hâlâ **yayınlanmadı** ve `AIFORYU_API_KEY` sırrı girilmedi; gerçek yanıt denenmedi. `asistan/deneme.html` hâlâ yerel adresi gösteriyor.
- **Sıradaki adım:** Hesap sahibi: aiforyu.com → API'de anahtar açar; `cd api && npm run deploy`; `npx wrangler@4 secret put AIFORYU_API_KEY`. Sonra: `/saglik` ve gerçek bir soru denenir, model `/v1/models` ile doğrulanır, `deneme.html`'in `data-api`'si Worker adresine çevrilir, TumSiteler kaydı güncellenir.
- **Commit:** 1909aed

### 2026-12-02 12:20 — Cenk (Claude Code)
- **Durum:** Devam ediyor (anahtar bekleniyor)
- **Dosyalar:** asistan/deneme.html, AGENTS.md, README.md, TEAM_STATUS.md
- **Yapılan iş:** AsistanYU Worker'ı yayınlandı: https://yu-oryantasyon-asistan.evren-vekil.workers.dev (Cloudflare, ücretsiz plan). Canlıda denendi: `/saglik` 200 (`hazir: false`), izinli kökenden `/sohbet` 503 "henüz yapılandırılmadı", izinsiz kökenden 403. `asistan/deneme.html` yayındaki Worker'a bağlandı.
- **Yapılmayanlar:** `AIFORYU_API_KEY` sırrı girilmedi; gerçek AI for YU yanıtı hâlâ denenmedi, model doğrulanmadı. `rag/kaynaklar/` boş. Pencere `index.html`'e bağlı değil.
- **Sıradaki adım:** Hesap sahibi `cd api && npx wrangler@4 secret put AIFORYU_API_KEY` ile anahtarı girer (yeniden yayın gerekmez). Sonra gerçek soru denenir; model `/v1/models` ile doğrulanır.
- **Commit:** c9f9147

### 2026-12-02 12:10 — Cenk (Claude Code)
- **Durum:** Bloke (site kaynağı Burçin'de; istek Burçin'e)
- **Dosyalar:** TEAM_STATUS.md
- **Yapılan iş:** Cenk'in banner isteği kaydedildi; `index.html` şifreli çıktı olduğu için değişiklik yapılmadı. Rakamlar https://ik.yasar.edu.tr/sayilarla-ik/ sayfasından alındı (Kasım 2026).
- **Sıradaki adım (Burçin, kaynak üzerinde):**
  1. Sayfanın en üstündeki banner (hero) çok yüksek/geniş; belirgin biçimde daraltılsın.
  2. "Video izle" düğmesi kaldırılsın.
  3. Sayılar banner'ın altında değil yanında gösterilsin: solda başlık ve metin, sağda sayı kutuları (dar ekranda alta iner).
  4. Sayılara eklenecekler: 624 tam zamanlı personel · 421 akademik personel · 203 idari personel · akademik personelin %57'si kadın · 16 ülkeden yabancı uyruklu öğretim elemanı ("16", İK sayfasındaki ülke listesi sayılarak çıkarıldı; sayfada toplam olarak yazmıyor).
  5. Sayıların altına küçük not: "Kasım 2026 itibarıyla · Kaynak: İnsan Kaynakları Müdürlüğü".
  - İstenirse kullanılabilecek diğer rakamlar: akademik kadro 65 Prof. Dr., 62 Doç. Dr., 103 Dr. Öğr. Üyesi, 22 Dr. Öğr. Gör., 84 Öğr. Gör., 85 Araş. Gör.; idari kadro 35 yönetim, 116 ofis, 22 teknik, 23 inşaat bakım-onarım, 7 destek hizmetleri; idari personelde %48 kadın, %52 erkek; akademik personelin %23'ü yurt dışı mezunu.
- **Commit:** 2c7f9d6

### 2026-12-02 12:50 — Cenk (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** api/wrangler.toml, AGENTS.md, README.md, TEAM_STATUS.md
- **Yapılan iş:** Hesap sahibi `AIFORYU_API_KEY` sırrını girdi. Model proje sahibinin isteğiyle `qwen3.5:4b` → `aiforyu:27b` yapıldı ve Worker yeniden yayınlandı. Canlıda denendi: `/saglik` `hazir: true`; iki gerçek soru 200 döndü (2–4 sn), kaynak olmadığı için izin sorusuna "elimde kaynak yok" dedi. Tek satırlık değişiklik olduğu için "Aktif Çalışma" satırı açılmadı.
- **Yapılmayanlar:** `rag/kaynaklar/` hâlâ boş; kaynaklı yanıt canlıda denenmedi. Pencere `index.html`'e bağlı değil. Tarayıcıdan (deneme sayfası) gerçek Worker ile uçtan uca deneme yapılmadı; yalnız curl ile.
- **Sıradaki adım:** (1) Yönetmelik ve kampüs belgelerini `rag/kaynaklar/`'a ekleyin, `node scripts/rag-derle.mjs`, sonra `cd api && npm run deploy`. (2) bonartd pencereyi sayfaya bağlasın (`data-api` AGENTS.md'de).
- **Commit:** 55d7c09

### 2026-12-02 10:24 — Burçin (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** index.html (şifreli çıktı), TEAM_STATUS.md
- **Yapılan iş:** Cenk'in banner isteği (kayıt 2c7f9d6) Burçin'in onayıyla uygulandı:
  1. Üstteki başlık alanı daraltıldı (yükseklik ~310 px).
  2. "Tanıtım videosunu izle" düğmesi kaldırıldı ("İlk hafta kontrol listesi" düğmesi duruyor).
  3. Sayılar yanda: solda başlık ve metin, sağda sayı kutuları; 900 px altında alta iniyor.
  4. Kutular: 624 tam zamanlı · 421 akademik · 203 idari personel · akademik personelin %57'si kadın · 16 ülkeden yabancı uyruklu öğretim elemanı. Rakamlar https://ik.yasar.edu.tr/sayilarla-ik/ ile tekrar doğrulandı (16 = sayfadaki ülke listesi sayılarak).
  5. Altta not: "Kasım 2026 itibarıyla · Kaynak: İnsan Kaynakları Müdürlüğü".
  - Tur sayıları (38 birim · 9 bina) sol sütunda düğmenin yanında küçük metin olarak duruyor.
  - Aynı gün ayrıca: kapanış görseli, üst menü (Oryantasyon Videosu, Kampüs Turu, Kontrol Listesi, SSS), footer Hızlı Bağlantılar (Yaşar Üniversitesi, EBYS, YU REHBER), kartlarda iki cümle + Detay'da tam metin, arama metni güncellendi.
- **Sıradaki adım:** AsistanYU penceresi sayfaya bağlanacaksa kaynak üzerinden Burçin'e iletilmeli; private kaynak deposu kararı hâlâ açık.
- **Commit:** 18420ed

### 2026-12-02 12:45 — Cenk (Claude Code)
- **Durum:** Tamamlandı
- **Dosyalar:** README.md, TEAM_STATUS.md
- **Yapılan iş:** **Bu depo taşındı.** Yeni depo: `snmzzcenk/yu-personel-oryantasyonu` (private; tüm geçmiş orada). Yeni canlı adres: https://snmzzcenk.github.io/yu-personel-oryantasyonu/ . Bu depodaki defter bundan sonra güncel değildir; güncel defter yeni depodadır.
- **Sıradaki adım:** Buraya push etmeyin. `git remote set-url origin https://github.com/snmzzcenk/yu-personel-oryantasyonu.git`. Burçin: daveti kabul et, sonra bu depoyu arşivle ve Pages yayınını kapat.
- **Commit:** (bu commit)
