import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'field',
	slug: 'field',
	crumb: 'Field',
	metaTitle: 'Field Service Software for Small Crews | FullVue Field',
	metaDescription:
		'Schedule crews, log time, materials and mileage on one daily record, and close out with photos and a signature. Crews can keep logging with no signal.',
	h1: 'Field service software for small crews',
	lead: 'Who goes where, what they did, what they used, and proof that it was finished. Schedule the visit and FullVue makes the day’s record for the crew to fill in, with or without a signal.',
	heroShot: { slug: 'scheduling', alt: 'The FullVue job schedule for the week, with crews on visits' },
	sections: [
		{
			heading: 'Plan the week',
			body: [
				'See visits by day, week, or month, and filter by person, job, or customer. With [Attendance](/modules/attendance), approved time off shows on the same calendar. When it rains, “Shift day” moves everything from one day to another.'
			]
		},
		{
			heading: 'One record for the whole day',
			shot: { slug: 'field', alt: 'A job open on a phone, with its tasks and the hours on each', device: 'phone' },
			bullets: [
				'Start and end times for each person, for each step: travel, work, clean up.',
				'Materials, off the technician’s own truck.',
				'Mileage and extras.',
				'It all lands on the job, ready to [cost](/features/job-costing) and [bill](/modules/invoicing).'
			]
		},
		{
			heading: 'Prove it was finished',
			body: [
				'Turn on close-out and the crew takes photos and the customer signs on the phone before anyone leaves. FullVue keeps who signed and when.'
			]
		},
		{
			heading: 'Keep the customer posted',
			body: [
				'Write your own messages once, such as “technician on the way.” The crew picks one, checks it, and sends it by email, or by text with the [SMS](/modules/sms) module. On a phone, an admin has to allow it first. After the work, FullVue can ask for a Google review.'
			]
		}
	],
	limits: [
		'There is no route planning, map of the day, or live crew location.',
		'Visits do not repeat by themselves. You can add several dates at once.',
		'You open a visit to change it. There is no drag-and-drop board.',
		'Photos and signatures at close-out are off until you switch them on, and you set up your own steps first.',
		'There is no iPhone app. It runs in the browser on any phone.'
	],
	video: { id: 'jeWbM4vBzkE', title: 'Field service in FullVue' },
	related: [
		{ href: '/features/offline-field-app', label: 'Working offline', why: 'What crews can do with no signal.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Stock on every truck.' },
		{ href: '/modules/assets', label: 'Assets', why: 'Vehicle inspections and service dates.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'Installs, service calls, and serial numbers.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'Vans, parts, and basements.' },
		{ href: '/industries/garage-door', label: 'Garage doors', why: 'Springs, openers, and install crews.' }
	],
	faq: [
		{
			q: 'Does it work without a signal?',
			a: 'Yes. Time, materials, mileage, photos, notes, and signatures save on the phone and send later.'
		},
		{
			q: 'Can customers book a visit?',
			a: 'They can [ask for a day](/features/online-booking), and with [Attendance](/modules/attendance) a two-hour window too. Your office confirms the real time.'
		},
		{
			q: 'Does it plan routes?',
			a: 'No. Addresses open in Google Maps, but FullVue does not plan or order the stops.'
		},
		{
			q: 'Can it handle weekly or monthly visits?',
			a: 'Not well. You can add several dates to a job, but visits do not repeat by themselves.'
		}
	]
} satisfies ModuleContent;
