import { error } from '@sveltejs/kit';
import { COMPARE_CONTENT } from '#lib/server/content/compare/index.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [...COMPARE_CONTENT.keys()].map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const content = COMPARE_CONTENT.get(params.slug);
	if (!content) error(404, 'No such page');
	return {
		content,
		metaTitle: content.metaTitle,
		metaDescription: content.metaDescription,
		crumb: content.crumb,
		faq: content.faq
	};
};
