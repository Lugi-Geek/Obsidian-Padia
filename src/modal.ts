import { App, ButtonComponent, Modal, Notice, Setting } from 'obsidian';
import { articlePath, createArticle, findFile, toFileName } from './articles';
import { t } from './i18n';
import { activeCategories, ARTICLE_TYPES, ArticleType, articleTypeLabels, PadiaSettings } from './settings';

export class ArticleModal extends Modal {
	private title = '';
	private category: string;
	private type: ArticleType = 'general';
	private statusEl!: HTMLElement;
	private createButton!: ButtonComponent;
	private busy = false;

	constructor(
		app: App,
		private readonly settings: PadiaSettings,
	) {
		super(app);
		this.category = activeCategories(settings)[0] ?? '';
	}

	onOpen(): void {
		this.setTitle(t('createArticle'));
		this.modalEl.addClass('padia-article-modal');

		new Setting(this.contentEl).setName(t('title')).addText((text) => {
			text.setPlaceholder(t('titlePlaceholder')).onChange((value) => {
				this.title = value.trim();
				this.updateStatus();
			});
			text.inputEl.addEventListener('keydown', (event) => {
				// While an input method is composing, Enter only confirms the characters.
				if (event.key !== 'Enter' || event.isComposing) return;
				event.preventDefault();
				void this.submit();
			});
			text.inputEl.focus();
		});

		new Setting(this.contentEl).setName(t('category')).addDropdown((dropdown) => {
			for (const category of activeCategories(this.settings)) dropdown.addOption(category, category);
			dropdown.setValue(this.category).onChange((value) => {
				this.category = value;
				this.updateStatus();
			});
		});

		const labels = articleTypeLabels();
		new Setting(this.contentEl).setName(t('articleType')).addDropdown((dropdown) => {
			for (const type of ARTICLE_TYPES) dropdown.addOption(type, labels[type]);
			dropdown.setValue(this.type).onChange((value) => {
				this.type = value as ArticleType;
			});
		});

		this.statusEl = this.contentEl.createDiv({ cls: 'padia-modal-status', attr: { 'aria-live': 'polite' } });

		new Setting(this.contentEl)
			.addButton((button) => {
				this.createButton = button;
				button
					.setButtonText(t('create'))
					.setCta()
					.onClick(() => void this.submit());
			})
			.addButton((button) => button.setButtonText(t('cancel')).onClick(() => this.close()));

		this.updateStatus();
	}

	onClose(): void {
		this.contentEl.empty();
	}

	/** Shows the target path or the problem. Returns whether the article can be created. */
	private updateStatus(): boolean {
		let message = '';
		let valid = false;
		if (this.category === '') {
			message = t('noCategories');
		} else if (toFileName(this.title) === '') {
			message = t('enterTitle');
		} else {
			const path = articlePath(this.settings, this.title, this.category);
			const existing = findFile(this.app, path);
			message = existing ? t('exists', existing.path) : t('target', path);
			valid = !existing;
		}
		this.statusEl.setText(message);
		this.statusEl.toggleClass('is-error', !valid && this.title !== '');
		this.createButton.setDisabled(!valid);
		return valid;
	}

	private async submit(): Promise<void> {
		if (this.busy || !this.updateStatus()) return;
		this.busy = true;
		try {
			const { title, category, type } = this;
			const file = await createArticle(this.app, this.settings, { title, category, type });
			this.close();
			await this.app.workspace.getLeaf(false).openFile(file, { state: { mode: 'source' } });
		} catch (error) {
			new Notice(t('createFailed', error instanceof Error ? error.message : String(error)));
		} finally {
			this.busy = false;
		}
	}
}
