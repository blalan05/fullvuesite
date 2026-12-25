import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'attendance',
	slug: 'attendance',
	crumb: 'Attendance',
	metaTitle: 'Employee Time Clock and Scheduling | FullVue Attendance',
	metaDescription:
		'Clock staff in and out, plan shifts, track time off, flag punches made away from the job site, and hand your payroll provider a clean pay-period report.',
	h1: 'A time clock, a staff schedule, and hours you can approve',
	lead: 'People clock in on their phone or on a shared tablet. You fix the odd missed punch, approve the pay period, and send clean hours to whoever runs your payroll.',
	heroShot: { slug: 'attendance', alt: 'The FullVue week roster, with each employee’s shifts by day' },
	sections: [
		{
			heading: 'Clock in anywhere',
			bullets: [
				'An In and Out button on every page, on a phone or a computer.',
				'One tablet for the whole shop, with a PIN for each person. You turn it on in settings.',
				'No signal on your phone? The tap is saved with the right time and [sent later](/features/offline-field-app). The shared tablet needs a connection.',
				'A punch away from the work site can be flagged for a manager. It is never blocked.'
			]
		},
		{
			heading: 'Fix time without arguments',
			body: [
				'Employees cannot change their own punches. They send a request with a note, and a manager approves or rejects it. Every change keeps the original time, the reason, and who made it.'
			]
		},
		{
			heading: 'Shifts and time off',
			body: [
				'Fill the week from each person’s usual shifts, or edit one day at a time. People are told when their shifts change, and they can offer to swap one with a coworker. Time-off requests are checked against the hours they have left.'
			]
		},
		{
			heading: 'Close the pay period',
			steps: [
				'Check the exceptions: double taps, missing punches, and long shifts.',
				'Compute the period. FullVue turns hours and pay rates into lines for each person, with weekly overtime.',
				'Approve it. The period locks, and reopening it needs a reason.',
				'Send your payroll provider a CSV with the column names they want, or print it.'
			]
		}
	],
	limits: [
		'**It is not payroll.** No tax withholding, pay stubs, direct deposit, or W-2s.',
		'There is no direct link to ADP, Gusto, Paychex, or QuickBooks payroll. You upload the file.',
		'While someone is clocked in with FullVue open, and their phone allows it, FullVue saves their location every few minutes. Tell your staff.',
		'Pay rates live in the [HR](/modules/hr) module. Without it, you get hours but not dollars.',
		'The weekly roster, shift swaps, and flags for punches away from the site are off until you turn them on in settings.',
		'The shared tablet signs in with a register login, which is made in the [Counter](/modules/counter) settings. If you do not use Counter, [ask us](/contact) before you plan on a tablet.',
		'Clocking in does not charge time to a job. People do that on the job itself, and a report shows the gap between the two.'
	],
	related: [
		{ href: '/modules/hr', label: 'HR', why: 'Pay rates, benefits, and employee records.' },
		{ href: '/modules/hiring', label: 'Hiring', why: 'From applicant to employee without retyping.' },
		{ href: '/modules/field', label: 'Field', why: 'Schedule the work itself, not only the people.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'Why hours on a job and hours at work are two things.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'One tablet by the door, and time on each job.' }
	],
	faq: [
		{
			q: 'Does it run payroll?',
			a: 'No. It gives you approved hours and gross pay lines. Your bookkeeper or payroll provider handles taxes and payments.'
		},
		{
			q: 'Will it send hours to my payroll company?',
			a: 'You download a CSV with the column names your provider wants, and upload it there.'
		},
		{
			q: 'Can people change their own time?',
			a: 'No. They ask for a fix and a manager decides. The original tap and the history are kept.'
		},
		{
			q: 'Does it stop someone from clocking in at home?',
			a: 'It can flag the punch so a manager sees it. It does not block it.'
		}
	]
} satisfies ModuleContent;
