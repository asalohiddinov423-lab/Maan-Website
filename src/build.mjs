// MAAN statik sayt generatori. Ishga tushirish: node src/build.mjs
// Til tuzilmasi (eski maan.uz ga mos): o‘zbekcha asosiy (/ va /services/..), ruscha /ru/.
// Natija: index.html, services/, uz/, 404.html, sitemap.xml, robots.txt
// + eski manzillar (/ru/.., /5346/, posm-материалы) uchun yo‘naltirish sahifalari.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, services, ui, clients } from './data.mjs';
import { homeSeo, seo } from './seo.mjs';
import { capRu } from './captions.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['uz', 'ru'];
const SHOW = ['uz', 'ru']; // tugmalar tartibi
const DEFAULT = 'uz';
const tr = (o, l) => o[l];
// Sahifa manzillari "/" dan boshlanadi: papka ichida ham, oxirgi "/" siz ham buzilmaydi
const BASE = '/';
const pre = (l) => (l === DEFAULT ? '/' : `/${l}/`); // til bosh sahifasi
const svcPath = (l, slug) => `${pre(l)}services/${slug}/`;
const filePre = (l) => (l === DEFAULT ? '' : `${l}/`); // diskdagi papka

// ---------- ikonlar ----------
const S = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const icons = {
  phone: S('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  telegram: S('<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l12-9"/>'),
  pin: S('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
  menu: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: S('<path d="M6 6l12 12M18 6 6 18"/>'),
};

// ---------- yordamchilar ----------
// Sarlavhaning oxirgi so'zi sekin yonib turadi
const glowLast = (n) => { const i = n.lastIndexOf(' '); return i < 0 ? `<em>${n}</em>` : `${n.slice(0, i + 1)}<em>${n.slice(i + 1)}</em>`; };
const pad = (i) => String(i + 1).padStart(2, '0');
const tg = `https://t.me/${site.telegram}`;
const tgCh = `https://t.me/${site.channel}`;
const ig = `https://www.instagram.com/${site.instagram}/`;
const fb = `https://www.facebook.com/${site.facebook}/`;

const missingLogos = [];
function clientLogo([file, name, url], base) {
  const has = fs.existsSync(path.join(ROOT, 'assets/img/clients', file + '.webp'));
  if (!has) missingLogos.push(file);
  const inner = has ? `<img src="${base}assets/img/clients/${file}.webp" alt="${name}" width="448" height="252" loading="lazy">` : `<span class="logo__txt">${name}</span>`;
  return `<li>${url ? `<a href="${url}" target="_blank" rel="noopener" aria-label="${name}">${inner}</a>` : inner}</li>`;
}

// Bajarilgan ishlar: src/works.json ni src/process-photos.py yozadi (fayl, o'lchamlar, izoh, t = xizmat turi, s = soha).
function loadWorks() {
  const f = path.join(ROOT, 'src/works.json');
  if (!fs.existsSync(f)) return [];
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}
const worksCount = () => loadWorks().length;

function worksSection(t, base, l) {
  const items = loadWorks();
  if (!items.length) return '';
  const w = t.works;
  const typeIds = Object.keys(w.cats).filter((id) => items.some((it) => it.t === id));
  const sectorIds = Object.keys(w.sectors).filter((id) => items.some((it) => it.s === id));
  const count = (key, id) => items.filter((it) => it[key] === id).length;
  const typeBtns = [['', w.all, items.length], ...typeIds.map((id) => [id, w.cats[id], count('t', id)])]
    .map(([id, label, n], i) => `<button type="button" data-v="${id}" aria-pressed="${i === 0}">${label}<sup>${n}</sup></button>`).join('');
  const sectorBtns = [['', w.all, items.length], ...sectorIds.map((id) => [id, w.sectors[id], count('s', id)])]
    .map(([id, label, n], i) => `<button type="button" data-v="${id}" aria-pressed="${i === 0}">${label}<sup>${n}</sup></button>`).join('');
  const lis = items.map((it) => {
    const cap = (l === 'ru' && capRu[it.cap]) || it.cap;
    const alt = cap ? `${cap}: ${w.cats[it.t]}` : w.cats[it.t];
    return `<li data-t="${it.t}" data-s="${it.s}"><button type="button" class="wph" data-full="${base}assets/img/works/full/${it.file}" data-cap="${cap}" aria-label="${w.open}: ${alt}"><img src="${base}assets/img/works/${it.file}" alt="${alt}" width="${it.w}" height="${it.h}" loading="lazy" decoding="async"></button></li>`;
  }).join('');
  return `<section class="sec sec--paper" id="works" data-l-close="${w.close}" data-l-prev="${w.prev}" data-l-next="${w.next}" data-more="${w.more}">
  <div class="wrap">
    <div class="chead rv"><h2>${w.h2}</h2><p>${w.lead}</p></div>
    <div class="wfilters rv">
      <div class="wf wf--s" data-f="s"><span class="wf__l">${w.sectorLabel}</span><div class="wchips" role="group" aria-label="${w.sectorLabel}">${sectorBtns}</div></div>
      <div class="wf wf--t" data-f="t"><span class="wf__l">${w.typeLabel}</span><div class="wtabs" role="group" aria-label="${w.typeLabel}">${typeBtns}</div></div>
    </div>
    <ul class="works" id="wlist">${lis}</ul>
    <p class="wempty" hidden>${w.empty}</p>
    <div class="wmore" hidden><button type="button" class="btn btn--line"></button></div>
  </div>
</section>`;
}

// hreflang: har til o‘z manzili bilan, x-default = o‘zbekcha (asosiy til)
const alternates = (tail) => [
  ...LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${site.domain}${pre(x)}${tail}">`),
  `<link rel="alternate" hreflang="x-default" href="${site.domain}${pre(DEFAULT)}${tail}">`,
].join('\n');

function head({ l, title, desc, kw, canonicalPath, image }) {
  const t = ui[l];
  const base = BASE;
  const url = `${site.domain}${pre(l)}${canonicalPath}`;
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${kw ? `<meta name="keywords" content="${kw}">` : ''}
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#0e0e0d">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/plain" href="${site.domain}/llms.txt" title="LLMs">
${alternates(canonicalPath)}
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.locale}">
${LANGS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${ui[x].locale}">`).join('\n')}
<meta property="og:site_name" content="MAAN">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.domain}/assets/img/${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<link rel="icon" type="image/svg+xml" href="${base}assets/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${base}assets/css/style.css">
<script>document.documentElement.className+=' js'</script>
</head>`;
}

function header(l, onHome, switchHref) {
  const t = ui[l];
  const base = BASE;
  const homeHref = pre(l);
  const a = (id) => (onHome ? `#${id}` : `${homeHref}#${id}`);
  const hasWorks = worksCount() > 0;
  const langs = SHOW.map((x) => (x === l
    ? `<a href="${switchHref(x)}" class="is-on" aria-current="true" lang="${x}">${x.toUpperCase()}</a>`
    : `<a href="${switchHref(x)}" lang="${x}" hreflang="${x}">${x.toUpperCase()}</a>`)).join('\n        ');
  return `<header class="hdr">
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="${homeHref}" aria-label="MAAN"><img src="${base}assets/logo.svg" alt="MAAN" width="80" height="47"></a>
    <nav class="nav" id="nav" aria-label="${t.nav.menu}">
      <a href="${a('services')}">${t.nav.services}</a>
      <a href="${a('about')}">${t.nav.about}</a>
      ${hasWorks ? `<a href="${a('works')}">${t.nav.works}</a>` : ''}
      <a href="${a('contact')}">${t.nav.contact}</a>
      <a href="${site.routeUrl}" target="_blank" rel="noopener" data-route class="nav__only-mobile">${t.contact.map}</a>
    </nav>
    <div class="hdr__right">
      <div class="lang" role="group" aria-label="Language">
        ${langs}
      </div>
      <button class="btn btn--ghost hdr__cta" type="button" data-calc>${t.nav.calc}</button>
      <button class="hdr__burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t.nav.menu}">${icons.menu}</button>
    </div>
  </div>
</header>`;
}

// Aloqa bo'limi: bosh sahifada ham, xizmat sahifalarida ham bir xil.
// Xaritani bosganda Yandex foydalanuvchi turgan joydan Foziltepa 9 gacha yo'l ochadi.
function contactSection(l) {
  const t = ui[l];
  return `<section class="contact" id="contact">
  <div class="wrap">
    <h2 class="rv">${t.contact.h2}</h2>
    <a class="bigtel rv" href="tel:${site.phone}">${site.phoneDisplay}</a>
    <div class="contact__grid">
      <div class="contact__info rv">
        <div data-lead-mount></div>
        <div class="btns">
          <a class="btn btn--yellow btn--lg" href="${tg}" target="_blank" rel="noopener" data-tg>${icons.telegram}<span>${t.nav.write}</span></a>
          <a class="btn btn--ghost btn--lg" href="tel:${site.phone}">${icons.phone}<span>${t.contact.call}</span></a>
        </div>
        <dl class="cl">
          <div><dt>${t.contact.address}</dt><dd><a href="${site.routeUrl}" target="_blank" rel="noopener" data-route>${tr(site.address, l)}</a></dd></div>
          <div><dt>${t.contact.social}</dt><dd><a href="${tgCh}" target="_blank" rel="noopener">${t.contact.channel}</a><a href="${ig}" target="_blank" rel="noopener">Instagram</a><a href="${fb}" target="_blank" rel="noopener">Facebook</a></dd></div>
        </dl>
      </div>
      <a class="map rv" href="${site.routeUrl}" target="_blank" rel="noopener" data-route aria-label="${t.contact.map}: ${tr(site.address, l)}">
        <iframe src="${site.mapEmbed}" title="${tr(site.address, l)}" loading="lazy" tabindex="-1" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <span class="map__cta" title="${t.contact.mapHint}">${icons.pin}<b>${t.contact.map}</b></span>
      </a>
    </div>
  </div>
</section>`;
}

function footer(l) {
  const t = ui[l];
  const base = BASE;
  const homeHref = pre(l);
  return `<footer class="ftr">
  <div class="wrap ftr__in">
    <a href="${homeHref}" class="ftr__logo"><img src="${base}assets/logo.svg" alt="MAAN" width="96" height="57"></a>
    <p>©${site.year} ${tr(site.legal, l)}</p>
  </div>
</footer>
<div class="mbar">
  <a class="btn btn--ghost" href="${tg}" target="_blank" rel="noopener" data-tg>${icons.telegram}<span>${t.nav.write}</span></a>
  <button class="btn btn--yellow" type="button" data-calc>${t.nav.calc}</button>
</div>`;
}

function scripts(l) {
  const base = BASE;
  const t = ui[l];
  const data = {
    lang: l,
    base,
    t: t.calc,
    regionsUz: ui.uz.calc.regions,
    lead: t.lead,
    phone: site.phone,
    phoneDisplay: site.phoneDisplay,
    telegram: site.telegram,
    services: services.map((s) => ({ slug: s.slug, img: `${base}assets/img/${s.img}`, pos: s.pos, name: tr(s.name, l), types: s.types[l], typeImgs: s.typeImgs ? s.typeImgs.map((x) => ({ src: `${base}assets/img/${x.f}`, pos: x.pos })) : null, nameUz: tr(s.name, 'uz'), typesUz: s.types.uz })),
    icons: { close: icons.close, phone: icons.phone, telegram: icons.telegram },
  };
  return `<script>window.MAAN=${JSON.stringify(data)};</script>
<script src="${base}assets/config.js"></script>
<script src="${base}assets/js/main.js" defer></script>
<script>
// Statistika faqat ishchi domenda yuklanadi
if(/(^|\\.)maan\\.uz$/.test(location.hostname)){
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
ym(${site.ymId},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
}
</script>`;
}

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

// ---------- bosh sahifa ----------
function homePage(l) {
  const t = ui[l];
  const base = BASE;
  const hasWorks = worksCount() > 0;
  const switchHref = (to) => pre(to);
  const ticker = services.map((s) => `<span>${tr(s.name, l)}</span>`).join('');

  const org = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${site.domain}/#business`, name: 'MAAN', legalName: tr(site.legal, l), url: `${site.domain}${pre(l)}`,
    description: homeSeo[l].desc, inLanguage: l,
    telephone: site.phone, image: `${site.domain}/assets/img/hero.webp`, logo: `${site.domain}/assets/logo.svg`,
    areaServed: { '@type': 'City', name: t.city },
    knowsAbout: services.map((s) => tr(s.name, l)),
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: t.catalog,
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: tr(s.name, l), url: `${site.domain}${svcPath(l, s.slug)}` } })),
    },
    address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: 'Tashkent', addressCountry: 'UZ' },
    geo: { '@type': 'GeoCoordinates', latitude: site.lat, longitude: site.lon },
    hasMap: site.mapUrl,
    sameAs: [tgCh, ig, fb],
    contactPoint: { '@type': 'ContactPoint', telephone: site.phone, contactType: 'sales', areaServed: 'UZ', availableLanguage: ['uz', 'ru'] },
    availableLanguage: ['uz', 'ru'],
  };

  const site2 = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'MAAN', url: `${site.domain}${pre(l)}`, inLanguage: l, publisher: { '@id': `${site.domain}/#business` } };
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.faq.items.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })),
  };
  return `${head({ l, title: homeSeo[l].title, desc: homeSeo[l].desc, kw: homeSeo[l].kw, canonicalPath: '', image: 'hero.webp' })}
<body class="page-home">
<a class="skip" href="#main">${t.skip}</a>
${header(l, true, switchHref)}
<main id="main">

<section class="hero">
  <img class="hero__bg" src="${base}assets/img/hero.webp" alt="" fetchpriority="high" width="1920" height="1086">
  <div class="hero__shade"></div>
  <div class="wrap hero__in">
    <h1>${t.hero.h1}</h1>
    <div class="hero__row">
      <p>${t.hero.lead}</p>
      <div class="btns">
        <button class="btn btn--yellow btn--lg" type="button" data-calc>${t.nav.calc}</button>
        <a class="btn btn--ghost btn--lg" href="${tg}" target="_blank" rel="noopener" data-tg>${icons.telegram}<span>${t.nav.write}</span></a>
      </div>
    </div>
    <ul class="facts">${t.hero.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
  </div>
</section>

<div class="ticker" aria-hidden="true"><div class="ticker__in">${ticker}${ticker}</div></div>

<section class="sec" id="services">
  <div class="wrap">
    <h2 class="rv">${t.services.h2}</h2>
    <div class="svcwrap">
      <ul class="svc">${services.map((s, i) => `<li class="rv"><a class="srv${i === 0 ? ' on' : ''}" href="${svcPath(l, s.slug)}"${s.img ? ` data-img="${s.img}"` : ''}><i>${pad(i)}</i><b>${tr(s.name, l)}</b><span>${tr(s.lead, l)}</span><em aria-hidden="true">→</em></a></li>`).join('')}</ul>
      <div class="srvimg" aria-hidden="true">${services.filter((s) => s.img).map((s, i) => `<img class="${i === 0 ? 'on' : ''}" data-name="${s.img}" src="${base}assets/img/${s.img}" alt="" style="object-position:${s.pos ?? 50}% 50%" decoding="async">`).join('')}</div>
    </div>
  </div>
</section>

<section class="sec sec--dark" id="about">
  <div class="wrap">
    <p class="lede rv">${t.about.p}</p>
    <div class="about">
      <dl class="nums rv">${t.about.stats.map((s) => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('')}</dl>
      <ul class="points rv">${t.about.points.map((p) => `<li>${p}</li>`).join('')}</ul>
    </div>
  </div>
</section>

${worksSection(t, base, l)}

<section class="sec" id="process">
  <div class="wrap">
    <h2 class="rv">${t.process.h2}</h2>
    <ol class="steps">${t.process.steps.map((s, i) => `<li class="rv"><i>${pad(i)}</i><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>
  </div>
