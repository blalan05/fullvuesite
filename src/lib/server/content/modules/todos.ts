import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'todos',
	slug: 'to-dos',
	crumb: 'To-Dos',
	metaTitle: 'Shared To-Do Lists for Small Teams | FullVue To-Dos',
	metaDescription:
		'Shared to-do lists with owners, due dates, checklists and notes, for the work that is not a job. The To-Dos module is free with FullVue Core.',
	h1: 'A shared to-do list for the work that is not a job',
	lead: 'Renew the insurance. Fix the shop door. Call the landlord. Give it an owner and a due date, and it stops living in someone’s head. To-Dos is free with Core.',
	heroShot: { slug: 'todos', alt: 'The FullVue to-do list with people, statuses, and due dates' },
	sections: [
		{
			heading: 'Who, what, and by when',
			body: [
				'Assign a to-do to one or more people, set a due date, and add a checklist of steps. Everyone on it is told.'
			]
		},
		{
			heading: 'Notes stay with the task',
			body: [
				'Write notes with your name on each one, so the next person can see what has been tried. Name your own statuses and pick their colors.'
			]
		},
		{
			heading: 'A nudge when it is due',
			body: [
				'People are reminded on the due date, and once a day after that, while they are using FullVue. You can add your open to-dos to your home page. With the [Production Meetings](/modules/production-meeting) module, they go on the agenda too.'
			]
		}
	],
	limits: [
		'A to-do cannot be tied to a job, customer, or quote. For work on a job, use the job’s own tasks.',
		'There are no attachments, no repeating to-dos, and no priority levels.',
		'When a to-do is done, choose Complete To-Do in its menu. It leaves the list and the reminders stop. Changing only its status does not stop them.'
	],
	video: { id: 'nyDg2QXozTw', title: 'To-Dos in FullVue' },
	related: [
		{ href: '/modules/planner', label: 'Planner', why: 'Block out time to do them.' },
		{ href: '/modules/production-meeting', label: 'Production Meetings', why: 'Go through open items each morning.' },
		{ href: '/modules/tether', label: 'Tether', why: 'Team chat for the questions in between.' },
		{ href: '/modules/hiring', label: 'Hiring', why: 'Onboarding checklists arrive here as to-dos.' }
	],
	faq: [
		{
			q: 'Is it really free?',
			a: 'Yes, with Core.'
		},
		{
			q: 'Can everyone see every to-do?',
			a: 'No. You see what you created or were given. Managers with permission see all of them.'
		},
		{
			q: 'Can I set one that repeats every Monday?',
			a: 'Not today.'
		}
	]
} satisfies ModuleContent;
