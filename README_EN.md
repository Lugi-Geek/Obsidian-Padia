# Padia

[Deutsch](README.md) · **English**

**An Obsidian plugin for your own encyclopedia.**
Padia turns an Obsidian vault into a multi-topic, Wikipedia-style reference with infoboxes, article templates and topic overviews. Everything stays plain Markdown.

`Obsidian plugin` `ID: padia` `Version 0.5.0` `Deutsch · English`

[![Padia: your own encyclopedia, right inside Obsidian](bilder/marketing/hero_en.png)](bilder/marketing/hero_en.png)

**Installation:** [macOS](INSTALLATION_MACOS_EN.md) · [Linux](INSTALLATION_LINUX_EN.md) · [Windows](INSTALLATION_EN.md)

[Features](#features) · [Usage](#usage) · [Build it yourself](#build-it-yourself)

## Features

| Feature | Description |
|---|---|
| **Infobox** | An `infobox` code block becomes a right-aligned infobox with title, image and table, in Reading view and Live Preview, for light and dark themes |
| **Article assistant** | New article with title, topic and type (person, place, concept, general), including frontmatter, an infobox template and a link to the topic portal |
| **Topic portal and A–Z index** | A `wiki-index` code block lists all articles by topic or alphabet and keeps itself up to date |
| **Settings** | Choose the wiki folder, topics, templates and accent colors |

## Usage

### Create an article

Open the command palette with `Ctrl` + `P` (macOS: `Cmd` + `P`) and choose **Padia: Create new wiki article**. You can assign your own shortcut under **Settings → Hotkeys**.

| Assistant | New article |
|---|---|
| [<img src="bilder/plugin/assistent_en.png" width="400" alt="Assistant with title, topic and article type">](bilder/plugin/assistent_en.png) | [<img src="bilder/plugin/neuer-artikel_en.png" width="400" alt="Newly created article">](bilder/plugin/neuer-artikel_en.png) |

The first article of a topic also creates its overview page, for example "Portal Geography".

### Infobox

[![Article with infobox](bilder/plugin/infobox-hell_en.png)](bilder/plugin/infobox-hell_en.png)

````markdown
```infobox
title: Matterhorn
image: "[[matterhorn.jpg]]"
caption: Seen from [[Zermatt]]
Elevation: 4,478 m
Country:
  - Switzerland
  - Italy
## First ascent
Date: 14 July 1865
By: [[Edward Whymper]]
```
````

| Syntax | Result |
|---|---|
| `title`, `image`, `caption` | title, image and image caption |
| `accent: #aabbcc` | custom title bar color for this infobox only |
| `Any name: value` | a table row. Links and Markdown such as `**bold**` are supported. |
| `- value` | several values below each other |
| `## Heading` | a new section |
| `# Text` | a comment, not shown |

The image can be a file in your vault (`photo.jpg` or `[[photo.jpg]]`) or a web address. Rows without a value are hidden. Obsidian does not count links in code blocks as backlinks, so add important links to the text as well.

[![Infobox in the dark theme](bilder/plugin/infobox-dunkel_en.png)](bilder/plugin/infobox-dunkel_en.png)

### Topic portal and A–Z index

````markdown
```wiki-index
group: alphabet
```
````

| Option | Values | Default |
|---|---|---|
| `group` | `category` (by topic) or `alphabet` | `category` |
| `category` | only these topics, separated by commas | all |
| `type` | only these types: `person`, `place`, `concept`, `general` | all |
| `folder` | a folder other than the wiki folder | wiki folder |

| By alphabet | By topic |
|---|---|
| [<img src="bilder/plugin/index-az_en.png" width="400" alt="A–Z index">](bilder/plugin/index-az_en.png) | [<img src="bilder/plugin/index-themen_en.png" width="400" alt="Articles by topic">](bilder/plugin/index-themen_en.png) |

Padia reads the topic and type from the `category` and `type` properties at the top of a note. This also lets you include existing notes, as long as they are in the wiki folder.

### Settings

| General, infobox and topics | Article templates |
|---|---|
| [<img src="bilder/plugin/einstellungen_en.png" width="400" alt="Settings">](bilder/plugin/einstellungen_en.png) | [<img src="bilder/plugin/vorlagen_en.png" width="400" alt="Article templates">](bilder/plugin/vorlagen_en.png) |

Renaming a topic does not change existing articles. Update their `category` property yourself.

## At a glance

| | |
|---|---|
| Plugin ID | `padia` |
| Plugin folder | `<vault>/.obsidian/plugins/padia/` |
| Files | `main.js`, `manifest.json`, `styles.css` |
| Minimum version | Obsidian 1.13.0 |
| Tested with | Obsidian 1.16.2 and 1.13.4 (desktop, Linux) |
| Dependencies | none |
| Languages | German and English, following the language of Obsidian |

## Installation

**macOS and Linux:** The script finds your vaults and copies the plugin. Run it in a terminal from the project folder:

```bash
bash install/padia-installieren.sh
```

Step by step: **[Guide for macOS](INSTALLATION_MACOS_EN.md)** · **[Guide for Linux](INSTALLATION_LINUX_EN.md)**

**By hand, on all systems:**

1. Copy the folder [`install/padia`](install/padia) from this repository into `.obsidian/plugins/` in your vault.
2. Restart Obsidian.
3. Turn on **Padia** under **Settings → Community plugins**.

The full guide, including updating, uninstalling and troubleshooting, is in **[INSTALLATION_EN.md](INSTALLATION_EN.md)**.

## Enable the plugin

| | | |
|---|---|---|
| **1. Open settings**<br>[<img src="bilder/aktivieren/1-einstellungen_en.png" width="260" alt="Gear icon at the bottom left">](bilder/aktivieren/1-einstellungen_en.png) | **2. Allow community plugins**<br>[<img src="bilder/aktivieren/2-community_en.png" width="260" alt="Exit Restricted mode">](bilder/aktivieren/2-community_en.png) | **3. Turn on Padia**<br>[<img src="bilder/aktivieren/3-einschalten_en.png" width="260" alt="Toggle next to Padia">](bilder/aktivieren/3-einschalten_en.png) |
| **4. Run the command**<br>[<img src="bilder/aktivieren/4-befehl_en.png" width="260" alt="Command palette with Padia">](bilder/aktivieren/4-befehl_en.png) | **5. Create your first article**<br>[<img src="bilder/aktivieren/5-assistent_en.png" width="260" alt="Assistant for new articles">](bilder/aktivieren/5-assistent_en.png) | |

## Build it yourself

You need [Node.js](https://nodejs.org) (tested with version 22).

```bash
npm ci          # install dependencies
npm run build   # type-check and create main.js
npm run dev     # rebuild on every change
npm run lint    # check against the Obsidian guidelines
```

The source code is in [`src/`](src). After a build, copy `main.js`, `manifest.json` and `styles.css` to `install/padia/` to keep the ready-made version up to date.

## Privacy

Padia works locally and needs no account. It creates new articles and portals but never changes or deletes existing notes. Settings are stored in `.obsidian/plugins/padia/data.json`. A network connection is made only if you use an image from the internet in an infobox: Obsidian then loads it from that address.

---

<sub>The images show real screenshots of Obsidian 1.16.2 on Linux with a demo vault; the Matterhorn picture is an illustration, and the red markers were added. Padia is an independent project and is not affiliated with Obsidian or Wikipedia. License: [MIT](LICENSE).</sub>