</section>

<section class="sec sec--dark" id="clients">
  <div class="wrap">
    <div class="chead rv"><h2>${t.clients.h2}</h2><p>${t.clients.lead}</p></div>
    <ul class="logos">${clients.map((c) => clientLogo(c, base)).join('')}</ul>
  </div>
</section>

<section class="sec${hasWorks ? '' : ' sec--paper'}" id="reviews">
  <div class="wrap">
    <h2 class="rv">${t.reviews.h2}</h2>
    <div class="reviews">${t.reviews.items.map((r) => `<figure class="rv"><blockquote>${r.q}</blockquote><figcaption><b>${r.n}</b><span>${r.r}</span></figcaption></figure>`).join('')}</div>
    ${t.reviews.note ? `<p class="note">${t.reviews.note}</p>` : ''}
  </div>
</section>

<section class="sec${hasWorks ? ' sec--paper' : ''}" id="faq">
  <div class="wrap faq">
    <h2 class="rv">${t.faq.h2}</h2>
    <div class="acc rv">${t.faq.items.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>
  </div>
</section>

${contactSection(l)}

</main>
${footer(l)}
${jsonLd(org)}
${jsonLd(site2)}
${jsonLd(faqLd)}
${scripts(l)}
</body>
</html>
`;
}

// ---------- xizmat sahifasi ----------
function servicePage(l, s) {
  const t = ui[l];
  const base = BASE;
  const name = tr(s.name, l);
  const switchHref = (to) => svcPath(to, s.slug);
  const sx = seo[s.slug];
  const title = sx ? sx.title[l] : `${name}: MAAN, ${t.city}`;
  const desc = sx ? sx.desc[l] : `${tr(s.lead, l)} ${t.service.metaSuffix}`;
  const others = services.filter((x) => x.slug !== s.slug);
  const pageUrl = `${site.domain}${svcPath(l, s.slug)}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Service', name, description: desc, url: pageUrl, inLanguage: l,
    serviceType: name, image: `${site.domain}/assets/img/${s.img}`,
    provider: { '@type': 'LocalBusiness', '@id': `${site.domain}/#business`, name: 'MAAN', telephone: site.phone, url: `${site.domain}${pre(l)}` },
    areaServed: { '@type': 'City', name: t.city },
    hasOfferCatalog: { '@type': 'OfferCatalog', name, itemListElement: s.types[l].map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x } })) },
  };
  const crumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'MAAN', item: `${site.domain}${pre(l)}` },
      { '@type': 'ListItem', position: 2, name: t.nav.services, item: `${site.domain}${pre(l)}#services` },
      { '@type': 'ListItem', position: 3, name, item: pageUrl },
    ],
  };
  return `${head({ l, title, desc, kw: sx && sx.kw[l], canonicalPath: `services/${s.slug}/`, image: s.img || 'hero.webp' })}
<body class="page-service">
<a class="skip" href="#main">${t.skip}</a>
${header(l, false, switchHref)}
<main id="main">
<section class="shero">
  <div class="wrap shero__in${s.img ? '' : ' shero__in--solo'}">
    <div class="shero__txt">
      <p class="crumbs"><a href="${pre(l)}">${t.service.crumbHome}</a> / <a href="${pre(l)}#services">${t.nav.services}</a></p>
      <h1>${glowLast(name)}</h1>
      <p class="shero__lead">${tr(s.lead, l)}</p>
      <div class="btns">
        <button class="btn btn--yellow btn--lg" type="button" data-calc="${s.slug}">${t.service.cta}</button>
        <a class="btn btn--ghost btn--lg" href="${tg}" target="_blank" rel="noopener" data-tg>${icons.telegram}<span>${t.nav.write}</span></a>
      </div>
    </div>
    ${s.img ? `<img class="shero__img" src="${base}assets/img/${s.img}" alt="${name}" width="1200" height="896">` : ''}
  </div>
</section>

<section class="sec sec--paper">
  <div class="wrap types">
    <div>
      <h2 class="rv">${t.service.types}</h2>
      <p class="text rv">${t.service.typesP}</p>
      ${sx ? `<p class="text rv">${sx.text[l]}</p>` : ''}
    </div>
    <ol class="tl">${s.types[l].map((x, i) => `<li class="rv"><i>${pad(i)}</i>${x}</li>`).join('')}</ol>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <h2 class="rv">${t.service.others}</h2>
    <ul class="svc svc--solo">${others.map((x, i) => `<li><a class="srv" href="${svcPath(l, x.slug)}"><i>${pad(i)}</i><b>${tr(x.name, l)}</b><span>${tr(x.lead, l)}</span><em aria-hidden="true">→</em></a></li>`).join('')}</ul>
  </div>
</section>

${contactSection(l)}
</main>
${footer(l)}
${jsonLd(ld)}
${jsonLd(crumbLd)}
${scripts(l)}
</body>
</html>
`;
}

