/* MAAN sayt sozlamalari. Bu faylni qayta build qilmasdan tahrirlash mumkin. */
window.MAAN_CONFIG = {
  // So'rov formasi manzili (Telegramga yuboradi). Bo'sh qoldirsangiz forma ko'rinmaydi.
  // Server qismi: server/ papkasi (README ga qarang). PHP hostingda: '/api/lead.php'.
  leadUrl: '/api/lead',
  // Kalkulyatordagi taxminiy narx. Qiymat qo'ymasangiz narx ko'rsatilmaydi (menejer hisoblaydi).
  // perM2  = 1 m² uchun narx (so'm). Masalan: letters: { perM2: 1800000 }
  // byType = (ixtiyoriy) har bir variant uchun alohida m² narxi, variantlar ro'yxati tartibida.
  //          Masalan letters: { byType: [1800000, 1500000, 2400000, ...], perM2: 1800000 }  (perM2 = ro'yxatda yo'q turlar uchun)
  // min    = (ixtiyoriy) bitta buyum uchun eng kam summa (so'm)
  pricing: {
    // letters:               { perM2: null },
    // lightboxes:            { perM2: null },
    // 'big-print':           { perM2: null },
    // 'ex-stands':           { perM2: null },
    // 'info-stands':         { perM2: null },
    // tablets:               { perM2: null },
    // 'racks-and-pylons':    { perM2: null },
    // 'production-services': { perM2: null },
    // posm:                  { perM2: null },
  },
  // Qo'shimchalar: foizlar (0.1 = +10%) va dizayn uchun qat'iy summa (so'm)
  extras: { installPct: 0, fastPct: 0, designFlat: 0 },
};
