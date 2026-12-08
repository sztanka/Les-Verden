// =========================================================
// Les verden – lager det detaljerte forsidekartet (data/kart-detalj.js)
//
// Bruk (krever Node.js 18+):
//   cd verktoy
//   npm install
//   node lag-forsidekart.mjs
//
// Kartdata: Natural Earth 1:50 mill. via world-atlas (offentlig eiendom).
// Samme projeksjon som data/kart.js: ekvirektangulær, 83° N til 58° S,
// bredde 1000. Filen lastes først når noen zoomer inn på forsidekartet.
// =========================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import * as d3 from "d3-geo";
import * as topojson from "topojson-client";
import * as topoSimp from "topojson-simplify";
import { LANDNAVN } from "./kartsett.mjs";

const require = createRequire(import.meta.url);
const HER = path.dirname(fileURLToPath(import.meta.url));
const ROT = path.join(HER, "..");

const B = 1000, NORD = 83, SOR = -58;
const H = Math.round((NORD - SOR) * B / 360);
const proj = d3.geoEquirectangular()
  .scale(B / (2 * Math.PI))
  .translate([B / 2, NORD * B / 360])
  .clipExtent([[0, 0], [B, H]]);

// Egen, uforenklet kopi brukes til landnavnene, så også de minste landene får navn
const full = JSON.parse(fs.readFileSync(require.resolve("world-atlas/countries-50m.json"), "utf8"));
let topo = require("world-atlas/countries-50m.json");
topo = topoSimp.presimplify(topo);
topo = topoSimp.simplify(topo, topoSimp.quantile(topo, 0.45));

const sti = d3.geoPath(proj);
sti.digits(1);

const land = topojson.merge(topo, topo.objects.countries.geometries.filter(g => g.properties.name !== "Antarctica"));
const grenser = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);

