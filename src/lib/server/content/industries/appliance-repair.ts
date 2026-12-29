import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'appliance-repair',
	crumb: 'Appliance repair',
	metaTitle: 'Appliance Repair Software With Parts Stock | FullVue',
	metaDescription:
		'Keep each customer’s appliances by serial number, see which parts are on which truck, separate warranty work from paid work, and spot repeat callbacks.',
	h1: 'Appliance repair software that remembers the machine',
	lead: 'The second trip is where the money goes. Look up the model and serial number before you leave, check which truck has the part, and see whether this washer has already had two visits this year.',
	heroShot: { slug: 'products', alt: 'A FullVue product record with its serial number, customer, and sold date' },
	sections: [
		{
			heading: 'Every appliance, by serial number',
			body: [
				'Keep a [record](/modules/products) for each machine: brand, model, serial number, and where it is. Pick the appliance when you open a job, and that job joins its history, so a new technician knows what the last one tried.'
			]
		},
		{
			heading: 'The right part on the right truck',
			body: [
				'Open the control board and see which truck has one. Track a part by serial number and you can see where it came from, which truck it is on, and which customer has it. With [Purchasing](/modules/purchasing) you can move stock between trucks and order parts for the job.'
			]
		},
		{
			heading: 'Warranty, paid, and callbacks',
			bullets: [
				'Give warranty jobs their own category, so you can see them apart from paid work.',
				'If you go back within 30 days, open the new job from the first one. The **Callbacks and Warranty** report then lists the return trip, the job it came back on, and what it cost you.',
				'Add [Customer Support](/modules/support), open the return visits from one ticket, and the ticket shows the labor and parts of each.'
			]
		},
		{
			heading: 'Fill the day',
			body: [
				'Customers can [ask for a visit online](/features/online-booking) and pick a day. With [Attendance](/modules/attendance) they can pick a two-hour window too. You confirm the time and put it on the schedule.'
			]
		}
	],
	limits: [
		'It does not file warranty claims with manufacturers or home warranty companies.',
		'It does not look up models, diagrams, or parts prices.',
		'It does not plan the route for the day.',
		'It does not track warranty dates by itself.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, and parts on each truck.' },
		{ key: 'field', why: 'Schedule, time, photos, and signatures.' },
		{ key: 'invoicing', why: 'Bill on the spot, with a payment link.' },
		{ key: 'products', why: 'Each customer’s appliances.' },
		{ key: 'purchasing', why: 'Move parts between trucks, and order the ones you lack.' }
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'Parts by truck and by warehouse.' },
		{ href: '/modules/field', label: 'Field', why: 'The schedule and the day’s record.' },
		{ href: '/modules/counter', label: 'Counter', why: 'If you sell parts to walk-ins.' },
		{ href: '/industries/computer-repair', label: 'Computer repair', why: 'The same work, on a bench.' },
		{ href: '/industries/garage-door', label: 'Garage doors', why: 'Another trade that lives on truck stock.' }
	],
	faq: [
		{
			q: 'Can I see past repairs on a machine?',
			a: 'Yes. Open the appliance and its Jobs tab lists every job you have logged against it.'
		},
		{
			q: 'Does it file warranty claims?',
			a: 'No. You can keep warranty work in its own category and see what it costs you.'
		},
		{
			q: 'Can customers book their own appointment?',
			a: 'They can ask for a day, and a two-hour window if you have Attendance. Your office confirms the time.'
		}
	]
} satisfies PageContent;
