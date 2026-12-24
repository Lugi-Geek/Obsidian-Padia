# Padia: Installation

**Deutsch** · [English](INSTALLATION_EN.md) · [← Startseite](README.md)

Padia wird pro Vault installiert. Node.js oder das Terminal sind dafür nicht nötig.

Eigene Anleitungen mit Installationsskript: **[macOS](INSTALLATION_MACOS.md)** · **[Linux](INSTALLATION_LINUX.md)**. Die folgenden Schritte gelten für alle Systeme, auch für Windows.

## 1. Voraussetzungen

- Obsidian 1.13.0 oder neuer.
- Ein Vault, der mindestens einmal in Obsidian geöffnet wurde. Erst dann gibt es darin den Ordner `.obsidian`.

## 2. Plugin-Ordner im Vault öffnen

Der Ordner `.obsidian` ist normalerweise ausgeblendet.

| System | Ausgeblendete Ordner anzeigen |
|---|---|
| macOS | Im Finder `Cmd` + `Shift` + `.` drücken |
| Windows | Explorer → **Ansicht** → **Einblenden** → **Ausgeblendete Elemente** |
| Linux | Im Dateimanager meist `Strg` + `H` |

Gibt es in `.obsidian` noch keinen Ordner `plugins`, legen Sie ihn an.

## 3. Dateien kopieren

Kopieren Sie den Ordner [`install/padia`](install/padia) nach `.obsidian/plugins/`. Danach sieht es so aus:

```
<Vault>/
└── .obsidian/
    └── plugins/
        └── padia/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

Alle drei Dateien müssen direkt in `padia/` liegen, nicht in einem weiteren Unterordner. Starten Sie Obsidian danach neu.

## 4. Plugin aktivieren

**Schritt 1: Einstellungen öffnen.** Klicken Sie unten links auf das Zahnrad.

[![Zahnrad unten links](bilder/aktivieren/1-einstellungen_de.png)](bilder/aktivieren/1-einstellungen_de.png)

**Schritt 2: Externe Erweiterungen zulassen.** Wählen Sie links **Externe Erweiterungen** und klicken Sie auf **Eingeschränkten Modus verlassen**. Dieser Schritt entfällt, wenn Sie bereits andere Community-Plugins nutzen.

[![Eingeschränkten Modus verlassen](bilder/aktivieren/2-community_de.png)](bilder/aktivieren/2-community_de.png)

**Schritt 3: Padia einschalten.** Schalten Sie unter **Installierte Erweiterungen** den Schalter neben **Padia** ein. Fehlt Padia in der Liste, klicken Sie auf das Symbol mit den kreisförmigen Pfeilen.

[![Schalter neben Padia](bilder/aktivieren/3-einschalten_de.png)](bilder/aktivieren/3-einschalten_de.png)

## 5. Ersten Artikel anlegen

Öffnen Sie die Befehlspalette mit `Strg` + `P` (macOS: `Cmd` + `P`), geben Sie „Padia“ ein und wählen Sie **Padia: Neuen Wiki-Artikel erstellen**.

[![Befehlspalette](bilder/aktivieren/4-befehl_de.png)](bilder/aktivieren/4-befehl_de.png)

Geben Sie einen Titel ein, wählen Sie Thema und Artikel-Typ und klicken Sie auf **Erstellen**.

[![Assistent](bilder/aktivieren/5-assistent_de.png)](bilder/aktivieren/5-assistent_de.png)

Wie Sie Infoboxen und Übersichten verwenden, steht im [README](README.md#verwendung).

## 6. Update

Ersetzen Sie `main.js`, `manifest.json` und `styles.css` durch die neuen Dateien und starten Sie Obsidian neu. Die Datei `data.json` enthält Ihre Einstellungen und bleibt erhalten.

**Umstieg vom Testordner `obsidian-padia`:** Das Plugin hiess früher „Obsidian-padia“. Schalten Sie die alte Version aus, löschen Sie den Ordner `.obsidian/plugins/obsidian-padia` und installieren Sie Padia wie oben beschrieben.

## 7. Deinstallation

Schalten Sie Padia unter **Externe Erweiterungen** aus und löschen Sie den Ordner `.obsidian/plugins/padia`. Ihre Notizen bleiben unverändert.

## 8. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| „Failed to load plugin“ oder eine ähnliche Meldung beim Einschalten | Meist fehlt `main.js`. Prüfen Sie, ob die Datei direkt in `.obsidian/plugins/padia/` liegt. |
| Padia erscheint nicht in der Liste | Prüfen Sie, ob `manifest.json` direkt in `padia/` liegt, und starten Sie Obsidian neu. |
| Der Befehl fehlt in der Befehlspalette | Prüfen Sie, ob Padia eingeschaltet ist. |
| Die Infobox erscheint ohne Rahmen und Farben | `styles.css` fehlt in `padia/`. |
| Padia lässt sich nicht aktivieren, weil Obsidian zu alt ist | Aktualisieren Sie Obsidian auf Version 1.13.0 oder neuer. |
