# TEAM_STATUS.md — Ekibin ortak çalışma defteri

> Bu dosya ekibin **ortak hafızası**dır. Kurallar: [AGENTS.md](AGENTS.md).
> İşe başlamadan önce baştan sona oku. İşe başlarken "Aktif Çalışma"ya satır ekle, bitince sil.
> "Kayıt Defteri"ne **yalnız en alta ekle**; eski kayıtları asla silme ya da değiştirme.

---

## Aktif Çalışma

Kim hangi dosyalar üzerinde çalışıyor? Burada başkasının adına kayıtlı bir dosyaya dokunma.

| Kim | Araç | Dosyalar | Başlangıç (YYYY-AA-GG SS:DD) |
|---|---|---|---|
| Cenk | Claude Code | api/, asistan/, rag/, scripts/rag-derle.mjs, AGENTS.md, README.md, .gitignore | 2026-12-02 10:00 |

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
