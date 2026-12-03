[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | 🇪🇸 **Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Ricevute

![Ricevute: fotografía, analiza, controla garantías](docs/screenshot-ricevute-es.png)

![Demostración de Ricevute: fotografía, analiza, cuenta atrás, archivo — paso a paso](docs/demo-ricevute-es.gif)

Web app, tu **archivo local de tickets y garantías**: fotografía el ticket, pega el texto, extrae tienda, fecha, importe y meses de garantía — con cuenta atrás de vencimientos, recordatorios ICS para el calendario, total del mes, gráficos mensuales + por categoría, búsqueda por etiquetas y exportar CSV. Todo queda en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🧾 Análisis de texto pegado: tienda, fecha (ES + ISO), importe (€ 1.234,56 / 1,234.56), meses de garantía ("24 meses", "12 months", "24 Monate"…)
- ⏳ Pestaña Garantías: cuenta atrás por ticket, avisos de pronta caducidad y vencidas, exportar recordatorio ICS
- 📷 Foto del ticket adjunta (comprimida, con límite), gráficos mensuales + por categoría, búsqueda por etiquetas
- ⚠️ Aviso de datos sensibles (IBAN, teléfonos, documentos) antes de guardar
- 📤 Exportar CSV, 🌐 5 idiomas UI, cero dependencias, instalable, 100% offline

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Ricevute.git
cd BoduareLabs-NEW-Ricevute
```

1. Abre `index.html` (o `python3 server.py`).
2. \+ Nuevo: fotografía el ticket, pega el texto, pulsa Analizar, revisa tienda/fecha/importe/garantía, Guarda.
3. Garantías muestra los vencimientos con aviso; Archivo muestra totales y gráficos; Buscar filtra por texto o etiqueta.

## Privacidad

Todo queda en tu dispositivo (localStorage). La documentación interna está en italiano.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y SOLUCIONES

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon de 6 núcleos, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue siendo compatible: abajo hay notas adicionales para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 vale para lo básico; micrófono y dictado van mejor en Chrome). Todo corre en local: abre `index.html` o `python3 server.py 808X` y ve a http://localhost:808X.
- **Micrófono**: concédelo al navegador en Ajustes del Sistema → Privacidad y Seguridad; el dictado usa la voz integrada del navegador.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a inicio; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
