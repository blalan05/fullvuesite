import { error } from '@sveltejs/kit';
import { TOOL_CONTENT } from '#lib/server/content/tools/index.ts';
import { pageData } from '#lib/server/page-data.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [...TOOL_CONTENT.keys()].map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const content = TOOL_CONTENT.get(params.slug);
	if (!content) error(404, 'No such page');
	return pageData(content, true);
};
