# Padia unter Linux installieren

**Deutsch** · [English](INSTALLATION_LINUX_EN.md) · [macOS](INSTALLATION_MACOS.md) · [← Startseite](README.md)

Sie brauchen Obsidian 1.13.0 oder neuer und einen Vault, den Sie mindestens einmal in Obsidian geöffnet haben. Root-Rechte sind nicht nötig.

## 1. Dateien vorbereiten

Laden Sie das Projekt auf GitHub über **Code → Download ZIP** herunter und entpacken Sie es. Der Ordner `install` enthält alles für die Installation.

## 2. Plugin kopieren

### Weg A: mit dem Skript

Öffnen Sie im entpackten Ordner ein Terminal, führen Sie das Skript aus und wählen Sie Ihren Vault mit seiner Nummer:

```bash
bash install/padia-installieren.sh
```

[![Installation im Linux-Terminal](bilder/aktivieren/linux-installer_de.png)](bilder/aktivieren/linux-installer_de.png)

Das Skript kopiert nur die Plugin-Dateien. Ihre Notizen und Einstellungen bleiben unverändert. Es findet die Vaults von Obsidian als AppImage, deb-Paket, Flatpak und Snap. Sie können den Vault auch direkt angeben:

```bash
bash install/padia-installieren.sh "$HOME/Dokumente/Mein Wiki"
```

### Weg B: von Hand

```bash
VAULT="$HOME/Dokumente/Mein Wiki"
mkdir -p "$VAULT/.obsidian/plugins"
cp -r install/padia "$VAULT/.obsidian/plugins/"
```

Im Dateimanager blenden Sie den Ordner `.obsidian` meist mit `Strg` + `H` ein. Danach liegen `main.js`, `manifest.json` und `styles.css` direkt in `<Vault>/.obsidian/plugins/padia/`.

## 3. Plugin aktivieren

1. Starten Sie Obsidian neu und öffnen Sie die **Einstellungen** über das Zahnrad unten links oder mit `Strg` + `,`.
2. Wählen Sie **Externe Erweiterungen**. Beim ersten Mal klicken Sie auf **Eingeschränkten Modus verlassen**.
3. Schalten Sie **Padia** ein.

[![Padia einschalten](bilder/aktivieren/3-einschalten_de.png)](bilder/aktivieren/3-einschalten_de.png)

Alle Schritte mit Bildern stehen in der [allgemeinen Anleitung](INSTALLATION.md#4-plugin-aktivieren).

## 4. Ersten Artikel anlegen

Drücken Sie `Strg` + `P`, geben Sie „Padia“ ein und wählen Sie **Padia: Neuen Wiki-Artikel erstellen**.

## 5. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| Der Vault fehlt in der Liste | Wählen Sie `0` und geben Sie den Pfad ein, oder übergeben Sie ihn wie oben gezeigt. |
| „Kein Vault, der Ordner .obsidian fehlt“ | Öffnen Sie den Vault zuerst einmal in Obsidian und prüfen Sie den Pfad. |
| Flatpak: Obsidian sieht den Vault nicht | Geben Sie Obsidian Zugriff auf den Ordner, zum Beispiel mit Flatseal. |
| Padia lässt sich nicht laden | Siehe [Hilfe bei Problemen](INSTALLATION.md#8-hilfe-bei-problemen). |

Update und Deinstallation: siehe [allgemeine Anleitung](INSTALLATION.md#6-update). Für ein Update führen Sie das Skript der neuen Version einfach erneut aus.
