import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'attendance',
	slug: 'attendance',
	crumb: 'Attendance',
	metaTitle: 'Employee Time Clock and Time Off | FullVue Attendance',
	metaDescription:
		'Clock staff in and out, track time off, flag punches made away from your work locations, and hand your payroll provider a report for the pay period.',
	h1: 'A time clock, time off, and hours you can approve',
	lead: 'People clock in on their phone or on a shared tablet. You fix the odd missed punch, approve the pay period, and send the hours to whoever runs your payroll.',
	sections: [
		{
			heading: 'Clock in anywhere',
			bullets: [
				'An In and Out button on every page, on a phone or a computer.',
				'One tablet for the whole shop, with a PIN for each person. You turn it on in settings.',
				'No signal on your phone? The tap is saved and [sent later](/features/offline-field-app). Keep FullVue open until you have signal, so it keeps the right time. The shared tablet needs a connection.',
				'A punch away from your work locations can be flagged for a manager. It is never blocked.'
			]
		},
		{
			heading: 'Fix time without arguments',
			body: [
				'Employees cannot change their own punches. They send a request with a note, and a manager approves or rejects it. Every change keeps the original time, the reason, and who made it.'
			]
		},
		{
			heading: 'Time off',
			body: [
				'People ask for time off in FullVue, and managers see who is away this week and next on their home page. Each request is checked against the hours they have left.'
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
		'**The pay screen lists people who have punches.** Add salaried staff, and anyone away for the whole period, to the file you send.',
		'There is no direct link to ADP, Gusto, Paychex, or QuickBooks payroll. You upload the file.',
		'While someone is clocked in with FullVue open, and their phone allows it, FullVue saves their location every few minutes. Tell your staff.',
		'Pay rates live in the [HR](/modules/hr) module. Without it, you get hours but not dollars.',
		'Flags for punches away from your work locations are off until you turn them on in settings.',
		'The shared tablet signs in with a register login, which is made in the [Counter](/modules/counter) settings. If you do not use Counter, [ask us](/contact) before you plan on a tablet.',
		'Clocking in does not charge time to a job. People do that on the job itself, and a report shows the gap between the two.'
	],
	related: [
		{ href: '/modules/hr', label: 'HR', why: 'Pay rates, benefits, and employee records.' },
		{ href: '/modules/hiring', label: 'Hiring', why: 'From applicant to employee without retyping.' },
		{ href: '/modules/field', label: 'Field', why: 'Schedule the work itself, not only the people.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'Why hours on a job and hours at work are two things.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'Punched hours beside the time on each job.' }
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
