"""
reference-images/ ichidagi suratlarni saytga mos formatga o'tkazadi.

Ishga tushirish:  python src/process-photos.py
Kerak:            pip install pillow numpy opencv-python-headless

Natija:
  assets/img/works/<bo'lim>-NN.webp        panjara uchun: hammasi bir xil 4:3, 800x600
  assets/img/works/full/<bo'lim>-NN.webp   bosganda ochiladigan katta variant (kesilmagan, uzun tomoni 1600 px gacha)
  src/works.json                           build.mjs o'qiydigan ro'yxat (fayl, eni, bo'yi, izoh)

src/works-source.json - ro'yxat: {"src": fayl, "t": xizmat turi, "s": soha, "cap": izoh, "focus": [x, y]}.
  t:  letters, lit, neon, print, events, interior
  s:  med, edu, food, shop, auto, bank, gov, biz  (bo'sh = faqat "Hammasi" da ko'rinadi)
  focus (ixtiyoriy): panjaradagi kesish markazi, masalan [0.5, 0.3] = teparoqni ko'rsat.
  fit: "contain" (ixtiyoriy): keng yozuv kesilmasin, surat to'liq ko'rinsin.
Tartib shu fayldagi tartib bo'yicha. Yangi surat qo'shish: faylni reference-images/ ga tashlab, shu ro'yxatga yozing.
"""
import json
import os
import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'reference-images')
OUT = os.path.join(ROOT, 'assets', 'img', 'works')
FULL = os.path.join(OUT, 'full')
os.makedirs(FULL, exist_ok=True)

# Telefon yozuvi (watermark) bor suratlarning pastki qismi kesiladi: fayl bo'lagi -> pastdan necha foiz
CROP_BOTTOM = {
    'photo_2026-08-29_19-22-38': 0.13,  # vivo V40 | ZEISS
    'photo_2026-08-29_03-03-06': 0.10,  # HONOR 400 Lite
    'photo_2021-09-27_17-11-15': 0.11,  # vivo V40 (maktabgacha ta'lim)
}


def crop_for(name):
    for k, v in CROP_BOTTOM.items():
        if k in name:
            return v
    return 0.0


def unsharp(img, sigma, amount):
    blur = cv2.GaussianBlur(img, (0, 0), sigma)
    return cv2.addWeighted(img, 1 + amount, blur, -amount, 0)


def trim_bars(img):
    """Eski saytdagi suratlarga kvadratga sig'dirish uchun qo'shilgan qora (yoki oq) chiziqlarni kesadi."""
    h, w = img.shape[:2]
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    def solid(line):
        # chiziq deyarli bir tekis qora yoki oq bo'lsa, u "bar"
        return (np.percentile(line, 99) < 16) or (np.percentile(line, 1) > 240)

    t = 0
    while t < h * 0.38 and solid(g[t, :]):
        t += 1
    b = 0
    while b < h * 0.38 and solid(g[h - 1 - b, :]):
        b += 1
    l = 0
    while l < w * 0.38 and solid(g[:, l]):
        l += 1
    r = 0
    while r < w * 0.38 and solid(g[:, w - 1 - r]):
        r += 1
    # JPEG chekkasidagi shovqinni ham olib tashlash uchun 2 px
    t, b, l, r = [v + 2 if v else 0 for v in (t, b, l, r)]
    return img[t : h - b, l : w - r]


def crop_ratio(img, ratio, cx=0.5, cy=0.5):
    """Berilgan nisbatga (eni/bo'yi) kesadi; (cx, cy) kesish markazi."""
    h, w = img.shape[:2]
    if w / h > ratio:
        nw = round(h * ratio)
        x0 = min(max(round((w - nw) * cx), 0), w - nw)
        return img[:, x0 : x0 + nw]
    nh = round(w / ratio)
    y0 = min(max(round((h - nh) * cy), 0), h - nh)
    return img[y0 : y0 + nh, :]


def ibp_upscale(img, scale, iters=4):
    """Iterativ back-projection: oddiy kattalashtirishdan ko'ra chekkalarni tiniqroq saqlaydi."""
    h, w = img.shape[:2]
    big = cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC).astype(np.float32)
    src = img.astype(np.float32)
    for _ in range(iters):
        down = cv2.resize(big, (w, h), interpolation=cv2.INTER_AREA)
        big += cv2.resize(src - down, (big.shape[1], big.shape[0]), interpolation=cv2.INTER_CUBIC)
    return np.clip(big, 0, 255).astype(np.uint8)


