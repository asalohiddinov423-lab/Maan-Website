// MAAN sayti matnlari (RU asosiy, UZ qo‘shimcha). Matnni shu yerda o'zgartiring, keyin `node src/build.mjs` ni ishga tushiring.

export const site = {
  domain: 'https://maan.uz',
  phone: '+998555000107',
  phoneDisplay: '+998 55 500 01 07',
  telegram: 'manager_maan28', // menejer (tugmalar shu yerga olib boradi)
  channel: 'maan_reklama', // kanal (ijtimoiy tarmoqlar ro'yxatida)
  instagram: 'maan_reklama',
  facebook: 'maangroup.uz',
  legal: { uz: 'XK «ZAMIN TECHNO LUX»', ru: 'ЧП «ZAMIN TECHNO LUX»' },
  year: '2017–2026',
  ymId: '106367104',
  gtmId: 'GTM-M3V4KJC',
  // Manzil: Foziltepa ko'chasi, 9. Yandex xaritada shu uyning o'zi ochiladi.
  address: { uz: 'Toshkent, Foziltepa ko‘chasi, 9', ru: 'Ташкент, улица Фозилтепа, 9' },
  street: 'Foziltepa ko‘chasi, 9',
  lat: 41.294507,
  lon: 69.172289,
  mapUrl: 'https://yandex.uz/maps/10335/tashkent/house/foziltepa_ko_chasi_9/YkAYdwBiS00OQFprfX54dXljYw==/?ll=69.172289%2C41.294507&z=17',
  // Xaritani bosganda: Yandex foydalanuvchining turgan joyidan Foziltepa 9 gacha yo'l ochadi
  routeUrl: 'https://yandex.uz/maps/?rtext=~41.294507%2C69.172289&rtt=auto&z=16',
  mapEmbed: 'https://yandex.uz/map-widget/v1/?ll=69.172289%2C41.294507&z=16&pt=69.172289,41.294507,pm2rdm',
};

