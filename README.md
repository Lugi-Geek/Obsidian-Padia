# Padia

**Deutsch** · [English](README_EN.md)

**Obsidian-Plugin für ein eigenes Nachschlagewerk.**
Padia verwandelt einen Obsidian-Vault in ein mehrthematisches Lexikon im Stil von Wikipedia: mit Infoboxen, Artikelvorlagen und Themen-Übersichten. Alles bleibt reines Markdown.

`Obsidian-Plugin` `ID: padia` `Version 0.5.0` `Deutsch · English`

[![Padia: Ihr eigenes Lexikon, direkt in Obsidian](bilder/marketing/hero_de.png)](bilder/marketing/hero_de.png)

**Installation:** [macOS](INSTALLATION_MACOS.md) · [Linux](INSTALLATION_LINUX.md) · [Windows](INSTALLATION.md)

[Funktionen](#funktionen) · [Verwendung](#verwendung) · [Selbst bauen](#selbst-bauen)

## Funktionen

| Funktion | Beschreibung |
|---|---|
| **Infobox** | Ein Codeblock `infobox` wird zur rechtsbündigen Infobox mit Titel, Bild und Tabelle, in der Leseansicht und in der Live-Vorschau, passend zu hellem und dunklem Design |
| **Artikel-Assistent** | Neuer Artikel mit Titel, Thema und Typ (Person, Ort, Konzept, Allgemein), inklusive Frontmatter, Infobox-Vorlage und Link zum Themenportal |
| **Themen-Portal und A–Z-Index** | Ein Codeblock `wiki-index` listet alle Artikel nach Thema oder Alphabet auf und aktualisiert sich selbst |
| **Einstellungen** | Wiki-Ordner, Themenbereiche, Vorlagen und Farbakzente festlegen |

## Verwendung

### Artikel erstellen

Öffnen Sie die Befehlspalette mit `Strg` + `P` (macOS: `Cmd` + `P`) und wählen Sie **Padia: Neuen Wiki-Artikel erstellen**. Ein eigenes Tastenkürzel vergeben Sie unter **Einstellungen → Tastenkürzel**.

| Assistent | Neuer Artikel |
|---|---|
| [<img src="bilder/plugin/assistent_de.png" width="400" alt="Assistent mit Titel, Thema und Artikel-Typ">](bilder/plugin/assistent_de.png) | [<img src="bilder/plugin/neuer-artikel_de.png" width="400" alt="Neu erstellter Artikel">](bilder/plugin/neuer-artikel_de.png) |

Mit dem ersten Artikel eines Themas entsteht auch dessen Übersichtsseite, zum Beispiel „Portal Geografie“.

### Infobox

[![Artikel mit Infobox](bilder/plugin/infobox-hell_de.png)](bilder/plugin/infobox-hell_de.png)

````markdown
```infobox
title: Matterhorn
image: "[[matterhorn.jpg]]"
caption: Ansicht von [[Zermatt]]
Höhe: 4478 m ü. M.
Land:
  - Schweiz
  - Italien
## Erstbesteigung
Datum: 14. Juli 1865
Durch: [[Edward Whymper]]
```
````

| Schreibweise | Wirkung |
|---|---|
| `title`, `image`, `caption` | Titel, Bild und Bildunterschrift |
| `accent: #aabbcc` | eigene Farbe der Titelzeile, nur für diese Infobox |
| `Beliebiger Name: Wert` | eine Tabellenzeile. Links und Markdown wie `**fett**` sind möglich. |
| `- Wert` | mehrere Werte untereinander |
| `## Überschrift` | ein neuer Abschnitt |
| `# Text` | ein Kommentar, wird nicht angezeigt |

Als Bild gelten eine Datei im Vault (`foto.jpg` oder `[[foto.jpg]]`) oder eine Webadresse. Zeilen ohne Wert werden ausgeblendet. Obsidian zählt Links in Codeblöcken nicht als Rückverweise; setzen Sie wichtige Links deshalb auch im Text.

[![Infobox im dunklen Design](bilder/plugin/infobox-dunkel_de.png)](bilder/plugin/infobox-dunkel_de.png)

### Themen-Portal und A–Z-Index

````markdown
```wiki-index
group: alphabet
```
````

| Option | Werte | Standard |
|---|---|---|
| `group` | `category` (nach Thema) oder `alphabet` | `category` |
| `category` | nur diese Themen, durch Kommas getrennt | alle |
| `type` | nur diese Typen: `person`, `place`, `concept`, `general` | alle |
| `folder` | ein anderer Ordner als der Wiki-Ordner | Wiki-Ordner |

| Nach Alphabet | Nach Thema |
|---|---|
| [<img src="bilder/plugin/index-az_de.png" width="400" alt="A–Z-Index">](bilder/plugin/index-az_de.png) | [<img src="bilder/plugin/index-themen_de.png" width="400" alt="Artikel nach Themen">](bilder/plugin/index-themen_de.png) |

Thema und Typ liest Padia aus den Eigenschaften `category` und `type` am Anfang einer Notiz. So lassen sich auch bestehende Notizen aufnehmen, wenn sie im Wiki-Ordner liegen.

### Einstellungen

| Allgemein, Infobox und Themen | Artikelvorlagen |
|---|---|
| [<img src="bilder/plugin/einstellungen_de.png" width="400" alt="Einstellungen">](bilder/plugin/einstellungen_de.png) | [<img src="bilder/plugin/vorlagen_de.png" width="400" alt="Artikelvorlagen">](bilder/plugin/vorlagen_de.png) |

Wird ein Thema umbenannt, bleiben vorhandene Artikel unverändert. Passen Sie dort die Eigenschaft `category` selbst an.

## Steckbrief

| | |
|---|---|
| Plugin-ID | `padia` |
| Plugin-Ordner | `<Vault>/.obsidian/plugins/padia/` |
| Dateien | `main.js`, `manifest.json`, `styles.css` |
| Mindestversion | Obsidian 1.13.0 |
| Getestet mit | Obsidian 1.16.2 und 1.13.4 (Desktop, Linux) |
| Abhängigkeiten | keine |
| Sprachen | Deutsch und Englisch, je nach Sprache von Obsidian |

## Installation

**macOS und Linux:** Das Skript findet Ihre Vaults und kopiert das Plugin. Führen Sie es im Terminal aus dem Projektordner aus:

```bash
bash install/padia-installieren.sh
```

Schritt für Schritt: **[Anleitung für macOS](INSTALLATION_MACOS.md)** · **[Anleitung für Linux](INSTALLATION_LINUX.md)**

**Von Hand, auf allen Systemen:**

1. Den Ordner [`install/padia`](install/padia) aus diesem Repository in den Vault nach `.obsidian/plugins/` kopieren.
2. Obsidian neu starten.
3. Unter **Einstellungen → Externe Erweiterungen** das Plugin **Padia** einschalten.

Die ausführliche Anleitung mit Update, Deinstallation und Hilfe bei Problemen steht in **[INSTALLATION.md](INSTALLATION.md)**.

## Plugin aktivieren

| | | |
|---|---|---|
| **1. Einstellungen öffnen**<br>[<img src="bilder/aktivieren/1-einstellungen_de.png" width="260" alt="Zahnrad unten links">](bilder/aktivieren/1-einstellungen_de.png) | **2. Externe Erweiterungen zulassen**<br>[<img src="bilder/aktivieren/2-community_de.png" width="260" alt="Eingeschränkten Modus verlassen">](bilder/aktivieren/2-community_de.png) | **3. Padia einschalten**<br>[<img src="bilder/aktivieren/3-einschalten_de.png" width="260" alt="Schalter neben Padia">](bilder/aktivieren/3-einschalten_de.png) |
| **4. Befehl aufrufen**<br>[<img src="bilder/aktivieren/4-befehl_de.png" width="260" alt="Befehlspalette mit Padia">](bilder/aktivieren/4-befehl_de.png) | **5. Ersten Artikel anlegen**<br>[<img src="bilder/aktivieren/5-assistent_de.png" width="260" alt="Assistent für neue Artikel">](bilder/aktivieren/5-assistent_de.png) | |

## Selbst bauen

Benötigt wird [Node.js](https://nodejs.org) (getestet mit Version 22).

```bash
npm ci          # Abhängigkeiten installieren
npm run build   # Typprüfung und main.js erzeugen
npm run dev     # bei jeder Änderung neu bauen
npm run lint    # gegen die Obsidian-Richtlinien prüfen
```

Der Quellcode liegt in [`src/`](src). Nach einem Build `main.js`, `manifest.json` und `styles.css` nach `install/padia/` kopieren, damit die fertige Version aktuell bleibt.

## Datenschutz

Padia arbeitet lokal und braucht kein Konto. Das Plugin legt neue Artikel und Portale an, verändert oder löscht aber keine bestehenden Notizen. Die Einstellungen liegen in `.obsidian/plugins/padia/data.json`. Eine Netzwerkverbindung entsteht nur, wenn Sie in einer Infobox ein Bild aus dem Internet angeben: Obsidian lädt es dann von dieser Adresse.

---

<sub>Die Bilder zeigen echte Aufnahmen aus Obsidian 1.16.2 unter Linux mit einem Demo-Vault; das Bild des Matterhorns ist eine Illustration, die roten Markierungen wurden ergänzt. Padia ist ein unabhängiges Projekt und steht in keiner Verbindung zu Obsidian oder Wikipedia. Lizenz: [MIT](LICENSE).</sub>
