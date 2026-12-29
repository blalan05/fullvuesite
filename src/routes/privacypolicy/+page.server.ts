import { headingsIn } from '#lib/server/headings.ts';
import source from './+page.svelte?raw';

export const load = () => ({
	metaTitle: 'Privacy Policy | FullVue',
	metaDescription:
		'How Foundational Technologies handles personal data on fullvue.io and in FullVue: what is collected, why, who owns your workspace data, and your rights.',
	crumb: 'Privacy policy',
	headings: headingsIn(source)
});