// ---------- yordamchi sahifalar ----------
// Eski manzildan yangisiga yo‘naltirish (har qanday hostingda ishlaydi; Apache'da .htaccess 301 beradi)
function redirectPage(to) {
  const abs = `${site.domain}${to}`;
  return `<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>MAAN</title>
<meta http-equiv="refresh" content="0; url=${to}">
<link rel="canonical" href="${abs}">
<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script>
</head><body><p><a href="${to}">${abs}</a></p></body></html>
`;
}

// 404: sayt dizaynida, ikki tilda, bosh sahifaga olib boradi
function notFoundPage() {
  const msg = { ru: ['Страница не найдена', 'На главную'], uz: ['Sahifa topilmadi', 'Bosh sahifa'] };
  return `<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 | MAAN</title>
<meta name="robots" content="noindex">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0e0e0d;color:#fff;font:16px/1.5 system-ui,sans-serif;text-align:center}main{padding:24px}img{width:96px;height:auto;margin-bottom:24px}h1{font-size:clamp(40px,8vw,72px);margin:0 0 12px;color:#f5c112}p{margin:6px 0;color:#bbb8ae}a{color:#f5c112;text-decoration:none;border-bottom:1px solid currentColor}.l{margin-top:28px;display:flex;gap:20px;justify-content:center;flex-wrap:wrap}</style>
</head><body><main>
<a href="/" style="border:0"><img src="/assets/logo.svg" alt="MAAN" width="96" height="57"></a>
<h1>404</h1>
${LANGS.map((x) => `<p lang="${x}">${msg[x][0]}</p>`).join('\n')}
<div class="l">${SHOW.map((x) => `<a href="${pre(x)}" lang="${x}">${msg[x][1]} · ${x.toUpperCase()}</a>`).join('')}</div>
</main></body></html>
`;
}

