import { headingsIn } from '#lib/server/headings.ts';
import source from './+page.svelte?raw';

export const load = () => ({
	metaTitle: 'Subscription Agreement | FullVue',
	metaDescription:
		'The agreement that covers FullVue trials and paid plans, in plain English: price, renewal, what happens if you stop paying, data export and support.',
	crumb: 'Subscription agreement',
	headings: headingsIn(source)
});
