# Padia

[Deutsch](README.md) · **English**

**An Obsidian plugin for your own encyclopedia.**
Padia aims to turn an Obsidian vault into a multi-topic, Wikipedia-style reference with infoboxes, article templates and topic overviews. Everything stays plain Markdown.

`Obsidian plugin` `ID: padia` `Version 0.1.0` `in development`

[![Padia running in Obsidian](bilder/aktivieren/5-meldung_en.png)](bilder/aktivieren/5-meldung_en.png)

**[Installation](INSTALLATION_EN.md)** · [Features](#features) · [Build it yourself](#build-it-yourself)

> [!IMPORTANT]
> Padia is in development. Version 0.1.0 is the foundation: it can be installed and contains a test command. The wiki features will follow step by step.

## Features

| Feature | Description | Status |
|---|---|---|
| **Foundation** | Loads the plugin, adds a test command to the command palette | ✅ available |
| **Settings** | Choose the wiki folder, topics, templates and accent colours | 🔜 planned |
| **Infobox** | An `infobox` code block becomes a right-aligned infobox with title, image and table, for light and dark themes | 🔜 planned |
| **Article assistant** | New article with title, topic and type (person, place, concept, general), including frontmatter and an infobox template | 🔜 planned |
| **Topic portal and A–Z index** | A `wiki-index` code block lists all articles by topic or alphabet | 🔜 planned |

## At a glance

| | |
|---|---|
| Plugin ID | `padia` |
| Plugin folder | `<vault>/.obsidian/plugins/padia/` |
| Files | `main.js`, `manifest.json` |
| Minimum version | Obsidian 1.8.7 |
| Tested with | Obsidian 1.16.2 and 1.8.10 (desktop, Linux) |
| Dependencies | none |
| Interface language | currently German only |

## Installation

1. Copy the folder [`install/padia`](install/padia) from this repository into `.obsidian/plugins/` in your vault.
2. Restart Obsidian.
3. Turn on **Padia** under **Settings → Community plugins**.

The full guide, including updating, uninstalling and troubleshooting, is in **[INSTALLATION_EN.md](INSTALLATION_EN.md)**.

## Enable and test the plugin

| | | |
|---|---|---|
| **1. Open settings**<br>[<img src="bilder/aktivieren/1-einstellungen_en.png" width="260" alt="Gear icon at the bottom left">](bilder/aktivieren/1-einstellungen_en.png) | **2. Allow community plugins**<br>[<img src="bilder/aktivieren/2-community_en.png" width="260" alt="Exit Restricted mode">](bilder/aktivieren/2-community_en.png) | **3. Turn on Padia**<br>[<img src="bilder/aktivieren/3-einschalten_en.png" width="260" alt="Toggle next to Padia">](bilder/aktivieren/3-einschalten_en.png) |
| **4. Run the test command**<br>[<img src="bilder/aktivieren/4-befehl_en.png" width="260" alt="Command palette with Padia: Test ausführen">](bilder/aktivieren/4-befehl_en.png) | **5. The message appears**<br>[<img src="bilder/aktivieren/5-meldung_en.png" width="260" alt="Message: Padia 0.1.0 läuft.">](bilder/aktivieren/5-meldung_en.png) | |

"Test ausführen" means "run test", and "Padia 0.1.0 läuft." means "Padia 0.1.0 is running."

## Build it yourself

You need [Node.js](https://nodejs.org) (tested with version 22).

```bash
npm ci          # install dependencies
npm run build   # type-check and create main.js
npm run dev     # rebuild on every change
npm run lint    # check against the Obsidian guidelines
```

The source code is in [`src/`](src). After a build, copy `main.js` and `manifest.json` to `install/padia/` to keep the ready-made version up to date.

## Privacy

Padia 0.1.0 makes no network connections, stores no data and does not change any notes.

---

<sub>The images are real screenshots of Obsidian 1.16.2 with a demo vault; the red markers were added. Padia is an independent project and is not affiliated with Obsidian or Wikipedia. License: [MIT](LICENSE).</sub>
