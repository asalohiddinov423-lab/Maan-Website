"""
Bir martalik yordamchi: tanlangan suratlarni (eski sayt + reference-images) turi va sohasi bilan
src/works-source.json ga yozadi. Keyin: python src/process-photos.py
Belgilar: t = xizmat turi, s = soha (med, edu, food, shop, auto, bank, gov, biz, '' = boshqa)
"""
import json
import os
import shutil
import sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SP = sys.argv[1]  # scratchpad (names.json, ref_names.json shu yerda)
OLDDIR = sys.argv[2]  # eski sayt suratlari (to'liq to'plam)
old = json.load(open(os.path.join(SP, 'old', 'names.json'), encoding='utf-8'))
ref = json.load(open(os.path.join(SP, 'ref_names.json'), encoding='utf-8'))

S = []


def a(k, i, t, s, c='', f=None, fit=None):
    S.append((k, i, t, s, c, f, fit))


# --- hajmli harflar
a('o', 1, 'letters', 'bank', 'Turonbank'); a('o', 7, 'letters', 'edu', 'Toshkent davlat yuridik universiteti'); a('o', 13, 'letters', 'shop', 'Sadaf')
a('o', 41, 'letters', 'shop', 'Relasso'); a('o', 42, 'letters', 'shop', 'DiLux Shop', [0.5, 0.2]); a('o', 51, 'letters', 'shop', 'Grandiose Jewelery')
a('o', 57, 'letters', 'edu', 'Oriental universiteti'); a('o', 58, 'letters', 'auto', 'Jetour'); a('o', 72, 'letters', 'auto', 'Dongfeng')
a('o', 75, 'letters', 'food', 'DaoTea'); a('o', 76, 'letters', 'biz', 'Beeline'); a('o', 126, 'letters', 'med', 'Marina Eko Koreya klinikasi')
a('o', 129, 'letters', 'med', 'Jonim Bolam klinikasi', None, 'contain'); a('o', 43, 'letters', 'med', 'Miron Dental'); a('o', 61, 'letters', 'bank', 'Infin Bank')
a('o', 104, 'letters', 'biz', 'Uzbekistan Airways'); a('o', 32, 'letters', 'biz', 'General Construction')
a('r', 6, 'letters', 'edu', 'Qorako‘l Ziyo'); a('r', 60, 'letters', 'med', 'Dr. Nodira'); a('r', 48, 'letters', 'food', 'Yurt Lazzati', None, 'contain')
a('o', 29, 'letters', 'biz', 'Alfa Premium')
# --- yoritilgan vyveskalar
a('o', 34, 'lit', 'med', 'Yangi Hayot klinikasi', [0.5, 0.0]); a('o', 60, 'lit', 'med', 'EMU klinikasi'); a('o', 110, 'lit', 'med', 'Pharm Dorixona'); a('r', 65, 'lit', 'med', 'Derma Center')
a('o', 12, 'lit', 'edu', 'Buxgalter o‘quv kurslari'); a('o', 100, 'lit', 'edu', 'Nordic International University'); a('r', 67, 'lit', 'edu', 'Odil School')
a('o', 24, 'lit', 'food', 'Goooood Chicken'); a('o', 88, 'lit', 'food', 'Suqand'); a('o', 124, 'lit', 'food', 'Sushi Mei'); a('r', 71, 'lit', 'food', 'Milly')
a('o', 15, 'lit', 'shop', 'Elmakon'); a('o', 19, 'lit', 'shop', 'Case Phone')
a('o', 3, 'lit', 'auto', 'Bestune', None, 'contain'); a('o', 70, 'lit', 'auto', 'Tianyuan Auto'); a('o', 93, 'lit', 'auto', 'SEG Tasco')
a('r', 111, 'lit', 'bank', 'SQB bankomat', [0.5, 0.35]); a('o', 53, 'lit', 'bank', 'Biznesni Rivojlantirish Banki')
a('o', 48, 'lit', 'gov', 'Davlat xizmatlari markazi'); a('o', 94, 'lit', 'biz', 'Turkish Airlines'); a('o', 16, 'lit', 'biz', 'WDF City')
# --- neon va LED
a('o', 111, 'neon', 'food', 'Bubble Tea'); a('o', 112, 'neon', 'food', 'Try to the world'); a('o', 123, 'neon', 'food'); a('o', 130, 'neon', 'food', 'Plov City'); a('r', 41, 'neon', 'food', 'Papa Johns')
a('r', 26, 'neon', 'food', 'Uzbekcha restaurant'); a('o', 131, 'neon', 'shop', 'Hand Phone'); a('o', 26, 'neon', 'shop', 'Lianali', None, 'contain'); a('o', 90, 'neon', 'shop', 'Amore Diamond')
a('r', 49, 'neon', 'shop', 'Clouds', [0.5, 0.12]); a('r', 28, 'neon', 'shop', 'Shams Electronics', [0.5, 0.2]); a('o', 105, 'neon', 'shop', 'Megaton')
a('o', 106, 'neon', 'auto', 'Dongfeng', None, 'contain'); a('o', 107, 'neon', 'auto', 'Bestune'); a('r', 23, 'neon', 'bank', 'Turonbank')
a('r', 38, 'neon', 'med', 'Jonim Bolam', None, 'contain'); a('r', 90, 'neon', 'med', 'Vitaflow', [0.5, 0.78]); a('r', 59, 'neon', 'edu', 'Bog‘cha'); a('r', 0, 'neon', 'biz', 'Billiard Club', None, 'contain'); a('r', 50, 'neon', '', 'Ocean', None, 'contain')
# --- banner va avto brending
a('o', 0, 'print', 'biz', 'BTS'); a('o', 17, 'print', 'biz', 'NMZ Group'); a('o', 20, 'print', 'biz', 'Biznes kouching'); a('o', 119, 'print', 'biz', 'AllSolar'); a('o', 127, 'print', 'biz', 'AllSolar'); a('o', 84, 'print', 'biz', 'Uzbekistan Airways'); a('r', 1, 'print', 'biz', 'TMK')
a('o', 2, 'print', 'food', 'Mountain Coffee'); a('o', 115, 'print', 'food', 'Turon'); a('r', 102, 'print', 'food', 'Safia · Qanotchalar'); a('r', 104, 'print', 'food', 'Pepperoni'); a('r', 116, 'print', 'food', 'Safia'); a('r', 112, 'print', 'food', 'Safia')
a('o', 33, 'print', 'med', 'European Medical University'); a('o', 63, 'print', 'food', 'Devor grafikasi')
a('o', 109, 'print', 'bank', 'Uzinkass'); a('r', 99, 'print', 'bank', 'SQB'); a('r', 98, 'print', 'bank', 'SQB')
a('r', 9, 'print', 'auto', 'Eiffel Moto'); a('r', 24, 'print', 'gov', 'Konstitutsiya kuni')
# --- tadbir va ko'rgazma
a('o', 31, 'events', 'bank', 'Turonbank 36 yil'); a('o', 50, 'events', 'bank', 'Turonbank'); a('o', 91, 'events', 'bank', 'SQB Family day'); a('o', 101, 'events', 'bank', 'Turonbank Zakovat'); a('o', 120, 'events', 'bank', 'MKBank'); a('o', 121, 'events', 'bank', 'Turonbank · Shaxmat kubogi')
a('o', 68, 'events', 'edu', 'Eng yaxshi o‘qituvchi tanlovi'); a('o', 89, 'events', 'edu', 'Study in Azerbaijan'); a('r', 83, 'events', 'edu', 'ICHO 2026'); a('r', 87, 'events', 'edu', 'ICHO 2026'); a('r', 91, 'events', 'edu', 'ICHO 2026'); a('r', 86, 'events', 'edu', 'ICHO 2026')
a('o', 6, 'events', 'med', 'O‘zbekiston Sog‘liqni saqlash vazirligi'); a('o', 85, 'events', 'med', 'Munosal')
a('o', 21, 'events', 'biz', 'Central & South Asia 2021'); a('o', 27, 'events', 'biz', 'Ucell'); a('o', 83, 'events', 'biz', '.UZ 30 yil'); a('r', 94, 'events', 'biz', 'Uzbekistan Airways')
a('o', 40, 'events', 'food', 'Chef Catering'); a('o', 71, 'events', 'gov', 'Buxoroi sharif')
# --- tablichka va interyer
a('o', 8, 'interior', 'gov', 'Yoshlar ittifoqi'); a('o', 18, 'interior', 'gov', 'O‘zaeronavigatsiya'); a('o', 22, 'interior', 'gov', 'Mahalla kutubxonasi'); a('o', 77, 'interior', 'gov', 'Davlat ramzlari xonasi'); a('o', 116, 'interior', 'gov', 'Prokuratura'); a('r', 18, 'interior', 'gov', 'Mahalla stelasi', [0.5, 0.35])
a('o', 54, 'interior', 'edu', 'Nordic University'); a('o', 65, 'interior', 'edu', 'Toshkent davlat iqtisodiyot universiteti'); a('o', 96, 'interior', 'edu', 'Universitet stendlari'); a('o', 128, 'interior', 'edu', 'Yuridik klinika'); a('r', 79, 'interior', 'edu', 'ICHO 2026')
a('r', 39, 'interior', 'med', 'Stomatolog xonasi'); a('r', 19, 'interior', 'med', 'Umid Hospital', [0.5, 0.35]); a('r', 100, 'interior', 'med', 'Avitsenna'); a('r', 101, 'interior', 'med', 'Avitsenna')
a('o', 4, 'interior', 'shop', 'Nestle · KitKat'); a('o', 69, 'interior', 'auto', 'Dongfeng'); a('o', 87, 'interior', 'bank', 'Turonbank'); a('o', 80, 'interior', 'biz', 'Ucell'); a('r', 8, 'interior', 'biz', 'Bino komendanti')

