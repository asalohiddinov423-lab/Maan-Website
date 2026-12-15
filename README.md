# MAAN sayti (2026)

Statik sayt: HTML/CSS/JS, bazasiz, WordPress'siz. O'zbek (asosiy, /) va rus (/ru/) tillari, 9 ta xizmat sahifasi, onlayn kalkulyator (3 qadam).

## Papka tuzilishi

| Yo'l | Nima |
|---|---|
| `uz/`, `ru/` | Tayyor sahifalar (qo'lda tahrirlamang, ular `build` orqali yaratiladi) |
| `src/data.mjs` | Barcha matnlar (UZ va RU), xizmatlar, mijozlar fikri, FAQ |
| `src/seo.mjs` | SEO: har sahifaning title, tavsif, kalit so'zlari va qidiruvga mos matni (UZ/RU) |
| `src/build.mjs` | Sahifalar shabloni va generator |
| `assets/css/style.css` | Dizayn |
| `assets/js/main.js` | Menyu, kalkulyator, forma |
| `assets/config.js` | Kalkulyator narxlari |
| `assets/img/` | Rasmlar |
| `reference-images/` | Bajarilgan ishlarning asl suratlari (manba); `old-site/` ichida eski maan.uz dagi suratlar |
| `assets/img/works/` | Saytga mos qilingan suratlar (`process-photos.py` yaratadi) |
| `_originals/` | AI rasmlarning asl nusxalari (saytga yuklash shart emas) |

## Matnni o'zgartirish

1. `src/data.mjs` ni oching, matnni tahrirlang.
2. Terminalda papkada: `node src/build.mjs`
3. Papkani serverga yuklang.

## Haqiqiy rasmlarni qo'yish

- **Bajarilgan ishlar** (122 ta surat, ikki filtr: soha + xizmat turi): yangi suratni `reference-images/` ga tashlang va `src/works-source.json` ga yozing: `{"src": "fayl.jpg", "t": "neon", "s": "food", "cap": "Izoh"}`. `t` = xizmat turi (letters, lit, neon, print, events, interior), `s` = soha (med, edu, food, shop, auto, bank, gov, biz; bo'sh bo'lsa faqat "Hammasi" da chiqadi). Kadr noto'g'ri kesilsa `"focus": [0.5, 0.2]` (x, y), keng yozuv kesilmasin desangiz `"fit": "contain"`. Keyin `python src/process-photos.py` va `node src/build.mjs`. Soha nomlari `src/data.mjs` (`works.sectors`) da. Skript eski saytdagi qora chiziqlarni kesadi, suratni tozalaydi, panjara uchun 4:3 (800x600) va bosganda ochiladigan kesilmagan katta variant yaratadi.
- **Xizmatlar rasmlari**: `assets/img/*.webp` (4:3), `src/data.mjs` dagi `img` va `pos` (kesish markazi, %) maydonlari.
- **Xizmat rasmlari**: hozir 4 ta xizmatda AI rasm bor (`letters`, `lightbox`, `bigprint`, `expo`). Haqiqiy foto bilan almashtirish uchun shu nom bilan `.webp` qilib `assets/img/` ga qo'ying.
- Bosh sahifadagi katta rasm: `assets/img/hero.webp` (1920 px).

## Qo'ng'iroq va aloqa

So'rov formasi (aloqa bo'limi va kalkulyator oxiri) ism va raqamni Telegram guruhiga yuboradi. Telegram kaliti brauzerga tushmaydi: u faqat serverda (`server/`) turadi. Telefon tugmasi (`tel:`) va Telegram tugmasi (https://t.me/maan_reklama) ham bor.

Raqam, Telegram va manzil `src/data.mjs` dagi `site` blokida. Manzil Yandex xaritada "Foziltepa ko'chasi, 9" uyining o'zida ochiladi (`mapUrl`), xarita ham shu nuqtani ko'rsatadi (`mapEmbed`).

## Narx ko'rsatish

`assets/config.js` ichida `pricing` blokini oching, kerakli xizmat qatorlarini yoqib `perM2` (1 m² narxi, so'm) kiriting. Har bir variant uchun alohida narx kerak bo'lsa `byType: [..]` (variantlar ro'yxati tartibida), eng kam summa uchun `min`. Shundan keyin kalkulyator "Taxminiy narx" chiqaradi. Hozir narxlar bo'sh, kalkulyator faqat o'lcham va maydonni hisoblab, menejerga yuboradi.

## Nimani tekshirish kerak

- Xizmat turlari ro'yxatlari (`types`) umumiy mahsulot kategoriyalari bo'yicha yozilgan, faqat "Hajmli harflar" ro'yxati eski saytdan olingan. Qolganlarini o'z assortimentingizga moslang.
- FAQ javoblari va "Nega MAAN" matnlari eski saytdan, mijozlar fikrlari ham eski saytdan (RU tilidagi tarjima belgilab qo'yilgan).
- Statistika (Google Tag Manager `GTM-M3V4KJC` va Yandex Metrika `106367104`) faqat `maan.uz` domenida ishlaydi, mahalliy ko'rishda ishlamaydi.
- Eski manzillar: `/uz/services/posm-материалы/` endi `/services/posm/`. Serverda eski URL ni yangisiga 301 bilan yo'naltiring.

## Mahalliy ko'rish

```bash
python -m http.server 5173
```

Keyin brauzerda `http://localhost:5173/` oching.


## So'rov formasi va Telegram

- Forma `assets/config.js` dagi `leadUrl` manziliga yuboradi. Bo'sh qoldirsangiz forma ko'rinmaydi.
- Kalit va guruh ID: `server/.env` (mahalliy sinov) va `server/config.php` (PHP hosting). **Ularni saytga ommaviy yuklamang** va hech kimga yubormang.
- Mahalliy sinov: `node server/dev.mjs` (sayt va /api/lead bitta joyda, 5173-port).
- Hostingga qo'yish (bittasini tanlang):
  1. PHP hosting: `server/lead.php` va `server/config.php` ni bitta papkaga yuklang (masalan `/api/`), `assets/config.js` da `leadUrl: '/api/lead.php'` qiling.
  2. Cloudflare Worker: `server/worker.js` + `lead-core.mjs`, o'zgaruvchilar TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID, route `maan.uz/api/lead`.
- Spamdan himoya: yashirin maydon, bitta IP dan 10 daqiqada 5 ta so'rov, telefon tekshiruvi.
- Kalit tarqalib ketsa: Telegramda @BotFather → /revoke, yangisini `.env` va `config.php` ga yozing.


## SEO

To'liq yo'riqnoma: `SEO.md`. Sahifalarning title, tavsif va kalit so'zlari `src/seo.mjs` da, o'zgartirgach `node src/build.mjs` ni ishga tushiring.
