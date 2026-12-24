import { App, normalizePath, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import { isGerman, t } from './i18n';
import type PadiaPlugin from './main';

export const ARTICLE_TYPES = ['person', 'place', 'concept', 'general'] as const;
export type ArticleType = (typeof ARTICLE_TYPES)[number];
export type AccentMode = 'classic' | 'theme' | 'custom';

export interface PadiaSettings {
	wikiFolder: string;
	categoryFolders: boolean;
	createPortals: boolean;
	categories: string[];
	accentMode: AccentMode;
	accentColor: string;
	templates: Record<ArticleType, string>;
}

export function articleTypeLabels(): Record<ArticleType, string> {
	return {
		person: t('typePerson'),
		place: t('typePlace'),
		concept: t('typeConcept'),
		general: t('typeGeneral'),
	};
}

function template(rows: string[], headings: string[], intro: string): string {
	return [
		'```infobox',
		'title: {{title}}',
		'image:',
		'caption:',
		...rows.map((row) => `${row}:`),
		'```',
		'',
		intro,
		'',
		...headings.flatMap((heading) => [`## ${heading}`, '', '']),
		'---',
		'{{portal}}',
		'',
	].join('\n');
}

function defaultTemplates(): Record<ArticleType, string> {
	if (isGerman()) {
		const intro = '**{{title}}** ist …';
		return {
			person: template(['Geboren', 'Gestorben', 'Nationalität', 'Beruf', 'Bekannt für'], ['Leben', 'Werk', 'Siehe auch', 'Quellen'], intro),
			place: template(['Land', 'Region', 'Einwohner', 'Fläche', 'Höhe', 'Koordinaten'], ['Geografie', 'Geschichte', 'Siehe auch', 'Quellen'], intro),
			concept: template(['Fachgebiet', 'Begründet von', 'Entstehung', 'Verwandte Begriffe'], ['Definition', 'Geschichte', 'Bedeutung', 'Siehe auch', 'Quellen'], intro),
			general: template(['Art', 'Datum', 'Ort'], ['Überblick', 'Siehe auch', 'Quellen'], intro),
		};
	}
	const intro = '**{{title}}** is …';
	return {
		person: template(['Born', 'Died', 'Nationality', 'Occupation', 'Known for'], ['Life', 'Work', 'See also', 'References'], intro),
		place: template(['Country', 'Region', 'Population', 'Area', 'Elevation', 'Coordinates'], ['Geography', 'History', 'See also', 'References'], intro),
		concept: template(['Field', 'Introduced by', 'Origin', 'Related terms'], ['Definition', 'History', 'Significance', 'See also', 'References'], intro),
		general: template(['Kind', 'Date', 'Location'], ['Overview', 'See also', 'References'], intro),
	};
}

function defaultSettings(): PadiaSettings {
	return {
		wikiFolder: DEFAULT_FOLDER,
		categoryFolders: true,
		createPortals: true,
		categories: isGerman()
			? ['Geografie', 'Geschichte', 'Kultur', 'Naturwissenschaft', 'Personen', 'Technik']
			: ['Culture', 'Geography', 'History', 'People', 'Science', 'Technology'],
		accentMode: 'classic',
		accentColor: '#cee0f2',
		templates: defaultTemplates(),
	};
}

export function isHexColor(value: unknown): value is string {
	return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
}

/** Merges stored data with the defaults and drops values of the wrong type. */
export function readSettings(stored: unknown): PadiaSettings {
	const settings = defaultSettings();
	if (typeof stored !== 'object' || stored === null) return settings;
	const data = stored as Partial<Record<keyof PadiaSettings, unknown>>;

	if (typeof data.wikiFolder === 'string') settings.wikiFolder = data.wikiFolder;
	if (typeof data.categoryFolders === 'boolean') settings.categoryFolders = data.categoryFolders;
	if (typeof data.createPortals === 'boolean') settings.createPortals = data.createPortals;
	if (Array.isArray(data.categories)) {
		settings.categories = data.categories.filter((c): c is string => typeof c === 'string');
	}
	if (data.accentMode === 'theme' || data.accentMode === 'custom') settings.accentMode = data.accentMode;
	if (isHexColor(data.accentColor)) settings.accentColor = data.accentColor;
	if (typeof data.templates === 'object' && data.templates !== null) {
		const templates = data.templates as Partial<Record<ArticleType, unknown>>;
		for (const type of ARTICLE_TYPES) {
			const text = templates[type];
			if (typeof text === 'string' && text.trim() !== '') settings.templates[type] = text;
		}
	}
	return settings;
}

const DEFAULT_FOLDER = 'Wiki';

/**
 * The wiki folder without slashes at the ends. Returns an empty string for the
 * vault root, which is stored as "/". If nothing is selected, the default applies.
 */
export function wikiFolderPath(settings: PadiaSettings): string {
	const path = normalizePath(settings.wikiFolder.trim() || DEFAULT_FOLDER);
	return path === '/' ? '' : path;
}

/** The topics without blanks and duplicates. */
export function activeCategories(settings: PadiaSettings): string[] {
	return [...new Set(settings.categories.map((c) => c.trim()).filter((c) => c !== ''))];
}

const CATEGORY_KEY = 'category:';
const TEMPLATE_KEY = 'template:';

export class PadiaSettingTab extends PluginSettingTab {
	icon = 'book-open';

	constructor(
		app: App,
		private readonly plugin: PadiaPlugin,
	) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const { settings } = this.plugin;
		const typeLabels = articleTypeLabels();

		return [
			{
				name: t('wikiFolder'),
				desc: t('wikiFolderDesc'),
				control: { type: 'folder', key: 'wikiFolder', placeholder: DEFAULT_FOLDER, includeRoot: true },
			},
			{
				name: t('categoryFolders'),
				desc: t('categoryFoldersDesc'),
				control: { type: 'toggle', key: 'categoryFolders' },
			},
			{
				name: t('createPortals'),
				desc: t('createPortalsDesc'),
				control: { type: 'toggle', key: 'createPortals' },
			},
			{
				type: 'page',
				name: t('templates'),
				desc: t('templatesDesc'),
				items: [
					{ name: t('placeholders'), desc: t('templatesHelp') },
					{
						type: 'group',
						cls: 'padia-templates',
						items: ARTICLE_TYPES.map((type) => ({
							name: typeLabels[type],
							control: { type: 'textarea' as const, key: TEMPLATE_KEY + type, rows: 14 },
						})),
					},
				],
			},
			{
				type: 'group',
				heading: t('infobox'),
				items: [
					{
						name: t('accent'),
						desc: t('accentDesc'),
						control: {
							type: 'dropdown',
							key: 'accentMode',
							options: {
								classic: t('accentClassic'),
								theme: t('accentTheme'),
								custom: t('accentCustom'),
							},
						},
					},
					{
						name: t('customColor'),
						visible: () => this.plugin.settings.accentMode === 'custom',
						control: { type: 'color', key: 'accentColor' },
					},
				],
			},
			{
				type: 'list',
				heading: t('categories'),
				cls: 'padia-category-list',
				emptyState: t('noCategoriesYet'),
				items: settings.categories.map((_, index) => ({
					name: t('categoryNumber', index + 1),
					searchable: false,
					control: {
						type: 'text' as const,
						key: CATEGORY_KEY + index,
						validate: (value: string) => this.validateCategory(value, index),
					},
				})),
				addItem: {
					name: t('addCategory'),
					action: () => this.changeCategories((list) => list.push(this.unusedCategoryName())),
				},
				onDelete: (index) => this.changeCategories((list) => list.splice(index, 1)),
				onReorder: (from, to) =>
					this.changeCategories((list) => list.splice(to, 0, ...list.splice(from, 1))),
			},
		];
	}

	getControlValue(key: string): unknown {
		const { settings } = this.plugin;
		if (key.startsWith(CATEGORY_KEY)) {
			return settings.categories[Number(key.slice(CATEGORY_KEY.length))] ?? '';
		}
		if (key.startsWith(TEMPLATE_KEY)) {
			return settings.templates[key.slice(TEMPLATE_KEY.length) as ArticleType];
		}
		return super.getControlValue(key);
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		const { settings } = this.plugin;
		if (key.startsWith(CATEGORY_KEY)) {
			settings.categories[Number(key.slice(CATEGORY_KEY.length))] = String(value).trim();
		} else if (key.startsWith(TEMPLATE_KEY)) {
			const type = key.slice(TEMPLATE_KEY.length) as ArticleType;
			settings.templates[type] = String(value).trim() === '' ? defaultTemplates()[type] : String(value);
		} else {
			await super.setControlValue(key, value);
		}
		await this.plugin.saveSettings();
	}

	private validateCategory(value: string, index: number): string | undefined {
		const name = value.trim();
		if (name === '') return t('categoryEmpty');
		// In a wiki-index block, commas separate topics.
		if (name.includes(',')) return t('categoryComma');
		const duplicate = this.plugin.settings.categories.some(
			(other, i) => i !== index && other.trim().toLowerCase() === name.toLowerCase(),
		);
		return duplicate ? t('categoryDuplicate') : undefined;
	}

	private unusedCategoryName(): string {
		const { categories } = this.plugin.settings;
		let name = t('newCategory');
		for (let i = 2; categories.includes(name); i++) name = `${t('newCategory')} ${i}`;
		return name;
	}

	private changeCategories(change: (categories: string[]) => void): void {
		change(this.plugin.settings.categories);
		void this.plugin.saveSettings();
		this.update();
	}
}
