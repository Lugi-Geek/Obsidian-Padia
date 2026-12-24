# Padia: Installation

[Deutsch](INSTALLATION.md) · **English** · [← Home](README_EN.md)

Padia is installed per vault. You do not need Node.js or a terminal.

Separate guides with an install script: **[macOS](INSTALLATION_MACOS_EN.md)** · **[Linux](INSTALLATION_LINUX_EN.md)**. The steps below apply to all systems, including Windows.

## 1. Requirements

- Obsidian 1.13.0 or newer.
- A vault that has been opened in Obsidian at least once. Only then does it contain the `.obsidian` folder.

## 2. Open the plugin folder in your vault

The `.obsidian` folder is normally hidden.

| System | Show hidden folders |
|---|---|
| macOS | Press `Cmd` + `Shift` + `.` in Finder |
| Windows | Explorer → **View** → **Show** → **Hidden items** |
| Linux | Usually `Ctrl` + `H` in the file manager |

If `.obsidian` has no `plugins` folder yet, create it.

## 3. Copy the files

Copy the folder [`install/padia`](install/padia) into `.obsidian/plugins/`. The result looks like this:

```
<vault>/
└── .obsidian/
    └── plugins/
        └── padia/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

All three files must be directly inside `padia/`, not in another subfolder. Then restart Obsidian.

## 4. Enable the plugin

**Step 1: Open settings.** Click the gear icon at the bottom left.

[![Gear icon at the bottom left](bilder/aktivieren/1-einstellungen_en.png)](bilder/aktivieren/1-einstellungen_en.png)

**Step 2: Allow community plugins.** Select **Community plugins** on the left and click **Exit Restricted mode**. Skip this step if you already use other community plugins.

[![Exit Restricted mode](bilder/aktivieren/2-community_en.png)](bilder/aktivieren/2-community_en.png)

**Step 3: Turn on Padia.** Under **Installed plugins**, turn on the toggle next to **Padia**. If Padia is not listed, click the icon with the circular arrows.

[![Toggle next to Padia](bilder/aktivieren/3-einschalten_en.png)](bilder/aktivieren/3-einschalten_en.png)

## 5. Create your first article

Open the command palette with `Ctrl` + `P` (macOS: `Cmd` + `P`), type "Padia" and choose **Padia: Create new wiki article**.

[![Command palette](bilder/aktivieren/4-befehl_en.png)](bilder/aktivieren/4-befehl_en.png)

Enter a title, choose a topic and an article type and click **Create**.

[![Assistant](bilder/aktivieren/5-assistent_en.png)](bilder/aktivieren/5-assistent_en.png)

The [README](README_EN.md#usage) explains how to use infoboxes and overviews.

## 6. Updating

Replace `main.js`, `manifest.json` and `styles.css` with the new files and restart Obsidian. The file `data.json` holds your settings and stays in place.

**Moving from the test folder `obsidian-padia`:** The plugin used to be called "Obsidian-padia". Turn off the old version, delete the folder `.obsidian/plugins/obsidian-padia` and install Padia as described above.

## 7. Uninstalling

Turn off Padia under **Community plugins** and delete the folder `.obsidian/plugins/padia`. Your notes stay unchanged.

## 8. Troubleshooting

| Problem | Solution |
|---|---|
| "Failed to load plugin" when turning it on | Usually `main.js` is missing. Check that the file is directly inside `.obsidian/plugins/padia/`. |
| Padia does not appear in the list | Check that `manifest.json` is directly inside `padia/` and restart Obsidian. |
| The command is missing from the command palette | Check that Padia is turned on. |
| The infobox has no border or colors | `styles.css` is missing from `padia/`. |
| Padia cannot be enabled because Obsidian is too old | Update Obsidian to version 1.13.0 or newer. |
