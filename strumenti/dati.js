#!/usr/bin/env node
/* Dati della Mappa 3D: li apre in forma leggibile e li richiude in forma compatta.

     node strumenti/dati.js apri    → scrive leggibili/<isola>.json   (da modificare a mano; la cartella non va su GitHub)
     node strumenti/dati.js chiudi  → rilegge leggibili/ e riscrive dati/

   Per cambiare un nome, un sottotitolo o un colore di territorio non serve: sono già scritti in chiaro in dati/<isola>.json.

   Ogni isola ha due file:
     dati/<isola>.json       terreno, nomi e tutto quello che serve alla qualità Bassa
     dati/<isola>-alta.json  il resto degli alberi e degli edifici, scaricato solo in qualità Alta

   I numeri lunghi sono scritti come differenza dal precedente, a gruppi di 7 cifre binarie, e poi in base64:
   si scaricano meno di metà dei byte di prima e a occhio non cambia niente. */
"use strict";
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
const ISOLE = ["ramsgate", "ardente", "radiante", "folgorante", "glaciale", "oscuro", "terrestre"];
const PASSO = { h: 12, u: 20 };                              /* altezze: 1/50 di unità; spessore sotto l'isola: 1/5 */

/* ---------- numeri <-> lettere ---------- */
function scrivi(L){ const o = []; for(let v of L){ v = v < 0 ? -2 * v - 1 : 2 * v; while(v > 127){ o.push(v % 128 | 128); v = Math.floor(v / 128); } o.push(v); } return Buffer.from(o).toString("base64"); }
function leggi(b){ const s = Buffer.from(b, "base64"), o = []; let v = 0, m = 1; for(const c of s){ v += (c & 127) * m; if(c > 127) m *= 128; else { o.push(v & 1 ? -(v + 1) / 2 : v / 2); v = 0; m = 1; } } return o; }
function colonna(L, k){ let p = 0; return scrivi(L.map(v => { v = Math.round(v * k); const d = v - p; p = v; return d; })); }
function apriColonna(b, k){ let p = 0; return leggi(b).map(d => +((p += d) / k).toFixed(4)); }
/* griglia del terreno: ogni punto si indovina dai vicini già scritti (sinistra + sopra − diagonale) e si scrive solo l'errore */
const indovina = (P, k, j, i, nx) => { const a = j ? P[k - 1] : 0, b = i ? P[k - nx] : 0, c = i && j ? P[k - nx - 1] : 0; return a && b && c ? a + b - c : 0 || a || b; };
function griglia(G, nx, q){ const P = Array.from(G, v => v ? Math.max(1, Math.round(v / q)) : 0); return scrivi(P.map((v, k) => v - indovina(P, k, k % nx, Math.floor(k / nx), nx))); }
function apriGriglia(b, nx, q){ const P = leggi(b); for(let k = 0; k < P.length; k++) P[k] += indovina(P, k, k % nx, Math.floor(k / nx), nx); return P.map(v => v * q); }

/* tipo di terreno e territori: valore e per quanti punti di fila si ripete */
function corse(L){ const o = []; for(let i = 0, j; i < L.length; i = j){ for(j = i; j < L.length && L[j] === L[i]; j++); o.push(L[i], j - i); } return scrivi(o); }
function apriCorse(b){ const L = leggi(b), o = []; for(let i = 0; i < L.length; i += 2) for(let n = L[i + 1]; n--;) o.push(L[i]); return o; }