def edge_sharpen(img, sigma=1.2, amount=1.0, strength=0.8):
    """Faqat yorqinlik kanalida va faqat chekkalar yonida o'tkirlaydi: tekis yuzadagi shovqin kuchaymaydi, rang halo bermaydi."""
    ycc = cv2.cvtColor(img, cv2.COLOR_BGR2YCrCb)
    y = ycc[:, :, 0]
    sharp = cv2.addWeighted(y, 1 + amount, cv2.GaussianBlur(y, (0, 0), sigma), -amount, 0).astype(np.float32)
    edge = cv2.GaussianBlur(cv2.Canny(y, 40, 120), (0, 0), 2.0).astype(np.float32) / 255
    edge = np.clip(edge * 4, 0, 1) * strength
    ycc[:, :, 0] = np.clip(y * (1 - edge) + sharp * edge, 0, 255).astype(np.uint8)
    return cv2.cvtColor(ycc, cv2.COLOR_YCrCb2BGR)


def enhance(path, bottom_crop=0.0):
    img = cv2.imdecode(np.fromfile(path, dtype=np.uint8), cv2.IMREAD_COLOR)  # kirill nomli fayllar uchun
    img = trim_bars(img)
    h, w = img.shape[:2]
    if bottom_crop:
        img = img[: int(h * (1 - bottom_crop)), :]
        h, w = img.shape[:2]
    # Telegram siqishidan qolgan shovqin va bloklarni yengil tozalash
    img = cv2.fastNlMeansDenoisingColored(img, None, 2, 3, 7, 21)
    # Katta variant: kichik suratlar 2 baravargacha kattalashtiriladi (uzun tomoni 1600 px gacha)
    scale = min(1600 / max(h, w), 2.0)
    full = ibp_upscale(img, scale) if scale > 1.05 else img
    full = edge_sharpen(full)
    # Yengil kontrast va ranglar (+4%)
    return cv2.convertScaleAbs(full, alpha=1.04, beta=0)


def thumb_of(full, cx=0.5, cy=0.5, width=800, ratio=4 / 3):
    t = crop_ratio(full, ratio, cx, cy)
    h, w = t.shape[:2]
    t = cv2.resize(t, (width, round(width / ratio)), interpolation=cv2.INTER_AREA if w > width else cv2.INTER_LANCZOS4)
    return unsharp(t, 0.8, 0.35)


def thumb_contain(full, width=800, ratio=4 / 3):
    """Keng belgilar kesilmasligi uchun: surat to'liq, orqasi xiralashtirilgan o'zining kengaytmasi."""
    th = round(width / ratio)
    bg = crop_ratio(full, ratio)
    bg = cv2.resize(bg, (width, th), interpolation=cv2.INTER_AREA)
    bg = cv2.GaussianBlur(bg, (0, 0), 22)
    bg = cv2.convertScaleAbs(bg, alpha=0.55, beta=0)
    h, w = full.shape[:2]
    fw, fh = (width, round(h * width / w)) if w / h > ratio else (round(w * th / h), th)
    fg = cv2.resize(full, (fw, fh), interpolation=cv2.INTER_AREA)
    fg = unsharp(fg, 0.8, 0.35)
    y0, x0 = (th - fh) // 2, (width - fw) // 2
    bg[y0 : y0 + fh, x0 : x0 + fw] = fg
    return bg


def save_webp(img, path, q):
    cv2.imwrite(path, img, [cv2.IMWRITE_WEBP_QUALITY, q])


def main():
    src = json.load(open(os.path.join(ROOT, 'src', 'works-source.json'), encoding='utf-8'))
    for d in (OUT, FULL):  # eski natijalarni tozalash
        for f in os.listdir(d):
            if f.endswith('.webp'):
                os.remove(os.path.join(d, f))
    count = {}
    result = []
    for item in src:
        t = item['t']
        count[t] = count.get(t, 0) + 1
        cx, cy = item.get('focus', (0.5, 0.5))
        name = f"{t}-{count[t]:02d}.webp"
        full = enhance(os.path.join(SRC, item['src']), crop_for(item['src']))
        th = thumb_contain(full) if item.get('fit') == 'contain' else thumb_of(full, cx, cy)
        save_webp(full, os.path.join(FULL, name), 84)
        save_webp(th, os.path.join(OUT, name), 80)
        result.append({'file': name, 'w': th.shape[1], 'h': th.shape[0], 'cap': item.get('cap', ''), 't': t, 's': item.get('s', '')})
        print(name, th.shape[1], th.shape[0])
    json.dump(result, open(os.path.join(ROOT, 'src', 'works.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
