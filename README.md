# Mappa espansa — Le Isole Frantumate

Mappa 3D del mondo di *The Careless Journey*: le isole che girano intorno al Maelstrom, con rilievi, città e luoghi principali.

- **Mondo intero:** `index.html` (dati in `mondo.json`)
- **Una sola isola:** `isole/<nome>/` — glaciale, radiante, terrestre, ardente, oscuro, folgorante, ramsgate

Indirizzo: https://zzago-dm.github.io/mappa_espansa/

Comandi: trascina per girare, pizzica o rotella per lo zoom, tocca un'isola per avvicinarti.
Pulsanti: rotazione sì/no, rilievi sì/no, vista fisica/politica.

**⛵ Viaggi:** l'aeronave parte da dove è ormeggiata e vola fino alla meta scelta, seguendo le stesse rotte e gli stessi giorni
della Mappa del Mondo del sito (`dati/viaggi.js` della campagna). La posizione della nave è la stessa del sito, su questo dispositivo.

Per aggiornare i dati: `python3 gen.py` e poi `python3 viaggi_json.py <cartella careless-journey>` (nella cartella di lavoro della mappa).
La nave degli Slayer è la Careless, la nave vichinga a testa di drago; le altre aeronavi del mondo (Ramsgate, Radiante) hanno il modello di Ramsgate.
