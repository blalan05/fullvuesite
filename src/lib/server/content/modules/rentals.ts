import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'rentals',
	slug: 'rentals',
	crumb: 'Rentals',
	metaTitle: 'Equipment Rental Software for Small Shops | FullVue',
	metaDescription:
		'Take reservations without booking a unit twice, check gear out and in, and bill time and damage. Send a link and the customer signs from their phone.',
	h1: 'Equipment rental software for shops that also do the work',
	lead: 'Book your trailers, lifts, or machines out to customers without promising the same one twice. Check it out, take it back, and bill the time and any damage. Your own jobs and your rentals share one list of equipment.',
	heroShot: { slug: 'rentals', alt: 'The FullVue rentals list with status, customer, and dates' },
	sections: [
		{
			heading: 'No double bookings',
			body: [
				'FullVue refuses a booking if the unit is already rented for those dates, signed out to an employee until then, or named on a job’s time entry in that window. It also refuses to hand a unit to an employee while it is out on a rental, but there it does not look at rentals booked for later. Set day, week, and month rates, and the shortest and longest rental you allow.'
			]
		},
		{
			heading: 'The customer confirms on their phone',
			body: [
				'Send a private link. The customer sees the equipment, the dates, and an estimate, and signs. No login needed.'
			]
		},
		{
			heading: 'Out, back, and billed',
			steps: [
				'Check it out. Add the rentals widget to your home page to see what is due for pickup and due back today.',
				'Take it back. Mark each unit as good, damaged, or lost, with a cost and notes.',
				'Make the invoice from the same window. Time is billed from actual checkout to actual return, and damage is its own line.'
			]
		},
		{
			heading: 'What about cranes and lifting equipment?',
			body: [
				'Crane and rigging companies can use Rentals to keep a crane, a lift, or rigging gear from being booked twice, and [Assets](/modules/assets) to keep inspection papers and service dates with each machine. The walk-around inspection form also needs [Field](/modules/field). FullVue does not make lift plans, track operator tickets, or dispatch cranes.'
			]
		}
	],
	limits: [
		'Customers cannot book from your website. You start the booking and send the link.',
		'It does not add sales tax to rental invoices yet. If you charge tax on rentals, add it by hand.',
		'You set the deposit on the rental, and the customer can pay it by card from the link once your payment account is approved. Late fees are set for each type of equipment.',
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
			a: 'Yes. Enter the cost at return and it goes on the invoice.'
		},
		{
			q: 'Do I need the Assets module as well?',
			a: 'Yes. Your rental units are listed there. You also need Invoicing to bill them.'
		}
	]
} satisfies ModuleContent;
