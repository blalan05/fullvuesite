export interface Heading {
	id: string;
	title: string;
}

/** The headings of a page's own source, for its contents list. They cannot drift apart. */
export function headingsIn(source: string): Heading[] {
	return [...source.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(([, id, title]) => ({
		id: id!,
		title: title!.replaceAll('&amp;', '&')
	}));
}
