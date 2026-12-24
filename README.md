# Padia

**Deutsch** · [English](README_EN.md)

**Obsidian-Plugin für ein eigenes Nachschlagewerk.**
Padia soll einen Obsidian-Vault in ein mehrthematisches Lexikon im Stil von Wikipedia verwandeln: mit Infoboxen, Artikelvorlagen und Themen-Übersichten. Alles bleibt reines Markdown.

`Obsidian-Plugin` `ID: padia` `Version 0.1.0` `in Entwicklung`

[![Padia läuft in Obsidian](bilder/aktivieren/5-meldung_de.png)](bilder/aktivieren/5-meldung_de.png)

**[Installation](INSTALLATION.md)** · [Funktionen](#funktionen) · [Selbst bauen](#selbst-bauen)

> [!IMPORTANT]
> Padia ist in Entwicklung. Version 0.1.0 ist das Grundgerüst: Sie lässt sich installieren und enthält einen Test-Befehl. Die Wiki-Funktionen folgen Schritt für Schritt.

## Funktionen

| Funktion | Beschreibung | Stand |
|---|---|---|
| **Grundgerüst** | Plugin laden, Test-Befehl in der Befehlspalette | ✅ vorhanden |
| **Einstellungen** | Wiki-Ordner, Themenbereiche, Vorlagen und Farbakzente festlegen | 🔜 geplant |
| **Infobox** | Ein Codeblock `infobox` wird zur rechtsbündigen Infobox mit Titel, Bild und Tabelle, passend zu hellem und dunklem Design | 🔜 geplant |
| **Artikel-Assistent** | Neuer Artikel mit Titel, Thema und Typ (Person, Ort, Konzept, Allgemein), inklusive Frontmatter und Infobox-Vorlage | 🔜 geplant |
| **Themen-Portal und A–Z-Index** | Ein Codeblock `wiki-index` listet alle Artikel nach Thema oder Alphabet auf | 🔜 geplant |

## Steckbrief

| | |
|---|---|
| Plugin-ID | `padia` |
| Plugin-Ordner | `<Vault>/.obsidian/plugins/padia/` |
| Dateien | `main.js`, `manifest.json` |
| Mindestversion | Obsidian 1.8.7 |
| Getestet mit | Obsidian 1.16.2 und 1.8.10 (Desktop, Linux) |
| Abhängigkeiten | keine |

## Installation

1. Den Ordner [`install/padia`](install/padia) aus diesem Repository in den Vault nach `.obsidian/plugins/` kopieren.
2. Obsidian neu starten.
3. Unter **Einstellungen → Externe Erweiterungen** das Plugin **Padia** einschalten.

Die ausführliche Anleitung mit Update, Deinstallation und Hilfe bei Problemen steht in **[INSTALLATION.md](INSTALLATION.md)**.

## Plugin aktivieren und testen

| | | |
|---|---|---|
| **1. Einstellungen öffnen**<br>[<img src="bilder/aktivieren/1-einstellungen_de.png" width="260" alt="Zahnrad unten links">](bilder/aktivieren/1-einstellungen_de.png) | **2. Externe Erweiterungen zulassen**<br>[<img src="bilder/aktivieren/2-community_de.png" width="260" alt="Eingeschränkten Modus verlassen">](bilder/aktivieren/2-community_de.png) | **3. Padia einschalten**<br>[<img src="bilder/aktivieren/3-einschalten_de.png" width="260" alt="Schalter neben Padia">](bilder/aktivieren/3-einschalten_de.png) |
| **4. Test-Befehl ausführen**<br>[<img src="bilder/aktivieren/4-befehl_de.png" width="260" alt="Befehlspalette mit Padia: Test ausführen">](bilder/aktivieren/4-befehl_de.png) | **5. Meldung erscheint**<br>[<img src="bilder/aktivieren/5-meldung_de.png" width="260" alt="Meldung: Padia 0.1.0 läuft.">](bilder/aktivieren/5-meldung_de.png) | |

## Selbst bauen

Benötigt wird [Node.js](https://nodejs.org) (getestet mit Version 22).

```bash
npm ci          # Abhängigkeiten installieren
npm run build   # Typprüfung und main.js erzeugen
npm run dev     # bei jeder Änderung neu bauen
npm run lint    # gegen die Obsidian-Richtlinien prüfen
```

Der Quellcode liegt in [`src/`](src). Nach einem Build `main.js` und `manifest.json` nach `install/padia/` kopieren, damit die fertige Version aktuell bleibt.

## Datenschutz

Padia 0.1.0 baut keine Netzwerkverbindungen auf, speichert keine Daten und verändert keine Notizen.

---

<sub>Die Bilder sind echte Aufnahmen aus Obsidian 1.16.2 mit einem Demo-Vault; die roten Markierungen wurden ergänzt. Padia ist ein unabhängiges Projekt und steht in keiner Verbindung zu Obsidian oder Wikipedia. Lizenz: [MIT](LICENSE).</sub>
