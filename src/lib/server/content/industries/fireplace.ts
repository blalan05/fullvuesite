import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'fireplace',
	crumb: 'Fireplace and hearth',
	metaTitle: 'Fireplace and Hearth Store Software | FullVue',
	metaDescription:
		'Sell from the showroom, order the unit and venting, schedule the install, and service it for years. Counter, stock, jobs and chimney work in one system.',
	h1: 'Software for hearth stores that sell, install, and service',
	lead: 'A hearth store is three businesses: a showroom, an install crew, and a service department. FullVue runs all three from one list of customers and one stock count.',
	heroShot: { slug: 'counter', alt: 'The FullVue register with items on a ticket' },
	sections: [
		{
			heading: 'The showroom',
			body: [
				'Ring up pellets, gaskets, and tools at the [Counter](/modules/counter). Quote a stove or an insert with its venting and labor, and get it signed on the spot. Add [Signage](/modules/signage) and put prices on a TV by the display. It is not counted in the price below.'
			]
		},
		{
			heading: 'The install',
			steps: [
				'Take a deposit on the signed quote.',
				'Order the unit, the liner, and the cap on the job.',
				'See what has arrived, then put the crew on the schedule.',
				'The crew logs time, parts, and photos, and the customer signs.',
				'Track the unit by serial number, and it goes on the customer’s record.'
			]
		},
		{
			heading: 'Chimney sweeping and service',
			body: [
				'Schedule sweeps and repairs, record what was found with photos, and bill from the same job. Parts come off the truck that used them. Chimney companies without a showroom can leave the Counter module off.',
				'FullVue does not send a yearly sweep reminder, and it has no built-in inspection form.'
			]
		},
		{
			heading: 'Season after season',
			body: [
				'Look up what each home has, when you installed it, and what you have done since. Before the fall rush, check **Dead and Slow Stock** to see which units have been on the floor too long.'
			]
		}
	],
	limits: [
		'The register records a card payment but does not charge the card. You use your own terminal.',
		'There are no yearly reminders or repeat visits.',
		'It does not size venting or make inspection reports to a standard.',
		'It does not configure units from a manufacturer’s catalog.'
	],
	modules: [
		{ key: 'core', why: 'Customers, jobs, and stock in the store and on trucks.' },
		{ key: 'counter', why: 'The showroom register.' },
		{ key: 'sales', why: 'Quotes for units and installs.' },
		{ key: 'field', why: 'Install and sweep crews.' },
		{ key: 'invoicing', why: 'Deposit and balance.' },
		{ key: 'purchasing', why: 'Special orders on the job.' },
		{ key: 'products', why: 'What each home has, by serial number.' }
	],
	related: [
		{ href: '/modules/counter', label: 'Counter', why: 'What the register does.' },
		{ href: '/modules/signage', label: 'Signage', why: 'Prices on a screen by the display.' },
		{ href: '/modules/products', label: 'Products', why: 'Every unit you have installed.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'If you do heating as well.' }
	],
	faq: [
		{
			q: 'Can one customer have a counter sale, an install, and a service visit?',
			a: 'Yes, all on one customer record.'
		},
		{
			q: 'Will it remind customers about their yearly sweep?',
			a: 'Not today. You can list past jobs and contact people yourself.'
		},
		{
			q: 'We only do chimneys. Is this for us?',
			a: 'It can be. Core, Field, and Invoicing cover scheduling, photos, signatures, and billing. If you rely on yearly reminders, a sweep-only tool may suit you better.'
		}
	]
} satisfies PageContent;
