import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'hvac-heating-cooling',
	crumb: 'HVAC',
	metaTitle: 'HVAC Software With Inventory and Serials | FullVue',
	metaDescription:
		'Track units by serial number from the warehouse to the customer’s site, see stock on every truck, schedule crews and cost each install. Published prices.',
	h1: 'HVAC software that follows the unit, not only the visit',
	lead: 'For small companies that install and service equipment. A furnace has a serial number, a cost, a customer, and a history. FullVue keeps all four together, from the day it arrives to the call you get five years later.',
	heroShot: { slug: 'inventory', alt: 'The FullVue inventory list with quantity, cost, and price' },
	sections: [
		{
			heading: 'From the warehouse to the basement',
			steps: [
				'Receive the unit by serial number, into the shop or straight onto a truck.',
				'Use it on the install. It comes off stock and its cost lands on the job.',
				'It becomes the customer’s [equipment record](/modules/products), with the model, the serial number, and the date.',
				'On the next call, look it up and see everything you have done to it.'
			]
		},
		{
			heading: 'Know what an install cost',
			body: [
				'Labor, equipment, sheet metal, refrigerant, permits, and the crane for the rooftop unit all land on one job. See the total [beside the quote](/features/job-costing) while the crew is still there.'
			]
		},
		{
			heading: 'Crews, trucks, and the schedule',
			body: [
				'Plan the week by person or by job. If you add [Attendance](/modules/attendance), approved time off shows on the same calendar. Technicians log time, parts, notes, and photos, and parts and notes save even with [no signal](/features/offline-field-app). The customer signs before the crew leaves.'
			]
		},
		{
			heading: 'What each truck carries',
			body: [
				'Set levels for capacitors, contactors, filters, and fittings on each truck. Check the list on Friday and see which trucks need parts before Monday.'
			]
		}
	],
	limits: [
		'**There are no maintenance agreements and no repeat tune-up visits.** If those are most of your income, a tool built around them will suit you better.',
		'It does not track warranty dates or refrigerant logs for you. You can add your own fields.',
		'It does not do load calculations.',
		'It does not plan routes.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, truck stock, and serial numbers.' },
		{ key: 'field', why: 'Crew schedule, daily record, and signatures.' },
		{ key: 'sales', why: 'Install quotes signed on a phone.' },
		{ key: 'invoicing', why: 'Deposit and balance.' },
		{ key: 'purchasing', why: 'Units ordered on the job.' },
		{ key: 'products', why: 'Every unit you have installed.' }
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'Serial numbers, trucks, and restocks.' },
		{ href: '/modules/field', label: 'Field', why: 'Scheduling and closeout.' },
		{ href: '/compare/housecall-pro', label: 'FullVue and Housecall Pro', why: 'Side by side, with prices.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'If you do both.' },
		{ href: '/industries/fireplace', label: 'Fireplace and hearth', why: 'Gas units, venting, and a showroom.' }
	],
	faq: [
		{
			q: 'Does it handle maintenance agreements?',
			a: 'No. There are no agreements and no visits that repeat by themselves. With the Accounting module you can set up an invoice that repeats, but someone still schedules each visit.'
		},
		{
			q: 'Can I find a unit by its serial number?',
			a: 'Yes. Units in stock have their own list, and units you have sold are in the Products list, with the customer and history.'
		},
		{
			q: 'Can technicians see our cost on equipment?',
			a: 'That is up to you. Cost and price have their own permissions. The page of a single part shows its cost to anyone who may open parts.'
		}
	]
} satisfies PageContent;