// Xizmatlar
export const services = [
  {
    slug: 'letters', img: 'letters.webp', pos: 52,
    name: { uz: 'Hajmli harflar', ru: 'Объёмные буквы' },
    lead: { uz: 'Fasad, kirish guruhi va interyer uchun akril, metall va 3D harflar.', ru: 'Акриловые, металлические и 3D-буквы для фасада, входа и интерьера.' },
    types: {
      uz: ['Old yoritishli akril harflar', 'Yon yoritishli akril harflar', 'RGB yoritishli harflar (suyuq akril)', '3D infinity effektli harflar', '3D harflar (suyuq akril)', 'Orqadan yoritiladigan metall harflar', 'Ochiq LED li harflar', 'Yoritishsiz PVX harflar', 'Oracal plyonkali akril harflar', 'Retro lampochkali harflar', 'Kontrajur harflar', 'Psevdo-3D harflar'],
      ru: ['Акриловые буквы с лицевой подсветкой', 'Акриловые буквы с торцевой подсветкой', 'RGB-буквы (жидкий акрил)', '3D-буквы с эффектом бесконечности', '3D-буквы (жидкий акрил)', 'Металлические буквы с контражурной подсветкой', 'Буквы с открытыми светодиодами', 'Буквы из ПВХ без подсветки', 'Акриловые буквы с плёнкой Oracal', 'Ретро-буквы с лампочками', 'Контражурные буквы', 'Псевдообъёмные буквы'],
    },
  },
  {
    slug: 'lightboxes', img: 'lightbox.webp', pos: 58,
    // kalkulyatordagi tur kartochkalari: vaqtincha mavjud ishlardan, aniq suratlar keyin almashtiriladi
    typeImgs: [{ f: 'works/lit-06.webp', pos: 50 }, { f: 'works/lit-03.webp', pos: 50 }, { f: 'works/lit-24.webp', pos: 30 }, { f: 'works/lit-10.webp', pos: 40 }],
    name: { uz: 'Yorug‘lik qutilari', ru: 'Световые короба' },
    lead: { uz: 'Do‘kon, bank va ofis uchun bir va ikki tomonlama yorug‘lik qutilari.', ru: 'Одно- и двусторонние световые короба для магазинов, банков и офисов.' },
    types: {
      uz: ['Bir tomonlama quti', 'Ikki tomonlama (konsol) quti', 'Tekstil ramkali quti', 'Shaklli va logotip shaklidagi qutilar'],
      ru: ['Односторонний короб', 'Двусторонний (консольный) короб', 'Короб с текстильной рамкой', 'Фигурные короба и логотипы'],
    },
  },
  {
    slug: 'big-print', img: 'bigprint.webp', pos: 55,
    name: { uz: 'Keng formatli bosma', ru: 'Широкоформатная печать' },
    lead: { uz: 'Banner, plyonka, vitrina va katta o‘lchamli plakatlar bosmasi.', ru: 'Печать баннеров, плёнки, витрин и крупноформатных плакатов.' },
    types: {
      uz: ['Banner', 'Fasad uchun to‘r (mesh) banner', 'O‘zi yopishadigan plyonka', 'Vitrina va oyna bosmasi', 'Katta o‘lchamli plakatlar'],
      ru: ['Баннер', 'Сетка (мэш) для фасадов', 'Самоклеящаяся плёнка', 'Печать на витрины и стёкла', 'Крупноформатные плакаты'],
    },
  },
  {
    slug: 'ex-stands', img: 'expo.webp', pos: 55,
    name: { uz: 'Ko‘rgazma stendlari', ru: 'Выставочные стенды' },
    lead: { uz: 'Ko‘rgazma va taqdimotlar uchun modulli va individual stendlar.', ru: 'Модульные и индивидуальные стенды для выставок и презентаций.' },
    types: {
      uz: ['Modulli stendlar', 'Individual loyihali stendlar', 'Pop-up stendlar', 'Promo-stoykalar', 'Qabulxona (resepshn) peshtaxtalari'],
      ru: ['Модульные стенды', 'Индивидуальные стенды под проект', 'Pop-up стенды', 'Промо-стойки', 'Ресепшн и прилавки'],
    },
  },
  {
    slug: 'info-stands', img: 'info.webp', pos: 12,
    name: { uz: 'Axborot stendlari', ru: 'Информационные стенды' },
    lead: { uz: 'Bank, klinika, maktab va idoralar uchun devor va pol stendlari.', ru: 'Настенные и напольные стенды для банков, клиник, школ и учреждений.' },
    types: {
      uz: ['Cho‘ntakli devor stendlari', 'Varaqlanadigan tizimlar', 'Polga qo‘yiladigan stendlar', 'Yong‘in xavfsizligi stendlari', 'Individual loyihali stendlar'],
      ru: ['Настенные стенды с карманами', 'Перекидные системы', 'Напольные стенды', 'Стенды по пожарной безопасности', 'Стенды по индивидуальному проекту'],
    },
  },
  {
    slug: 'tablets', img: 'tablets.webp', pos: 22,
    name: { uz: 'Lavhalar', ru: 'Таблички' },
    lead: { uz: 'Ofis, eshik va fasad lavhalari: metall, akril, lazerda o‘yilgan.', ru: 'Офисные, дверные и фасадные таблички: металл, акрил, лазерная гравировка.' },
    types: {
      uz: ['Ofis lavhalari', 'Metall lavhalar', 'Akril lavhalar', 'Eshik yozuvlari', 'Lazerli o‘yma lavhalar'],
      ru: ['Офисные таблички', 'Металлические таблички', 'Акриловые таблички', 'Дверные таблички', 'Таблички с лазерной гравировкой'],
    },
  },
  {
    slug: 'racks-and-pylons', img: 'pylon.webp', pos: 16,
    name: { uz: 'Stelalar va pilonlar', ru: 'Стелы и пилоны' },
    lead: { uz: 'Yo‘l bo‘yi va savdo markazlari oldidagi baland reklama konstruksiyalari.', ru: 'Высокие рекламные конструкции вдоль дорог и у торговых центров.' },
    types: {
      uz: ['Yo‘l bo‘yi pilonlari', 'Yoritilgan stelalar', 'Navigatsiya ustunlari', 'Savdo markazi stelalari'],
      ru: ['Придорожные пилоны', 'Стелы с подсветкой', 'Навигационные стойки', 'Стелы для торговых центров'],
    },
  },
  {
    slug: 'production-services', img: 'merch.webp', pos: 38,
    name: { uz: 'Brend mahsulotlari', ru: 'Фирменная продукция' },
    lead: { uz: 'Logotip tushirilgan sovg‘a va ish mahsulotlari: krujka, ruchka, sumka, futbolka.', ru: 'Подарочная и рабочая продукция с логотипом: кружки, ручки, сумки, футболки.' },
    types: {
      uz: ['Krujka va termoslar', 'Ruchka va bloknotlar', 'Sumkalar', 'Futbolka va kepkalar', 'Sovg‘a to‘plamlari'],
      ru: ['Кружки и термосы', 'Ручки и блокноты', 'Сумки', 'Футболки и кепки', 'Подарочные наборы'],
    },
  },
  {
    slug: 'posm', img: 'posm.webp', pos: 30,
    name: { uz: 'POSM materiallari', ru: 'POSM-материалы' },
    lead: { uz: 'Savdo nuqtasi uchun displey, stoyka va yorliqlar.', ru: 'Дисплеи, стойки и ценники для точек продаж.' },
    types: {
      uz: ['Displeylar va stoykalar', 'Shelftoker va voblerlar', 'Narx yorlig‘i tutgichlari', 'Vitrina stikerlari', 'Savdo stoykalari'],
      ru: ['Дисплеи и стойки', 'Шелфтокеры и воблеры', 'Ценникодержатели', 'Наклейки на витрины', 'Торговые стойки'],
    },
  },
];

