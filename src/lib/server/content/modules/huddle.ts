import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'huddle',
	slug: 'production-meeting',
	crumb: 'Production Meetings',
	metaTitle: 'Daily Huddle and Production Meeting Software | FullVue',
	metaDescription:
		'Pick a date and FullVue writes the agenda from open jobs, to-dos and time off. Take notes on each line, and see last meeting’s notes beside them.',
	h1: 'A production meeting that writes its own agenda',
	lead: 'Pick the date and who is coming. FullVue lists your open jobs by department, what is coming up, what is ready to close out, and who is off. You talk, and the notes stay with the meeting, beside each job.',
	heroShot: { slug: 'huddle', alt: 'A FullVue production meeting agenda with jobs listed by department' },
	sections: [
		{
			heading: 'The agenda is your real work',
			bullets: [
				'A section for each department, in the order work moves through your shop.',
				'Upcoming jobs, and jobs that are ready to close out.',
				'A section for each person with to-dos or time off, if you use To-Dos and Attendance.'
			]
		},
		{
			heading: 'Notes with a memory',
			body: [
				'Write a note on any line. Next time, add a note to the same line and open its notes. Last meeting’s are right beside it, so “we said we would call them” does not get lost.'
			]
		},
		{
			heading: 'Everyone knows',
			body: [
				'People you invite are told. A note on someone’s section tells that person. Pick who came from the list of people you invited.'
			]
		}
	],
	limits: [
		'You cannot add, remove, or reorder agenda lines. You can add a note to any of them.',
		'Only jobs made from a job template appear, and you need departments set up.',
		'The list is made when you create the meeting. Jobs opened after that wait for the next one.',
		'It does not create action items. Add a [to-do](/modules/to-dos) and it will be on the next agenda.',
		'Meetings do not repeat by themselves. You create each one, which takes a date and a list of names.'
	],
	related: [
		{ href: '/modules/to-dos', label: 'To-Dos', why: 'Follow-ups with an owner and a date.' },
		{ href: '/modules/forecasting', label: 'Forecasting', why: 'See what slips when a job runs late.' },
		{ href: '/modules/signage', label: 'Signage', why: 'Put today’s jobs on a shop TV.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'Where a daily meeting pays off.' }
	],
	faq: [
		{
			q: 'Do I have to build the agenda?',
			a: 'No. Pick the date and the people, and it fills in from your open jobs.'
		},
		{
			q: 'Can I see what we said last time?',
			a: 'Yes. Add a note to a line, then open that line’s notes. Last meeting’s are right beside today’s.'
		},
		{
			q: 'Is it useful without To-Dos and Attendance?',
			a: 'Yes. You still get your jobs by department.'
		}
	]
} satisfies ModuleContent;
