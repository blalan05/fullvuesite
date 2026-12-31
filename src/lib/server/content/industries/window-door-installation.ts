import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'window-door-installation',
	crumb: 'Windows and doors',
	metaTitle: 'Window and Door Installer Software | FullVue',
	metaDescription:
		'Quote each opening, place the factory order against the job, see when it is due and received, and schedule measure and install crews around the real date.',
	h1: 'Software for window and door installers who wait on the factory',
	lead: 'You sell it in March, the factory ships it in May, and the crew needs to know the week before. FullVue ties the order, the delivery, and the install date to one job.',
	heroShot: { slug: 'forecasting', alt: 'A FullVue timeline with jobs and the purchase orders they wait for' },
	sections: [
		{
			heading: 'Quote opening by opening',
			body: [
				'Give each opening its own line, with the unit, the trim, and the hours. Choose which lines the customer sees. They sign from a link, and you bill the deposit.'
			]
		},
		{
			heading: 'The factory order is part of the job',
			body: [
				'Put the job on the purchase order, with the date the factory promised. When a truck shows up with nine of ten units, receive the nine. The purchase order shows what is still missing.'
			]
		},
		{
			heading: 'Dates that move together',
			body: [
				'In [Forecasting](/modules/forecasting), link the install to the delivery. When the factory slips two weeks, change one date and see which installs move and what they are worth.'
			]
		},
		{
			heading: 'Measure, install, come back',
			body: [
				'Schedule the measure and the install as separate visits on the same job. Crews log time and photos of each opening, and the customer signs. If you have to come back for a broken sash within 30 days, open a new job from the first one and the **Callbacks and Warranty** report counts it.'
			]
		}
	],
	limits: [
		'It does not configure windows or price them from a manufacturer’s catalog.',
		'It does not send orders to the factory electronically. Fill in Ship Via on the purchase order, and email it from FullVue.',
		'It does not draw openings or elevations.',
		'It does not track warranty dates.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, and stock.' },
		{ key: 'sales', why: 'Quotes by opening, with a deposit.' },
		{ key: 'purchasing', why: 'Factory orders on the job.' },
		{ key: 'field', why: 'Measure and install crews.' },
		{ key: 'invoicing', why: 'Deposit and balance.' },
		{ key: 'forecasting', why: 'Installs that move with deliveries.' }
	],
	related: [
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Orders, partial deliveries, and bills.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes your customers sign online.' },
		{ href: '/industries/garage-door', label: 'Garage doors', why: 'Ordered doors and truck stock.' },
		{ href: '/industries/cabinetry', label: 'Cabinet shops', why: 'Another trade with an install date.' },
		{ href: '/industries/remodeling', label: 'Remodeling and trade contractors', why: 'When windows are one part of the job.' }
	],
	faq: [
		{
			q: 'Can I see which jobs are waiting on a delivery?',
			a: 'Yes, if you request the units from the job. Job Purchase Gaps lists the requests that are not ordered or not all here, and the lead time report shows which orders are late.'
		},
		{
			q: 'Does it price windows from my supplier’s catalog?',
			a: 'No. You enter the unit and its price from your supplier’s quote.'
		},
		{
			q: 'Can I schedule the measure and the install separately?',
			a: 'Yes. A job can have as many visits as you need.'
		}
	]
} satisfies PageContent;
