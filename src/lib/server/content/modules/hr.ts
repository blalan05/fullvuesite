import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'hr',
	slug: 'hr',
	crumb: 'HR',
	metaTitle: 'Employee Records and HR Software | FullVue HR',
	metaDescription:
		'Keep positions, benefits, reviews and employee records in one place with the right people able to see them. Pairs with Attendance and Hiring in FullVue.',
	h1: 'Employee records and HR for a company with no HR department',
	lead: 'One private record for each person: what they are paid and since when, their benefits, their reviews, and the good and bad days worth writing down. You decide who can see each part.',
	sections: [
		{
			heading: 'What is on the record',
			bullets: [
				'Position, employment type, hire date, and time with you.',
				'Every pay rate they have had, hourly or salary, with dates.',
				'An emergency contact, files, and even shirt size for the next uniform order.',
				'A list of employees loads from a CSV file.'
			]
		},
		{
			heading: 'Benefits, with the cost on both sides',
			body: [
				'List each benefit, who it is offered to, what the employee pays, and what the company pays. When a rate changes, the old one stays on file with its dates.'
			]
		},
		{
			heading: 'Reviews and written notes',
			body: [
				'Build your own review form from questions and star ratings, then assign it with a due date. Record praise as well as write-ups, each with the date, the follow-up, and what was agreed.'
			]
		},
		{
			heading: 'Reports on the whole team',
			body: ['Headcount and tenure, reviews and write-ups, and who has access to what. Absences too, with [Attendance](/modules/attendance).']
		}
	],
	limits: [
		'It does not run payroll or take benefit costs out of a paycheck.',
		'There is no open enrollment, and no link to your insurance company.',
		'It does not track licenses, certifications, or training dates.',
		'Files on an employee are general attachments. Think about who has access before you add something sensitive.'
	],
	related: [
		{ href: '/modules/hiring', label: 'Hiring', why: 'Turn a signed offer into an employee record.' },
		{ href: '/modules/attendance', label: 'Attendance', why: 'Hours times the pay rates you keep here.' },
		{ href: '/modules/sds', label: 'SDS', why: 'Safety sheets your staff can open on a phone.' },
		{ href: '/modules/to-dos', label: 'To-Dos', why: 'Onboarding steps, with a name on each.' }
	],
	faq: [
		{
			q: 'Can employees see each other’s pay?',
			a: 'Not unless you give them that permission. Seeing your own pay and seeing other people’s pay are set separately.'
		},
		{
			q: 'Can I write my own review form?',
			a: 'Yes. Build it once from questions and star ratings, then assign it with a due date.'
		},
		{
			q: 'Will it warn me when a license runs out?',
			a: 'Not today.'
		},
		{
			q: 'Do I need it if I only want the time clock?',
			a: 'No, not for hours. You do need it if you want FullVue to work out pay from hourly rates.'
		}
	]
} satisfies ModuleContent;
