import type { ModuleKey } from '#lib/catalog.ts';
import type { PageContent } from '#lib/content.ts';
import {
	annualPrice,
	BASE_EMPLOYEES,
	dollars,
	FIELD_SERVICE_BUNDLE,
	FULL_SUITE_BUNDLE,
	perMonthBilledAnnually
} from '#lib/pricing.ts';

const TEAM_SIZES = [BASE_EMPLOYEES, 15, 25, 50];

const priceRow = (label: string, keys: ModuleKey[]): string[] => [
	label,
	...TEAM_SIZES.map((size) => dollars(annualPrice(keys, size)))
];

const fieldService = annualPrice(FIELD_SERVICE_BUNDLE.keys);

export default {
	slug: 'erp',
	crumb: 'What an ERP costs',
	metaTitle: 'What Does ERP Cost a Small Business? | FullVue',
	metaDescription:
		'When a small shop needs an ERP, when it does not, and what it costs. FullVue Core is $1,500 a year; a five-module field service set is $2,900 for up to 10.',
	h1: 'What an ERP costs a small business, and when you need one',
	lead: 'ERP is a big-company name for a simple idea: one program for the whole business, so nobody types the same thing twice. Here is how to tell if you need one, and what ours costs at your size.',
	heroShot: { slug: 'landing', alt: 'The FullVue home page with shortcuts, announcements, and money owed by age' },
	sections: [
		{
			heading: 'What it replaces',
			body: [
				'Most small shops run on a quoting tool, a calendar, a parts spreadsheet, a stack of paper time cards, and QuickBooks. Each one is fine. The trouble is the gaps between them, where parts go unbilled and nobody knows if a job made money.',
				'An ERP keeps quotes, jobs, stock, orders, time, and invoices in one place, so each step starts from the last one.'
			]
		},
		{
			heading: 'You probably need one if',
			bullets: [
				'The same customer, part, or job number gets typed into two or more programs.',
				'You find out a job lost money weeks after it was billed.',
				'Someone drives back for a part because nobody knew the shelf was empty.',
				'An invoice waits on a time card or a parts list that is in a truck.',
				'Only one person knows how it all fits together.'
			]
		},
		{
			heading: 'You probably do not need one yet if',
			bullets: [
				'You work alone, with a few invoices a month and no stock.',
				'You only need a calendar and a way to take payment.',
				'You are happy with QuickBooks and a clipboard, and nothing falls through.'
			]
		},
		{
			heading: 'What FullVue costs at your size',
			table: {
				caption: 'Price per year for the whole company, billed annually',
				head: ['Set of modules', ...TEAM_SIZES.map((size) => `${size} employees`)],
				rows: [
					priceRow('**Core** alone', ['core']),
					priceRow(
						'**Field service**: Core, Field, Sales, Invoicing, Purchasing',
						FIELD_SERVICE_BUNDLE.keys
					),
					priceRow(
						`**Full Suite**: ${FULL_SUITE_BUNDLE.keys.length} modules, all on the price list but Signage and 3D Printing`,
						FULL_SUITE_BUNDLE.keys
					)
				],
				note: `${BASE_EMPLOYEES} or fewer employees pay the first column. The field service set works out to about ${dollars(perMonthBilledAnnually(fieldService))} a month. Paying month to month costs 12.5% more. Over 50 people, [ask us](/contact). Try your own mix on the [pricing page](/pricing).`
			}
		},
		{
			heading: 'What else to budget for',
			body: [
				'The subscription is the easy part to plan. The real cost of any new system is your own time.'
			],
			bullets: [
				'**Getting your lists in.** Customers, vendors, parts, and employees load from spreadsheets. You match the columns on screen. Cleaning up the spreadsheets first takes longer than loading them.',
				'**Agreeing on how you work.** Decide which steps a job goes through and who may see prices.',
				'**A few weeks of habits.** Pick one crew or one kind of job and start there.',
				'**Card fees**, if you take cards. Online payments run on FoundTech Payments, our card service, which charges a fee on each one.'
			]
		},
		{
			heading: 'How to start small',
			steps: [
				'Open a [free trial](/trial) and follow one sample job from quote to invoice.',
				'Pick the one gap that costs you the most: unbilled parts, slow invoices, or jobs that go quiet.',
				'Buy Core and the module that closes that gap.',
				'Add the next one when the first is a habit. Your data is already there.'
			]
		}
	],
	limitsHeading: 'What it will not do',
	limits: [
		'It does not run payroll or file payroll taxes. It gives you the hours for whoever does.',
		'It is not built for repeat visits, such as weekly cleaning routes.',
		'There is no iPhone app. FullVue runs in the browser on any phone, and you can add it to the home screen.',
		'You load your own customers, vendors, parts, and employees from spreadsheets. If you want us to do it, we quote that first. Old jobs, quotes, and paid invoices cannot be moved.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, vendors, parts, and permissions.' },
		{ key: 'sales', why: 'Quotes your customers can sign online.' },
		{ key: 'invoicing', why: 'Bills built from the work that was done.' },
		{ key: 'purchasing', why: 'Orders, receiving, and vendor bills.' }
	],
	related: [
		{ href: '/pricing', label: 'Price calculator', why: 'Your modules and your team size.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'How a job’s real cost adds up.' },
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on each machine costs, and what to charge.' },
		{ href: '/integrations/quickbooks', label: 'QuickBooks Online', why: 'Keep your books where they are.' },
		{ href: '/features/moving-your-data', label: 'Moving your data', why: 'What loads from a file, and what stays behind.' },
		{ href: '/industries', label: 'Industries', why: 'What your trade would use, and what it would not.' },
		{ href: '/compare', label: 'Comparisons', why: 'FullVue beside the names you know.' }
	],
	faq: [
		{
			q: 'Is QuickBooks an ERP?',
			a: 'Not really. QuickBooks is built around the books. An ERP starts with the work, such as quotes, jobs, stock, and time, and passes the money side to the books. FullVue can [send invoices and bills to QuickBooks Online](/integrations/quickbooks) or keep the books itself.'
		},
		{
			q: 'Do I pay for each user?',
			a: 'No. The price goes by how many employees you have, in steps of five above ten. Everyone can have a login.'
		},
		{
			q: 'Is there a setup fee or a long contract?',
			a: 'There is no setup fee on the price list. You pay by the month or by the year, and the plan renews until you tell us to stop. Tell us any time before a month ends, or 30 days before a year ends.'
		},
		{
			q: 'What if it does not work out?',
			a: 'An admin can download your main records as spreadsheets, with your uploaded files, at any time. If you leave, ask within 30 days and we will send you a copy.'
		}
	]
} satisfies PageContent;
