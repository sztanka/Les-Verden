"""Lager data/grenser.js til «Grensene flytter seg» fra historical-basemaps
(Aourednik m.fl., GPL-3.0, https://github.com/aourednik/historical-basemaps).
Bruk: python3 lag-grenser.py /sti/til/historical-basemaps
Krever shapely. Grensene forenkles og klippes til Europa."""
import json, math, sys
from shapely.geometry import shape, box, mapping
from shapely.ops import unary_union

KILDE = sys.argv[1] if len(sys.argv) > 1 else "/tmp/kilde/hb"
AAR = [1815, 1914, 1920, 1938, 1945, 1960, 1994, 2010]
KLIPP = box(-30, 29, 58, 74)

# Norske navn. Nøkkel = navn i kilden (evt. "år:navn"). Verdi = (navn, familie)
# Familie styrer fargen, slik at samme stat beholder fargen over tid.
N = {
 "Sweden–Norway": ("Sverige-Norge (union)", "sverige"), "Norway": ("Norge", "norge"), "Sweden": ("Sverige", "sverige"),
 "Denmark": ("Danmark", "danmark"), "Holstein": ("Holstein (under danskekongen)", "danmark"), "Schleswig": ("Schleswig (under danskekongen)", "danmark"),
 "Iceland": ("Island", "island"), "Greenland": ("Grønland (Danmark)", "danmark"), "Finland": ("Finland", "finland"), "Grand Duchy of Finland": ("Storfyrstedømmet Finland (under Russland)", "russland"),
 "United Kingdom of Great Britain and Ireland": ("Storbritannia og Irland", "storbritannia"), "United Kingdom": ("Storbritannia", "storbritannia"), "Ireland": ("Irland", "irland"),
 "France": ("Frankrike", "frankrike"), "Spain": ("Spania", "spania"), "Portugal": ("Portugal", "portugal"), "Andorra": ("Andorra", "andorra"),
 "Belgium": ("Belgia", "belgia"), "Netherlands": ("Nederland", "nederland"), "United Kingdom of Netherlands": ("Det forente kongeriket Nederlandene", "nederland"), "Luxembourg": ("Luxembourg", "luxembourg"),
 "Switzerland": ("Sveits", "sveits"), "Liechtenstein": ("Liechtenstein", "sveits"),
 "Prussia": ("Preussen", "tyskland"), "German Empire": ("Det tyske keiserriket", "tyskland"), "Germany": ("Tyskland", "tyskland"), "East Prussia": ("Tyskland", "tyskland"),
 "Germany (France)": ("Tyskland – fransk sone", "frankrike"), "Germany (UK)": ("Tyskland – britisk sone", "storbritannia"), "Germany (USA)": ("Tyskland – amerikansk sone", "usa"), "Germany (Soviet)": ("Tyskland – sovjetisk sone", "russland"),
 "Saar Protectorate": ("Saarland (fransk protektorat)", "frankrike"), "East Germany": ("Øst-Tyskland (DDR)", "osttyskland"), "West Germany": ("Vest-Tyskland (BRD)", "tyskland"),
 "Bavaria": ("Bayern", "tysk2"), "Württemberg": ("Württemberg", "tysk3"), "Baden": ("Baden", "tysk4"), "Saxony": ("Sachsen", "tysk2"), "Hanover": ("Hannover", "tysk3"),
 "Mecklenburg-Schwerin": ("Mecklenburg-Schwerin", "tysk4"), "Mecklenburg-Strelitz": ("Mecklenburg-Strelitz", "tysk4"), "Oldenburg": ("Oldenburg", "tysk2"), "Electoral Hesse": ("Hessen-Kassel", "tysk2"),
 "Grand Duchy of Hesse": ("Hessen-Darmstadt", "tysk3"), "Nassau": ("Nassau", "tysk4"), "Thuringia": ("Thüringen (flere småstater)", "tysk4"), "Palatinate": ("Pfalz (Bayern)", "tysk2"),
 "Austrian Empire": ("Keiserriket Østerrike", "osterrike"), "Lombardy": ("Lombardia (Østerrike)", "osterrike"), "Venetia": ("Venezia (Østerrike)", "osterrike"), "Modena": ("Modena", "italia2"), "Parma": ("Parma", "italia3"),
 "Austro-Hungarian Empire": ("Østerrike-Ungarn", "osterrike"), "Austria": ("Østerrike", "osterrike"), "Hungary": ("Ungarn", "ungarn"),
 "Kingdom of Sardinia": ("Kongeriket Sardinia", "italia"), "Kingdom of the Two Sicilies": ("Kongeriket De to Sicilier", "italia3"), "Papal States": ("Kirkestaten", "italia2"), "Tuscany": ("Toscana", "italia4"),
 "Kingdom of Italy": ("Italia", "italia"), "Italy": ("Italia", "italia"),
 "Republic of Kraków": ("Fristaten Kraków", "polen"), "Poland": ("Polen", "polen"), "Czechoslovakia": ("Tsjekkoslovakia", "tsjekkia"), "Czech Republic": ("Tsjekkia", "tsjekkia"), "Slovakia": ("Slovakia", "slovakia"),
 "Russian Empire": ("Det russiske keiserriket", "russland"), "USSR": ("Sovjetunionen", "russland"), "Russia": ("Russland", "russland"),
 "South Russia": ("Sør-Russland (De hvite i borgerkrigen)", "hvite"), "White Russia": ("Hviterussland", "belarus"), "Byelarus": ("Belarus (Hviterussland)", "belarus"), "Ukraine": ("Ukraina", "ukraina"), "Moldova": ("Moldova", "moldova"),
 "Estonia": ("Estland", "estland"), "Latvia": ("Latvia", "latvia"), "Lithuania": ("Litauen", "litauen"),
 "Georgia": ("Georgia", "georgia"), "Armenia": ("Armenia", "armenia"), "Azerbaijan": ("Aserbajdsjan", "aserbajdsjan"),
 "Ottoman Empire": ("Det osmanske riket", "tyrkia"), "Ottoman Sultanate": ("Det osmanske riket", "tyrkia"), "Turkey": ("Tyrkia", "tyrkia"),
 "Greece": ("Hellas", "hellas"), "Bulgaria": ("Bulgaria", "bulgaria"), "Romania": ("Romania", "romania"), "Serbia": ("Serbia", "serbia"), "Montenegro": ("Montenegro", "montenegro"),
 "Albania": ("Albania", "albania"), "Yugoslavia": ("Jugoslavia", "serbia"), "Bosnia and Herzegovina": ("Bosnia-Hercegovina", "bosnia"), "Croatia": ("Kroatia", "kroatia"), "Slovenia": ("Slovenia", "slovenia"), "Macedonia": ("Nord-Makedonia", "makedonia"),
 "Cyprus": ("Kypros", "kypros"), "Turkish Cypriot-administered area": ("Nord-Kypros (bare anerkjent av Tyrkia)", "tyrkia"), "Malta": ("Malta", "malta"),
 "Algiers": ("Alger", "afrika"), "Algeria": ("Algerie", "afrika"), "Algeria (France)": ("Algerie (Frankrike)", "frankrike"), "Morocco": ("Marokko", "afrika2"), "Morocco (France)": ("Marokko (Frankrike)", "frankrike"), "Spanish Morocco": ("Spansk Marokko", "spania"),
 "Tunis": ("Tunis", "afrika3"), "Tunisia": ("Tunisia", "afrika3"), "Persia": ("Persia", "asia"), "Iran": ("Iran", "asia"), "Iraq": ("Irak", "asia2"), "Syria": ("Syria", "asia3"), "Syria (France)": ("Syria (Frankrike)", "frankrike"),
 "Lebanon": ("Libanon", "asia4"), "Mesopotamia (GB)": ("Mesopotamia (Storbritannia)", "storbritannia"), "Arabia (Nejd)": ("Arabia (Najd)", "asia2"),
}
# Rettinger der kilden er unøyaktig for året
RETT = {
 "1914:Armenia": "Russian Empire", "1914:Georgia": "Russian Empire",   # del av Russland i 1914
 "1914:Algeria": "Algeria (France)", "1945:Algeria": "Algeria (France)", "1945:Morocco": "Morocco (France)",
 "1994:Serbia": "JUGO94", "1994:Montenegro": "JUGO94",                  # Forbundsrepublikken Jugoslavia
 "1938:Armenia": "USSR",
}
N.update({"Anhalt": ("Anhalt", "tysk3"), "Brunswick": ("Braunschweig", "tysk2"), "Hamburg": ("Hamburg", "tysk3"), "Lübeck": ("Lübeck", "tysk2"), "Hohenzollern": ("Hohenzollern", "tysk3"),
 "Lippe-Detmold": ("Lippe", "tysk3"), "Waldeck": ("Waldeck", "tysk2"), "Wetzlar": ("Wetzlar", "tysk4"), "Lucca": ("Lucca", "italia3"), "Massa": ("Massa", "italia2"), "Pontremoli": ("Pontremoli", "italia4"),
 "Egypt": ("Egypt", "afrika2"), "Libya": ("Libya", "afrika"), "Libya (IT)": ("Libya (Italia)", "italia"), "Cyrenaica": ("Kyrenaika", "afrika"), "Cyraneica (UK Lybia)": ("Kyrenaika (Storbritannia)", "storbritannia"),
 "Tripolitania": ("Tripolitania", "afrika3"), "Tripolitana (UK Lybia)": ("Tripolitania (Storbritannia)", "storbritannia"), "Fezzan (Frech Lybia)": ("Fezzan (Frankrike)", "frankrike"),
 "Israel": ("Israel", "asia4"), "Jordan": ("Jordan", "asia3"), "Saudi Arabia": ("Saudi-Arabia", "asia2"), "Hejaz": ("Hijaz", "asia3"), "Mandatory Palestine (GB)": ("Palestina (britisk mandat)", "storbritannia"),
 "Kazakhstan": ("Kasakhstan", "asia3"), "Kuwait": ("Kuwait", "asia4"), "Turkmenistan": ("Turkmenistan", "asia4"), "Uzbekistan": ("Usbekistan", "asia2"), "Emirate of Bin Shal'an": ("Emiratet Al-Jawf", "asia4"),
 "Turan": ("Sentral-Asia", "asia"), "central Asian khanates": ("Sentral-asiatiske khanater", "asia"), "Afghanistan": ("Afghanistan", "asia2"), "Guanches": ("Kanariøyene (Spania)", "spania")})