// Ekstra norske navn som ikke står i kartspill-lista
const EKSTRA = {
  "United States of America": "USA", "Russia": "Russland", "China": "Kina", "Brazil": "Brasil", "Canada": "Canada",
  "Australia": "Australia", "India": "India", "Mexico": "Mexico", "Argentina": "Argentina", "Greenland": "Grønland",
  "Egypt": "Egypt", "South Africa": "Sør-Afrika", "Japan": "Japan", "Indonesia": "Indonesia", "Kazakhstan": "Kasakhstan",
  "Saudi Arabia": "Saudi-Arabia", "Iran": "Iran", "Algeria": "Algerie", "Libya": "Libya", "Sudan": "Sudan",
  "Dem. Rep. Congo": "Kongo (DR)", "Congo": "Kongo", "Mongolia": "Mongolia", "Peru": "Peru", "Chile": "Chile",
  "Colombia": "Colombia", "Venezuela": "Venezuela", "Bolivia": "Bolivia", "Nigeria": "Nigeria", "Ethiopia": "Etiopia",
  "Turkey": "Tyrkia", "Pakistan": "Pakistan", "Afghanistan": "Afghanistan", "Iraq": "Irak", "Syria": "Syria",
  "Israel": "Israel", "Jordan": "Jordan", "Rwanda": "Rwanda", "Kenya": "Kenya", "Tanzania": "Tanzania", "Cuba": "Cuba",
  "Philippines": "Filippinene", "Vietnam": "Vietnam", "Thailand": "Thailand", "Myanmar": "Myanmar", "South Korea": "Sør-Korea",
  "North Korea": "Nord-Korea", "New Zealand": "New Zealand", "Morocco": "Marokko", "Mali": "Mali", "Niger": "Niger",
  "Chad": "Tsjad", "Angola": "Angola", "Namibia": "Namibia", "Botswana": "Botswana", "Zambia": "Zambia", "Zimbabwe": "Zimbabwe",
  "Mozambique": "Mosambik", "Madagascar": "Madagaskar", "Somalia": "Somalia", "Yemen": "Jemen", "Oman": "Oman",
  "Uzbekistan": "Usbekistan", "Turkmenistan": "Turkmenistan", "Ukraine": "Ukraina", "Belarus": "Belarus",
  "Papua New Guinea": "Papua Ny-Guinea", "Malaysia": "Malaysia", "Ecuador": "Ecuador", "Paraguay": "Paraguay", "Uruguay": "Uruguay",
  "Guatemala": "Guatemala", "Nepal": "Nepal", "Bangladesh": "Bangladesh", "Sri Lanka": "Sri Lanka", "Cameroon": "Kamerun",
  "Central African Rep.": "Den sentralafrikanske rep.", "S. Sudan": "Sør-Sudan", "Mauritania": "Mauritania", "Uganda": "Uganda",
  // Resten av verden – også små land og territorier
  "United Arab Emirates": "De forente arabiske emirater", "Tunisia": "Tunisia", "Trinidad and Tobago": "Trinidad og Tobago", "Tonga": "Tonga",
  "Togo": "Togo", "Timor-Leste": "Øst-Timor", "Tajikistan": "Tadsjikistan", "Taiwan": "Taiwan", "eSwatini": "Eswatini", "Suriname": "Surinam",
  "Somaliland": "Somaliland", "Solomon Is.": "Salomonøyene", "Singapore": "Singapore", "Sierra Leone": "Sierra Leone", "Seychelles": "Seychellene",
  "Senegal": "Senegal", "São Tomé and Principe": "São Tomé og Príncipe", "Samoa": "Samoa", "St. Vin. and Gren.": "St. Vincent og Grenadinene",
  "Saint Lucia": "St. Lucia", "St. Kitts and Nevis": "St. Kitts og Nevis", "Qatar": "Qatar", "Panama": "Panama", "Palau": "Palau",
  "Nicaragua": "Nicaragua", "Niue": "Niue", "Cook Is.": "Cookøyene", "Aruba": "Aruba", "Curaçao": "Curaçao", "Nauru": "Nauru",
  "W. Sahara": "Vest-Sahara", "Mauritius": "Mauritius", "Maldives": "Maldivene", "Malawi": "Malawi", "Liberia": "Liberia", "Lesotho": "Lesotho",
  "Lebanon": "Libanon", "Laos": "Laos", "Kyrgyzstan": "Kirgisistan", "Kuwait": "Kuwait", "Kiribati": "Kiribati", "Jamaica": "Jamaica",
  "Palestine": "Palestina", "Honduras": "Honduras", "Haiti": "Haiti", "Guyana": "Guyana", "Guinea-Bissau": "Guinea-Bissau", "Guinea": "Guinea",
  "Grenada": "Grenada", "Georgia": "Georgia", "Gambia": "Gambia", "Gabon": "Gabon", "Fiji": "Fiji", "Eritrea": "Eritrea",
  "Eq. Guinea": "Ekvatorial-Guinea", "El Salvador": "El Salvador", "Dominican Rep.": "Den dominikanske rep.", "Dominica": "Dominica",
  "Djibouti": "Djibouti", "Côte d'Ivoire": "Elfenbenskysten", "Costa Rica": "Costa Rica", "Comoros": "Komorene", "Cabo Verde": "Kapp Verde",
  "Cambodia": "Kambodsja", "Burundi": "Burundi", "Burkina Faso": "Burkina Faso", "Brunei": "Brunei", "Bhutan": "Bhutan", "Benin": "Benin",
  "Belize": "Belize", "Barbados": "Barbados", "Bahrain": "Bahrain", "Bahamas": "Bahamas", "Azerbaijan": "Aserbajdsjan", "Armenia": "Armenia",
  "Antigua and Barb.": "Antigua og Barbuda", "Vanuatu": "Vanuatu", "Micronesia": "Mikronesiaføderasjonen", "Marshall Is.": "Marshalløyene",
  "N. Cyprus": "Nord-Kypros", "Macao": "Macao", "Hong Kong": "Hongkong",
  // Territorier
  "N. Mariana Is.": "Nord-Marianene", "U.S. Virgin Is.": "De amerikanske jomfruøyene", "Guam": "Guam", "American Samoa": "Amerikansk Samoa",
  "Puerto Rico": "Puerto Rico", "S. Geo. and the Is.": "Sør-Georgia", "Br. Indian Ocean Ter.": "Chagosøyene", "Saint Helena": "St. Helena",
  "Pitcairn Is.": "Pitcairnøyene", "Anguilla": "Anguilla", "Falkland Is.": "Falklandsøyene", "Cayman Is.": "Caymanøyene", "Bermuda": "Bermuda",
  "British Virgin Is.": "De britiske jomfruøyene", "Turks and Caicos Is.": "Turks- og Caicosøyene", "Montserrat": "Montserrat", "Jersey": "Jersey",
  "Guernsey": "Guernsey", "Isle of Man": "Man", "St. Pierre and Miquelon": "Saint-Pierre og Miquelon", "Wallis and Futuna Is.": "Wallis og Futuna",
  "St-Martin": "Saint-Martin", "St-Barthélemy": "Saint-Barthélemy", "Fr. Polynesia": "Fransk Polynesia", "New Caledonia": "Ny-Caledonia",
  "Fr. S. Antarctic Lands": "Kerguelen", "Åland": "Åland", "Faeroe Is.": "Færøyene", "Sint Maarten": "Sint Maarten", "Norfolk Island": "Norfolkøya",
  "Heard I. and McDonald Is.": "Heard- og McDonaldøyene"
};

