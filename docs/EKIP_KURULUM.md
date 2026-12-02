# Ekip Kurulum Belgesi

İki bölüm: **(A)** ekip üyelerine olduğu gibi gönderilecek açıklama, **(B)** herkesin kendi yapay zekâ aracının sohbetine yapıştıracağı hazır prompt. Sonda sık sorulanlar var.

---

## (A) Ekibe gönderilecek açıklama metni

> Merhaba,
>
> **YU Personel Oryantasyonu** web sayfasını birlikte geliştireceğiz. Herkes kendi bilgisayarında, kendi yapay zekâ aracıyla (Claude Code, Cursor, Copilot, Codex, Gemini…) çalışacak. Bu araçların ortak hafızası olmadığı için ortak hafızayı depoya bir dosya olarak koyduk: **TEAM_STATUS.md**.
>
> **Depo:** https://github.com/bonartd/yu-personel-oryantasyonu
> **Canlı site:** https://bonartd.github.io/yu-personel-oryantasyonu/
>
> **Bir kerelik kurulum**
> 1. GitHub kullanıcı adını bana gönder; seni depoya ekleyeyim. Gelen daveti kabul et.
> 2. Depoyu klonla: `git clone https://github.com/bonartd/yu-personel-oryantasyonu.git`
> 3. Klasörü yapay zekâ aracınla aç.
> 4. Depodaki `docs/EKIP_KURULUM.md` dosyasının (B) bölümündeki prompt'u aracının sohbetine yapıştır. (Claude Code, Cursor ve Copilot kuralları depodan kendiliğinden okur; yine de ilk seferde yapıştırmak iyi olur.)
>
> **Her çalışmada üç adım**
> 1. **Başlarken:** Araç `git pull --rebase` yapar, TEAM_STATUS.md'yi okur, sana kısa bir durum özeti verir ve "Aktif Çalışma" tablosuna seni yazar. Başkasının üstlendiği dosyaya dokunmaz.
> 2. **Çalışırken:** Yalnız üstlendiğin dosyalarda çalışılır. Şifre, API anahtarı gibi gizli bilgiler depoya **asla** girmez (depo şu an herkese açık).
> 3. **Bitirince:** Araç TEAM_STATUS.md'nin en altına ne yaptığını yazar, aktif satırını siler, commit edip push eder.
>
> **Dikkat:** `main` dalına yapılan her push 1–2 dakika içinde canlı siteye yansır. Yarım işi push etmeden önce haber ver.
>
> Aracın bu adımları atlarsa ona "AGENTS.md'deki döngüyü uygula" demen yeterli. Sorun olursa bana yaz.

---

## (B) Yapay zekâ aracına yapıştırılacak hazır prompt

Aşağıdaki bloğun tamamını kopyalayıp aracının sohbetine yapıştır:

