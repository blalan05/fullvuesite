import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'landscaping',
	crumb: 'Landscaping',
	metaTitle: 'Landscaping Software With Job Costing | FullVue',
	metaDescription:
		'Cost every landscape job by crew hours, machine hours, bulk material and subs. Best for design, build and enhancement work rather than mowing routes.',
	h1: 'Landscaping software for design and build work',
	lead: 'A patio is stone, sand, a skid steer, and a crew for a week. If any one of those runs over, the job pays you nothing. FullVue puts all four on one job, beside what you quoted.',
	heroShot: { slug: 'assets', alt: 'The FullVue equipment list with trucks and machines' },
	sections: [
		{
			heading: 'Machine hours count',
			body: [
				'Give the skid steer and the mini excavator an hourly rate in [Assets](/modules/assets), and put their hours on the job. Now the job that kept a machine for three extra days shows it.'
			]
		},
		{
			heading: 'Example: a paver patio',
			body: ['A made-up job, quoted at $14,200.'],
			table: {
				caption: 'Example job: 480 square foot patio, quoted at $14,200',
				head: ['', 'Quoted cost', 'Actual cost'],
				rows: [
					['Pavers, base, and sand', '$4,300', '$4,650'],
					['Crew, at $50 an hour', '88 hours, $4,400', '102 hours, $5,100'],
					['Skid steer, at $65 an hour', '12 hours, $780', '19 hours, $1,235'],
					['Haul-off', '$350', '$350'],
					['**Total cost**', '**$9,830**', '**$11,335**'],
					['**Left over from $14,200**', '**$4,370 (31%)**', '**$2,865 (20%)**']
				]
			}
		},
		{
			heading: 'Out of signal, still on the record',
			body: [
				'Crews log hours, material, and photos on the phone. Material and notes save even with [no signal](/features/offline-field-app). When it rains, the office can move the whole day in one step.'
			]
		},
		{
			heading: 'Snow and plowing',
			body: [
				'Many landscapers plow in winter. You can put crews on a site, log hours and salt against it, and keep trucks inspected. FullVue has no storm routes, no event log, and no automatic billing by the push, so a company that mostly plows will want a tool built for it.'
			]
		},
		{
			heading: 'Mowing and lawn care',
			body: [
				'FullVue does not repeat visits or plan routes. If weekly mowing is most of your work, it is the wrong tool. If mowing keeps the lights on and projects make the money, it can run the projects.'
			]
		}
	],
	limits: [
		'No repeating visits and no routes.',
		'It does not draw designs or measure a property from a map.',
		'It does not keep records of chemical use.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, crew time, and material.' },
		{ key: 'field', why: 'The schedule and the day’s record.' },
		{ key: 'sales', why: 'Quotes signed on a phone.' },
		{ key: 'invoicing', why: 'Deposit and balance.' },
		{ key: 'assets', why: 'Machine hours, service, and inspections.' }
	],
	related: [
		{ href: '/features/job-costing', label: 'Job costing', why: 'What counts, and where it comes from.' },
		{ href: '/modules/rentals', label: 'Rentals', why: 'Rent out machines between jobs.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Bulk material ordered on the job.' },
		{ href: '/industries/tree-cutting', label: 'Tree service', why: 'If you do removals too.' },
		{ href: '/compare/jobber', label: 'FullVue and Jobber', why: 'Which one suits which work.' }
	],
	faq: [
		{
			q: 'Can it schedule weekly mowing?',
			a: 'Not well. Visits do not repeat by themselves, and there is no route planning.'
		},
		{
			q: 'Can I charge machine time to a job?',
			a: 'Yes. Set an hourly rate for each machine, and put its hours on the job.'
		},
		{
			q: 'Does it bill by the push for snow?',
			a: 'No. You can log hours and salt against a site and invoice from that.'
		}
	]
} satisfies PageContent;
