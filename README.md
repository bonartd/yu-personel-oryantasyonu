# YU Personel Oryantasyonu

> ⚠️ **Önce [TEAM_STATUS.md](TEAM_STATUS.md)'yi oku.** Bu projeyi birden fazla kişi, farklı yapay zekâ araçlarıyla geliştiriyor. Kim neyle meşgul ve son ne yapıldı orada yazar. Kurallar: [AGENTS.md](AGENTS.md).

Yaşar Üniversitesi yeni personel oryantasyonu için yapay zekâ destekli web sayfası. Sayfa düzenine ek olarak sol altta yazıyla yanıt veren **AsistanYU** sohbet penceresi yer alacak; asistan yönetmelikler ve kampüs bilgisine (RAG) dayanarak yanıt verecek.

- **Canlı adres:** https://bonartd.github.io/yu-personel-oryantasyonu/
- **Depo:** https://github.com/bonartd/yu-personel-oryantasyonu
- Site içeriği şifrelidir; giriş şifresini İnsan Kaynakları Müdürlüğü paylaşır. Şifre depoya yazılmaz.

## Durum

| Parça | Durum |
|---|---|
| Şifreli oryantasyon sayfası (`index.html`) | Yayında (demo) |
| Ekip çalışma altyapısı | Kuruldu |
| AsistanYU sohbet penceresi (sol alt) | Planlandı — **yer tutucu** |
| RAG (yönetmelikler + kampüs) | Planlandı — **yer tutucu** |
| Teknoloji kararı (PHP / statik + Cloudflare Worker) | **Karar bekliyor** |

## Kurulum

1. Depoya erişim iste (depo sahibi seni "collaborator" olarak ekler) ve daveti kabul et.
2. Klonla:
   ```bash
   git clone https://github.com/bonartd/yu-personel-oryantasyonu.git
   ```
   ```bash
   cd yu-personel-oryantasyonu
   ```
3. Yerelde çalıştır:
   ```bash
   python3 -m http.server 8000
   ```
   Tarayıcıda `http://localhost:8000` adresini aç.
4. Yapay zekâ aracını ayarla: [docs/EKIP_KURULUM.md](docs/EKIP_KURULUM.md) içindeki hazır prompt'u aracının sohbetine yapıştır.

## Dizin düzeni

```
.
├── index.html            # şifreli site (üretilmiş çıktı; elle düzenlenmez)
├── .nojekyll             # GitHub Pages: Jekyll kapalı
├── README.md             # bu dosya
├── AGENTS.md             # tüm YZ araçları için bağlayıcı kurallar
├── TEAM_STATUS.md        # ortak çalışma defteri
├── CLAUDE.md             # Claude Code köprüsü
├── .cursorrules          # Cursor köprüsü
├── .github/copilot-instructions.md   # Copilot köprüsü
├── surum.json            # sürüm numarası
└── docs/EKIP_KURULUM.md  # ekip açıklaması + hazır prompt + SSS
```

Planlanan dizinler (`src/`, `asistan/`, `api/`, `rag/`, `scripts/`) için bkz. [AGENTS.md](AGENTS.md) §5.

## Günlük git akışı

**İşe başlarken**

```bash
git pull --rebase
```

TEAM_STATUS.md'yi oku → "Aktif Çalışma" tablosuna satırını ekle → commit + push.

**İş bitince**

TEAM_STATUS.md'nin en altına kayıt ekle, aktif satırını sil, sonra:

```bash
git add -A
```
```bash
git commit -m "Kısa açıklama"
```
```bash
git pull --rebase
```
```bash
git push
```

Push reddedilirse `git pull --rebase` yapıp tekrar `git push`. `--force` kullanma.

> **Dikkat:** `main` dalına push sayfayı doğrudan canlıya çıkarır (1–2 dakika içinde).

## Yayın

GitHub Pages, `main` dalının kökünü yayınlar. Ayrı bir derleme adımı yok.
