import type { ModuleKey } from './catalog.ts';
import type { ShotDevice } from './shots.ts';
import type { Faq } from './structured-data.ts';

/**
 * The shape of a content page: modules, industries, features, comparisons.
 * The words live in src/lib/server/content; content-page.svelte draws them.
 *
 * Strings marked "rich" may hold [links](/like-this) and **bold**, nothing else.
 */

export interface ShotRef {
	/** Folder under static/shots. */
	slug: string;
	alt: string;
	caption?: string;
	device?: ShotDevice;
}

export interface ContentTable {
	/** Read out by screen readers, and shown above the table. */
	caption: string;
	head: string[];
	/** Rich. The first cell of each row is its heading. */
	rows: string[][];
	/** Rich. Sources, dates, assumptions. */
	note?: string;
}

export interface ContentSection {
	heading: string;
	/** Rich paragraphs. */
	body?: string[];
	/** Rich list items. */
	bullets?: string[];
	/** Rich, numbered: use when order matters. */
	steps?: string[];
	table?: ContentTable;
	shot?: ShotRef;
}

export interface ModuleReason {
	key: ModuleKey;
	/** Plain: what this module does for this reader. One sentence. */
	why: string;
}

export interface LinkReason {
	href: string;
	label: string;
	/** Plain, one sentence. */
	why: string;
}

export interface PageContent {
	/** Last part of the address. */
	slug: string;
	/** 60 characters or fewer, and unlike any other page's. */
	metaTitle: string;
	/** 120 to 155 characters. */
	metaDescription: string;
	/** Short name for breadcrumbs. */
	crumb: string;
	h1: string;
	/** Rich. Who it is for and what it does, in two or three sentences. */
	lead: string;
	heroShot?: ShotRef;
	sections: ContentSection[];
	/** Rich. What it does not do, and what it needs first. */
	limits?: string[];
	/** Heading above `limits`. */
	limitsHeading?: string;
	/** The modules this page is about: shown with prices and a total. */
	modules?: ModuleReason[];
	/** Pages worth reading next. */
	related: LinkReason[];
	faq: Faq[];
	/** YouTube id and title. Loads only when the visitor presses play. */
	video?: { id: string; title: string };
}

/** Everything content-page.svelte needs, with the module it describes, if any. */
export interface ModuleContent extends PageContent {
	key: ModuleKey;
}

/** Splits rich text into plain, bold and link pieces. */
export type RichPiece = { text: string; bold?: boolean; href?: string };

const RICH = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function parseRich(source: string): RichPiece[] {
	const pieces: RichPiece[] = [];
	let from = 0;
	for (const match of source.matchAll(RICH)) {
		if (match.index > from) pieces.push({ text: source.slice(from, match.index) });
		const [whole, label, href, bold] = match;
		if (href) pieces.push({ text: label!, href });
		else pieces.push({ text: bold!, bold: true });
		from = match.index + whole.length;
	}
	if (from < source.length) pieces.push({ text: source.slice(from) });
	return pieces;
}
