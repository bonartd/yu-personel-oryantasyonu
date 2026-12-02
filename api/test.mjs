// Worker'ı ağ olmadan dener: AI for YU çağrısı sahte fetch ile karşılanır.
// Çalıştırma: cd api && npm test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { enIyiParcalar } from './src/rag.js';

// Node JSON içe aktarımı için "with" gerekir; Worker kaynağını değiştirmeden denemek için geçici kopya.
import { writeFileSync, rmSync } from 'node:fs';
const kaynak = readFileSync(new URL('./src/index.js', import.meta.url), 'utf8').replace(
  "import parcalar from '../../rag/parcalar.json';",
  `const parcalar = ${JSON.stringify([
    { baslik: 'İzin Yönergesi — Yıllık izin', kaynak: 'ornek.md', metin: 'Yıllık izin talepleri personel sistemi üzerinden yapılır.' },
    { baslik: 'Kampüs — Yemekhane', kaynak: 'ornek2.md', metin: 'Yemekhane hafta içi öğle saatlerinde açıktır.' },
  ])};`,
);
const gecici = new URL('./src/.test-index.mjs', import.meta.url);
writeFileSync(gecici, kaynak);
const { default: worker } = await import(gecici);
rmSync(gecici);

const env = {
  IZINLI_KOKENLER: 'https://bonartd.github.io',
  AIFORYU_API_KEY: 'test',
  AIFORYU_BASE_URL: 'https://ornek.test/',
  AIFORYU_MODEL: 'model',
  DAKIKA_SINIRI: '3',
};
let sonIstek;
globalThis.fetch = async (url, secenek) => {
  sonIstek = { url, govde: JSON.parse(secenek.body), yetki: secenek.headers.Authorization };
  return new Response(JSON.stringify({ choices: [{ message: { content: ' Yanıt. ' } }] }), { status: 200 });
};
const istek = (govde, { koken = 'https://bonartd.github.io', ip = '1.1.1.1', yol = '/sohbet', yontem = 'POST' } = {}) =>
  new Request('https://w.test' + yol, {
    method: yontem,
    headers: { Origin: koken, 'CF-Connecting-IP': ip, 'Content-Type': 'application/json' },
    body: yontem === 'POST' ? (typeof govde === 'string' ? govde : JSON.stringify(govde)) : undefined,
  });

// RAG seçimi
const p = [{ baslik: 'A — İzin', kaynak: 'a', metin: 'yıllık izin' }, { baslik: 'B', kaynak: 'b', metin: 'yemekhane' }];
assert.equal(enIyiParcalar('Yıllık iznimi nasıl alırım?', p, 4)[0].kaynak, 'a');
assert.equal(enIyiParcalar('otopark', p, 4).length, 0);

// Başarılı soru
let r = await worker.fetch(istek({ soru: 'Yıllık izin nasıl alınır?' }), env);
assert.equal(r.status, 200);
let v = await r.json();
assert.equal(v.yanit, 'Yanıt.');
assert.equal(v.kaynaklar[0].kaynak, 'ornek.md');
assert.equal(sonIstek.url, 'https://ornek.test/v1/chat/completions');
assert.equal(sonIstek.yetki, 'Bearer test');
assert.match(sonIstek.govde.messages[0].content, /Yıllık izin talepleri/);
assert.equal(r.headers.get('Access-Control-Allow-Origin'), 'https://bonartd.github.io');
assert.ok(!JSON.stringify(v).includes('test"'), 'anahtar yanıta sızmamalı');

// İzinsiz köken
r = await worker.fetch(istek({ soru: 'x' }, { koken: 'https://kotu.test', ip: '2.2.2.2' }), env);
assert.equal(r.status, 403);
assert.equal(r.headers.get('Access-Control-Allow-Origin'), null);

// Geçersiz gövdeler
assert.equal((await worker.fetch(istek('{', { ip: '3.3.3.3' }), env)).status, 400);
assert.equal((await worker.fetch(istek({ soru: '  ' }, { ip: '3.3.3.4' }), env)).status, 400);
assert.equal((await worker.fetch(istek({ soru: 'a'.repeat(1001) }, { ip: '3.3.3.5' }), env)).status, 400);
assert.equal((await worker.fetch(istek({ soru: 'a'.repeat(9000) }, { ip: '3.3.3.6' }), env)).status, 413);

// Yapılandırma eksik
assert.equal((await worker.fetch(istek({ soru: 'x' }, { ip: '4.4.4.4' }), { ...env, AIFORYU_API_KEY: '' })).status, 503);

// Üst hizmet hatası
const asil = globalThis.fetch;
globalThis.fetch = async () => new Response('x', { status: 500 });
assert.equal((await worker.fetch(istek({ soru: 'izin' }, { ip: '5.5.5.5' }), env)).status, 502);
globalThis.fetch = asil;

// Hız sınırı: 3 istek geçer, 4. reddedilir
for (let i = 0; i < 3; i++) assert.equal((await worker.fetch(istek({ soru: 'izin' }, { ip: '6.6.6.6' }), env)).status, 200);
assert.equal((await worker.fetch(istek({ soru: 'izin' }, { ip: '6.6.6.6' }), env)).status, 429);

// Sağlık ve 404
r = await worker.fetch(istek(null, { yol: '/saglik', yontem: 'GET' }), env);
assert.deepEqual(await r.json(), { tamam: true, surum: '', parca: 2, hazir: true });
assert.equal((await worker.fetch(istek(null, { yol: '/baska', yontem: 'GET' }), env)).status, 404);

console.log('Tüm denemeler geçti.');
