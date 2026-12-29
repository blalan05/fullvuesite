import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'forecasting',
	slug: 'forecasting',
	crumb: 'Forecasting',
	metaTitle: 'Job Scheduling Gantt With What-Ifs | FullVue Forecasting',
	metaDescription:
		'Put jobs, tasks and purchase orders on one timeline, link them, and see which finish dates move when you change one. Try a what-if plan before you commit.',
	h1: 'See which jobs will be late, and what that is worth',
	lead: 'Put your jobs on one timeline, link the work that waits on other work, and see which finish dates move when something slips. Lateness is shown in days and in contract dollars. This forecasts schedules, not sales.',
	heroShot: { slug: 'forecasting', alt: 'The FullVue forecasting timeline with linked jobs and late work marked' },
	sections: [
		{
			heading: 'One timeline for everything that has to happen',
			body: [
				'Lay out a job from its departments in one step, then add tasks, purchase orders, and your own milestones. Link them, even across jobs, so one can wait for another. Drag a bar and the work linked after it moves too, unless you pinned it to a date.'
			]
		},
		{
			heading: 'Late jobs, in dollars',
			body: [
				'The top of the chart counts the late jobs, the contract value that is slipping, and an estimate of what the extra days cost. The figures come from each job’s quote, so nobody types them. You need the [Sales](/modules/sales) module for that. Without it you see the days, but not the dollars.'
			]
		},
		{
			heading: 'Try it before you commit',
			body: [
				'Copy the plan, move things around, and see what happens. If you like it, make it the live plan. The old one is kept.'
			]
		},
		{
			heading: 'Learn how good your dates are',
			body: [
				'Freeze today’s dates, then compare them with what really happened. The accuracy report shows where your promises are too hopeful.'
			]
		}
	],
	limits: [
		'Purchase orders on the timeline need the [Purchasing](/modules/purchasing) module.',
		'It does not move by itself. When a job runs late, you update the plan and the linked work follows.',
		'It counts calendar days, so weekends and holidays are not skipped.',
		'It does not know how many people or machines you have, so it cannot warn you that you are overbooked.',
		'Moving a bar does not change the job’s due date or the crew schedule.'
	],
	related: [
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'The deliveries your jobs wait for.' },
		{ href: '/modules/production-meeting', label: 'Production Meetings', why: 'Talk through what is slipping.' },
		{ href: '/industries/cabinetry', label: 'Cabinet shops', why: 'Shop work and install dates that must meet.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Everything waits on the factory.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'Several builds, one floor.' }
	],
	faq: [
		{
			q: 'Does the plan move when a job runs late?',
			a: 'Not by itself. You change the date, and everything linked to it moves.'
		},
		{
			q: 'Can I test starting one job first?',
			a: 'Yes. Copy the plan, change it, and make it live if you like the result.'
		},
		{
			q: 'Is this a sales forecast?',
			a: 'No. It shows the contract value of planned jobs by the month they finish.'
		},
		{
			q: 'Can it tell me I am overbooked?',
			a: 'No. It does not know how many people or machines you have.'
		}
	]
} satisfies ModuleContent;