types = ['letters', 'lit', 'neon', 'print', 'events', 'interior']
by = defaultdict(list)
for k, i, t, s, c, f, fit in S:
    if k == 'o':
        fn = old[i]
        src = 'old-site/' + fn
    else:
        fn = ref[i]
        src = fn
    by[t].append((src, k, fn, c, s, f, fit))
for t in types:
    print(t, len(by[t]))

os.makedirs(os.path.join(ROOT, 'reference-images', 'old-site'), exist_ok=True)
for t in types:
    for src, k, fn, c, s, f, fit in by[t]:
        if k == 'o':
            d = os.path.join(ROOT, 'reference-images', 'old-site', fn)
            if not os.path.exists(d):
                p = os.path.join(OLDDIR, fn)
                if os.path.exists(p):
                    shutil.copy(p, d)
                else:
                    print('YO‘Q:', fn)
        elif not os.path.exists(os.path.join(ROOT, 'reference-images', fn)):
            print('YO‘Q:', fn)

# "Hammasi" ko'rinishi bir xil turlardan iborat bo'lmasligi uchun turlarni navbatma-navbat aralashtiramiz
flat = []
n = max(len(v) for v in by.values())
for j in range(n):
    for t in types:
        if j < len(by[t]):
            src, k, fn, c, s, f, fit = by[t][j]
            e = {'src': src, 't': t, 's': s, 'cap': c}
            if f:
                e['focus'] = f
            if fit:
                e['fit'] = fit
            flat.append(e)
json.dump(flat, open(os.path.join(ROOT, 'src', 'works-source.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(flat))