const navnPaa = n => LANDNAVN[n] || EKSTRA[n] || null;

// Landnavn: plasseres i det største sammenhengende området (ikke midt i havet)
const etiketter = [];
topojson.feature(full, full.objects.countries).features.forEach(f => {
  const navn = navnPaa(f.properties.name);
  if (!navn) return;
  const g = f.geometry;
  const deler = g.type === "MultiPolygon" ? g.coordinates.map(c => ({ type: "Polygon", coordinates: c })) : [g];
  let best = null, bestA = 0;
  deler.forEach(d => { const a = sti.area(d); if (a > bestA) { bestA = a; best = d; } });
  if (!best || bestA <= 0) return;
  const c = sti.centroid(best);
  if (!isFinite(c[0]) || c[1] < 0 || c[1] > H) return;
  const pos = { Norway: [10.5, 61.5], Sweden: [15.5, 62.5], Finland: [26, 63], "United States of America": [-99, 39], Canada: [-105, 58], Russia: [95, 62], Croatia: [16, 45.4], Chile: [-71, -31], Israel: [35, 31], "United Kingdom": [-1.6, 52.8], Spain: [-3.2, 40], Germany: [11, 51] }[f.properties.name];
  const p = pos ? proj(pos) : c;
  const e = [navn, Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10, Math.max(0.01, Math.round(bestA * 100) / 100)];
  if (bestA < 3) e.push(1); // lite land: vises med en prikk ved navnet
  etiketter.push(e);
});
etiketter.sort((a, b) => b[3] - a[3]);

const data = { land: sti(land), grenser: sti(grenser), navn: etiketter };
const tekst = "/* Detaljert verdenskart for forsiden (Natural Earth 1:50 mill., offentlig eiendom).\n" +
  "   Generert av verktoy/lag-forsidekart.mjs – ikke rediger for hånd. Lastes først når man zoomer. */\n" +
  "window.LV = window.LV || {};\nwindow.LV.kartDetalj = " + JSON.stringify(data) + ";\n";
fs.writeFileSync(path.join(ROT, "data", "kart-detalj.js"), tekst);
console.log("kart-detalj.js", Math.round(tekst.length / 1024) + " kB,", etiketter.length, "landnavn");