RETT.update({"1960:Algeria": "Algeria (France)", "1920:Algeria": "Algeria (France)", "1914:Morocco": "Morocco (France)", "1920:Morocco": "Morocco (France)",
 "1920:Iran": "Persia", "1938:Mesopotamia (GB)": "Iraq"})
N["1920:Tunisia"] = ("Tunisia (Frankrike)", "frankrike")
N.update({"1920:Azerbaijan": ("Aserbajdsjan (sovjetisk fra 1920)", "russland"), "1920:Armenia": ("Armenia", "armenia"), "1920:Georgia": ("Georgia", "georgia")})
N.update({"1920:USSR": ("Sovjet-Russland", "russland"), "1914:Iceland": ("Island (under Danmark)", "danmark"), "1920:Iceland": ("Island (i union med Danmark)", "island"),
 "1994:Macedonia": ("Makedonia", "makedonia"), "2010:Macedonia": ("Makedonia (i dag Nord-Makedonia)", "makedonia")})
N["JUGO94"] = ("Jugoslavia (Serbia og Montenegro)", "serbia")
N["1945:Tunisia"] = ("Tunisia (Frankrike)", "frankrike")
N["1914:Tunisia"] = ("Tunisia (Frankrike)", "frankrike")
N["1938:Tunisia"] = ("Tunisia (Frankrike)", "frankrike")

