import { Events, Plugin } from 'obsidian';
import { t } from './i18n';
import { IndexRenderer } from './index-processor';
import { InfoboxRenderer } from './infobox';
import { ArticleModal } from './modal';
import { PadiaSettings, PadiaSettingTab, readSettings } from './settings';

export default class PadiaPlugin extends Plugin {
	settings!: PadiaSettings;
	/** Fires `settings-changed`, so that open infoboxes and indexes are redrawn. */
	readonly events = new Events();

	async onload(): Promise<void> {
		this.settings = readSettings(await this.loadData());
		this.addSettingTab(new PadiaSettingTab(this.app, this));

		this.registerMarkdownCodeBlockProcessor('infobox', (source, el, ctx) => {
			ctx.addChild(new InfoboxRenderer(el, source, ctx.sourcePath, this));
		});
		this.registerMarkdownCodeBlockProcessor('wiki-index', (source, el, ctx) => {
			ctx.addChild(new IndexRenderer(el, source, ctx.sourcePath, this));
		});

		this.addCommand({
			id: 'create-article',
			name: t('createArticle'),
			callback: () => new ArticleModal(this.app, this.settings).open(),
		});
	}

	async onExternalSettingsChange(): Promise<void> {
		this.settings = readSettings(await this.loadData());
		this.events.trigger('settings-changed');
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
		this.events.trigger('settings-changed');
	}
}