/* ---------- che cosa resta in qualità Bassa: gli edifici delle città diventano simboli (simboliBassa in index.html) ---------- */
const EDIFICI = new Set(["box", "tetto", "lanterna", "cil", "cono", "torre", "falda"]);
const PIRATI = new Set(["#3a2a1c", "#3e2a1c", "#4a3322", "#4f3626", "#5a3d29", "#6b4a32", "#7d5a3c", "#8a6646", "#8a6a48"]);
function perBassa(d){
  const C = n => d.cities.find(c => c.n === n), dist = (p, c) => Math.hypot(p[1] - c.x, p[3] - c.z);
  const lontano = (zone, tipi) => p => !(tipi || EDIFICI).has(p[0]) || !zone.some(([c, r]) => dist(p, c) < r);
  switch(d.name){
    case "oscuro": return lontano([[C("Zoa Shia"), 50]].concat(d.cities.filter(c => !c.cap).map(c => [c, 14])));
    case "terrestre": return lontano([[C("Greenshard"), 30]], new Set(["box", "tetto"]));
    case "ardente": return lontano([[C("Nuova Amorgoth"), 45], [C("Accampamenti glaciali"), 12]].concat(d.cities.filter(c => c.sub.startsWith("Rovine")).map(c => [c, 17])));
    case "folgorante": { const altri = d.cities.filter(c => c.n === "Ostia" || c.n.startsWith("Quartieri")), ld = C("Leeran Dax"); return p => !EDIFICI.has(p[0]) || dist(p, ld) < Math.min(...altri.map(c => dist(p, c))); }   /* resta solo Leeran Dax */
    case "ramsgate": return p => (p[0] === "sfera" && p[9] !== "#4a5878" && p[9] !== "#d8b450") || (p[0] === "cil" && p[9] === "#5a4028");   /* restano gli alberi */
    case "radiante": return p => !PIRATI.has(p[9]);
  }
  return () => true;
}
/* Radiante in Bassa: dieci case dei pirati, scelte ben distanti fra loro */
function casePirata(d){
  const T = (d.pezzi || []).filter(p => p[0] === "tetto" && p[9] === "#3e2a1c"), sc = []; if(!T.length) return null; sc.push(T[0]);
  while(sc.length < 10 && sc.length < T.length){ let mx = -1, b = null; T.forEach(p => { const m = Math.min(...sc.map(q => Math.hypot(p[1] - q[1], p[3] - q[3]))); if(m > mx){ mx = m; b = p; } }); sc.push(b); }
  return sc.map(p => [p[1], p[2], p[3], p[8], p[10]]);
}

/* ---------- alberi ed edifici ---------- */
const fine = d => d.name === "ramsgate" ? 5 : 1;             /* Ramsgate è piccola: numeri cinque volte più precisi */
function alberi(T, d){ const k = fine(d) * 10, o = { x: colonna(T.map(t => t[0]), k), z: colonna(T.map(t => t[2]), k), s: colonna(T.map(t => t[3]), 20) }; if(T[0] && T[0].length > 4) o.c = colonna(T.map(t => t[4]), 1); return o; }
function apriAlberi(o, d, y){ const k = fine(d) * 10, x = apriColonna(o.x, k), z = apriColonna(o.z, k), s = apriColonna(o.s, 20), c = o.c && apriColonna(o.c, 1); return x.map((v, i) => [v, y(v, z[i]), z[i], s[i]].concat(c ? [c[i]] : [])); }
const COL = [[1, "x"], [2, "y"], [3, "z"], [4, "l"], [5, "a"], [6, "b"], [7, "d"]];
function pezzi(P, d){ if(!P.length) return null; const k = fine(d) * 100, tipi = [...new Set(P.map(p => p[0]))], col = [...new Set(P.map(p => p[9]))], storti = P.map((p, i) => [p, i]).filter(([p]) => p.length > 11);
  const o = { tipi, colori: col, t: colonna(P.map(p => tipi.indexOf(p[0])), 1), c: colonna(P.map(p => col.indexOf(p[9])), 1) };
  COL.forEach(([i, n]) => { o[n] = colonna(P.map(p => p[i]), k); }); o.r = colonna(P.map(p => p[8]), 100); o.e = colonna(P.map(p => p[10]), 1);
  if(storti.length){ o.si = colonna(storti.map(([, i]) => i), 1); o.sa = colonna(storti.map(([p]) => p[11]), 100); o.sb = colonna(storti.map(([p]) => p[12]), 100); }
  return o; }
function apriPezzi(o, d){ if(!o) return []; const k = fine(d) * 100, t = apriColonna(o.t, 1), c = apriColonna(o.c, 1), V = COL.map(([, n]) => apriColonna(o[n], k)), r = apriColonna(o.r, 100), e = apriColonna(o.e, 1);
  const P = t.map((x, i) => [o.tipi[x]].concat(V.map(v => v[i]), [r[i], o.colori[c[i]], e[i]])); if(o.si){ const a = apriColonna(o.sa, 100), b = apriColonna(o.sb, 100); apriColonna(o.si, 1).forEach((i, q) => P[i].push(a[q], b[q])); } return P; }