export const ui = {
  uz: {
    htmlLang: 'uz', locale: 'uz_UZ', skip: 'Asosiy kontentga o‘tish', city: 'Toshkent', catalog: 'Reklama xizmatlari',
    home: {
      title: 'MAAN: tashqi va ichki reklama ishlab chiqarish, Toshkent',
      desc: 'Hajmli harflar, yorug‘lik qutilari, stendlar va bannerlar. Toshkentda ishlab chiqarish va o‘rnatish. O‘lchash va yetkazib berish bepul, 1 yil kafolat. +998 55 500 01 07',
    },
    nav: { services: 'Xizmatlar', about: 'Biz haqimizda', works: 'Ishlarimiz', reviews: 'Fikrlar', contact: 'Aloqa', calc: 'Narxni hisoblash', call: 'Qo‘ng‘iroq qilish', write: 'Telegramga yozish', menu: 'Menyu' },
    hero: {
      h1: 'Tashqi reklama <em>to‘liq ishlab chiqarish sikli</em>',
      lead: 'Dizayndan o‘rnatishgacha bitta jamoa: hajmli harflar, yorug‘lik qutilari, stendlar va bannerlar. Toshkentda, shartnoma va kafolat bilan.',
      facts: ['O‘lchash va yetkazib berish bepul', 'Mahsulotga 1 yil kafolat', 'Shartnoma asosida ishlaymiz'],
    },
    services: { h2: 'Xizmatlar' },
    about: {
      h2: 'Biz haqimizda',
      p: 'Dizayn, ishlab chiqarish va o‘rnatishni o‘zimiz bajaramiz: o‘z sexlarimiz va montaj brigadalarimiz bor. Narx, muddat va kafolat shartnomada yoziladi.',
      stats: [['10+', 'yil tajriba'], ['1500+', 'bajarilgan loyiha'], ['40+', 'xodim']],
      points: [
        'Mahsulot va xizmatga 1 yil kafolat',
        'Kafolat davrida bepul servis',
        'Dizayn sizning xohishingiz bo‘yicha chiziladi va siz tasdiqlagandan keyingina ishlab chiqariladi',
        'To‘lov naqd pulda yoki pul o‘tkazish yo‘li bilan',
        'Har bir mijozga sovg‘a beramiz',
      ],
    },
    process: {
      h2: 'Qanday ishlaymiz',
      steps: [
        ['Qo‘ng‘iroq qiling', 'Nima kerakligini ayting yoki saytdagi kalkulyatorda o‘lchamni kiriting.'],
        ['O‘lchash', 'Mutaxassisimiz obyektga borib, bepul o‘lchab beradi.'],
        ['Kelishuv', 'Dizayn, narx va muddatni kelishamiz, shartnoma tuzamiz.'],
        ['Ishlab chiqarish va o‘rnatish', 'Tayyor mahsulotni Toshkent bo‘ylab yetkazib, o‘rnatib beramiz.'],
      ],
    },
    works: {
      h2: 'Bajarilgan ishlar',
      lead: 'Mijozlar uchun tayyorlab o‘rnatgan loyihalarimizdan real suratlar. O‘z sohangizni tanlang, shunga o‘xshash ishlarni ko‘rasiz.',
      all: 'Hammasi', sectorLabel: 'Soha', typeLabel: 'Xizmat turi',
      sectors: { med: 'Tibbiyot', edu: 'Ta’lim', food: 'Ovqatlanish', shop: 'Savdo va moda', auto: 'Avtomobil', bank: 'Bank va moliya', gov: 'Davlat sektori', biz: 'Biznes' },
      more: 'Yana ko‘rsatish', empty: 'Bu tanlov bo‘yicha hozircha suratlar yo‘q. Boshqa soha yoki xizmat turini tanlang.',
      cats: { letters: 'Hajmli harflar', lit: 'Yoritilgan peshlavhalar', neon: 'Neon va LED', print: 'Banner va avto brending', events: 'Tadbir va ko‘rgazma', interior: 'Lavha va interyer' },
      open: 'Kattalashtirib ko‘rish', close: 'Yopish', prev: 'Oldingisi', next: 'Keyingisi',
    },
    clients: {
      h2: 'Doimiy mijozlarimiz',
      lead: 'Banklar, ichimlik brendlari, restoranlar va davlat tashkilotlari reklamani bizga ishonib topshiradi.',
    },
    reviews: {
      h2: 'Mijozlar fikri',
      items: [
        { q: 'Men Maan marketing group kompaniyasiga banner buyurtma bergan edim. To‘g‘risi, men o‘ylagan sifatdan ham ancha yaxshi qilib berdi. Rasmlar tiniqligi meni ajablantirdi, sifatiga esa gap yo‘q!', n: 'Sh. Urunboyev', r: 'Novey Mobile kompaniyasi asoschisi va rahbari' },
        { q: 'Men Sharofiddin Ubaydullaev, «Mega Qurilish» korxonasi rahbari, Maan marketing group korxonasiga «yorug‘lik qutisi» buyurtma bergan edim. Qisqa vaqt ichida sifatli tayyorlab berishdi. Sifat va tezkorlik uchun katta rahmat.', n: 'Sharofiddin Ubaydullaev', r: 'Mega Qurilish korxonasi asoschisi va rahbari' },
        { q: 'Maan marketing group korxonasi bilan bizning Lotte City Hotel ancha muddatdan beri hamkorlikda ishlab kelmoqda. Bu korxona bilan ishlashimizning asosiy sababi tezkorlik va sifatga juda katta e’tibor qaratishidir.', n: 'Muhammadali Ergashev', r: 'PR Manager, Lotte City Hotel Tashkent Palace' },
      ],
    },
    faq: {
      h2: 'Savollar',
      items: [
        ['Tayyor dizayn bizga yoqmasa-chi?', 'Dizayn sizning xohishingiz asosida tayyorlanadi va siz rozi bo‘lgandan keyingina ishlab chiqariladi.'],
        ['Mahsulotingizga qanday ishonch hosil qilamiz?', 'Mahsulot va xizmatlarimizga 1 yil kafolat beramiz, ish rasmiy shartnoma asosida bajariladi.'],
        ['Buyurtma bersak, qancha muddatda yetkazib berasizlar?', 'Muddat ish hajmiga bog‘liq. Aniq muddatni kelishamiz va shartnomaga yozamiz, kelishilgan sanada yetkazib beramiz.'],
      ],
    },
    contact: {
      h2: 'Aloqa',
      phone: 'Telefon', address: 'Manzil', social: 'Ijtimoiy tarmoqlar', channel: 'Telegram kanal',
      call: 'Qo‘ng‘iroq qilish', map: 'Yo‘lni ko‘rsatish', mapHint: 'Xaritani bosing: Yandex siz turgan joydan bizgacha yo‘lni ko‘rsatadi', calcP: 'Xizmat va o‘lchamni kiritsangiz, so‘rovingiz tayyor bo‘ladi.',
    },
    service: {
      crumbHome: 'Bosh sahifa', types: 'Variantlar', typesP: 'Eng ko‘p buyurtma qilinadigan turlar. Ro‘yxatda yo‘q narsa kerak bo‘lsa, qo‘ng‘iroq qiling: individual loyiha asosida tayyorlaymiz.',
      cta: 'Narxni hisoblash', others: 'Boshqa xizmatlar',
      metaSuffix: 'Toshkentda ishlab chiqarish va o‘rnatish. O‘lchash va yetkazib berish bepul, 1 yil kafolat.',
    },
    calc: {
      title: 'Narxni hisoblash', close: 'Yopish', back: 'Orqaga', next: 'Davom etish', result: 'Natija', step: 'Qadam', of: '/',
      s1: 'Qaysi xizmat kerak?', s2: 'Tur va o‘lcham', s3: 'Qo‘shimcha shartlar',
      type: 'Turi', width: 'Eni, sm', height: 'Balandligi, sm', qty: 'Soni', m2: 'm²', pcs: 'dona',
      install: 'O‘rnatish', installYes: 'O‘rnatish kerak', installNo: 'O‘zim o‘rnataman',
      design: 'Dizayn', designHave: 'Maketim tayyor', designNeed: 'Dizayn kerak',
      speed: 'Muddat', speedNormal: 'Odatdagi', speedFast: 'Shoshilinch',
      city: 'Shahar', cityTash: 'Toshkent', cityOther: 'Boshqa shahar',
      est: 'Taxminiy narx', estNote: 'Aniq narx o‘lchashdan keyin shartnomada belgilanadi.', estNone: 'Narxni menejer hisoblab aytadi.',
      doneTitle: 'So‘rov tayyor', doneText: 'Ism va raqamingizni qoldiring, menejer sizga qo‘ng‘iroq qiladi.', or: 'yoki o‘zingiz bog‘laning',
      call: 'Qo‘ng‘iroq qilish', tg: 'Telegramga yozish', copy: 'Matnni nusxalash', copied: 'Nusxalandi', again: 'Qaytadan',
      errSize: 'O‘lchamni kiriting',
      msgHead: 'So‘rov (maan.uz kalkulyator)', msgService: 'Xizmat', msgType: 'Turi', msgSize: 'O‘lcham', msgQty: 'Soni', msgInstall: 'O‘rnatish', msgDesign: 'Dizayn', msgSpeed: 'Muddat', msgCity: 'Shahar',
      previewCap: 'Chizma masshtabsiz, tomonlar nisbati saqlangan',
      lText: 'Yozuv matni', lTextPh: 'Masalan: MAAN', lHeight: 'Harf balandligi, sm', lCount: 'Harflar soni', lPcs: 'ta', lApprox: 'Taxminiy uzunlik', msgText: 'Yozuv', errText: 'Yozuv matnini kiriting',
      lTypeHint: 'Turini tanlang: harflar sizning matningizda shunday ko‘rinadi.', lHeightPh: 'Masalan: 45', lHeightHint: 'O‘zingizga kerakli balandlikni yozing, masalan 35 yoki 45.', lFont: 'Shrift', lFontHint: 'Shrift yozuv uzunligiga ta’sir qiladi.', region: 'Qaysi viloyat?', regions: ['Samarqand', 'Buxoro', 'Navoiy', 'Jizzax', 'Sirdaryo (Guliston)', 'Toshkent viloyati', 'Farg‘ona', 'Andijon', 'Namangan', 'Qashqadaryo (Qarshi)', 'Surxondaryo (Termiz)', 'Xorazm (Urganch)', 'Qoraqalpog‘iston (Nukus)'],
      lCap: 'Rasm taxminiy. Aniq ko‘rinish va o‘lcham maket va o‘lchovdan keyin belgilanadi.',
    },
    lead: {
      h: 'So‘rov qoldiring', p: 'Ism va raqamingizni yozing, menejer sizga qo‘ng‘iroq qiladi.',
      name: 'Ismingiz', phone: 'Telefon raqamingiz', comment: 'Nima kerak? (ixtiyoriy)', send: 'So‘rov yuborish', sending: 'Yuborilmoqda…',
      okTitle: 'Rahmat, so‘rovingiz yuborildi', okText: 'Menejerimiz tez orada sizga qo‘ng‘iroq qiladi.',
      errName: 'Ismingizni kiriting', errPhone: 'Telefon raqamini to‘liq kiriting (masalan, 90 123 45 67)',
      errSend: 'Yuborib bo‘lmadi. Iltimos, bizga qo‘ng‘iroq qiling.',
    },
  },

  ru: {
    htmlLang: 'ru', locale: 'ru_RU', skip: 'Перейти к содержимому', city: 'Ташкент', catalog: 'Рекламные услуги',
    home: {
      title: 'MAAN: наружная и внутренняя реклама, Ташкент',
      desc: 'Объёмные буквы, световые короба, стенды и баннеры. Производство и монтаж в Ташкенте. Замер и доставка бесплатно, гарантия 1 год. +998 55 500 01 07',
    },
    nav: { services: 'Услуги', about: 'О нас', works: 'Наши работы', reviews: 'Отзывы', contact: 'Контакты', calc: 'Рассчитать цену', call: 'Позвонить', write: 'Написать в Telegram', menu: 'Меню' },
    hero: {
      h1: 'Наружная реклама <em>полный цикл производства</em>',
      lead: 'От дизайна до монтажа — одна команда: объёмные буквы, световые короба, стенды и баннеры. В Ташкенте, по договору и с гарантией.',
      facts: ['Замер и доставка бесплатно', 'Гарантия 1 год на продукцию', 'Работаем по договору'],
    },
    services: { h2: 'Услуги' },
    about: {
      h2: 'О нас',
      p: 'Дизайн, производство и монтаж делаем сами: у нас свои цеха и монтажные бригады. Цена, сроки и гарантия прописываются в договоре.',
      stats: [['10+', 'лет опыта'], ['1500+', 'выполненных проектов'], ['40+', 'сотрудников']],
      points: [
        'Гарантия 1 год на продукцию и услуги',
        'Бесплатное обслуживание в гарантийный период',
        'Дизайн рисуем по вашим пожеланиям, в производство запускаем после вашего согласия',
        'Оплата наличными или перечислением',
        'Каждому клиенту дарим подарок',
      ],
    },
    process: {
      h2: 'Как мы работаем',
      steps: [
        ['Позвоните нам', 'Расскажите, что нужно, или введите размеры в калькуляторе на сайте.'],
        ['Замер', 'Специалист приедет на объект и бесплатно всё замерит.'],
        ['Согласование', 'Согласуем дизайн, цену и срок, подпишем договор.'],
        ['Производство и монтаж', 'Доставим готовую продукцию по Ташкенту и установим.'],
      ],
    },
    works: {
      h2: 'Выполненные работы',
      lead: 'Реальные фото проектов, которые мы изготовили и установили для клиентов. Выберите свою отрасль и посмотрите похожие работы.',
      all: 'Все', sectorLabel: 'Отрасль', typeLabel: 'Вид работ',
      sectors: { med: 'Медицина', edu: 'Образование', food: 'Общепит', shop: 'Торговля и мода', auto: 'Авто', bank: 'Банки и финансы', gov: 'Госсектор', biz: 'Бизнес' },
      more: 'Показать ещё', empty: 'По этому выбору пока нет фото. Выберите другую отрасль или вид работ.',
      cats: { letters: 'Объёмные буквы', lit: 'Световые вывески', neon: 'Неон и LED', print: 'Баннеры и брендинг авто', events: 'Мероприятия и выставки', interior: 'Таблички и интерьер' },
      open: 'Открыть фото', close: 'Закрыть', prev: 'Назад', next: 'Вперёд',
    },
    clients: {
      h2: 'Постоянные клиенты',
      lead: 'Банки, производители напитков, рестораны и госструктуры доверяют нам свою рекламу.',
    },
    reviews: {
      h2: 'Отзывы клиентов',
      note: 'Перевод с узбекского',
      items: [
        { q: 'Я заказывал баннер в компании Maan marketing group. Честно говоря, получилось намного лучше, чем я ожидал. Чёткость изображения меня удивила, а о качестве и говорить нечего!', n: 'Ш. Урунбоев', r: 'Основатель и руководитель компании Novey Mobile' },
        { q: 'Я, Шарофиддин Убайдуллаев, руководитель компании «Mega Qurilish», заказывал в Maan marketing group световой короб. Сделали быстро и качественно. Большое спасибо за качество и оперативность.', n: 'Шарофиддин Убайдуллаев', r: 'Основатель и руководитель компании Mega Qurilish' },
        { q: 'Наш Lotte City Hotel давно сотрудничает с Maan marketing group. Главная причина — большое внимание компании к скорости и качеству.', n: 'Мухаммадали Эргашев', r: 'PR-менеджер Lotte City Hotel Tashkent Palace' },
      ],
    },
    faq: {
      h2: 'Вопросы',
      items: [
        ['А если готовый дизайн нас не устроит?', 'Дизайн делается по вашим пожеланиям и запускается в производство только после вашего согласия.'],
        ['Как мы можем доверять вашему продукту?', 'Мы даём гарантию 1 год на продукцию и услуги, работаем по официальному договору.'],
        ['За какой срок вы выполните заказ?', 'Срок зависит от объёма работ. Мы согласуем точный срок, запишем его в договор и привезём заказ в назначенный день.'],
      ],
    },
    contact: {
      h2: 'Контакты',
      phone: 'Телефон', address: 'Адрес', social: 'Соцсети', channel: 'Telegram-канал',
      call: 'Позвонить', map: 'Построить маршрут', mapHint: 'Нажмите на карту: Яндекс построит маршрут от вашего местоположения до нас', calcP: 'Введите услугу и размер, и заявка будет готова.',
    },
    service: {
      crumbHome: 'Главная', types: 'Варианты', typesP: 'Самые частые заказы. Если нужного нет в списке, позвоните: сделаем по индивидуальному проекту.',
      cta: 'Рассчитать цену', others: 'Другие услуги',
      metaSuffix: 'Производство и монтаж в Ташкенте. Замер и доставка бесплатно, гарантия 1 год.',
    },
    calc: {
      title: 'Рассчитать цену', close: 'Закрыть', back: 'Назад', next: 'Далее', result: 'Результат', step: 'Шаг', of: '/',
      s1: 'Какая услуга нужна?', s2: 'Вид и размер', s3: 'Дополнительные условия',
      type: 'Вид', width: 'Ширина, см', height: 'Высота, см', qty: 'Количество', m2: 'м²', pcs: 'шт.',
      install: 'Монтаж', installYes: 'Нужен монтаж', installNo: 'Установлю сам',
      design: 'Дизайн', designHave: 'Макет готов', designNeed: 'Нужен дизайн',
      speed: 'Срок', speedNormal: 'Обычный', speedFast: 'Срочно',
      city: 'Город', cityTash: 'Ташкент', cityOther: 'Другой город',
      est: 'Ориентировочная цена', estNote: 'Точная цена фиксируется в договоре после замера.', estNone: 'Цену назовёт менеджер.',
      doneTitle: 'Заявка готова', doneText: 'Оставьте имя и номер, менеджер вам перезвонит.', or: 'или свяжитесь сами',
      call: 'Позвонить', tg: 'Написать в Telegram', copy: 'Скопировать текст', copied: 'Скопировано', again: 'Заново',
      errSize: 'Введите размеры',
      msgHead: 'Заявка (калькулятор maan.uz)', msgService: 'Услуга', msgType: 'Вид', msgSize: 'Размер', msgQty: 'Количество', msgInstall: 'Монтаж', msgDesign: 'Дизайн', msgSpeed: 'Срок', msgCity: 'Город',
      previewCap: 'Схема без масштаба, пропорции сторон сохранены',
      lText: 'Текст надписи', lTextPh: 'Например: MAAN', lHeight: 'Высота букв, см', lCount: 'Количество букв', lPcs: 'шт.', lApprox: 'Ориентировочная длина', msgText: 'Надпись', errText: 'Введите текст надписи',
      lTypeHint: 'Выберите вид: так буквы будут выглядеть с вашим текстом.', lHeightPh: 'Например: 45', lHeightHint: 'Укажите нужную высоту, например 35 или 45.', lFont: 'Шрифт', lFontHint: 'Шрифт влияет на длину надписи.', region: 'Какая область?', regions: ['Самарканд', 'Бухара', 'Навои', 'Джизак', 'Сырдарья (Гулистан)', 'Ташкентская область', 'Фергана', 'Андижан', 'Наманган', 'Кашкадарья (Карши)', 'Сурхандарья (Термез)', 'Хорезм (Ургенч)', 'Каракалпакстан (Нукус)'],
      lCap: 'Изображение ориентировочное. Точный вид и размер определяются после макета и замера.',
    },
    lead: {
      h: 'Оставьте заявку', p: 'Напишите имя и номер, менеджер вам перезвонит.',
      name: 'Ваше имя', phone: 'Ваш телефон', comment: 'Что нужно? (по желанию)', send: 'Отправить заявку', sending: 'Отправка…',
      okTitle: 'Спасибо, заявка отправлена', okText: 'Наш менеджер скоро вам перезвонит.',
      errName: 'Введите имя', errPhone: 'Введите номер полностью (например, 90 123 45 67)',
      errSend: 'Не удалось отправить. Пожалуйста, позвоните нам.',
    },
  },

};

