[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | 🇩🇪 **Deutsch**

# ★ Ricevute

![Ricevute: fotografieren, auswerten, Garantien im Blick](docs/screenshot-ricevute-de.png)

![Ricevute-Demo: fotografieren, auswerten, Countdown, Archiv — Schritt für Schritt](docs/demo-ricevute-de.gif)

Web-App, deine **lokale Beleg- und Garantieverwaltung**: Beleg fotografieren, Text einfügen, Geschäft, Datum, Betrag und Garantiemonate automatisch erkennen — mit Ablauf-Countdown, ICS-Kalendererinnerungen, Monatssumme, Monats- + Kategorie-Diagrammen, Tag-Suche und CSV-Export. Alles bleibt auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🧾 Texteingabe-Auswertung: Geschäft, Datum (DE + ISO), Betrag (€ 1.234,56 / 1,234.56), Garantiemonate („24 Monate“, „12 months"…)
- ⏳ Reiter Garantien: Countdown pro Beleg, Bald-ablauf- und Abgelaufen-Markierung, ICS-Erinnerungsexport
- 📷 Belegfoto angehängt (komprimiert, begrenzt), Monats- + Kategorie-Balkendiagramme, Tag-Suche
- ⚠️ Warnung vor sensiblen Daten (IBAN, Telefone, Steuernummern) vor dem Speichern
- 📤 CSV-Export, 🌐 5 UI-Sprachen, null Abhängigkeiten, installierbar, 100 % offline

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Ricevute.git
cd BoduareLabs-NEW-Ricevute
```

1. Öffne `index.html` (oder `python3 server.py`).
2. \+ Neu: Beleg fotografieren, Text einfügen, Auswerten drücken, Geschäft/Datum/Betrag/Garantie prüfen, Speichern.
3. Garantien zeigt Abläufe mit Vorwarnung; Archiv zeigt Summen und Diagramme; Suche filtert nach Text oder Tag.

## Datenschutz

Alles bleibt auf deinem Gerät (localStorage). Interne Doku auf Italienisch.

## Monterey auf Mac Pro 2013 (Trashcan): TIPPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Kern-Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für dieses Gerät. Catalina wird weiterhin unterstützt: unten zusätzliche Hinweise für Monterey.

- **Browser**: Auf Monterey aktuelles Chrome oder Firefox (Safari 16 reicht für Basics; Mikro und Diktat laufen auf Chrome am besten). Alles läuft lokal: `index.html` öffnen oder `python3 server.py 808X`, dann http://localhost:808X.
- **Mikrofon**: Im Browser in Systemeinstellungen → Datenschutz & Sicherheit erlauben; Diktat nutzt die Browser-Stimme.
- **Installierbar und offline**: Auf iPhone/Android Teilen → Zum Home-Bildschirm; auf Mac/PC als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: Falls der Port belegt ist, ändern (`python3 server.py 8085`) oder die andere App schließen — der Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — Volltext in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
