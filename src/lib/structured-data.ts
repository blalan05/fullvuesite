import { DEFAULT_DESCRIPTION, SITE_URL, type Crumb } from './site.ts';
import { annualPrice } from './pricing.ts';
import { PRICED_MODULES } from './catalog.ts';

export interface Faq {
	q: string;
	/** May hold [links](/like-this) and **bold**; they are removed here. */
	a: string;
}

type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#org`;
const APP_ID = `${SITE_URL}/#app`;

export const plainText = (text: string): string =>
	text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');

/** What FullVue is and who makes it. On every page. No ratings: there are none to cite. */
export function siteGraph(): JsonLd[] {
	return [
		{
			'@type': 'Organization',
			'@id': ORG_ID,
			name: 'FullVue',
			url: SITE_URL,
			logo: `${SITE_URL}/icons/icon-512x512.png`,
			parentOrganization: {
				'@type': 'Organization',
				'@id': 'https://foundtechsolutions.com/#org',
				name: 'Foundational Technologies, LLC',
				url: 'https://foundtechsolutions.com'
			}
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#site`,
			name: 'FullVue',
			url: SITE_URL,
			publisher: { '@id': ORG_ID }
		},
		{
			'@type': 'SoftwareApplication',
			'@id': APP_ID,
			name: 'FullVue',
			applicationCategory: 'BusinessApplication',
			operatingSystem: 'Web, Android',
			url: SITE_URL,
			description: DEFAULT_DESCRIPTION,
			publisher: { '@id': ORG_ID },
			offers: {
				'@type': 'AggregateOffer',
				priceCurrency: 'USD',
				lowPrice: annualPrice(['core']),
				highPrice: annualPrice(PRICED_MODULES.map((mod) => mod.key)),
				offerCount: PRICED_MODULES.length,
				description: 'Per company per year with ten or fewer employees, billed annually.'
			}
		}
	];
}

export function breadcrumbList(trail: Crumb[]): JsonLd {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: trail.map((crumb, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: crumb.label,
			item: `${SITE_URL}${crumb.path}`
		}))
	};
}

/** Only for questions that are visible on the page, with the same words. */
export function faqPage(faqs: Faq[]): JsonLd {
	return {
		'@type': 'FAQPage',
		mainEntity: faqs.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: plainText(a) }
		}))
	};
}

/** Safe inside a script element: a "<" in the data cannot close it. */
export const toJsonLd = (graph: JsonLd[]): string =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
