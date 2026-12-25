# Mappa 3D — Le Isole Frantumate

La mappa 3D del mondo di *The Careless Journey*: le isole che girano intorno al Maelstrom, con rilievi, città, tane e viaggi.

Indirizzo: https://zzago-dm.github.io/mappa_espansa/

## Che cosa c'è

- `index.html` — la pagina, unica: stile, comandi e programma.
- `edifici.js` — solo in qualità Alta: case, mura, strade e piazze di città e villaggi, e il margine dei boschi. Zoa Shia (due pentagoni) e Anrai (pianta del villaggio) hanno la loro forma; gli altri villaggi nascono da un numero (`paese`): cambiandolo cambia la forma. Se il file manca, la mappa mostra gli edifici semplici.
- `careless.js`, `careless.webp` — solo in qualità Alta: il modello dettagliato della Careless e la sua fiancata. `PIU` allunga il Ponte Esterno. In Bassa (o se i file mancano) resta la nave semplice, `aeronaveVichinga()` in `index.html`.
- `dati/` — un file per isola (`glaciale.json`…), più uno per isola con quello che serve solo in qualità Alta (`glaciale-alta.json`…). `viaggi.json` è la copia di scorta dei viaggi: di norma si usano quelli del sito completo (`careless-journey/dati/viaggi.js`).
- `isole/<nome>/` — indirizzi delle singole isole: aprono la stessa mappa già su quell'isola (`…/mappa_espansa/#glaciale`).
- `lib/three/` — three.js r160, `font/` — Cinzel.
- `strumenti/dati.js` — apre e richiude i dati compatti.

## Cambiare qualcosa

- **Un nome, un sottotitolo, il colore di un territorio:** è scritto in chiaro in `dati/<isola>.json` (`label`, `cities`, `polr`, `lair`).
- **Terreno, alberi, edifici:** `node strumenti/dati.js apri`, si modificano i file in `leggibili/` (non va su GitHub), poi `node strumenti/dati.js chiudi`.
- **Tempi e rotte dei viaggi:** nel sito completo, `dati/viaggi.js`. La copia di scorta va aggiornata a mano.

## Da sapere

- **Qualità:** Alta ha ombre, acqua e terreno realistici e tutte le città; Bassa ha un simbolo al posto delle città, metà alberi e 30 fotogrammi al secondo quando non si tocca niente. Sui dispositivi deboli la pagina propone Bassa; se in Alta va a scatti lo dice e offre di cambiare.
- **La nave:** è la stessa del sito completo, su questo dispositivo (`tcj-vg-<player>`, oppure `tcj-vg` per i visitatori).
- **Senza 3D:** se il browser non può usare la scheda video compare un messaggio con il collegamento alla Mappa del Mondo del sito.
- Il menu dei siti e la barra dei turni arrivano da `careless-journey/js/siti-menu.js`.