/* ---------- isola leggibile <-> due file ---------- */
const NUDI = ["h", "u", "bio", "pol", "trees", "alberi", "pezzi"];
function chiudi(d){
  const base = {}, alta = {}; for(const k in d) if(!NUDI.includes(k) && k !== "extra") base[k] = d[k];
  base.h = griglia(d.h, d.nx, PASSO.h); base.u = griglia(d.u, d.nx, PASSO.u); base.bio = corse(d.bio); base.pol = corse(d.pol);
  for(const n of ["trees", "alberi"]) if(d[n]){ const m = Math.ceil(d[n].length * (d.bassa || .5)); base[n] = alberi(d[n].slice(0, m), d); alta[n] = alberi(d[n].slice(m), d); }   /* in Bassa solo una parte degli alberi: d.bassa, di norma metà */
  if(d.pezzi){ const si = perBassa(d); base.pezzi = pezzi(d.pezzi.filter(si), d); alta.pezzi = pezzi(d.pezzi.filter(p => !si(p)).concat(d.extra || []), d); if(d.extra) base.nextra = d.extra.length; if(d.name === "radiante" && !d.pirati) base.pirati = casePirata(d); }
  return { base, alta };
}
function apri(base, alta){
  const d = {}; for(const k in base) if(!NUDI.includes(k)) d[k] = base[k];
  d.h = apriGriglia(base.h, d.nx, PASSO.h); d.u = apriGriglia(base.u, d.nx, PASSO.u); d.bio = apriCorse(base.bio); d.pol = apriCorse(base.pol);
  const y = (x, z) => { const v = d.h[Math.round((z - d.z0) / d.step) * d.nx + Math.round((x - d.x0) / d.step)]; return v ? +(v / 600 - 1).toFixed(3) : 0; };
  for(const n of ["trees", "alberi"]) if(base[n]) d[n] = apriAlberi(base[n], d, y).concat(alta[n] ? apriAlberi(alta[n], d, y) : []);
  if(base.pezzi || alta.pezzi) d.pezzi = apriPezzi(base.pezzi, d).concat(apriPezzi(alta.pezzi, d));
  if(d.nextra){ d.extra = d.pezzi.splice(-d.nextra); delete d.nextra; }   /* funghi e alberi tondi che ci sono solo in Alta */
  return d;
}
module.exports = { chiudi, apri, ISOLE };

/* i pesi dei file servono alla percentuale di caricamento della pagina */
function pesi(){ const f = path.join(R, "index.html"), P = {}; ISOLE.forEach(n => { P[n] = ["", "-alta"].map(x => fs.statSync(path.join(R, "dati", n + x + ".json")).size); }); fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/var PESI=.*;/, "var PESI=" + JSON.stringify(P) + ";")); }
module.exports.pesi = pesi;

if(require.main === module){
  const az = process.argv[2], L = path.join(R, "leggibili"), D = path.join(R, "dati");
  if(az === "apri"){ fs.mkdirSync(L, { recursive: true }); ISOLE.forEach(n => { const j = f => JSON.parse(fs.readFileSync(path.join(D, f), "utf8")); fs.writeFileSync(path.join(L, n + ".json"), JSON.stringify(apri(j(n + ".json"), j(n + "-alta.json")), null, 1)); }); console.log("aperti in leggibili/: modificali e poi  node strumenti/dati.js chiudi"); }
  else if(az === "chiudi"){ ISOLE.forEach(n => { const o = chiudi(JSON.parse(fs.readFileSync(path.join(L, n + ".json"), "utf8"))); fs.writeFileSync(path.join(D, n + ".json"), JSON.stringify(o.base)); fs.writeFileSync(path.join(D, n + "-alta.json"), JSON.stringify(o.alta)); }); pesi(); console.log("riscritti i file in dati/ e i loro pesi in index.html"); }
  else console.log("uso: node strumenti/dati.js apri | chiudi");
}
