import type { PageContent } from '#lib/content.ts';
import { FIELD_SERVICE_BUNDLE, yearlyPlan } from '#lib/pricing.ts';

const set = FIELD_SERVICE_BUNDLE.keys;
const withClock = [...set, 'attendance' as const];

export default {
	slug: 'jobber',
	crumb: 'FullVue and Jobber',
	metaTitle: 'Jobber Alternative With Inventory and POS | FullVue',
	metaDescription:
		'FullVue and Jobber side by side: price by team size, stock on trucks, purchase orders and counter sales, plus the jobs that Jobber still does better.',
	h1: 'FullVue and Jobber: which one fits your work?',
	lead: 'Jobber is easier to start with, has phone apps, and suits repeat visits to homes. FullVue goes further into stock, purchasing, a parts counter, and the books. If you sell time, look at Jobber first. If you sell time and parts, read on.',
	heroShot: { slug: 'scheduling', alt: 'The FullVue job schedule for the week, colored by status' },
	sections: [
		{
			heading: 'Side by side',
			table: {
				caption: 'FullVue and Jobber, checked on December 24, 2026',
				head: ['', 'FullVue', 'Jobber'],
				rows: [
					['Quotes signed online', 'Yes', 'Yes'],
					['Visits that repeat', 'No', 'Yes'],
					['Route planning', 'No', 'Yes'],
					['Phone apps', 'Runs in the browser. No iPhone app', 'iPhone and Android'],
					['Customers book online', 'They [ask for a day](/features/online-booking), and a two-hour window with Attendance', 'They book a time'],
					['Two-way texting', '[An add-on we quote](/modules/sms)', 'On the Grow and Plus plans'],
					['Stock by truck and warehouse', '[Yes, with Purchasing](/features/inventory)', 'Through partner apps'],
					['Purchase orders and vendor bills', '[Yes](/modules/purchasing)', 'Through partner apps'],
					['Counter register', '[Yes](/modules/counter), but it does not charge cards', 'We did not find one. It takes cards by phone and card reader'],
					['Renting out equipment', '[Yes](/modules/rentals)', 'We did not find it'],
					['Time clock', 'Yes, with shifts, swaps, and time off', 'Yes, on Connect and up'],
					['QuickBooks Online', '[One way](/integrations/quickbooks): invoices, bills, payments', 'Invoices and payments one way, clients both ways. Connect and up'],
					['Job costing', '[Yes](/features/job-costing)', 'On the Grow and Plus plans'],
					['A full set of books inside', '[Yes](/modules/accounting)', 'A bookkeeping add-on']
				],
				note: 'Jobber facts come from [its pricing page](https://www.getjobber.com/pricing/) and help center, read on December 24, 2026. Tell us if something has changed and we will fix it.'
			}
		},
		{
			heading: 'What each one costs',
			body: [
				'Both include a number of people in the price. Jobber counts users. FullVue counts employees, whether or not they log in.'
			],
			table: {
				caption: 'Price per month, paid yearly',
				head: ['Team', 'FullVue: Core, Field, Sales, Invoicing, Purchasing', 'Jobber Connect', 'Jobber Grow'],
				rows: [
					['1', yearlyPlan(set, 1), '$99', '$149'],
					['5', yearlyPlan(set, 5), '$149', '$229'],
					['10', yearlyPlan(set, 10), '$229', '$299'],
					['15', yearlyPlan(set, 15), '$299', '$399']
				],
				note: `Regular prices before tax, read on December 24, 2026. First-year offers are left out, and paying by the month costs more with both. The two do not include the same things. Ours has purchasing and stock. Theirs has booking, routes, and a time clock. Our time clock, counter register, rentals, machine hours, and ledger are extra modules. With the time clock, FullVue is ${yearlyPlan(withClock, 10)} for 10 people and ${yearlyPlan(withClock, 15)} for 15.`
			}
		},
		{
			heading: 'Choose Jobber if',
			bullets: [
				'You do the same visit every week or month: cleaning, mowing, pool care.',
				'You need an iPhone app.',
				'You are one to five people and do not carry much stock.',
				'You want homeowners to book a time by themselves.'
			]
		},
		{
			heading: 'Choose FullVue if',
			bullets: [
				'Parts and material are a big share of each job, and you want to know where they went.',
				'You buy against jobs and want the order, the delivery, and the bill in one place.',
				'You have a shop, a counter, or rental equipment as well as crews.',
				'You want the quote beside the cost while the job is open, with subs and machine hours counted.'
			]
		},
		{
			heading: 'Moving from Jobber',
			body: [
				'Export your clients from Jobber as a CSV file and [load it into FullVue](/features/moving-your-data). You match the columns on screen. Past jobs, quotes, and invoices do not come over, so download those reports before you close the account.'
			]
		}
	],
	limitsHeading: 'Where Jobber is ahead of us',
	limits: [
		'It has been around since 2011, and its phone apps have thousands of reviews. We are small and new to most people.',
		'It repeats visits and plans routes. We do neither.',
		'It connects to many more apps than we do.'
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'The biggest difference between the two.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'See estimate against actual.' },
		{ href: '/features/offline-field-app', label: 'Working offline', why: 'What crews can do with no signal.' },
		{ href: '/compare/housecall-pro', label: 'FullVue and Housecall Pro', why: 'The other one people ask about.' },
		{ href: '/industries/electrical', label: 'Electrical contractors', why: 'A trade that buys to the job.' }
	],
	faq: [
		{
			q: 'Is FullVue cheaper than Jobber?',
			a: 'Not for a small crew. At one to five people, Jobber’s Connect and Grow plans cost less. Around 10 people they are close, and which is cheaper depends on the plan. Compare what is included, not only the price.'
		},
		{
			q: 'Does Jobber have inventory?',
			a: 'Not built in, going by its plan comparison. Partner apps such as Ply add stock and purchase orders.'
		},
		{
			q: 'Can I try both?',
			a: 'Yes. Both have a 14-day trial with no card. Put one real job with parts through each.'
		}
	]
} satisfies PageContent;
