import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'products',
	slug: 'products',
	crumb: 'Products',
	metaTitle: 'Customer Equipment Records by Serial | FullVue Products',
	metaDescription:
		'Keep a record of what you sold or installed: the model, serial number, customer, site and sale date, with every change to it and every job done on it since.',
	h1: 'A record of every unit your customers own',
	lead: 'A customer calls about the machine you sold three years ago. Look up the serial number and see when it was sold, how it was built, what has changed, and every job done on it since. This is not a price list: parts and prices live in [inventory](/features/inventory).',
	heroShot: { slug: 'products', alt: 'A FullVue product record with its serial number, customer, and sold date' },
	sections: [
		{
			heading: 'Look up any unit',
			body: [
				'Search by name from any screen, find a serial number on the Products page, or open the customer and see everything they own.'
			]
		},
		{
			heading: 'Record how it was built',
			body: [
				'Set up your own types and fields. A trailer builder might use axle, tire size, and floor material. An HVAC shop might use model, refrigerant, and filter size.'
			]
		},
		{
			heading: 'Keep the history when something changes',
			body: [
				'When you swap a part, FullVue keeps the old value with its date and the job that changed it. Add notes to the record as you go.'
			]
		},
		{
			heading: 'Let serial numbers do the typing',
			body: [
				'Sell a part that you track by serial number and FullVue creates the record for you, with the customer, location, and date.'
			]
		}
	],
	limits: [
		'**Use Make Changes, not Edit, to update how a unit was built.** Pick the date of the change before you save.',
		'It does not track warranties or remind you when service is due. You can add a field for the date, but nothing watches it.',
		'It only holds units you have sold or installed, not ones still in stock.',
		'You set up types and fields first. Plan an hour for that.',
		'Customers cannot see their units in the portal.'
	],
	related: [
		{ href: '/modules/support', label: 'Customer Support', why: 'Log a problem against the exact unit.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Track the same serial number before the sale.' },
		{ href: '/modules/counter', label: 'Counter', why: 'Sell serial-numbered items at the register.' },
		{ href: '/industries/appliance-repair', label: 'Appliance repair', why: 'What is in each customer’s kitchen.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'Every unit you have installed.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'Every unit that left the building.' }
	],
	faq: [
		{
			q: 'Is this where I keep my price list?',
			a: 'No. Parts and prices are in Inventory, which comes with Core. Products is for units your customers already have.'
		},
		{
			q: 'Does it track warranties?',
			a: 'No. You can add a field for the date, but nothing reminds you.'
		},
		{
			q: 'Do I have to type in every unit?',
			a: 'Not if you track the part by serial number: selling it creates the record. Otherwise, yes.'
		}
	]
} satisfies ModuleContent;