// ---------- yozish ----------
function write(rp, content) {
  const f = path.join(ROOT, rp);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

const urls = []; // [{ tail }] har bir sahifaning til tarkibi: sitemap uchun
urls.push('');
for (const s of services) urls.push(`services/${s.slug}/`);

for (const l of LANGS) {
  write(`${filePre(l)}index.html`, homePage(l));
  for (const s of services) write(`${filePre(l)}services/${s.slug}/index.html`, servicePage(l, s));
}

// Eski manzillar: eski WordPress sayt /ru/.., /5346/ (inglizcha bosh sahifa) va posm-материалы ishlatgan
const oldPosm = 'posm-материалы';
const redirects = [['uz/', '/'], ['en/', '/'], ['5346/', '/'], ['uz/5346/', '/'], ['ru/5346/', '/ru/'], ['en/5346/', '/'],
  [`services/${oldPosm}/`, '/services/posm/'], [`uz/services/${oldPosm}/`, '/services/posm/'], [`en/services/${oldPosm}/`, '/services/posm/'], [`ru/services/${oldPosm}/`, '/ru/services/posm/']];
for (const s of services) redirects.push([`uz/services/${s.slug}/`, `/services/${s.slug}/`], [`en/services/${s.slug}/`, `/services/${s.slug}/`]);
for (const [from, to] of redirects) write(`${from}index.html`, redirectPage(to));

write('404.html', notFoundPage());

const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.flatMap((l) => urls.map((tail) => {
  const alts = [...LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${site.domain}${pre(x)}${tail}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${site.domain}${pre(DEFAULT)}${tail}"/>`].join('');
  return `  <url><loc>${site.domain}${pre(l)}${tail}</loc><lastmod>${today}</lastmod>${alts}</url>`;
})).join('\n')}
</urlset>
`);
// ---------- GEO: sun'iy intellekt qidiruvi (ChatGPT, Claude, Perplexity, Gemini, Yandex Alisa) uchun ----------
// Bu botlarga ochiq ruxsat beramiz va sayt haqida qisqa, aniq ma'lumotni llms.txt da beramiz.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'YandexBot', 'YandexAdditional', 'Bingbot', 'CCBot', 'Amazonbot', 'Bytespider', 'DuckAssistBot', 'meta-externalagent'];
write('robots.txt', `User-agent: *\nAllow: /\n\n${aiBots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${site.domain}/sitemap.xml\n`);

const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const aboutLine = {
  uz: `MAAN: Toshkentdagi reklama ishlab chiqarish kompaniyasi. Hajmli harflar, yorug‘lik qutilari, keng formatli bosma, ko‘rgazma va axborot stendlari, tablichkalar, stelalar, brend mahsulotlari va POSM materiallarini dizayndan o‘rnatishgacha o‘zimiz ishlab chiqaramiz. O‘lchash va yetkazib berish bepul, mahsulotga 1 yil kafolat, shartnoma asosida ishlaymiz.`,
  ru: `MAAN: рекламное производство в Ташкенте. Объёмные буквы, световые короба, широкоформатная печать, выставочные и информационные стенды, таблички, стелы, брендированная продукция и POSM-материалы: от дизайна до монтажа, всё делаем сами. Замер и доставка бесплатно, гарантия на продукцию 1 год, работаем по договору.`,
};
const labels = {
  uz: { svc: 'Xizmatlar', contact: 'Aloqa', faq: 'Ko‘p so‘raladigan savollar', phone: 'Telefon', addr: 'Manzil', web: 'Sayt', tg: 'Telegram', lang: 'Tillar', map: 'Xarita', langs: 'o‘zbek, rus', area: 'Hudud', areaV: 'Toshkent' },
  ru: { svc: 'Услуги', contact: 'Контакты', faq: 'Частые вопросы', phone: 'Телефон', addr: 'Адрес', web: 'Сайт', tg: 'Telegram', lang: 'Языки', map: 'Карта', langs: 'русский, узбекский', area: 'Регион', areaV: 'Ташкент' },
};
const llmsBlock = (l, full) => {
  const L = labels[l], t = ui[l];
  const out = [`## ${l === 'uz' ? 'O‘zbekcha' : 'На русском'}`, '', aboutLine[l], '', `### ${L.svc}`];
  for (const s of services) {
    const line = `- [${tr(s.name, l)}](${site.domain}${svcPath(l, s.slug)}): ${tr(s.lead, l)}`;
    out.push(line);
    if (full) {
      const types = (s.types && s.types[l]) || [];
      if (types.length) out.push(`  - ${types.join('; ')}`);
      const sx = seo[s.slug] && seo[s.slug].text && seo[s.slug].text[l];
      if (sx) out.push(`  - ${plain(sx)}`);
    }
  }
  out.push('', `### ${L.contact}`, `- ${L.phone}: ${site.phoneDisplay} (${site.phone})`, `- ${L.addr}: ${tr(site.address, l)}`, `- ${L.map}: ${site.mapUrl}`,
    `- ${L.tg}: https://t.me/${site.telegram} | ${tgCh}`, `- Instagram: ${ig}`, `- Facebook: ${fb}`, `- ${L.lang}: ${L.langs}`, `- ${L.area}: ${L.areaV}`, `- ${L.web}: ${site.domain}${pre(l)}`);
  if (full && t.faq && t.faq.items) { out.push('', `### ${L.faq}`); for (const f of t.faq.items) out.push('', `**${plain(f[0])}**`, plain(f[1])); }
  return out.join('\n');
};
const llmsHead = `# MAAN\n\n> ${aboutLine[DEFAULT]}\n\n`;
write('llms.txt', `${llmsHead}${LANGS.map((l) => llmsBlock(l, false)).join('\n\n')}\n\n## Full\n- [llms-full.txt](${site.domain}/llms-full.txt): ${DEFAULT === 'uz' ? 'to‘liq tavsif va savol-javoblar' : 'полное описание и ответы на вопросы'}\n- [sitemap.xml](${site.domain}/sitemap.xml)\n`);
write('llms-full.txt', `${llmsHead}${LANGS.map((l) => llmsBlock(l, true)).join('\n\n')}\n`);

if (missingLogos.length) console.log(`Logo fayli yo'q (nom yozuvi chiqadi): ${[...new Set(missingLogos)].join(', ')}`);
console.log(`Tayyor: ${LANGS.length * urls.length} sahifa (${LANGS.join(', ')}), yo‘naltirish sahifalari: ${redirects.length}, bajarilgan ishlar suratlari: ${worksCount()}`);
