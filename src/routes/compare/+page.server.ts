import type { Faq } from '#lib/structured-data.ts';

const faq: Faq[] = [
	{
		q: 'Where do the facts about other products come from?',
		a: 'From each company’s own public pages, on the date shown on the comparison. If something has changed since, [tell us](/contact) and we will fix it.'
	},
	{
		q: 'Do you say when the other one is better?',
		a: 'Yes. Every comparison has a list of reasons to pick the other product.'
	},
	{
		q: 'I use something that is not here. Can you compare it?',
		a: 'Yes. [Send us the name](/contact) and what you use it for, and we will give you a straight answer.'
	}
];

export const load = () => ({
	metaTitle: 'FullVue Compared: Jobber, Housecall Pro, RepairShopr',
	metaDescription:
		'FullVue beside Jobber, Housecall Pro, and RepairShopr: what each one does, what it costs for a team of ten, and when you should choose the other product.',
	crumb: 'Compare',
	faq
});
