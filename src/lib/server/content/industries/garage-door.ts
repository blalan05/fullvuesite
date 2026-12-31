import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'garage-door',
	crumb: 'Garage doors',
	metaTitle: 'Garage Door Software With Truck Stock | FullVue',
	metaDescription:
		'Schedule installs and repair calls, track springs, openers and panels by truck and warehouse, order what a job needs, and bill it from the same record.',
	h1: 'Garage door software for springs, openers, and two kinds of day',
	lead: 'Mornings are installs that were ordered weeks ago. Afternoons are broken springs. FullVue keeps the ordered doors, the truck stock, and both crews on one schedule.',
	heroShot: { slug: 'scheduling', alt: 'The FullVue job schedule for the week' },
	sections: [
		{
			heading: 'Broken spring, right truck',
			body: [
				'Keep springs by wire size, diameter, and length as separate parts, and set how many of each a truck should carry. Open the part and you see how many are on each truck and in the shop. Used springs come off that truck, ready to bill.'
			]
		},
		{
			heading: 'Doors on order',
			body: [
				'Put the job on the purchase order for a door. You can see when it was promised, whether all the sections arrived, and which installs are waiting. The vendor report shows who delivers when they say they will.'
			]
		},
		{
			heading: 'An install, step by step',
			steps: [
				'Quote the door, the opener, the haul-away, and the hours. The customer signs, and you bill the deposit.',
				'Order the door on the job.',
				'When it arrives, put the install on the schedule with the crew.',
				'The crew logs time and parts, takes photos, and gets a signature.',
				'Send the balance with a payment link.'
			]
		},
		{
			heading: 'Openers with a history',
			body: [
				'Track openers by serial number and each one becomes a [record](/modules/products) for that customer. When they call in three years, you know what is on their ceiling.'
			]
		}
	],
	limits: [
		'It does not configure or price doors from a manufacturer’s catalog.',
		'There is no flat-rate price book.',
		'It does not plan routes.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, springs, and openers by truck.' },
		{ key: 'field', why: 'Installs and calls on one schedule.' },
		{ key: 'sales', why: 'Quotes and deposits.' },
		{ key: 'invoicing', why: 'Bills with a payment link.' },
		{ key: 'purchasing', why: 'Doors ordered on the job.' },
		{ key: 'products', why: 'Every opener you have installed, by customer.' }
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'Levels for each truck.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'What is late, and from whom.' },
		{ href: '/features/online-booking', label: 'Online requests', why: 'For the squeak that can wait.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Another trade that waits on the factory.' },
		{ href: '/industries/appliance-repair', label: 'Appliance repair', why: 'Repair calls and parts.' }
	],
	faq: [
		{
			q: 'Can I track springs by size?',
			a: 'Yes. Each size is its own part, with a count and a target for each truck.'
		},
		{
			q: 'Can I take a deposit?',
			a: 'Yes. Put a payment schedule on the quote and bill the deposit first. Customers can pay by card from a link once your payment account is approved.'
		},
		{
			q: 'Does it price doors from a catalog?',
			a: 'No. You enter the door and its price. A price file from your supplier can update your prices later.'
		}
	]
} satisfies PageContent;
