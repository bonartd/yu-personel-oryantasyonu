// AsistanYU sohbet penceresi (sol alt). Bağımlılık yok.
// Kullanım:
//   <link rel="stylesheet" href="asistan/asistan.css">
//   <script src="asistan/asistan.js" data-api="https://<worker-adresi>" defer></script>
// data-api: AsistanYU Worker'ının adresi (gizli değildir). Anahtar tarayıcıda durmaz.
(function () {
  'use strict';
  var betik = document.currentScript;
  var API = ((betik && betik.getAttribute('data-api')) || '').replace(/\/+$/, '');
  var EN_FAZLA = 1000;
  var gecmis = []; // {rol:'kullanici'|'asistan', metin}

  function el(etiket, sinif, metin) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin) e.textContent = metin;
    return e;
  }

  var kok = el('div', 'ayu-kok');
  var dugme = el('button', 'ayu-dugme', 'AsistanYU’ya sor');
  dugme.type = 'button';
  dugme.setAttribute('aria-expanded', 'false');

  var pencere = el('section', 'ayu-pencere');
  pencere.setAttribute('role', 'dialog');
  pencere.setAttribute('aria-label', 'AsistanYU sohbet penceresi');
  var baslik = el('div', 'ayu-baslik');
  baslik.appendChild(el('span', null, 'AsistanYU'));
  var kapat = el('button', 'ayu-kapat', '×');
  kapat.type = 'button';
  kapat.setAttribute('aria-label', 'Sohbeti kapat');
  baslik.appendChild(kapat);

  var iletiler = el('div', 'ayu-iletiler');
  iletiler.setAttribute('aria-live', 'polite');

  var form = el('form', 'ayu-form');
  var girdi = el('textarea', 'ayu-girdi');
  girdi.rows = 2;
  girdi.maxLength = EN_FAZLA;
  girdi.placeholder = 'Sorunuzu yazın…';
  girdi.setAttribute('aria-label', 'Sorunuz');
  var gonder = el('button', 'ayu-gonder', 'Gönder');
  gonder.type = 'submit';
  form.appendChild(girdi);
  form.appendChild(gonder);

  var not = el('div', 'ayu-not', 'Yanıtlar yapay zekâ ile üretilir; yanlış olabilir. Kesin bilgi için İnsan Kaynakları’na danışın.');

  pencere.appendChild(baslik);
  pencere.appendChild(iletiler);
  pencere.appendChild(form);
  pencere.appendChild(not);
  kok.appendChild(dugme);
  kok.appendChild(pencere);

  function temaEsle() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) kok.setAttribute('data-tema', t);
    else kok.removeAttribute('data-tema');
  }

  function iletiEkle(sinif, metin, kaynaklar) {
    var b = el('div', 'ayu-ileti ' + sinif, metin);
    if (kaynaklar && kaynaklar.length) {
      var adlar = [];
      kaynaklar.forEach(function (k) {
        if (adlar.indexOf(k.baslik) < 0) adlar.push(k.baslik);
      });
      b.appendChild(el('span', 'ayu-kaynak', 'Kaynak: ' + adlar.join(' · ')));
    }
    iletiler.appendChild(b);
    iletiler.scrollTop = iletiler.scrollHeight;
    return b;
  }

  function ac() {
    kok.classList.add('ayu-acik');
    dugme.setAttribute('aria-expanded', 'true');
    if (!iletiler.childNodes.length) {
      iletiEkle('ayu-asistan', 'Merhaba, ben AsistanYU. Oryantasyon, yönetmelikler ve kampüsle ilgili sorularınızı yazabilirsiniz.');
    }
    girdi.focus();
  }
  function kapa() {
    kok.classList.remove('ayu-acik');
    dugme.setAttribute('aria-expanded', 'false');
    dugme.focus();
  }

  function sor(soru) {
    iletiEkle('ayu-kullanici', soru);
    var bekle = iletiEkle('ayu-asistan', 'Yazıyor…');
    gonder.disabled = true;
    if (!API) {
      bekle.remove();
      iletiEkle('ayu-hata', 'Asistan henüz bağlanmadı.');
      gonder.disabled = false;
      return;
    }
    fetch(API + '/sohbet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ soru: soru, gecmis: gecmis.slice(-6) }),
    })
      .then(function (r) {
        return r.json().then(function (v) {
          return { tamam: r.ok, v: v };
        });
      })
      .then(function (s) {
        bekle.remove();
        if (!s.tamam) {
          iletiEkle('ayu-hata', (s.v && s.v.hata) || 'Bir sorun oluştu.');
          return;
        }
        iletiEkle('ayu-asistan', s.v.yanit, s.v.kaynaklar);
        gecmis.push({ rol: 'kullanici', metin: soru }, { rol: 'asistan', metin: s.v.yanit });
      })
      .catch(function () {
        bekle.remove();
        iletiEkle('ayu-hata', 'Asistana ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.');
      })
      .then(function () {
        gonder.disabled = false;
        girdi.focus();
      });
  }

  dugme.addEventListener('click', ac);
  kapat.addEventListener('click', kapa);
  pencere.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') kapa();
  });
  girdi.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var soru = girdi.value.trim();
    if (!soru || gonder.disabled) return;
    girdi.value = '';
    sor(soru);
  });

  function kur() {
    temaEsle();
    new MutationObserver(temaEsle).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.body.appendChild(kok);
  }
  if (document.body) kur();
  else document.addEventListener('DOMContentLoaded', kur);
})();
