import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'plumbing',
	crumb: 'Plumbing',
	metaTitle: 'Plumbing Software With Truck Inventory | FullVue',
	metaDescription:
		'Know what is on each truck, buy to the job, sketch the pipe run for cut lengths and a parts list, and bill the time and materials that were really used.',
	h1: 'Plumbing software for shops that live out of their trucks',
	lead: 'The parts that leave the van and never reach the bill are your profit. FullVue counts stock on every truck, puts what was used on the job, and keeps working in the basement where there is no signal.',
	heroShot: { slug: 'field', alt: 'A FullVue job open on a phone, with its tasks and hours', device: 'phone', caption: 'The job on a phone: tasks, hours, and notes.' },
	sections: [
		{
			heading: 'Stock on every truck',
			body: [
				'Set what each van should carry. The plumber sees what is on board and what is low, and asks for a restock from the phone. A part used on a job comes off that van, lands in the job’s cost, and is ready to bill. More on [inventory](/features/inventory).'
			]
		},
		{
			heading: 'Sketch the run, get the parts',
			body: [
				'With [Fittings](/modules/fittings), draw a PEX, copper, drain, or gas run on a tablet and read off the cut lengths. It flags a missing vent or a pipe that looks too small, and puts the fittings and pipe on your quote for you to price. Fittings is not in the total below. We quote it when you ask.'
			]
		},
		{
			heading: 'A water heater job, start to finish',
			steps: [
				'Quote the heater, the fittings, and the hours. The customer signs on a phone.',
				'Order the heater on the job if it is not in the shop.',
				'Schedule the visit. The crew gets a record for the day.',
				'Log time, parts, and miles, even with no signal. Take a photo and get a signature.',
				'Pull it into the invoice and send a payment link.'
			]
		},
		{
			heading: 'New builds and remodels',
			body: [
				'Bill the deposit, rough-in, and finish as separate invoices from one quote. See the job’s cost against the estimate before the last bill goes out.'
			]
		}
	],
	limits: [
		'There is no flat-rate price book. You can build your own packages.',
		'There are no service agreements or repeat visits.',
		'It does not plan routes or show trucks on a map.',
		'Fittings suits small residential runs. It is a second pair of eyes, not a code approval.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, and stock on each van.' },
		{ key: 'field', why: 'The schedule, the day’s record, and signatures.' },
		{ key: 'sales', why: 'Quotes signed on a phone.' },
		{ key: 'invoicing', why: 'Bills with a payment link.' },
		{ key: 'purchasing', why: 'Heaters and fixtures ordered on the job.' }
	],
	related: [
		{ href: '/modules/fittings', label: 'Fittings', why: 'Cut lengths and a parts list from a sketch.' },
		{ href: '/features/offline-field-app', label: 'Working offline', why: 'What works in a basement.' },
		{ href: '/features/online-booking', label: 'Online requests', why: 'For the calls that can wait.' },
		{ href: '/compare/housecall-pro', label: 'FullVue and Housecall Pro', why: 'Side by side, with prices.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'If you do both.' }
	],
	faq: [
		{
			q: 'Can my plumbers see what is on another truck?',
			a: 'Yes, if you allow it. Open the part and it lists how many are on each truck and in the shop.'
		},
		{
			q: 'Does it have a flat-rate book?',
			a: 'No. You can price packaged work, such as a standard toilet swap, but it does not come with a price book.'
		},
		{
			q: 'Does it work in a basement with no signal?',
			a: 'Yes. Time, parts, photos, and signatures save on the phone and send later.'
		}
	]
} satisfies PageContent;
