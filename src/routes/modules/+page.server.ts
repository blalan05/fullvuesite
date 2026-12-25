import type { ModuleKey } from '#lib/catalog.ts';
import { FIELD_SERVICE_BUNDLE } from '#lib/pricing.ts';
import type { Faq } from '#lib/structured-data.ts';

const starts: { title: string; why: string; keys: ModuleKey[] }[] = [
	{
		title: 'Crews that go to the customer',
		why: 'Quote it, schedule it, do the work with or without a signal, and bill it.',
		keys: FIELD_SERVICE_BUNDLE.keys
	},
	{
		title: 'A shop that builds things',
		why: 'Quote it, buy the material, see what will be late, and bill it.',
		keys: ['core', 'sales', 'purchasing', 'forecasting', 'invoicing']
	},
	{
		title: 'A parts or repair counter',
		why: 'Ring up walk-ins, keep a record of each unit, and reorder what sold.',
		keys: ['core', 'counter', 'products', 'purchasing', 'invoicing']
	}
];

const faq: Faq[] = [
	{
		q: 'Which modules do I need to start?',
		a: 'Core is always included: jobs, customers, vendors, parts, and employees. Most companies add Sales for quotes and Invoicing for bills. Core has no quoting or invoicing of its own.'
	},
	{
		q: 'Can I add or drop modules later?',
		a: 'Yes. You can add one at any time, and it works with the jobs and customers you already have. You can drop one when your plan renews.'
	},
	{
		q: 'Why do some modules have no price?',
		a: 'We have not set one yet. Email, SMS, AI, 3D Printing, Signage, and Fittings are quoted when you ask. Using AI also takes credits, and 1,000 a month come with the module.'
	},
	{
		q: 'Can I see them all in the trial?',
		a: 'Most of them. You pick modules when you [start a trial](/trial), and the form lists the ones you can switch on by yourself. Modules without a listed price may not be on it yet. [Ask us](/contact) and we can add one to your trial.'
	}
];

export const load = () => ({
	metaTitle: 'FullVue Modules: Jobs, Field, Stock, Books and More',
	metaDescription:
		'See every FullVue module, from Core, Field and Sales to Counter, Purchasing, Rentals and 3D Printing. Start with Core and add only the ones you will use.',
	crumb: 'Modules',
	starts,
	faq
});
