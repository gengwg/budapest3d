// interface text is keyed by its English form; place cards carry both languages (see places.js)
const CODE = 'hu', NAME = 'Magyar', KEY = 'budapest-lang';
const LOC = {
  'Budapest in 3D': 'Budapest 3D-ben', 'The Hungarian capital on both banks of the Danube, hills included, rebuilt from real map data. How do you want to see it?': 'A magyar főváros a Duna két partján, a budai hegyekkel együtt, valódi térképadatok alapján újraépítve. Hogyan szeretnéd bejárni?',
  'Ride': 'Bicikli', 'Cycle through the streets': 'Tekerj végig az utcákon', 'Fly': 'Repülés', 'See the city from the air': 'Nézd meg a várost a levegőből', 'Tram': 'Villamos', 'Along the Danube on line 2': 'A Duna mentén a 2-es villamossal', 'Tour': 'Városnézés', 'Sit back and be shown around': 'Dőlj hátra, mi körbevezetünk',
  'Day': 'Nappal', 'Dusk': 'Alkonyat', 'Night': 'Éjszaka', 'Clear': 'Derült', 'Rain': 'Eső', 'Snow': 'Hó', 'Fireworks': 'Tűzijáték', 'Sound': 'Hang', 'Places': 'Helyek', 'About': 'Az oldalról', 'City centre': 'Belváros', 'Whole map': 'Teljes térkép',
  'Left': 'Balra', 'Right': 'Jobbra', 'Brake': 'Fék', 'Pedal': 'Tekerés', 'Go': 'Előre', 'Back': 'Hátra', 'Up': 'Fel', 'Down': 'Le', 'steer': 'kormányzás', 'faster': 'gyorsabban', 'bell': 'csengő', 'forward': 'előre', 'up, down': 'fel, le', 'look around': 'körbenézés', 'next place': 'következő hely', 'Drag': 'Húzás', 'Space': 'Szóköz', 'pedal': 'tekerés', 'brake': 'fék',
  'Map data ©': 'Térképadatok ©', 'OpenStreetMap contributors': 'OpenStreetMap-közreműködők', 'km/h': 'km/h', 'Where to? You can click the map too': 'Hová menjünk? A térképre is kattinthatsz', 'About and sources': 'Az oldalról és a forrásokról', 'Sources': 'Források', 'Note: ': 'Megjegyzés: ', 'Close': 'Bezárás', 'Open the map': 'Térkép megnyitása', 'Controls': 'Vezérlés', '3D scene of Budapest': 'Budapest háromdimenziós képe',
  'Loading the map': 'Térkép betöltése', 'Laying out the ground': 'Hegyek és völgyek kialakítása', 'Paving streets, painting zebra crossings': 'Utcák burkolása, zebrák festése', 'Laying tram tracks': 'Villamossínek lefektetése', 'Plastering the walls': 'Falak vakolása', 'Building the houses': 'Házak építése', 'Building the landmarks': 'Nevezetességek építése', 'Planting trees, lighting lamps, starting the trams': 'Faültetés, lámpagyújtás, villamosok indítása', 'Almost there': 'Mindjárt kész', 'Ready': 'Kész',
  'Something went wrong while loading. Refresh the page to try again.': 'Hiba történt a betöltés közben. Frissítsd az oldalt, és próbáld újra.', 'This browser cannot show 3D (WebGL is unavailable). Try another browser or turn on hardware acceleration.': 'Ez a böngésző nem tud 3D-t megjeleníteni (nincs WebGL). Próbálj másik böngészőt, vagy kapcsold be a hardveres gyorsítást.',
};
let saved = null; try { saved = localStorage.getItem(KEY); } catch { }
export const i18n = { lang: saved === 'en' || saved === CODE ? saved : (navigator.languages || [navigator.language || 'en']).some(l => l.toLowerCase().startsWith(CODE)) ? CODE : 'en' };
const local = () => i18n.lang === CODE;
export const t = s => local() ? LOC[s] ?? s : s;
export const mapName = s => t(s);
export const placeText = p => local() ? { n: p.loc[0], t: p.loc[1], approx: p.approx && p.loc[2] } : p;
export const loadingKB = n => local() ? `Térkép betöltése, eddig ${n} KB` : `Loading the map, ${n} KB received`;
export function applyStatic() {
  document.documentElement.lang = i18n.lang; document.title = t('Budapest in 3D');
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  for (const e of document.querySelectorAll('[data-a]')) e.setAttribute('aria-label', t(e.dataset.a));
  for (const e of document.querySelectorAll('[data-only]')) e.hidden = e.dataset.only !== i18n.lang;
  for (const e of document.querySelectorAll('.lang')) { e.textContent = local() ? 'English' : NAME; e.lang = local() ? 'en' : CODE; }
}
export function toggleLang() { i18n.lang = local() ? 'en' : CODE; try { localStorage.setItem(KEY, i18n.lang); } catch { } applyStatic(); }
