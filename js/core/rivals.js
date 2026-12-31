// Base des adversaires. Elle se remplit toute seule avec les matchs enregistrés ;
// les fiches (note, Riot ID, champions connus…) écrites par le staff viennent s'y ajouter.
import { nameKey } from './format.js';
import { foeRows } from './stats.js';
import { likeness } from './ocr-words.js';

// Caractères que la lecture d'une capture confond : « Drex l » et « DREX1 » sont le même joueur
const LOOK = { o: '0', i: '1', l: '1', s: '5', b: '8', z: '2', g: '6' };
export const rivalKey = (name) => nameKey(String(name || '').split('#')[0]).replace(/rn/g, 'm').replace(/vv/g, 'w').replace(/[oilsbzg]/g, (c) => LOOK[c]);

// Élément le plus fréquent ; à égalité, le plus récent (les parties sont rangées de l'ancienne à la récente)
function usual(list) {
  const n = new Map();
  let best = null;
  for (const x of list) {
    if (!x) continue;
    n.set(x, (n.get(x) || 0) + 1);
    if (!best || n.get(x) >= n.get(best)) best = x;
  }
  return best;
}

// Un élément par adversaire : { key, keys, name, spellings, rows, teams, team, lane, last, card }
// rows : ses parties, vues de son côté (« win » = il a gagné) ; celles jouées contre nous ont « vs ».
// matches : nos matchs ; seen : les matchs observés entre d'autres équipes
export function rivalIndex(matches, cards = [], seen = []) {
  // Pseudos réunis à la main : ils mènent tous à la même fiche
  const owner = new Map();
  for (const c of cards) for (const k of c.also || []) if (k !== c.id) owner.set(k, c.id);
  const main = (key) => {
    let k = key;
    for (let i = 0; i < 5 && owner.has(k); i += 1) k = owner.get(k);
    return k;
  };
  const map = new Map();
  const at = (key) => {
    const k = main(key);
    if (!map.has(k)) map.set(k, { key: k, keys: new Set([k]), rows: [], card: null });
    map.get(k).keys.add(key);
    return map.get(k);
  };
  for (const r of foeRows(matches, seen)) {
    const key = rivalKey(r.p.name);
    if (key) at(key).rows.push(r);
  }
  for (const c of cards) {
    const x = at(c.id);
    if (x.key === c.id) x.card = c;
  }
  return [...map.values()].map((x) => {
    const names = x.rows.map((r) => r.p.name.trim());
    const teams = [...new Set(x.rows.map((r) => r.team).filter(Boolean).reverse())];
    const last = x.rows.length ? x.rows[x.rows.length - 1].m.at || 0 : 0;
    const name = x.card?.name || usual(names) || '?';
    return {
      ...x, name, last, teams,
      spellings: [...new Set(names)].filter((n) => n !== name),
      // L'équipe écrite sur la fiche vaut jusqu'au prochain match, où on voit pour qui il joue
      team: (x.card?.team && (x.card.updatedAt || 0) >= last ? x.card.team : teams[0]) || x.card?.team || '',
      lane: x.card?.lane || usual(x.rows.map((r) => r.p.lane)),
    };
  });
}

export const findRival = (index, name) => { const k = rivalKey(name); return (k && index.find((x) => x.keys.has(k))) || null; };

// Pseudo long coupé par le jeu (« Dancer Of Bla… »), pas au même endroit sur téléphone et sur tablette :
// c'est l'adversaire déjà connu dont le pseudo commence pareil
export function fullName(index, name) {
  const k = rivalKey(name);
  if (k.length < 6) return name;
  return index.find((x) => [...x.keys].some((y) => y.length >= 6 && (y.startsWith(k) || k.startsWith(y))))?.name || name;
}

// Champions à proposer pour ce joueur : ceux qu'il a joués, puis ceux notés sur sa fiche
export function rivalChampions(r) {
  if (!r) return [];
  const n = new Map();
  for (const { p } of r.rows) if (p.champ) n.set(p.champ, (n.get(p.champ) || 0) + 1);
  return [...new Set([...[...n].sort((a, b) => b[1] - a[1]).map(([id]) => id), ...(r.card?.champs || [])])];
}

export function searchRivals(index, text) {
  const q = nameKey(String(text || '').split('#')[0]);
  const look = rivalKey(text);
  if (!q) return index;
  const rank = (r) => {
    const names = [r.name, ...r.spellings].map(nameKey);
    if (names.includes(q)) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    if (names.some((n) => n.includes(q)) || [...r.keys].some((k) => k.includes(look))) return 2;
    return [r.team, ...r.teams].some((t) => nameKey(t).includes(q)) ? 3 : 9;
  };
  return index.map((r) => ({ r, k: rank(r) })).filter((x) => x.k < 9).sort((a, b) => a.k - b.k || b.r.rows.length - a.r.rows.length).map((x) => x.r);
}

// Pseudos très proches : sans doute une lettre mal lue ou un nom coupé
export const lookalikes = (index, r) => index.filter((x) => x !== r && likeness(x.name, r.name) >= 0.8).slice(0, 3);
