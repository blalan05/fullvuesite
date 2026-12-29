import { error } from '@sveltejs/kit';
import { INDUSTRY_CONTENT } from '#lib/server/content/industries/index.ts';
import { pageData } from '#lib/server/page-data.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [...INDUSTRY_CONTENT.keys()].map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const content = INDUSTRY_CONTENT.get(params.slug);
	if (!content) error(404, 'No such page');
	return pageData(content);
};