# Projeksjon: Lambert konform kjegleprojeksjon, standardparalleller 43 og 62, sentrum 15 Ø / 52 N
R = math.radians
f1, f2, l0, b0 = R(43), R(62), R(15), R(52)
n = math.log(math.cos(f1) / math.cos(f2)) / math.log(math.tan(math.pi / 4 + f2 / 2) / math.tan(math.pi / 4 + f1 / 2))
F = math.cos(f1) * math.tan(math.pi / 4 + f1 / 2) ** n / n
r0 = F / math.tan(math.pi / 4 + b0 / 2) ** n
def proj(lon, lat):
    r = F / math.tan(math.pi / 4 + R(lat) / 2) ** n
    t = n * (R(lon) - l0)
    return r * math.sin(t), r0 - r * math.cos(t)
# Utsnitt i grader (hjørner som skal være med)
ux = [proj(lo, la) for lo, la in [(-24, 35), (-24, 70), (45, 35), (45, 70), (15, 71.5), (15, 34)]]
X0, X1 = min(p[0] for p in ux), max(p[0] for p in ux)
Y0, Y1 = min(-p[1] for p in ux), max(-p[1] for p in ux)
B = 1000
S = B / (X1 - X0)
H = round((Y1 - Y0) * S)
def xy(lon, lat):
    x, y = proj(lon, lat)
    return round((x - X0) * S, 1), round((-y - Y0) * S, 1)

