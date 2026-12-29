import { error } from '@sveltejs/kit';
import { MODULE_CONTENT } from '#lib/server/content/modules/index.ts';
import { pageData } from '#lib/server/page-data.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [...MODULE_CONTENT.keys()].map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const content = MODULE_CONTENT.get(params.slug);
	if (!content) error(404, 'No such module');
	return pageData(content);
};
