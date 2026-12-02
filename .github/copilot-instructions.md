# GitHub Copilot talimatları

Bu depoda bağlayıcı kurallar **[AGENTS.md](../AGENTS.md)** dosyasındadır. İşe başlamadan önce AGENTS.md'yi ve [TEAM_STATUS.md](../TEAM_STATUS.md)'yi oku ve oradaki kurallara uy.

Zorunlu döngü (kısa):

1. **Başlamadan:** `git pull --rebase` → TEAM_STATUS.md'yi baştan sona oku → "Aktif Çalışma"da başkasının dosyasına dokunma → son kayıtları oku, aynı işi tekrarlama → kullanıcıya iki cümlelik durum özeti ver → kendini "Aktif Çalışma"ya ekle.
2. **Çalışırken:** yalnız üstlendiğin dosyalar; yapıyı ve isimleri koru; büyük yeniden yazım yok; yeni bağımlılık için önce sor; gizli bilgi depoya girmez.
3. **Bitince:** TEAM_STATUS.md'nin en altına kayıt ekle (eski kayıtları silme) → kendi aktif satırını sil → `git add` / `git commit` → `git pull --rebase` → `git push` (reddedilirse rebase edip tekrar).
4. **Çakışma:** TEAM_STATUS.md'de iki kaydı da tut, tarihe göre sırala; kod çakışmasında tahmin etme, sor.

Belgeler ve commit mesajları Türkçe. `main`'e push canlıya çıkar.
