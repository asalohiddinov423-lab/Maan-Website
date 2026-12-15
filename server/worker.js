// Cloudflare Worker varianti (PHP bo'lmagan hosting uchun). Route: maan.uz/api/lead
// Sozlash: Worker -> Settings -> Variables: TELEGRAM_BOT_TOKEN (Secret), TELEGRAM_CHAT_ID.
import { handleLead } from './lead-core.mjs';

export default {
  async fetch(req, env) {
    if (req.method !== 'POST') return new Response(null, { status: 405 });
    let body = {};
    try { body = await req.json(); } catch {}
    const r = await handleLead(body, env, req.headers.get('cf-connecting-ip') || '');
    return new Response(JSON.stringify(r.json), { status: r.status, headers: { 'content-type': 'application/json' } });
  },
};
