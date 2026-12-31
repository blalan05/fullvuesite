import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'computer-repair',
	crumb: 'Computer repair',
	metaTitle: 'Computer Repair Shop Software With Parts and POS | FullVue',
	metaDescription:
		'Tickets, customer machines by serial number, parts stock, purchase orders and counter sales in one system for computer repair shops. Priced by team size.',
	h1: 'Computer repair shop software that takes parts seriously',
	lead: 'For shops that fix machines, sell parts over the counter, and build a few as well. Track the customer’s computer by serial number, order the part, do the work, and bill it, all from one stock count.',
	heroShot: { slug: 'counter', alt: 'The FullVue register with items on a ticket' },
	sections: [
		{
			heading: 'A repair, from drop-off to pickup',
			steps: [
				'Look up the customer and the machine. You see its serial number and what you have done to it before.',
				'Start a job for the repair from a template, such as “screen replacement” or “data recovery.”',
				'If the part is not on the shelf, request it from the job. Open the purchase order to see whether it has arrived.',
				'Log the bench time and the parts.',
				'Bill it from the job, and take payment when the customer picks it up.'
			]
		},
		{
			heading: 'Parts you can count on',
			body: [
				'Know what is on the shelf, what it cost, and which repair used it. Track drives and power supplies by serial number, so when one fails you know who has it and when they bought it. More on [inventory](/features/inventory).'
			]
		},
		{
			heading: 'Counter and bench share one list',
			body: [
				'Sell a charger to a walk-in with the [Counter](/modules/counter) register while the bench uses the same stock. Discounts can need a manager’s PIN, and the day closes with one report.'
			]
		},
		{
			heading: 'When the customer calls back',
			body: [
				'Log a [support ticket](/modules/support) against the machine, with the calls, the fix, and the cost of the repeat work.'
			]
		}
	],
	limits: [
		'Parts and labor go on a job, not on the ticket. A ticket holds the story, and points to its jobs.',
		'The register is for walk-in sales. It cannot open a repair job and ring it up, so bill repairs from the job.',
		'The register records a card payment but does not charge the card. You use your own terminal.',
		'It does not connect to remote monitoring tools, parts supplier catalogs, or diagnostic software.',
		'Customers cannot check a repair’s status by ticket number. You can email them from the job, or text them if you add [SMS](/modules/sms), which we quote when you ask.'
	],
	modules: [
		{ key: 'core', why: 'Customers, repair jobs, parts, and serial numbers.' },
		{ key: 'counter', why: 'Walk-in sales of parts and accessories.' },
		{ key: 'invoicing', why: 'Bills for repairs, and receipts for sales.' },
		{ key: 'purchasing', why: 'Parts ordered for a repair.' },
		{ key: 'products', why: 'Each customer’s machines by serial number.' },
		{ key: 'support', why: 'Tickets with due times.' }
	],
	related: [
		{ href: '/compare/repairshopr', label: 'FullVue and RepairShopr', why: 'Side by side, with prices.' },
		{ href: '/modules/counter', label: 'Counter', why: 'The register, and what it does not do.' },
		{ href: '/modules/sms', label: 'SMS', why: 'Tell them it is ready.' },
		{ href: '/industries/appliance-repair', label: 'Appliance repair', why: 'The same work, with a van.' }
	],
	faq: [
		{
			q: 'Can I track a customer’s devices?',
			a: 'Yes, with the Products module: model, serial number, and when you sold or first saw it. Give each job an address, and the unit’s jobs show there too.'
		},
		{
			q: 'Does it print a claim ticket or a label?',
			a: 'You can print a job cover sheet, and QR labels for parts you track by serial number. There is no claim-ticket layout.'
		},
		{
			q: 'Can I bring my data from RepairShopr?',
			a: 'Customers load from a CSV file, and you match the columns yourself. Add your parts in FullVue, and update their prices from a file later. Old tickets and invoices do not come over.'
		},
		{
			q: 'Is it priced per technician?',
			a: 'No. The price covers up to 10 employees, and steps up in fives after that.'
		}
	]
} satisfies PageContent;
