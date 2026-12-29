import { headingsIn } from '#lib/server/headings.ts';
import source from './+page.svelte?raw';

export const load = () => ({
	metaTitle: 'Terms of Use | FullVue',
	metaDescription:
		'The terms for using the fullvue.io website, including its text messaging program. Trials and paid plans are covered by the FullVue Subscription Agreement.',
	crumb: 'Terms of use',
	headings: headingsIn(source)
});
