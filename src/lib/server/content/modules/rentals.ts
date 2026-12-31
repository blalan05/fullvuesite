import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'rentals',
	slug: 'rentals',
	crumb: 'Rentals',
	metaTitle: 'Equipment Rental Software for Small Shops | FullVue',
	metaDescription:
		'Take reservations for your trailers, lifts and machines, check gear out, and bill the time. Copy a link, send it, and the customer types their name to sign.',
	h1: 'Equipment rental software for shops that also do the work',
	lead: 'Book your trailers, lifts, or machines out to customers without promising the same one twice. Check it out, see who has it and when it is due, and bill the time. Your own jobs and your rentals share one list of equipment.',
	heroShot: { slug: 'rentals', alt: 'The FullVue rentals list with status, customer, and dates' },
	sections: [
		{
			heading: 'No double bookings',
			body: [
				'FullVue refuses a booking if the unit is already rented for those dates, signed out to an employee until then, or named on a job’s time entry in that window. It checks when you book a rental, not when you hand a unit to an employee. Set day, week, and month rates, and the shortest and longest rental you allow.'
			]
		},
		{
			heading: 'The customer confirms on their phone',
			body: [
				'Copy a private link and send it from your own email or phone. The customer sees the equipment, the dates, and an estimate, and types their name to sign. No login needed.'
			]
		},
		{
			heading: 'Out, back, and billed',
			steps: [
				'Check it out. Add the rentals widget to your home page to see what is due for pickup and due back today.',
				'When a unit comes back, press Invoice. Time is billed from checkout to that moment, and you can add any damage as its own line.',
				'Then open Edit rental and set its status to Returned.'
			]
		},
		{
			heading: 'What about cranes and lifting equipment?',
			body: [
				'Crane and rigging companies can use Rentals to keep a crane, a lift, or rigging gear from being booked twice, and [Assets](/modules/assets) to keep service dates with each machine. The walk-around inspection form also needs [Field](/modules/field). FullVue does not make lift plans, track operator tickets, or dispatch cranes.'
			]
		}
	],
	limits: [
		'**A late unit is not held back.** Check what is overdue before you promise it to the next customer.',
		'**Use day, week, and month rates.** A flat fee is charged for each day the unit is out.',
		'Customers cannot book from your website. You start the booking and send the link.',
		'It does not add sales tax to rental invoices yet. If you charge tax on rentals, add it by hand.',
		'There is no screen for deposits or late fees.',
		'Every unit is its own record, so it does not suit counting out 200 identical chairs.',
		'It needs the [Assets](/modules/assets) module, where your equipment is listed. To bill rentals you also need [Invoicing](/modules/invoicing).'
	],
	related: [
		{ href: '/modules/assets', label: 'Assets', why: 'Where your rental units live.' },
		{ href: '/modules/counter', label: 'Counter', why: 'Sell parts and supplies at the same desk.' },
		{ href: '/industries/landscaping', label: 'Landscaping', why: 'Machines that work your jobs and rent out between them.' },
		{ href: '/industries/video-production', label: 'Video production', why: 'Rent out camera gear between shoots.' }
	],
	faq: [
		{
			q: 'Can two people book the same trailer?',
			a: 'No. FullVue refuses the second booking for the same dates.'
		},
		{
			q: 'Can customers book online by themselves?',
			a: 'Not from an open catalog. You start the booking and send a link, and they sign it without a login.'
		},
		{
			q: 'Does it bill for damage?',
			a: 'You add it. FullVue bills the time, and you add the damage to the invoice as its own line.'
		},
		{
			q: 'Do I need the Assets module as well?',
			a: 'Yes. Your rental units are listed there. You also need Invoicing to bill them.'
		}
	]
} satisfies ModuleContent;
