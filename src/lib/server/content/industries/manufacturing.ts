import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'manufacturing',
	crumb: 'Manufacturing',
	metaTitle: 'Software for Small Manufacturers | FullVue',
	metaDescription:
		'For small companies that build, sell and support their own product: parts lists, stock builds, purchasing, serial numbers and support in one system.',
	h1: 'Software for small manufacturers who also answer the phone',
	lead: 'You design it, build it, ship it, and get the call when something breaks. FullVue follows a unit from the parts on the shelf to the customer who owns it, and the jobs you do on it afterward.',
	heroShot: { slug: 'products', alt: 'A FullVue product record with its serial number, customer, and sold date' },
	sections: [
		{
			heading: 'Build for stock, or build to order',
			body: [
				'Keep a parts list for each thing you make, under the same name as the finished part. A stock job uses up those parts and puts the finished unit on the shelf. A customer’s order runs as a job with its own quote, tasks, and cost.'
			]
		},
		{
			heading: 'Follow each unit by its serial number',
			bullets: [
				'See what a unit was built from, and what it was used in.',
				'When a unit with a serial number leaves your stock on a customer’s job or a counter sale, FullVue makes a [record](/modules/products) with the customer, the date, and the serial number.',
				'Record how each one was built: your own fields for options, sizes, and versions.',
				'Later, look up any unit and see every change and every job.'
			]
		},
		{
			heading: 'Support what you sold',
			body: [
				'Log a [support ticket](/modules/support) against the exact unit, with a due time and an owner. Put the repair job on the ticket and you can see what that problem has cost you.'
			]
		},
		{
			heading: 'Keep the floor moving',
			bullets: [
				'Request parts for the build, and see which ones are not ordered or not in yet with **Job Purchase Gaps**.',
				'Add [Production Meetings](/modules/production-meeting) and the agenda builds itself from your open jobs by department.',
				'Add [Forecasting](/modules/forecasting) and, when you move a late delivery, you see which builds miss their date.'
			]
		},
		{
			heading: 'Who runs on it today',
			body: [
				'A 27-person company that builds CNC cutting tables has run its day on FullVue since 2023.'
			]
		}
	],
	limits: [
		'It does not plan material for you. There is no MRP run that turns orders into purchase orders.',
		'Parts lists are one level deep.',
		'There are no routings or work centers.',
		'It does not track warranty dates.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, parts lists, stock, and serial numbers.' },
		{ key: 'sales', why: 'Quotes and signatures.' },
		{ key: 'invoicing', why: 'Deposits, progress bills, and the balance.' },
		{ key: 'purchasing', why: 'Parts ordered against a build.' },
		{ key: 'products', why: 'Every unit you have shipped.' },
		{ key: 'support', why: 'Tickets against the unit.' }
	],
	related: [
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'If you build to other people’s drawings.' },
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on each machine costs, and what to charge.' },
		{ href: '/modules/3d-printing', label: '3D Printing', why: 'If some of your parts come off a printer.' },
		{ href: '/modules/hiring', label: 'Hiring', why: 'When you need more hands on the floor.' },
		{ href: '/erp', label: 'What an ERP costs', why: 'A plain answer, with prices.' }
	],
	faq: [
		{
			q: 'Is this an MRP system?',
			a: 'No. It knows what a unit is made of, what you have, and which requested parts have not arrived. It does not plan purchases for you.'
		},
		{
			q: 'Can I trace a bad part to the units it went into?',
			a: 'If you track that part by serial number, yes: you can see what each one was used in. For lots, you can open a serial-numbered unit and see which lots it was built from. There is no list that starts from a lot and shows every job that used it.'
		},
		{
			q: 'Do my customers see their units?',
			a: 'Not in the portal. Your team looks them up.'
		}
	]
} satisfies PageContent;
