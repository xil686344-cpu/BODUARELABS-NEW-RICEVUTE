[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | 🇫🇷 **Français** | [🇩🇪 Deutsch](README.de.md)

# ★ Ricevute

![Ricevute : photo, analyse, suivi des garanties](docs/screenshot-ricevute-fr.png)

![Démo de Ricevute : photo, analyse, compte à rebours, archives — pas à pas](docs/demo-ricevute-fr.gif)

Web app, ton **suivi local de tickets et garanties** : photographie le ticket, colle le texte, extraction auto du magasin, de la date, du montant et des mois de garantie — avec compte à rebours des échéances, rappels ICS pour le calendrier, total du mois, graphiques mensuels + par catégorie, recherche par étiquettes et export CSV. Tout reste sur ton appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctions

- 🧾 Analyse du texte collé : magasin, date (FR + ISO), montant (€ 1.234,56 / 1,234.56), mois de garantie (« 24 mois », « 12 months », « 24 Monate »…)
- ⏳ Onglet Garanties : compte à rebours par ticket, badges d'échéance proche et expirées, export rappel ICS
- 📷 Photo du ticket jointe (compressée, limitée), graphiques mensuels + par catégorie, recherche par étiquettes
- ⚠️ Alerte données sensibles (IBAN, téléphones, codes fiscaux) avant enregistrement
- 📤 Export CSV, 🌐 5 langues UI, zéro dépendance, installable, 100 % hors-ligne

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Ricevute.git
cd BoduareLabs-NEW-Ricevute
```

1. Ouvre `index.html` (ou `python3 server.py`).
2. \+ Nouveau : photographie le ticket, colle le texte, touche Analyser, vérifie magasin/date/montant/garantie, Enregistrer.
3. Garanties affiche les échéances avec préavis ; Archives montre totaux et graphiques ; Recherche filtre par texte ou étiquette.

## Confidentialité

Tout reste sur ton appareil (localStorage). La doc interne est en italien.

## Monterey sur Mac Pro 2013 (Trashcan) : TIPS et SOLUTIONS

Pensé pour ce Mac : **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6 cœurs, 64 Go de RAM, double AMD FirePro D500 — sous macOS Monterey (12.x)**, le dernier macOS officiel pour cette machine. Catalina reste pris en charge : ci-dessous des notes pour Monterey.

- **Navigateur** : sur Monterey, Chrome ou Firefox à jour (Safari 16 suffit pour la base ; micro et dictée marchent mieux sur Chrome). Tout tourne en local : ouvre `index.html` ou `python3 server.py 808X`, puis http://localhost:808X.
- **Micro** : autorise-le pour le navigateur dans Réglages Système → Confidentialité et Sécurité ; la dictée utilise la voix intégrée du navigateur.
- **Installable et hors-ligne** : sur iPhone/Android Partager → Ajouter à l'accueil ; sur Mac/PC, page hors-ligne. Sans compte, sans cloud.
- **WORKAROUND ports** : si le port est pris, change-le (`python3 server.py 8085`) ou quitte l'autre app — le Trashcan Pack utilise 8081–8098.

## Licence

**MIT © 2026 BoduareLabs** — texte complet dans [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
