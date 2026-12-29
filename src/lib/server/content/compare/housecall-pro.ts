import type { PageContent } from '#lib/content.ts';
import { FIELD_SERVICE_BUNDLE, monthlyPlan, yearlyPlan } from '#lib/pricing.ts';

const set = FIELD_SERVICE_BUNDLE.keys;
const withExtras = [
	...set,
	'products' as const,
	'counter' as const,
	'assets' as const,
	'rentals' as const,
	'accounting' as const
];

export default {
	slug: 'housecall-pro',
	crumb: 'FullVue and Housecall Pro',
	metaTitle: 'Housecall Pro Alternative for Shops With Stock | FullVue',
	metaDescription:
		'FullVue and Housecall Pro side by side for contractors who carry stock: prices by team size, purchase orders, truck inventory, and what they do better.',
	h1: 'FullVue and Housecall Pro: which one fits your shop?',
	lead: 'Housecall Pro is built around homeowners: booking, reviews, phone apps, and calls. FullVue is built around stock, purchasing, and what a job cost. Housecall Pro added purchase orders in 2026 for HVAC, plumbing, and electrical companies, so the difference is smaller than it was.',
	heroShot: { slug: 'jobs', alt: 'The FullVue jobs list with status, due date, and customer' },
	sections: [
		{
			heading: 'Side by side',
			table: {
				caption: 'FullVue and Housecall Pro, checked on December 24, 2026',
				head: ['', 'FullVue', 'Housecall Pro'],
				rows: [
					['Quotes signed online', 'Yes', 'Yes'],
					['Customer portal', 'Yes, with a login you give them', 'Yes, by emailed link'],
					['Phone apps', 'Runs in the browser. No iPhone app', 'iPhone and Android, English and Spanish'],
					['Working with no signal', '[Crews can log work](/features/offline-field-app)', 'View only'],
					['Online booking', 'Customers [ask for a day](/features/online-booking), and a two-hour window with Attendance', 'Customers book, including from Google'],
					['Stock on hand, by truck', '[Yes, with Purchasing](/features/inventory)', 'Through QuickBooks or a partner app'],
					['Purchase orders', '[Any trade](/modules/purchasing), with receiving and bills', 'HVAC, plumbing, and electrical packages'],
					['Job costing', '[Yes](/features/job-costing)', 'Yes'],
					['Customer equipment records', '[Yes](/modules/products)', 'Yes'],
					['Counter register', '[Yes](/modules/counter), but it does not charge cards', 'We did not find one'],
					['Renting out equipment', '[Yes](/modules/rentals)', 'We did not find it'],
					['Payroll', 'No', 'An add-on'],
					['QuickBooks', '[Online, one way](/integrations/quickbooks)', 'Online and Desktop']
				],
				note: 'Housecall Pro facts come from [its pricing page](https://www.housecallpro.com/pricing/), trade pages, and help center, read on December 24, 2026. Tell us if something has changed and we will fix it.'
			}
		},
		{
			heading: 'What each one costs',
			body: [
				'Housecall Pro has standard plans for every trade, and separate packages for HVAC, plumbing, and electrical that include purchase orders. It counts users. We count employees.'
			],
			table: {
				caption: 'Price per month',
				head: ['Team', 'FullVue, paid yearly', 'FullVue, paid monthly', 'Housecall Pro standard, paid yearly', 'Housecall Pro trade package, paid monthly'],
				rows: [
					['1', yearlyPlan(set, 1), monthlyPlan(set, 1), '$59', '$79'],
					['5', yearlyPlan(set, 5), monthlyPlan(set, 5), '$149', '$299'],
					['8', yearlyPlan(set, 8), monthlyPlan(set, 8), '$299', '$599'],
					['10', yearlyPlan(set, 10), monthlyPlan(set, 10), '$369', '$799']
				],
				note: `FullVue is Core, Field, Sales, Invoicing, and Purchasing. Customer equipment records, the counter register, rentals with the Assets module they need, and the ledger are extra modules, and all of them bring it to ${yearlyPlan(withExtras, 10)} for 10 people, paid yearly. Housecall Pro is the lowest plan that covers the team: Basic for 1, Essentials for 5, and MAX after that on the standard plans; Basic, then Essentials with extra users, in the trade package. Regular prices before tax, read on December 24, 2026. Special offers are left out.`
			}
		},
		{
			heading: 'Choose Housecall Pro if',
			bullets: [
				'You are one to five people on a standard plan. It costs less.',
				'Homeowners finding you, booking you, and reviewing you is where growth comes from.',
				'You need an iPhone app, payroll, GPS, or QuickBooks Desktop.'
			]
		},
		{
			heading: 'Choose FullVue if',
			bullets: [
				'You want to know what is on every truck, not only what was used on a job.',
				'You are six or more people, or need purchase orders in a trade other than those three.',
				'You also have a counter, a shop, or rental equipment.',
				'You want the ledger in the same system.'
			]
		}
	],
	limitsHeading: 'Where Housecall Pro is ahead of us',
	limits: [
		'Its phone apps are mature and highly rated. We have no iPhone app.',
		'It is far better at being found by homeowners.',
		'It has been around since 2013 and has many more reviews than we do.'
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'Stock by truck and by warehouse.' },
		{ href: '/features/card-payments', label: 'Card payments', why: 'How customers pay you online.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'What an HVAC shop would use.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'What a plumbing shop would use.' },
		{ href: '/compare/jobber', label: 'FullVue and Jobber', why: 'The other one people ask about.' }
	],
	faq: [
		{
			q: 'Does Housecall Pro have inventory?',
			a: 'It has a price book and a report of materials used on jobs. For counting stock on hand, its help center points to QuickBooks Online Plus or a partner app.'
		},
		{
			q: 'Does Housecall Pro have purchase orders?',
			a: 'Yes, since 2026, in its packages for HVAC, plumbing, and electrical companies.'
		},
		{
			q: 'Which one is cheaper?',
			a: 'Housecall Pro for one to five people on a standard plan. FullVue’s field service set from about six people, or from two if you need the trade package. Extra modules can change that.'
		}
	]
} satisfies PageContent;
