# AGENTS.md — Bağlayıcı çalışma kuralları

Bu dosya, bu depoda çalışan **her yapay zekâ aracı** (Claude Code, Cursor, Copilot, Codex, Gemini vb.) ve her insan için bağlayıcıdır. Araçların ortak hafızası yoktur; ortak hafıza bu depodaki [TEAM_STATUS.md](TEAM_STATUS.md) dosyasıdır.

Proje: **YU Personel Oryantasyonu web sayfası** — Yaşar Üniversitesi yeni personel oryantasyonu için yapay zekâ destekli bir web sayfası. Sayfanın sol altında yazıyla yanıt veren **AsistanYU** sohbet penceresi olacak; asistan yönetmelikler ve kampüs bilgisine (RAG) dayanarak yanıt verecek.

---

## 1. İŞE BAŞLAMADAN ÖNCE (zorunlu, sırayla)

1. `git pull --rebase` çalıştır. Yerel değişiklik varsa önce kullanıcıya sor.
2. [TEAM_STATUS.md](TEAM_STATUS.md) dosyasını **baştan sona** oku.
3. "Aktif Çalışma" tablosunda bir dosya **başkasının adına** kayıtlıysa o dosyaya **dokunma**. Gerekiyorsa kullanıcıya söyle; o kişiyle konuşulsun.
4. "Kayıt Defteri"nin son kayıtlarını oku. Yapılmış ya da devam eden bir işi **tekrar yapma**; "Sıradaki adım" notlarını dikkate al.
5. Kullanıcıya **iki cümlelik durum özeti** ver: projede son ne yapıldı, şu an kim neyle meşgul.
6. "Aktif Çalışma" tablosuna kendini ekle (ad, araç, üstlendiğin dosyalar, başlangıç saati), commit edip push et:
   ```bash
   git add TEAM_STATUS.md && git commit -m "Aktif çalışma: <ad> — <iş>" && git pull --rebase && git push
   ```
   Böylece başkaları senin dosyalarını üstlendiğini hemen görür.

## 2. ÇALIŞIRKEN

- **Yalnızca üstlendiğin dosyalara** dokun. Başka bir dosyaya dokunman gerekirse önce "Aktif Çalışma"ya ekle (başkasının adına değilse).
- Var olan **yapıyı ve isimlendirmeyi koru**. Dosya/dizin adlarını, değişken adlarını keyfî değiştirme.
- **Büyük yeniden yazımdan kaçın.** Küçük, gözden geçirilebilir değişiklikler yap.
- **Yeni bağımlılık** (kütüphane, CDN betiği, çerçeve, hizmet) eklemeden önce kullanıcıya **sor**.
- **Gizli bilgi depoya girmez:** parola, site şifresi, API anahtarı, token, `.env` içeriği, kişisel veri. Depoda yalnız değişken adları ve `.env.example` durur. Depo şu an **herkese açık (public)**; yazdığın her şey herkesçe okunabilir.
- Belgeler ve commit mesajları **Türkçe**.

## 3. İŞ BİTTİKTEN SONRA (zorunlu, sırayla)

1. [TEAM_STATUS.md](TEAM_STATUS.md) "Kayıt Defteri"nin **en altına** şablona uygun yeni kayıt ekle. **Eski kayıtlar asla silinmez ve değiştirilmez.**
2. "Aktif Çalışma" tablosundaki **kendi satırını sil**.
3. Commit ve push:
   ```bash
   git add -A
   git commit -m "<kısa açıklama>"
   git pull --rebase
   git push
   ```
4. Push reddedilirse: `git pull --rebase` → çakışma varsa §4'e göre çöz → `git push` tekrar. Başarılı olana kadar sürdür; zorla push (`--force`) **yasak**.
5. Commit hash'ini (`git log -1 --format=%h`) kayda yaz. Hash push'tan sonra belli oluyorsa ayrı bir küçük commit ile kayda ekleyebilirsin.

## 4. ÇAKIŞMA

- **TEAM_STATUS.md çakışması:** iki tarafın kayıtlarını da **tut**, tarihe göre (eskiden yeniye) sırala, `<<<<<<<`, `=======`, `>>>>>>>` işaretlerini temizle. **Hiçbir kaydı atma.** "Aktif Çalışma"da iki tarafın satırlarını da tut (biri işi bitirdiyse yalnız onun satırı silinir).
- **Kod çakışması:** **tahmin etme.** Çakışan dosyayı ve iki tarafı kullanıcıya göster, hangisinin kalacağını **sor**.