```text
Bu depoda (YU Personel Oryantasyonu web sayfası) bir ekiple birlikte çalışıyorum. Ekipteki herkes farklı bir yapay zekâ aracı kullanıyor ve araçların ortak hafızası yok. Ortak hafızamız depodaki TEAM_STATUS.md dosyası, bağlayıcı kurallar ise AGENTS.md dosyasıdır. Bu oturumda ve bu depodaki tüm sonraki işlerde aşağıdaki protokole eksiksiz uy. Önce AGENTS.md'yi oku; orada yazanlar bu metinle çelişirse AGENTS.md geçerlidir.

İŞE BAŞLAMADAN ÖNCE (sırayla):
1. `git pull --rebase` çalıştır. Yerel değişiklik varsa önce bana sor.
2. TEAM_STATUS.md'yi baştan sona oku.
3. "Aktif Çalışma" tablosunda bir dosya başkasının adına kayıtlıysa o dosyaya dokunma; bana söyle.
4. "Kayıt Defteri"ndeki son kayıtları oku; yapılmış ya da devam eden işi tekrar yapma.
5. Bana iki cümlelik durum özeti ver: son ne yapıldı, şu an kim neyle meşgul.
6. Adımı, aracın adını, üstleneceğim dosyaları ve başlangıç saatini "Aktif Çalışma" tablosuna ekle; commit et, `git pull --rebase`, `git push`. Adımı bilmiyorsan sor.

ÇALIŞIRKEN:
- Yalnızca üstlenilen dosyalara dokun. Başka dosya gerekirse önce tabloya ekle (başkasının adına değilse).
- Var olan yapıyı ve isimlendirmeyi koru; büyük yeniden yazımdan kaçın.
- Yeni bağımlılık (kütüphane, CDN, çerçeve, hizmet) eklemeden önce bana sor.
- Gizli bilgi (parola, site şifresi, API anahtarı, token, .env içeriği, kişisel veri) depoya girmez. Depo herkese açık.
- index.html şifrelenmiş, üretilmiş bir çıktıdır; elle düzenleme.
- Belgeler ve commit mesajları Türkçe.
- `main` dalına push canlıya çıkar; yarım işi push etmeden önce bana sor.

İŞ BİTTİKTEN SONRA (sırayla):
1. TEAM_STATUS.md "Kayıt Defteri"nin EN ALTINA, dosyadaki şablona uygun yeni kayıt ekle: tarih-saat, ad, araç adı, durum (Tamamlandı / Devam ediyor / Bloke), dokunulan dosyalar, yapılan iş, sıradaki adım, commit hash. Eski kayıtları asla silme ya da değiştirme.
2. "Aktif Çalışma" tablosundaki satırımı sil.
3. `git add -A` → `git commit -m "<kısa Türkçe açıklama>"` → `git pull --rebase` → `git push`.
4. Push reddedilirse `git pull --rebase` yapıp tekrar `git push` dene. `--force` kullanma.

ÇAKIŞMA:
- TEAM_STATUS.md çakışırsa iki tarafın kayıtlarını da tut, tarihe göre eskiden yeniye sırala, çakışma işaretlerini (<<<<<<<, =======, >>>>>>>) temizle; hiçbir kaydı atma.
- Kod çakışmasında tahmin etme; çakışan dosyayı ve iki tarafı bana göster, hangisinin kalacağını sor.

Şimdi "İŞE BAŞLAMADAN ÖNCE" adımlarını uygula ve bana durum özetini ver.
```

---

## Sık sorulanlar

**Defteri yazmayı unutursam ne olur?**
Fark ettiğin anda yaz. Aracına şunu söyle: "TEAM_STATUS.md'ye son yaptığım iş için kayıt ekle; `git log` ile commit'lerime bak." Kayıt, işin yapıldığı tarihle değil eklendiği sırayla en alta yazılır; metinde gerçek tarihi ve commit hash'ini belirt. "Aktif Çalışma"da unutulmuş satırın varsa onu da sil. Eski kayıtların arasına ekleme yapma.

**Push reddedildi (`rejected`, `non-fast-forward`). Ne yapmalıyım?**
Sen çalışırken başkası push etmiş demektir. Sırayla:

```bash
git pull --rebase
```
```bash
git push
```

Çakışma çıkmazsa iş biter. `git push --force` **kullanma**; başkasının işini siler.

**`Permission denied` / `403` alıyorum.**
Depoya yazma yetkin yok ya da daveti kabul etmedin. E-postandaki GitHub davetini kabul et; yoksa depo sahibine GitHub kullanıcı adını gönder.

**Çakışma (conflict) çıktı. Ne yapmalıyım?**
- Çakışan dosya **TEAM_STATUS.md** ise: iki tarafın kayıtlarını da tut, tarihe göre sırala, `<<<<<<<`, `=======`, `>>>>>>>` satırlarını sil. Sonra:
  ```bash
  git add TEAM_STATUS.md
  ```
  ```bash
  git rebase --continue
  ```
  ```bash
  git push
  ```
- Çakışan dosya **kod** ise: aracın tahmin yürütmesine izin verme. O dosyada çalışan kişiyle konuş, hangisinin kalacağına birlikte karar verin. Emin değilsen `git rebase --abort` ile geri dön; hiçbir şey kaybolmaz.

**Başkasının üstlendiği dosyada değişiklik yapmam gerekiyor.**
O kişiye yaz. Ya o yapsın ya da satırını silip dosyayı sana bıraksın. Tabloya bakmadan girme.

**"Aktif Çalışma"da günlerdir duran bir satır var.**
Büyük olasılıkla unutulmuş. Satır sahibine sor; onay almadan silme.

**Aracım kuralları uygulamıyor.**
(B) bölümündeki prompt'u yeniden yapıştır ya da "AGENTS.md'yi oku ve zorunlu döngüyü uygula" de.
