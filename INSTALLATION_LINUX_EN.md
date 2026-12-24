# Install Padia on Linux

[Deutsch](INSTALLATION_LINUX.md) · **English** · [macOS](INSTALLATION_MACOS_EN.md) · [← Home](README_EN.md)

You need Obsidian 1.13.0 or newer and a vault that you have opened in Obsidian at least once. Root access is not required.

## 1. Get the files

Download the project from GitHub with **Code → Download ZIP** and unpack it. The `install` folder contains everything you need.

## 2. Copy the plugin

### Option A: with the script

Open a terminal in the unpacked folder, run the script and choose your vault by its number:

```bash
bash install/padia-installieren.sh
```

[![Installation in a Linux terminal](bilder/aktivieren/linux-installer_en.png)](bilder/aktivieren/linux-installer_en.png)

The script only copies the plugin files. Your notes and settings stay unchanged. It finds the vaults of Obsidian installed as AppImage, deb package, Flatpak or Snap. You can also pass the vault directly:

```bash
bash install/padia-installieren.sh "$HOME/Documents/My Wiki"
```

### Option B: by hand

```bash
VAULT="$HOME/Documents/My Wiki"
mkdir -p "$VAULT/.obsidian/plugins"
cp -r install/padia "$VAULT/.obsidian/plugins/"
```

In most file managers, `Ctrl` + `H` shows the `.obsidian` folder. Afterwards, `main.js`, `manifest.json` and `styles.css` are directly inside `<vault>/.obsidian/plugins/padia/`.

## 3. Enable the plugin

1. Restart Obsidian and open **Settings** with the gear icon at the bottom left or with `Ctrl` + `,`.
2. Select **Community plugins**. The first time, click **Exit Restricted mode**.
3. Turn on **Padia**.

[![Turn on Padia](bilder/aktivieren/3-einschalten_en.png)](bilder/aktivieren/3-einschalten_en.png)

All steps with pictures are in the [general guide](INSTALLATION_EN.md#4-enable-the-plugin).

## 4. Create your first article

Press `Ctrl` + `P`, type "Padia" and choose **Padia: Create new wiki article**.

## 5. Troubleshooting

| Problem | Solution |
|---|---|
| Your vault is not in the list | Choose `0` and enter the path, or pass it as shown above. |
| "Not a vault, the .obsidian folder is missing" | Open the vault in Obsidian once and check the path. |
| Flatpak: Obsidian cannot see the vault | Give Obsidian access to the folder, for example with Flatseal. |
| Padia fails to load | See [Troubleshooting](INSTALLATION_EN.md#8-troubleshooting). |

Updating and uninstalling: see the [general guide](INSTALLATION_EN.md#6-updating). To update, simply run the script of the new version again.
