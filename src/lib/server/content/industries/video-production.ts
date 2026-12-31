import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'video-production',
	crumb: 'Video production',
	metaTitle: 'Gear Checkout for Video Production Companies | FullVue',
	metaDescription:
		'Check cameras, lenses and lights out and back in, plan shoots as jobs, get quotes signed by link, and see crew hours against the price. For small crews.',
	h1: 'Gear checkout and job costing for video production companies',
	lead: 'Most checkout tools track the camera and stop there. FullVue also runs the shoot as a job, with the quote, the crew hours, the rentals, and what you had left at the end.',
	heroShot: { slug: 'rentals', alt: 'The FullVue rentals list with dates and status' },
	sections: [
		{
			heading: 'Who has the 24-70?',
			body: [
				'Keep every camera, lens, light, and case in [one list](/modules/assets) with its serial number and value. Sign gear out to a crew member with the date it is due back. The history stays on the item, so you know who had it when the scratch appeared.'
			]
		},
		{
			heading: 'Rent it out between shoots',
			body: [
				'With [Rentals](/modules/rentals), FullVue refuses a booking if the gear is already rented or signed out to your crew. It does not stop someone signing out gear that is already booked, so check the bookings first. The client signs from a link, and damage goes on the invoice.'
			]
		},
		{
			heading: 'Run the shoot as a job',
			steps: [
				'Quote pre-production, shoot days, and edit hours as separate lines. The client signs from a link.',
				'Bill the deposit.',
				'Create the job from the quote. Assign people and log hours by task.',
				'Add rented gear, travel, and freelancers as costs.',
				'See edit hours against what you quoted, before you agree to a fourth round of changes.'
			]
		},
		{
			heading: 'Keep the team talking',
			body: [
				'Add [Tether](/modules/tether) for group chats, files, and voice notes, with a link to the job a message is about.'
			]
		}
	],
	limits: [
		'It was built for equipment in general, not cameras. There are no kits that check out as one item.',
		'There are no barcode labels or scanning for gear.',
		'It does not make call sheets, shot lists, or edit reviews.',
		'It does not store your footage.'
	],
	modules: [
		{ key: 'core', why: 'Shoots as jobs, with hours and costs.' },
		{ key: 'sales', why: 'Quotes signed by link.' },
		{ key: 'invoicing', why: 'Deposit and balance.' },
		{ key: 'assets', why: 'Cameras, lenses, and lights, and who has them.' },
		{ key: 'rentals', why: 'If you rent gear out.' }
	],
	related: [
		{ href: '/modules/assets', label: 'Assets', why: 'One list of everything you own.' },
		{ href: '/modules/rentals', label: 'Rentals', why: 'Dates are checked before you book.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes and signatures.' },
		{ href: '/modules/attendance', label: 'Attendance', why: 'Hours for staff, ready for payroll.' }
	],
	faq: [
		{
			q: 'Can I scan gear out with a barcode?',
			a: 'No. You pick the item and the person on screen.'
		},
		{
			q: 'Can I check out a whole kit at once?',
			a: 'Not as one item. A rental can hold several units, but each has its own record.'
		},
		{
			q: 'Can I see what a project made?',
			a: 'Yes. Crew hours, freelancers, and rentals land on the job beside the quote.'
		}
	]
} satisfies PageContent;