// Doimiy mijozlar: [fayl, nom, sayt]. Logo: assets/img/clients/<fayl>.webp (fayl bo'lmasa nom yozuvi chiqadi).
// Sayt (3-qiymat) ixtiyoriy: yozsangiz logo bosilganda shu sayt yangi oynada ochiladi.
// Tartib: 7 ta ustun, 3 qator. 1) ichimlik va ovqat, 2) pitsa, kompaniyalar va sport, 3) banklar, davlat va ta'lim.
export const clients = [
  ['coca-cola', 'Coca-Cola'], ['pepsi', 'Pepsi'], ['lipton', 'Lipton'], ['biolife', 'BioLife'],
  ['safia', 'Safia Qandolat'], ['tatlik-house', 'Tatlik House'], ['burger-embassy', 'Burger Embassy'],
  ['bellissimo-pizza', 'Bellissimo Pizza'], ['sariq-bola-pizza', 'Sariq Bola Pizza'], ['power-gym', 'Power Gym'],
  ['artel', 'Artel'], ['bts', 'BTS'], ['ozbekinvest', 'O‘zbekinvest'], ['uzbekistan-airways', 'Uzbekistan Airways'],
  ['sqb', 'SQB'], ['agrobank', 'Agrobank'], ['turon-bank', 'Turon Bank'], ['mikrokreditbank', 'Mikrokreditbank'],
  ['davlat-xizmatlari', 'Davlat xizmatlari agentligi'], ['xalq-talim', 'Xalq ta’limi vazirligi'], ['qorakol-ziyo', 'Qorako‘l Ziyo o‘quv markazi'],
];
