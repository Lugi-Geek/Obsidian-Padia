export interface Entry {
	key: string;
	/** One item per line. Empty if the key has no value. */
	values: string[];
}

export interface Section {
	heading: string | null;
	entries: Entry[];
}

export interface InfoboxData {
	title: string | null;
	image: string | null;
	caption: string | null;
	accent: string | null;
	sections: Section[];
}

function unquote(value: string): string {
	const match = /^(["'])(.*)\1$/.exec(value);
	return match?.[2] ?? value;
}

/**
 * Parses the YAML-like block syntax. This is not full YAML on purpose: in YAML,
 * `[[Zermatt]]` is a nested list and `Motto: a: b` is an error.
 */
export function parseSections(source: string): Section[] {
	const sections: Section[] = [{ heading: null, entries: [] }];
	let entry: Entry | null = null;

	for (const rawLine of source.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (line === '') continue;

		if (line.startsWith('## ')) {
			sections.push({ heading: line.slice(3).trim(), entries: [] });
			entry = null;
			continue;
		}
		if (line.startsWith('#')) continue;

		const item = /^[-*]\s+(.*)$/.exec(line);
		if (item && entry) {
			entry.values.push(unquote(item[1] ?? ''));
			continue;
		}
		// An indented line continues the previous value.
		if (entry && entry.values.length > 0 && /^\s/.test(rawLine)) {
			entry.values[entry.values.length - 1] += ` ${line}`;
			continue;
		}

		const colon = line.indexOf(':');
		if (colon <= 0) continue;
		const value = unquote(line.slice(colon + 1).trim());
		entry = { key: unquote(line.slice(0, colon).trim()), values: value ? [value] : [] };
		sections[sections.length - 1]?.entries.push(entry);
	}
	return sections;
}

const RESERVED = ['title', 'image', 'caption', 'accent'] as const;
type Reserved = (typeof RESERVED)[number];

function isReserved(key: string): key is Reserved {
	return (RESERVED as readonly string[]).includes(key);
}

export function parseInfobox(source: string): InfoboxData {
	const data: InfoboxData = { title: null, image: null, caption: null, accent: null, sections: [] };
	for (const section of parseSections(source)) {
		const entries: Entry[] = [];
		for (const entry of section.entries) {
			const key = entry.key.toLowerCase();
			if (isReserved(key)) {
				data[key] = entry.values.join(' ') || null;
			} else if (entry.values.length > 0) {
				// Like on Wikipedia, rows without a value are not shown.
				entries.push(entry);
			}
		}
		if (entries.length > 0) data.sections.push({ heading: section.heading, entries });
	}
	return data;
}
