import type { PageContent } from '#lib/content.ts';

/** What a content page hands to the layout: its words, and what search engines read. */
export const pageData = <Content extends PageContent>(
	content: Content,
	/** It has a file in static/share, made by scripts/share-pictures.mjs. */
	sharePicture = Boolean(content.heroShot)
) => ({
	content,
	metaTitle: content.metaTitle,
	metaDescription: content.metaDescription,
	crumb: content.crumb,
	faq: content.faq,
	sharePicture
});
