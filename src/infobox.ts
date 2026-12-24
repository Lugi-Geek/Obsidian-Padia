import { MarkdownRenderChild, MarkdownRenderer, parseLinktext } from 'obsidian';
import { t } from './i18n';
import type PadiaPlugin from './main';
import { InfoboxData, parseInfobox } from './parser';
import { isHexColor } from './settings';

const IMAGE_EXTENSIONS = ['avif', 'bmp', 'gif', 'jpeg', 'jpg', 'png', 'svg', 'webp'];

/** Below this width of the text column, the box takes the full width. */
const NARROW_WIDTH = 480;

/**
 * Values are inline text. Without this, Markdown would turn "14. Juli 1865"
 * into the list item number 14.
 */
function escapeBlockSyntax(value: string): string {
	return value.replace(/^(\d+)([.)])(?=\s|$)/, '$1\\$2').replace(/^([-+*>]|#{1,6})(?=\s|$)/, '\\$1');
}

function readableTextColor(hex: string): string {
	const channel = (start: number) => parseInt(hex.slice(start, start + 2), 16);
	const brightness = (channel(1) * 299 + channel(3) * 587 + channel(5) * 114) / 1000;
	return brightness > 140 ? '#000000' : '#ffffff';
}

export class InfoboxRenderer extends MarkdownRenderChild {
	private readonly data: InfoboxData;
	/** Owns the rendered Markdown, so that a new rendering can release the old one. */
	private content: MarkdownRenderChild | null = null;

	constructor(
		containerEl: HTMLElement,
		source: string,
		private readonly sourcePath: string,
		private readonly plugin: PadiaPlugin,
	) {
		super(containerEl);
		this.data = parseInfobox(source);
	}

	onload(): void {
		this.render();
		this.registerEvent(this.plugin.events.on('settings-changed', () => this.render()));

		const observer = new ResizeObserver((entries) => {
			const width = entries[0]?.contentRect.width ?? 0;
			if (width > 0) this.containerEl.toggleClass('is-narrow', width < NARROW_WIDTH);
		});
		observer.observe(this.containerEl);
		this.register(() => observer.disconnect());
	}

	private render(): void {
		if (this.content) this.removeChild(this.content);
		this.containerEl.empty();
		this.content = this.addChild(new MarkdownRenderChild(this.containerEl));

		const { title, image, caption, sections } = this.data;
		if (!title && !image && sections.length === 0) {
			this.containerEl.createDiv({ cls: 'padia-message', text: t('infoboxEmpty') });
			return;
		}

		const box = this.containerEl.createEl('aside', { cls: 'padia-infobox' });
		this.applyAccent(box);
		if (title) this.renderText(title, box.createDiv({ cls: 'padia-infobox-title' }));
		if (image) this.renderImage(box, image, caption);

		if (sections.length === 0) return;
		const body = box.createEl('table', { cls: 'padia-infobox-table' }).createEl('tbody');
		for (const section of sections) {
			if (section.heading) {
				const cell = body.createEl('tr').createEl('th', {
					cls: 'padia-infobox-section',
					attr: { colspan: '2', scope: 'colgroup' },
				});
				this.renderText(section.heading, cell);
			}
			for (const entry of section.entries) {
				const row = body.createEl('tr');
				row.createEl('th', { text: entry.key, attr: { scope: 'row' } });
				const cell = row.createEl('td');
				for (const value of entry.values) this.renderText(value, cell.createDiv());
			}
		}
	}

	private applyAccent(box: HTMLElement): void {
		const { accentMode, accentColor } = this.plugin.settings;
		const own = this.data.accent;
		const color = isHexColor(own) ? own : accentMode === 'custom' ? accentColor : null;
		if (color) {
			box.setCssProps({ '--padia-accent': color, '--padia-accent-text': readableTextColor(color) });
		} else if (accentMode === 'theme') {
			box.addClass('is-theme-accent');
		}
	}

	private renderText(text: string, el: HTMLElement): void {
		if (!this.content) return;
		void MarkdownRenderer.render(this.plugin.app, escapeBlockSyntax(text), el, this.sourcePath, this.content);
	}

	private renderImage(box: HTMLElement, image: string, caption: string | null): void {
		const figure = box.createEl('figure', { cls: 'padia-infobox-image' });
		const src = this.resolveImage(image);
		if (src) {
			figure.createEl('img', { attr: { src, alt: caption ?? this.data.title ?? '' } });
		} else {
			figure.createDiv({ cls: 'padia-message', text: t('imageMissing', image) });
		}
		if (caption) this.renderText(caption, figure.createEl('figcaption'));
	}

	/** Accepts `photo.jpg`, `[[photo.jpg]]`, `![[photo.jpg|200]]`, `![alt](photo.jpg)` and web addresses. */
	private resolveImage(image: string): string | null {
		const wikiLink = /^!?\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/.exec(image);
		const markdownLink = /^!?\[[^\]]*\]\((.+)\)$/.exec(image);
		const target = (wikiLink?.[1] ?? markdownLink?.[1] ?? image).trim();
		if (/^https?:\/\//i.test(target)) return target;

		const { app } = this.plugin;
		const find = (path: string) =>
			app.metadataCache.getFirstLinkpathDest(parseLinktext(path).path, this.sourcePath);
		let file = find(target);
		if (!file && target.includes('%')) {
			try {
				file = find(decodeURIComponent(target));
			} catch {
				// Not an encoded path.
			}
		}
		if (!file || !IMAGE_EXTENSIONS.includes(file.extension.toLowerCase())) return null;
		return app.vault.getResourcePath(file);
	}
}
