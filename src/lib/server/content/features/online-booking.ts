import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'online-booking',
	crumb: 'Online requests',
	metaTitle: 'Online Service Request Form for Contractors | FullVue',
	metaDescription:
		'Give customers a page to ask for a visit, a day and a two-hour window. Your office confirms the real time and starts the job from the request.',
	h1: 'Let customers ask for a visit online, while you keep the schedule',
	lead: 'A page with your logo where anyone can say what they need and which day suits them. You confirm the real time. The request page is part of Core.',
	heroShot: { slug: 'booking', alt: 'The page a customer fills in to request a visit, with details and preferred date' },
	sections: [
		{
			heading: 'What the customer does',
			steps: [
				'Opens your page from a button on your website, a text, or an email. No login.',
				'Fills in their name, contact details, and what they need.',
				'Picks a day, and a two-hour window if you have set your company hours.',
				'Gets a request number.'
			]
		},
		{
			heading: 'What your office does',
			body: [
				'Requests land in one list. Assign one, add private notes, and start a job from it, or a quote or a ticket if you have [Sales](/modules/sales) or [Customer Support](/modules/support). What they wrote is copied across. You pick the customer, or add a new one, and save.'
			]
		},
		{
			heading: 'You set the rules',
			body: [
				'Choose how much notice you need, how far ahead people can ask, and which kinds of work to list.'
			]
		}
	],
	limits: [
		'**It is a request, not a booking.** Nothing goes on your schedule until someone puts it there.',
		'**It does not alert you.** Nobody gets an email or a text when a request comes in, so check the list during the day.',
		'It is off until you turn it on.',
		'**The two-hour windows need [Attendance](/modules/attendance),** where company hours are set. With Core alone, customers pick a day and you agree the time.',
		'With [Field](/modules/field) too, a window closes once two visits overlap it. One visit does not close it.',
		'You link to it from your website. It cannot be placed inside another page.',
		'It does not take photos, prices, or deposits.'
	],
	modules: [
		{ key: 'core', why: 'The request page, the list of requests, and the jobs they turn into.' },
		{ key: 'attendance', why: 'Your company hours, so customers can pick a two-hour window.' },
		{ key: 'field', why: 'Crew visits, so a window with two or more cannot be picked.' }
	],
	related: [
		{ href: '/modules/field', label: 'Field', why: 'Put the confirmed visit on the schedule.' },
		{ href: '/modules/sms', label: 'SMS', why: 'Text the customer the real time.' },
		{ href: '/industries/appliance-repair', label: 'Appliance repair', why: 'A steady stream of short visits.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'For the calls that can wait until tomorrow.' }
	],
	faq: [
		{
			q: 'Can customers put themselves on my calendar?',
			a: 'No. They ask for a day and a window, and you confirm it.'
		},
		{
			q: 'Can I put it on my website?',
			a: 'Yes, as a link or a button that opens the page.'
		},
		{
			q: 'Will I get an email when someone asks for a visit?',
			a: 'Not today. Someone has to look at the list of requests.'
		},
		{
			q: 'Does it cost extra?',
			a: 'The request page is part of Core. Letting customers pick a two-hour window takes Attendance, and blocking busy ones takes Field.'
		}
	]
} satisfies PageContent;
