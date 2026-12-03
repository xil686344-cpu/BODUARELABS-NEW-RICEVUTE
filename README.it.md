[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Ricevute

![Ricevute: fotografa, analizza, tieni d'occhio le garanzie](docs/screenshot-ricevute-it.png)

![Demo Ricevute: fotografa, analizza, conto alla rovescia, archivio — passo passo](docs/demo-ricevute-it.gif)

Web app, il tuo **archivio locale di scontrini e garanzie**: fotografa lo scontrino, incolla il testo, estrai in automatico negozio, data, importo e mesi di garanzia — con conto alla rovescia delle scadenze, promemoria ICS per il calendario, totale del mese, grafici mensili + per categoria, ricerca per tag ed export CSV. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🧾 Analisi testo incollato: negozio, data (IT + ISO), importo (€ 1.234,56 / 1,234.56), mesi di garanzia ("24 mesi", "12 months", "24 Monate"…)
- ⏳ Scheda Garanzie: conto alla rovescia per scontrino, badge in scadenza e scadute, export promemoria ICS
- 📷 Foto scontrino allegata (compressa, con limite), grafici mensili + per categoria, ricerca per tag
- ⚠️ Avviso dati sensibili (IBAN, telefoni, codici fiscali) prima del salvataggio
- 📤 Export CSV, 🌐 5 lingue UI, zero dipendenze, installabile, 100% offline

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Ricevute.git
cd BoduareLabs-NEW-Ricevute
```

1. Apri `index.html` (oppure `python3 server.py`).
2. \+ Nuova: fotografa lo scontrino, incolla il testo, premi Analizza, controlla negozio/data/importo/garanzia, Salva.
3. Garanzie mostra le scadenze con preavviso; Archivio mostra totali e grafici; Cerca filtra per testo o tag.

## Privacy

Tutto resta sul tuo dispositivo (localStorage).

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; microfono e dettatura funzionano meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Microfono**: concedilo al browser in Impostazioni di Sistema → Privacy e Sicurezza; la dettatura usa la voce integrata del browser.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
