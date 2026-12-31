import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'planner',
	slug: 'planner',
	crumb: 'Planner',
	metaTitle: 'Personal Work Calendar and Reminders | FullVue Planner',
	metaDescription:
		'A personal calendar for blocking out your day, with reminders, laid over the jobs, to-dos and time off already in FullVue. It adds $50 a year for up to 10.',
	h1: 'Your own work calendar, laid over the jobs',
	lead: 'Block out time to quote, order, or call people back. Your job assignments, to-do dates, and time off already show on the same page, so you can see where the gaps really are.',
	heroShot: { slug: 'planner', alt: 'The FullVue planner for a week, with blocks of time and to-dos' },
	sections: [
		{
			heading: 'Block time for real work',
			body: [
				'Click an empty slot and give it a title, or tie the block to a job, a task, a quote, or a to-do. Jobs and to-dos open from the block with one click.'
			]
		},
		{
			heading: 'Get reminded',
			body: ['Choose a reminder from 5 to 60 minutes before. Job assignments can have one too.']
		},
		{
			heading: 'Turn a finished block into job time',
			body: [
				'Mark a block for a job task as done and FullVue offers to log the time on that job, already filled in.'
			]
		}
	],
	limits: [
		'It is personal. You see only your own planner. For crews, use the schedule in [Field](/modules/field).',
		'It does not sync with Google, Outlook, or Apple calendars.',
		'Blocks do not repeat, and you move one by opening it and changing the time.',
		'Reminders show in FullVue. Phone alerts work where notifications are set up and allowed.'
	],
	related: [
		{ href: '/modules/to-dos', label: 'To-Dos', why: 'Due dates that show on your planner.' },
		{ href: '/modules/forecasting', label: 'Forecasting', why: 'The schedule for whole jobs.' },
		{ href: '/modules/attendance', label: 'Attendance', why: 'Time clock and time off.' },
		{ href: '/modules/field', label: 'Field', why: 'The crew schedule.' }
	],
	faq: [
		{
			q: 'Does it sync with Google Calendar or Outlook?',
			a: 'No.'
		},
		{
			q: 'Can I see my crew’s calendars?',
			a: 'No. Each person sees only their own. Use the schedule in Field for crews.'
		},
		{
			q: 'Do I need other modules?',
			a: 'No, but it shows more with Field, To-Dos, and Attendance turned on.'
		}
	]
} satisfies ModuleContent;
