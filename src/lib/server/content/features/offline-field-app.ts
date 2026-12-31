import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'offline-field-app',
	crumb: 'Working offline',
	metaTitle: 'Offline Field Service App for Crews | FullVue',
	metaDescription:
		'Log time, materials, mileage, notes and closeouts with no signal. FullVue saves them on the phone and sends them when you are back in range.',
	h1: 'A field service app that keeps working with no signal',
	lead: 'Basements, back roads, and steel buildings eat phone signal. FullVue saves the crew’s work on the phone and sends it when the phone is back in range. It runs in the browser on any phone, and saving without a signal comes with Core.',
	heroShot: { slug: 'field', alt: 'A FullVue job open on a phone, with its tasks and hours', device: 'phone' },
	sections: [
		{
			heading: 'What a crew can do with no signal',
			bullets: [
				'**On the job:** time on a task, materials, mileage, extras, and notes.',
				'**Closing out:** mark the visit complete and get the customer’s signature.',
				'**Time clock:** clock in and out. Keep FullVue open until it is sent, so the punch keeps the time it was tapped.',
				'**Selling:** add to a site survey that is already on the phone, or write a quote, if you have Sales.',
				'**Vehicles:** an inspection that was opened while there was signal, if you have Assets and Field.'
			]
		},
		{
			heading: 'The day’s work is already on the phone',
			body: [
				'With Field, when someone signs in or gets signal back, the phone downloads their visits and jobs from yesterday through the next seven days. Losing signal does not sign them out.'
			]
		},
		{
			heading: 'See what is waiting, and type nothing twice',
			body: [
				'A small tag at the top of the screen says how many changes are waiting. Tap it to see each one, and to send them again if something failed.',
				'If the office changed the same record in the meantime, FullVue shows both versions and asks which to keep.'
			]
		}
	],
	limits: [
		'**Send photos on a good signal.** A large photo can stop on a weak one, and what comes after it waits.',
		'There is no iPhone app. iPhone users open FullVue in Safari and can add it to the home screen, where it opens full screen.',
		'On an iPhone, waiting changes go out when FullVue is opened with signal. On Android they can also go out in the background.',
		'Open FullVue once with signal first, so the phone has the app and the week’s work.',
		'Until it sends, the work is only on that phone. If the phone is lost first, so is that work.',
		'Up to 100 photos or 200 MB can wait at a time, whichever comes first.',
		'Invoices, payments, purchasing, stock counts, the counter register, and reports need a connection.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, time, materials, and notes, on or offline.' },
		{ key: 'field', why: 'The schedule, daily field records, mileage, and closeout.' },
		{ key: 'attendance', why: 'The time clock, if you want punches too.' }
	],
	related: [
		{ href: '/modules/field', label: 'Field', why: 'The schedule and the daily record behind all this.' },
		{ href: '/modules/attendance', label: 'Attendance', why: 'Clock in and out, on or offline.' },
		{ href: '/industries/tree-cutting', label: 'Tree service', why: 'Crews who work where there is no signal.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'Basements, vans, and parts.' }
	],
	faq: [
		{
			q: 'Is there an app to install?',
			a: 'FullVue runs in the phone’s browser, and you can add it to the home screen so it opens like an app. There is no iPhone app in the App Store.'
		},
		{
			q: 'What happens if two people change the same job?',
			a: 'FullVue shows both versions and asks whether to keep yours or the one on the server.'
		},
		{
			q: 'Can someone fake their hours by clocking in offline?',
			a: 'An offline punch is marked as offline, and it keeps the time it was tapped if FullVue is open when the signal returns. One that arrives late waits for a manager to approve it.'
		},
		{
			q: 'Does the whole system work offline?',
			a: 'No. Time on a task, parts, miles, and notes do. Photos wait on the phone until you have a good signal. Billing, buying, stock counts, and reports need a connection.'
		}
	]
} satisfies PageContent;
