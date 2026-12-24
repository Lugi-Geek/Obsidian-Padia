# Install Padia on a Mac

[Deutsch](INSTALLATION_MACOS.md) · **English** · [Linux](INSTALLATION_LINUX_EN.md) · [← Home](README_EN.md)

You need Obsidian 1.13.0 or newer and a vault that you have opened in Obsidian at least once. Administrator rights are not required.

## 1. Get the files

Download the project from GitHub with **Code → Download ZIP** and double-click the file to unpack it. The `install` folder contains everything you need.

## 2. Copy the plugin

### Option A: with the script

1. Open **Terminal** (`Cmd` + `Space`, then type "Terminal").
2. Type `bash` and a space, drag the file `install/padia-installieren.sh` from Finder into the window and press `Enter`.
3. Choose your vault by its number.

The script only copies the plugin files. Your notes and settings stay unchanged. If macOS asks whether Terminal may access a folder or iCloud Drive, allow it.

### Option B: in Finder

1. Open your vault in Finder. Vaults in iCloud are in iCloud Drive, in the **Obsidian** folder.
2. Press `Cmd` + `Shift` + `.` to show the `.obsidian` folder.
3. Open `.obsidian/plugins`. If there is no `plugins` folder, create it.
4. Copy the folder `install/padia` into it.

Afterwards, `main.js`, `manifest.json` and `styles.css` are directly inside `<vault>/.obsidian/plugins/padia/`.

## 3. Enable the plugin

1. Restart Obsidian and open **Settings** with the gear icon at the bottom left or with `Cmd` + `,`.
2. Select **Community plugins**. The first time, click **Exit Restricted mode**.
3. Turn on **Padia**.

[![Turn on Padia](bilder/aktivieren/3-einschalten_en.png)](bilder/aktivieren/3-einschalten_en.png)

The screenshot was taken in Obsidian on Linux. The window frame looks different on a Mac, the content is the same. All steps with pictures are in the [general guide](INSTALLATION_EN.md#4-enable-the-plugin).

## 4. Create your first article

Press `Cmd` + `P`, type "Padia" and choose **Padia: Create new wiki article**.

## 5. Troubleshooting

| Problem | Solution |
|---|---|
| "Operation not permitted" in Terminal | Allow Terminal access under **System Settings → Privacy & Security → Files and Folders**, or use option B. |
| "Not a vault, the .obsidian folder is missing" | Open the vault in Obsidian once and check the folder you chose. |
| Your vault is not in the list | Choose `0` and drag the vault folder into Terminal. |
| Padia fails to load | See [Troubleshooting](INSTALLATION_EN.md#8-troubleshooting). |

Updating and uninstalling: see the [general guide](INSTALLATION_EN.md#6-updating). To update, simply run the script of the new version again.
