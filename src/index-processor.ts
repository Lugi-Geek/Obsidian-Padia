import { debounce, getLanguage, Keymap, MarkdownRenderChild, TFile } from 'obsidian';
import { findFile, PORTAL_TYPE, portalPath } from './articles';
import { t } from './i18n';
import type PadiaPlugin from './main';
import { parseSections } from './parser';
import { activeCategories, ARTICLE_TYPES, wikiFolderPath } from './settings';

const OPTIONS = ['group', 'category', 'type', 'folder'];
const GROUPS = ['category', 'alphabet'];

interface IndexOptions {
	group: string;
	categories: string[];
	types: string[];
	folder: string | null;
}

interface Article {
	file: TFile;
	categories: string[];
}

interface Group {
	label: string;
	portal: TFile | null;
	articles: Article[];
}

function toList(value: unknown): string[] {
	const items: unknown[] = Array.isArray(value) ? value : [value];
	return items
		.filter((item): item is string | number => typeof item === 'string' || typeof item === 'number')
		.map((item) => String(item).trim())
		.filter((item) => item !== '');
}

function parseOptions(source: string): IndexOptions {
	const options: IndexOptions = { group: 'category', categories: [], types: [], folder: null };
	for (const { key, values } of parseSections(source).flatMap((section) => section.entries)) {
		const list = values.flatMap((value) => value.split(',')).map((value) => value.trim()).filter(Boolean);
		const first = list[0];
		switch (key.toLowerCase()) {
			case 'group':
				if (first === undefined) break;
				options.group = first.toLowerCase();
				if (!GROUPS.includes(options.group)) {
					throw new Error(t('invalidValue', first, 'group', GROUPS.join(', ')));
				}
				break;
			case 'category':
				options.categories = list.map((value) => value.toLowerCase());
				break;
			case 'type':
				options.types = list.map((value) => value.toLowerCase());
				for (const type of options.types) {
					if (!(ARTICLE_TYPES as readonly string[]).includes(type)) {
						throw new Error(t('invalidValue', type, 'type', ARTICLE_TYPES.join(', ')));
					}
				}
				break;
			case 'folder':
				options.folder = values.join(' ').replace(/^\/+|\/+$/g, '');
				break;
			default:
				throw new Error(t('unknownOption', key, OPTIONS.join(', ')));
		}
	}
	return options;
}

/** "Ägypten" belongs to A, "3D-Druck" to #. */
function firstLetter(name: string): string {
	const letter = (name.normalize('NFD')[0] ?? '').toUpperCase();
	return /\p{L}/u.test(letter) ? letter : '#';
}

export class IndexRenderer extends MarkdownRenderChild {
	private readonly collator = new Intl.Collator(getLanguage(), { numeric: true, sensitivity: 'base' });
	private signature: string | null = null;

	constructor(
		containerEl: HTMLElement,
		private readonly source: string,
		private readonly sourcePath: string,
		private readonly plugin: PadiaPlugin,
	) {
		super(containerEl);
	}

	onload(): void {
		this.containerEl.addClass('padia-index');
		this.render();

		const { metadataCache, vault } = this.plugin.app;
		const update = debounce(() => this.render(), 300, true);
		this.register(() => update.cancel());
		this.registerEvent(metadataCache.on('changed', update));
		this.registerEvent(metadataCache.on('resolved', update));
		this.registerEvent(vault.on('delete', update));
		this.registerEvent(vault.on('rename', update));
		this.registerEvent(this.plugin.events.on('settings-changed', update));
	}

