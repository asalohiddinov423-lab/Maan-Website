# MAAN: Google va Yandex'da yuqoriroq chiqish (SEO)

Qisqa javob: "kalit so'zlarni kodga yozib qo'yish" yetarli emas. Google 2009-yildan beri `<meta name="keywords">` ga e'tibor bermaydi, Yandex ham deyarli hisobga olmaydi. Qidiruv tizimi foydalanuvchi yozgan so'zni **sahifaning sarlavhasi, tavsifi, matni va rasm izohlaridan** topadi. Shuning uchun kalit so'zlar sahifaning ko'rinadigan matniga va title/description ga yozildi. Bu ish saytda qilindi. Qolgan muhim ishlar saytdan tashqarida (pastda).

## 1. Saytda nima qilindi

| Nima | Qayerda | Nega kerak |
|---|---|---|
| Har bir sahifaga alohida **title** va **description**, ichida "Toshkentda" / "в Ташкенте" va xizmat nomi | `src/seo.mjs` | Qidiruv natijasida shu sarlavha ko'rinadi |
| Bosh sahifa H1 sarlavhasida shahar: "Toshkentda tashqi va ichki reklama..." | `src/data.mjs` | Eng muhim sarlavha kalit so'z va shaharni o'z ichiga oladi |
| Har bir xizmat sahifasida qidiruvga mos qisqa matn (UZ va RU) | `src/seo.mjs` | Sahifada o'qiladigan, kalit so'zli matn |
| `LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, `WebSite` strukturali ma'lumot (schema.org) | `src/build.mjs` | Google xizmat, manzil, telefon, savol-javoblarni tushunadi, boy natija chiqishi mumkin |
| UZ va RU sahifalar `hreflang` bilan bog'langan, `canonical`, `sitemap.xml` (lastmod bilan), `robots.txt` | `src/build.mjs` | Til variantlari adashmaydi |
| Open Graph / Twitter kartochkasi | `src/build.mjs` | Telegram va ijtimoiy tarmoqda havola chiroyli chiqadi |
| Ildiz sahifadan `noindex` olib tashlandi | `src/build.mjs` | `maan.uz/` manzili ham hisobga olinadi |
| `<meta name="keywords">` ham yozildi | `src/seo.mjs` | Zararsiz, lekin hal qiluvchi emas |

## 2. Kalit so'zlar (Google Ads uchun ham shu ro'yxat)

**O'zbekcha:** reklama Toshkent, reklama agentligi Toshkent, tashqi reklama, vyveska buyurtma, vyveska Toshkent, hajmli harflar, 3D harflar, yorug'lik qutisi, svetovoy quti, banner bosish, keng formatli bosma, neon reklama, ko'rgazma stendi, axborot stendlari, tablichka, stela, pilon, logotipli krujka, brend mahsulotlari, POSM materiallari.

**Ruscha:** наружная реклама Ташкент, рекламное агентство Ташкент, изготовление вывесок Ташкент, объёмные буквы, световые короба, печать баннеров, широкоформатная печать, неоновые вывески, выставочные стенды, информационные стенды, таблички, стелы, сувениры с логотипом, POSM материалы.

Google Ads yoqilsa: yuqoridagilarni "frazali moslik" (phrase match) bilan qo'ying, "minus-so'zlar"ga bepul, arzon, yuklab olish, rasm kabilarni qo'shing. "Near me" (yaqinimdagi) so'rovlarni Google o'zi joylashuv bo'yicha chiqaradi, sahifada manzil va Google Business Profile bo'lishi kifoya.

## 3. Saytdan tashqarida qilinadigan ishlar (eng katta ta'sir shu yerda)

1. **Google Business Profile** (Google Maps'dagi kartochka): ochish, manzil Foziltepa 9, telefon, ish vaqti, 10-20 ta rasm, xizmatlar. "Reklama Toshkent" kabi so'rovlarda xaritadagi 3 ta natija ko'pincha eng ko'p mijoz keltiradi.
2. **Yandex Business** (Yandex Xarita va Yandex Spravochnik): xuddi shunday. O'zbekistonda Yandex ko'p ishlatiladi.
3. **Google Search Console** va **Yandex Webmaster**: `maan.uz` ni qo'shing va `https://maan.uz/sitemap.xml` ni yuboring. Shunda sahifalar tezroq indekslanadi va qaysi so'rov bilan kelishayotgani ko'rinadi.
4. **Sharhlar**: mamnun mijozlardan Google va Yandex'da sharh so'rang. Reytingi baland, sharhi ko'p kompaniya tepaga chiqadi.
5. **Havolalar (backlinks)**: Instagram, Telegram kanal, Facebook profilidagi havola `maan.uz` ga olib borsin. Hamkor mijozlar (banklar, brendlar) saytida "Reklama: MAAN" havolasi bo'lsa yaxshi. O'zbekiston kataloglari va 2GIS ga ham qo'shing.
6. **Eski manzillarni yo'naltirish**: `/uz/services/posm-материалы/` kabi eski URL'larni serverda 301 bilan yangisiga yo'naltiring, aks holda eski sahifalarning obro'si yo'qoladi.
7. **Tezlik va HTTPS**: hostingda HTTPS yoqilgan bo'lsin, rasmlar keshlansin (`Cache-Control`). Sayt allaqachon yengil, qolgani hosting sozlamasi.
8. **Yangi ishlar va maqolalar**: har oy 1-2 ta yangi loyiha surati va qisqa matn ("Turonbank uchun hajmli harflar") qo'shilsa, sayt "jonli" hisoblanadi.