def sti(g):
    polys = [g] if g.geom_type == "Polygon" else list(getattr(g, "geoms", []))
    ut = []
    for p in polys:
        if p.geom_type != "Polygon" or p.area < 0.02: continue
        for ring in [p.exterior] + list(p.interiors):
            pts = []
            for lo, la in ring.coords:
                q = xy(lo, la)
                if not pts or q != pts[-1]: pts.append(q)
            if len(pts) < 4: continue
            ut.append("M" + "L".join("%g,%g" % q for q in pts[:-1]) + "Z")
    return "".join(ut)

def senter(g):
    polys = [g] if g.geom_type == "Polygon" else [p for p in g.geoms if p.geom_type == "Polygon"]
    st = max(polys, key=lambda p: p.area)
    pt = st.representative_point()
    return xy(pt.x, pt.y)

# Kilden mangler Sveits i 1994 og 2010 (bare en bitteliten flekk) – lån grensen fra 1960, som er den samme
LAAN = {1994: [("Switzerland", 1960)], 2010: [("Switzerland", 1960)]}
def laan(aar):
    ut = []
    for navn, fra in LAAN.get(aar, []):
        d = json.load(open(f"{KILDE}/geojson/world_{fra}.geojson"))
        ut += [f for f in d["features"] if f["properties"].get("NAME") == navn]
    return ut

data = {"bredde": B, "hoyde": H, "aar": {}}
ukjente = set()
for aar in AAR:
    d = json.load(open(f"{KILDE}/geojson/world_{aar}.geojson"))
    grupper = {}
    for f in d["features"] + laan(aar):
        if not f["geometry"]: continue
        navn = (f["properties"].get("NAME") or "").strip() or (f["properties"].get("SUBJECTO") or "").strip()
        g = shape(f["geometry"]).buffer(0).intersection(KLIPP)
        if g.is_empty or g.area < 0.02: continue
        if not navn:
            grupper.setdefault(("", "annet"), []).append(g); continue
        navn = RETT.get(f"{aar}:{navn}", navn)
        info = N.get(f"{aar}:{navn}") or N.get(navn)
        if not info:
            ukjente.add(navn); info = (navn, "annet")
        grupper.setdefault(info, []).append(g)
    liste = []
    for (navn, fam), gs in grupper.items():
        u = unary_union(gs).simplify(0.05, preserve_topology=True)
        s = sti(u)
        if not s: continue
        # Bare land med en del av seg i Europa-utsnittet får egen rad i lista
        synlig = u.intersection(box(-24, 35, 45, 71)).area
        liste.append({"n": navn, "f": fam, "d": s, "c": senter(u) if navn else None, "a": round(synlig, 1)})
    liste.sort(key=lambda x: -x["a"])
    data["aar"][aar] = liste
    print(aar, len(liste), sum(len(x["d"]) for x in liste) // 1024, "kB")
print("ukjente:", sorted(ukjente))
hode = ("/* Grensene flytter seg – historiske statsgrenser i Europa.\n"
        "   Kartdata: historical-basemaps (A. Ourednik m.fl.), GPL-3.0, https://github.com/aourednik/historical-basemaps\n"
        "   Forenklet og oversatt av verktoy/lag-grenser.py – ikke rediger for hånd. Grensene er omtrentlige. */\n")
open("../data/grenser.js", "w").write(hode + "window.LV = window.LV || {};\nLV.grenser = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
