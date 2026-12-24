import { Notice, Plugin } from 'obsidian';

export default class PadiaPlugin extends Plugin {
	onload(): void {
		// Obsidian stellt dem Befehl in der Befehlspalette den Plugin-Namen voran.
		// Befehle aus addCommand() entfernt Obsidian beim Deaktivieren selbst.
		this.addCommand({
			id: 'test',
			name: 'Test ausführen',
			callback: () => {
				new Notice(`${this.manifest.name} ${this.manifest.version} läuft.`);
			},
		});
	}
}
