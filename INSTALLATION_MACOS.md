# Padia auf dem Mac installieren

**Deutsch** · [English](INSTALLATION_MACOS_EN.md) · [Linux](INSTALLATION_LINUX.md) · [← Startseite](README.md)

Sie brauchen Obsidian 1.13.0 oder neuer und einen Vault, den Sie mindestens einmal in Obsidian geöffnet haben. Administratorrechte sind nicht nötig.

## 1. Dateien vorbereiten

Laden Sie das Projekt auf GitHub über **Code → Download ZIP** herunter und entpacken Sie es mit einem Doppelklick. Der Ordner `install` enthält alles für die Installation.

## 2. Plugin kopieren

### Weg A: mit dem Skript

1. Öffnen Sie das **Terminal** (`Cmd` + `Leertaste`, dann „Terminal“ eingeben).
2. Tippen Sie `bash` und ein Leerzeichen, ziehen Sie die Datei `install/padia-installieren.sh` aus dem Finder in das Fenster und drücken Sie `Enter`.
3. Wählen Sie Ihren Vault mit seiner Nummer.

Das Skript kopiert nur die Plugin-Dateien. Ihre Notizen und Einstellungen bleiben unverändert. Fragt macOS, ob das Terminal auf einen Ordner oder auf iCloud Drive zugreifen darf, erlauben Sie es.

### Weg B: im Finder

1. Öffnen Sie Ihren Vault im Finder. Vaults in iCloud liegen in iCloud Drive im Ordner **Obsidian**.
2. Drücken Sie `Cmd` + `Shift` + `.`, um den Ordner `.obsidian` einzublenden.
3. Öffnen Sie `.obsidian/plugins`. Fehlt der Ordner `plugins`, legen Sie ihn an.
4. Kopieren Sie den Ordner `install/padia` hinein.

Danach liegen `main.js`, `manifest.json` und `styles.css` direkt in `<Vault>/.obsidian/plugins/padia/`.

## 3. Plugin aktivieren

1. Starten Sie Obsidian neu und öffnen Sie die **Einstellungen** über das Zahnrad unten links oder mit `Cmd` + `,`.
2. Wählen Sie **Externe Erweiterungen**. Beim ersten Mal klicken Sie auf **Eingeschränkten Modus verlassen**.
3. Schalten Sie **Padia** ein.

[![Padia einschalten](bilder/aktivieren/3-einschalten_de.png)](bilder/aktivieren/3-einschalten_de.png)

Die Aufnahme stammt aus Obsidian unter Linux. Auf dem Mac sieht der Fensterrahmen anders aus, der Inhalt ist derselbe. Alle Schritte mit Bildern stehen in der [allgemeinen Anleitung](INSTALLATION.md#4-plugin-aktivieren).

## 4. Ersten Artikel anlegen

Drücken Sie `Cmd` + `P`, geben Sie „Padia“ ein und wählen Sie **Padia: Neuen Wiki-Artikel erstellen**.

## 5. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| „Operation not permitted“ im Terminal | Erlauben Sie dem Terminal den Zugriff unter **Systemeinstellungen → Datenschutz & Sicherheit → Dateien und Ordner** oder nehmen Sie Weg B. |
| „Kein Vault, der Ordner .obsidian fehlt“ | Öffnen Sie den Vault zuerst einmal in Obsidian und prüfen Sie den gewählten Ordner. |
| Der Vault fehlt in der Liste | Wählen Sie `0` und ziehen Sie den Vault-Ordner in das Terminal. |
| Padia lässt sich nicht laden | Siehe [Hilfe bei Problemen](INSTALLATION.md#8-hilfe-bei-problemen). |

Update und Deinstallation: siehe [allgemeine Anleitung](INSTALLATION.md#6-update). Für ein Update führen Sie das Skript der neuen Version einfach erneut aus.
