import { error } from '@sveltejs/kit';
import { MODULE_CONTENT } from '#lib/server/content/modules/index.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [...MODULE_CONTENT.keys()].map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const content = MODULE_CONTENT.get(params.slug);
	if (!content) error(404, 'No such module');
	return {
		content,
		metaTitle: content.metaTitle,
		metaDescription: content.metaDescription,
		crumb: content.crumb,
		faq: content.faq
	};
};
