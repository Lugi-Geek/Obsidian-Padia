import { App, normalizePath, stringifyYaml, TFile } from 'obsidian';
import { t } from './i18n';
import { ArticleType, PadiaSettings, wikiFolderPath } from './settings';

/** Value of the `type` property on portal pages. They are not listed as articles. */
export const PORTAL_TYPE = 'portal';

export interface NewArticle {
	title: string;
	category: string;
	type: ArticleType;
}

/** Turns a title into a name that is valid on all systems and usable in links. */
export function toFileName(title: string): string {
	return title
		.replace(/[\\/:*?"<>|#^[\]]/g, '-')
		.replace(/\s+/g, ' ')
		.replace(/^[.\s]+|[.\s]+$/g, '');
}

function joinPath(...parts: string[]): string {
	return normalizePath(parts.filter((part) => part !== '').join('/'));
}

export function articlePath(settings: PadiaSettings, title: string, category: string): string {
	const folder = settings.categoryFolders ? toFileName(category) : '';
	return joinPath(wikiFolderPath(settings), folder, `${toFileName(title)}.md`);
}

export function portalPath(settings: PadiaSettings, category: string): string {
	return joinPath(wikiFolderPath(settings), `Portal ${toFileName(category)}.md`);
}

/** Finds a file by path, ignoring case like the file systems of macOS and Windows do. */
export function findFile(app: App, path: string): TFile | null {
	const exact = app.vault.getFileByPath(path);
	if (exact) return exact;
	const wanted = path.toLowerCase();
	return app.vault.getFiles().find((file) => file.path.toLowerCase() === wanted) ?? null;
}

async function ensureFolder(app: App, filePath: string): Promise<void> {
	const parts = filePath.split('/').slice(0, -1);
	for (let i = 1; i <= parts.length; i++) {
		const folder = parts.slice(0, i).join('/');
		if (!(await app.vault.adapter.exists(folder))) await app.vault.createFolder(folder);
	}
}

function frontmatter(properties: Record<string, unknown>): string {
	return `---\n${stringifyYaml(properties)}---\n`;
}

function today(): string {
	const now = new Date();
	const pad = (value: number) => String(value).padStart(2, '0');
	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

async function ensurePortal(app: App, settings: PadiaSettings, category: string): Promise<void> {
	const path = portalPath(settings, category);
	if (findFile(app, path)) return;
	await ensureFolder(app, path);
	const content = [
		frontmatter({ category, type: PORTAL_TYPE }),
		t('portalIntro', category),
		'',
		'```wiki-index',
		`category: ${category}`,
		'group: alphabet',
		'```',
		'',
	].join('\n');
	await app.vault.create(path, content);
}

export async function createArticle(app: App, settings: PadiaSettings, article: NewArticle): Promise<TFile> {
	const { title, category, type } = article;
	const path = articlePath(settings, title, category);
	const existing = findFile(app, path);
	if (existing) throw new Error(t('exists', existing.path));

	if (settings.createPortals) await ensurePortal(app, settings, category);
	const portalFile = findFile(app, portalPath(settings, category));
	const portalLink = portalFile
		? app.fileManager.generateMarkdownLink(portalFile, path)
		: `[[Portal ${toFileName(category)}]]`;

	const created = today();
	const placeholders: Record<string, string> = {
		title,
		category,
		date: created,
		portal: t('portalLine', portalLink),
	};
	// A single pass, so that braces in a title are never replaced again.
	const body = settings.templates[type].replace(
		/\{\{(title|category|date|portal)\}\}/g,
		(_, name: string) => placeholders[name] ?? '',
	);

	const fileName = toFileName(title);
	const properties: Record<string, unknown> = { category, type, created };
	if (fileName !== title) properties.aliases = [title];

	await ensureFolder(app, path);
	return app.vault.create(path, `${frontmatter(properties)}\n${body}`);
}