	private render(): void {
		let options: IndexOptions;
		try {
			options = parseOptions(this.source);
		} catch (error) {
			this.containerEl.empty();
			this.containerEl.createDiv({
				cls: 'padia-message',
				text: error instanceof Error ? error.message : String(error),
			});
			return;
		}

		const articles = this.findArticles(options);
		const byAlphabet = options.group === 'alphabet';
		const groups = byAlphabet ? this.groupByLetter(articles) : this.groupByCategory(articles, options);

		// Most changes in the vault do not affect the index. Then the DOM stays as it is.
		const signature = JSON.stringify(
			groups.map((g) => [g.label, g.portal?.path, g.articles.map((a) => a.file.path)]),
		);
		if (signature === this.signature) return;
		this.signature = signature;

		this.containerEl.empty();
		if (articles.length === 0) {
			this.containerEl.createDiv({ cls: 'padia-message', text: t('noArticles') });
			return;
		}
		this.containerEl.createDiv({
			cls: 'padia-index-count',
			text: articles.length === 1 ? t('articleCountOne') : t('articleCount', articles.length),
		});
		const nav = byAlphabet
			? this.containerEl.createEl('nav', { cls: 'padia-index-nav', attr: { 'aria-label': t('letterNav') } })
			: null;

		for (const group of groups) {
			const section = this.containerEl.createDiv({ cls: 'padia-index-group' });
			const heading = section.createDiv({
				cls: 'padia-index-heading',
				attr: { role: 'heading', 'aria-level': '3' },
			});
			if (group.portal) {
				this.createLink(heading, group.portal, group.label);
			} else {
				heading.setText(group.label);
			}
			const list = section.createEl('ul', { cls: 'padia-index-list' });
			for (const { file } of group.articles) this.createLink(list.createEl('li'), file, file.basename);

			nav?.createEl('button', { cls: 'padia-index-letter', text: group.label }).addEventListener('click', () =>
				section.scrollIntoView({ behavior: 'smooth', block: 'start' }),
			);
		}
	}

	private findArticles(options: IndexOptions): Article[] {
		const { app, settings } = this.plugin;
		const folder = options.folder ?? wikiFolderPath(settings);
		const articles: Article[] = [];

		for (const file of app.vault.getMarkdownFiles()) {
			if (file.path === this.sourcePath) continue;
			if (folder !== '' && !file.path.startsWith(`${folder}/`)) continue;

			const properties = app.metadataCache.getFileCache(file)?.frontmatter;
			const types = toList(properties?.type).map((type) => type.toLowerCase());
			if (types.includes(PORTAL_TYPE)) continue;
			if (options.types.length > 0 && !types.some((type) => options.types.includes(type))) continue;

			const categories = toList(properties?.category);
			if (
				options.categories.length > 0 &&
				!categories.some((category) => options.categories.includes(category.toLowerCase()))
			) {
				continue;
			}
			articles.push({ file, categories });
		}
		return articles.sort((a, b) => this.collator.compare(a.file.basename, b.file.basename));
	}

	private groupByLetter(articles: Article[]): Group[] {
		const groups = new Map<string, Group>();
		for (const article of articles) {
			const label = firstLetter(article.file.basename);
			const group = groups.get(label) ?? { label, portal: null, articles: [] };
			group.articles.push(article);
			groups.set(label, group);
		}
		return [...groups.values()].sort((a, b) => this.collator.compare(a.label, b.label));
	}

	private groupByCategory(articles: Article[], options: IndexOptions): Group[] {
		const { app, settings } = this.plugin;
		const groups = new Map<string, Group>();
		const add = (label: string, isCategory: boolean, article: Article) => {
			const key = isCategory ? label.toLowerCase() : '';
			let group = groups.get(key);
			if (!group) {
				const portal = isCategory ? findFile(app, portalPath(settings, label)) : null;
				group = { label, portal: portal?.path === this.sourcePath ? null : portal, articles: [] };
				groups.set(key, group);
			}
			if (!group.articles.includes(article)) group.articles.push(article);
		};

		for (const article of articles) {
			if (article.categories.length === 0) add(t('noCategory'), false, article);
			for (const category of article.categories) {
				if (options.categories.length === 0 || options.categories.includes(category.toLowerCase())) {
					add(category, true, article);
				}
			}
		}

		// Topics in the order of the settings, then other topics from A to Z, then articles without a topic.
		const order = activeCategories(settings).map((category) => category.toLowerCase());
		const rank = (key: string) => {
			if (key === '') return order.length + 1;
			const index = order.indexOf(key);
			return index === -1 ? order.length : index;
		};
		return [...groups.entries()]
			.sort(([a], [b]) => rank(a) - rank(b) || this.collator.compare(a, b))
			.map(([, group]) => group);
	}

	private createLink(parent: HTMLElement, file: TFile, text: string): void {
		const { app } = this.plugin;
		const target = app.metadataCache.fileToLinktext(file, this.sourcePath);
		const link = parent.createEl('a', {
			cls: 'internal-link',
			text,
			href: target,
			attr: { 'data-href': target },
		});
		const open = (event: MouseEvent) => {
			if (event.button > 1) return;
			event.preventDefault();
			// Obsidian would otherwise open the link a second time.
			event.stopPropagation();
			void app.workspace.openLinkText(target, this.sourcePath, Keymap.isModEvent(event));
		};
		link.addEventListener('click', open);
		link.addEventListener('auxclick', open);
	}
}