---

## 5. Projeye özel teknik notlar

### Mevcut durum

- Depo: `bonartd/yu-personel-oryantasyonu` (varsayılan dal `main`).
- Site şu an **tek dosyalık, şifreli bir sayfa**: `index.html` (~1,5 MB). İçerik tarayıcıda Web Crypto (PBKDF2 + AES-GCM) ile şifre çözülerek açılıyor. Giriş şifresini İnsan Kaynakları Müdürlüğü paylaşır; şifre depoya **yazılmaz**.
- `index.html` **üretilmiş (şifrelenmiş) bir çıktı**dır; elle düzenlenemez. Şifrelenmemiş kaynağı ve şifreleme betiği **henüz depoda değil** (yer tutucu — bkz. TEAM_STATUS.md). Kaynak gelene kadar `index.html`'e yalnız onu üreten kişi (bonartd) dokunur.
- `.nojekyll`: GitHub Pages'in Jekyll işlemesini kapatır; silme.

### Teknoloji (karar bekliyor — yer tutucu)

- **GitHub Pages yalnız statik dosya sunar; PHP çalıştırmaz.** Bu yüzden önerilen yapı:
  - **Ön yüz:** saf HTML/CSS/JS, GitHub Pages'te (şimdiki gibi).
  - **AsistanYU arka ucu:** Cloudflare Worker (+ gerekirse D1). Tarayıcı Worker'a soru gönderir; Worker ilgili yönetmelik/kampüs parçalarını bulur (RAG) ve **AI for YU API**'sine (OpenAI uyumlu) iletir.
  - **API anahtarı** yalnız Worker'da sır olarak durur (`npx wrangler secret put AIFORYU_API_KEY`); tarayıcıya ve depoya konmaz.
- PHP istenirse Hostinger gibi PHP çalıştıran bir barındırma gerekir; bu durumda yayın akışı değişir. Karar verilince bu bölüm güncellenir.
- Mevcut AsistanYU projesi (`snmzzcenk/asistanyu`, sesli asistan) yeniden kullanılabilir parçalar için incelenebilir; kod taşımadan önce sor.

### Nasıl çalıştırılır (yerel)

Statik site olduğu için herhangi bir yerel sunucu yeter:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000`. (Web Crypto yalnız `localhost` ya da `https` üzerinde çalışır; dosyayı doğrudan çift tıklayarak açma.)

### Dizin düzeni

Şu an:

```
.
├── index.html            # şifreli site (üretilmiş çıktı)
├── .nojekyll             # GitHub Pages: Jekyll kapalı
├── README.md             # tanıtım ve kurulum
├── AGENTS.md             # bu dosya: bağlayıcı kurallar
├── TEAM_STATUS.md        # ortak çalışma defteri
├── CLAUDE.md             # Claude Code köprüsü
├── .cursorrules          # Cursor köprüsü
├── .github/copilot-instructions.md   # Copilot köprüsü
├── surum.json            # sürüm numarası (0.x geliştirme)
└── docs/EKIP_KURULUM.md  # ekip üyeleri için kurulum ve hazır prompt
```

Planlanan (yer tutucu, karar verilince oluşturulacak):

```
src/          # şifrelenmemiş site kaynağı (HTML/CSS/JS)
asistan/      # AsistanYU sohbet penceresi (ön yüz bileşeni)
api/          # Cloudflare Worker: AsistanYU arka ucu (RAG + AI for YU)
rag/          # yönetmelik ve kampüs belgeleri (yalnız herkese açık olabilecek içerik)
scripts/      # şifreleme/derleme betikleri
```

### Yayın akışı

- **`main` dalına push = canlıya çıkış.** GitHub Pages `main` dalının kökünü yayınlar (`build_type: legacy`); push'tan 1–2 dakika sonra canlı adres güncellenir.
- Canlı adres: https://bonartd.github.io/yu-personel-oryantasyonu/
- Yarım iş `main`'e push edilmeden önce kullanıcıya sor; gerekirse ayrı dalda çalışın.
- Sayfa YU iç aracıdır: her sayfada `<meta name="robots" content="noindex, nofollow">` kalmalı.

### Sürüm

`surum.json` içindeki `surum` alanı: 0.x geliştirme, 1.0 kararlı. Kayda değer bir değişiklikte artır.
