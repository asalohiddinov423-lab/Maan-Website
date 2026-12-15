// So'rovni tekshiradi va Telegram guruhiga yuboradi. Token faqat serverda turadi (server/.env).
const RATE = new Map(); // ip -> [vaqtlar]

const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);

export function normPhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 9) d = '998' + d;
  if (!/^998[2-9]\d{8}$/.test(d)) return null;
  return '+998 ' + d.slice(3, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10);
}

const h = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tag = (v) => '#' + String(v).toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/[^a-z0-9а-яё]+/g, '_').replace(/^_|_$/g, '');

// Sana va vaqt Toshkent bo'yicha (UTC+5)
function stamp(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.day}.${p.month}.${p.year}, ${p.hour}:${p.minute}`;
}

const LBL = {
  install: { yes: 'kerak', no: 'o‘zi o‘rnatadi' },
  design: { need: 'dizayn kerak', have: 'maket tayyor' },
  speed: { normal: 'odatdagi', fast: 'shoshilinch ⚡' },
  city: { tash: 'Toshkent', other: 'boshqa shahar' },
};
const nf = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export function buildText(b, phone) {
  const c = b.source === 'calc' && b.calc && typeof b.calc === 'object' ? b.calc : null;
  const hot = c && c.speed === 'fast';
  const tags = [c ? '#kalkulyator' : '#aloqa'];
  if (c && clean(c.service, 60)) tags.push(tag(clean(c.service, 60)));
  if (hot) tags.push('#shoshilinch');
  const L = [];
  L.push(`${hot ? '🔥' : '🆕'} <b>Yangi so‘rov</b> · maan.uz`);
  L.push(tags.join(' '));
  L.push('');
  L.push(`📅 ${stamp()} (Toshkent)`);
  L.push('');
  L.push(`👤 <b>Ism:</b> ${h(clean(b.name, 80))}`);
  L.push(`📞 <b>Telefon:</b> ${h(phone)}`);
  const comment = clean(b.comment, 1000);
  if (comment) L.push(`💬 <b>Izoh:</b> ${h(comment)}`);
  if (c) {
    const w = Number(c.w) || 0, hh = Number(c.h) || 0, q = Math.max(1, Number(c.qty) || 1);
    const m2 = (w * hh) / 10000;
    L.push('');
    L.push('🧮 <b>Kalkulyatordan:</b>');
    L.push(`🔹 Xizmat: ${h(clean(c.service, 80))}`);
    if (clean(c.type, 120)) L.push(`🔹 Turi: ${h(clean(c.type, 120))}`);
    const text = clean(c.text, 80);
    if (text) {
      L.push(`✏️ Yozuv: <b>${h(text)}</b>`);
      L.push(`📐 Harf balandligi: ${nf(Number(c.lh) || hh)} sm · taxminiy uzunlik ≈ ${nf(w)} sm`);
      if (clean(c.font, 40)) L.push(`🔤 Shrift: ${h(clean(c.font, 40))}`);
      L.push(`🔢 Harflar soni: ${q} ta`);
    } else {
      L.push(`📐 O‘lcham: ${nf(w)} × ${nf(hh)} sm (${(Math.round(m2 * 100) / 100).toString().replace('.', ',')} m²)`);
      L.push(`🔢 Soni: ${q} dona`);
    }
    L.push(`🛠 O‘rnatish: ${LBL.install[c.install] || '-'}`);
    L.push(`🎨 Dizayn: ${LBL.design[c.design] || '-'}`);
    L.push(`⏱ Muddat: ${LBL.speed[c.speed] || '-'}`);
    L.push(`📍 Joylashuv: ${clean(c.region, 60) ? h(clean(c.region, 60)) : LBL.city[c.city] || '-'}`);
    if (Number(c.est) > 0) L.push(`💰 Taxminiy narx: ≈ ${nf(Number(c.est))} so‘m`);
  }
  L.push('');
  L.push(`🌐 Til: ${{ ru: '🇷🇺 ruscha' }[b.lang] || '🇺🇿 o‘zbekcha'}`);
  const page = clean(b.page, 200);
  if (page) L.push(`🔗 ${h(page)}`);
  return L.join('\n');
}

export async function handleLead(body, env, ip) {
  const b = body && typeof body === 'object' ? body : {};
  if (clean(b.website, 50)) return { status: 200, json: { ok: true } }; // honeypot: botga muvaffaqiyat ko'rsatamiz
  const name = clean(b.name, 80);
  const phone = normPhone(b.phone);
  if (name.length < 2) return { status: 400, json: { ok: false, error: 'name' } };
  if (!phone) return { status: 400, json: { ok: false, error: 'phone' } };
  const now = Date.now();
  const hits = (RATE.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 5) return { status: 429, json: { ok: false, error: 'rate' } };
  hits.push(now); RATE.set(ip, hits);
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return { status: 500, json: { ok: false, error: 'config' } };
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: buildText(b, phone), parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) { console.error('Telegram xatosi:', r.status, j.description || ''); return { status: 502, json: { ok: false, error: 'telegram' } }; }
    return { status: 200, json: { ok: true } };
  } catch (e) {
    console.error('Telegramga ulanib bo‘lmadi:', e.message);
    return { status: 502, json: { ok: false, error: 'telegram' } };
  }
}