## 4. Kutiladigan natija

- Google va Yandex yangi sahifalarni 1-4 hafta ichida indekslaydi.
- Sezilarli o'sish odatda 2-3 oydan keyin. Raqobat kuchli so'rovlarda ("reklama Toshkent") 6 oy va undan ko'p ketadi.
- Kafolat berib bo'lmaydi: bu qidiruv tizimlarining algoritmiga bog'liq. Eng tez natija beruvchi yo'l: Google Business Profile + sharhlar + Google Ads.

## 5. Kalit so'z yoki matnni o'zgartirish

`src/seo.mjs` ni oching, `title`, `desc`, `kw`, `text` ni tahrirlang, keyin `node src/build.mjs` ni ishga tushiring va papkani serverga yuklang. Title 60 belgigacha, description 160 belgigacha bo'lsin, aks holda Google uni kesib tashlaydi.


## GEO (sun'iy intellekt qidiruvi uchun)

GEO: ChatGPT, Claude, Perplexity, Gemini, Yandex Alisa kabi tizimlar savolga javob berganda MAAN'ni topishi va to'g'ri aytishi uchun qilingan ishlar. Hammasi `node src/build.mjs` bilan avtomatik yaratiladi.

| Nima | Qayerda | Nega kerak |
|---|---|---|
| `robots.txt` da AI botlarga (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Yandex va boshqalar) ochiq ruxsat | `src/build.mjs` | Bot sayt ichiga kira olmasa, uni javobda ham ko'rsatmaydi |
| `llms.txt`: kompaniya, xizmatlar, aloqa va manzil qisqa, aniq matnda (UZ va RU) | `/llms.txt` | AI uchun "vizitka" |
| `llms-full.txt`: xizmat turlari, tavsiflar va barcha savol-javoblar bilan to'liq variant | `/llms-full.txt` | AI to'liq javob topishi uchun |
| Har sahifada `llms.txt` ga havola | `<head>` | Botlar faylni topadi |
| `LocalBusiness` ichida `contactPoint`, tillar, manzil, koordinata, ijtimoiy tarmoqlar (`sameAs`) | `src/build.mjs` | Kompaniya bir butun "obyekt" sifatida tanilishi |
| FAQ savol-javoblari ko'rinadigan matn va `FAQPage` schema sifatida | bosh sahifa | AI aynan shu savol-javoblarni iqtibos qiladi |

Saytdan tashqarida qilinadigan ishlar (AI manbalarni shu yerdan oladi): Google Business Profile, Yandex Biznes (Yandex Spravochnik), 2GIS kartochkasi, mijozlar sharhlari. Ma'lumot (nom, manzil, telefon) hamma joyda bir xil bo'lsin.