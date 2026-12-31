import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'job-costing',
	crumb: 'Job costing',
	metaTitle: 'Job Costing Software for Trades and Shops | FullVue',
	metaDescription:
		'See what each job really cost: labor, materials, machine hours, mileage, subs and extras, set against the estimate and the invoice while it is still open.',
	h1: 'Job costing that is there while the job is still open',
	lead: 'Most shops find out a job lost money after it is billed. FullVue adds up time, parts, machine hours, mileage, subcontractors, and extras as they are logged, and puts the total beside what you quoted.',
	heroShot: { slug: 'job-materials', alt: 'The materials on a FullVue job, with quantities and sizes' },
	sections: [
		{
			heading: 'What goes into the cost of a job',
			table: {
				caption: 'Where each part of the cost comes from',
				head: ['Cost', 'How it gets there', 'Module'],
				rows: [
					['Labor', 'People start and stop time on a task, or type the hours in', 'Core'],
					['Materials', 'Parts used on the job, taken from stock', 'Core'],
					['Extras', 'Anything else: permits, disposal, a credit', 'Core'],
					['Subcontractors', 'Their bids, the one you accepted, and their invoices', 'Core'],
					['Mileage', 'Miles on the day’s field record', '[Field](/modules/field)'],
					['Machine hours', 'Your own equipment charged to the job', '[Assets](/modules/assets)'],
					['3D printing', 'Filament and machine time', '[3D Printing](/modules/3d-printing)']
				]
			}
		},
		{
			heading: 'The quote and the job, side by side',
			body: [
				'When a job starts from a [quote](/modules/sales), one screen puts the quoted labor, materials, mileage, and extras next to what is on the job, line by line. Subcontractors and machine hours are on the cost sheet, but not in this comparison. You can open the labor by department, by person, and by single time entry to see where it went.'
			]
		},
		{
			heading: 'A worked example',
			body: [
				'A made-up job, quoted at $8,000. The hours ran over, and the shop could see it on day three.'
			],
			table: {
				caption: 'Example job: quoted at $8,000',
				head: ['', 'Quoted cost', 'Actual cost'],
				rows: [
					['Labor (40 hours quoted, 52 worked, at $50)', '$2,000', '$2,600'],
					['Materials', '$2,400', '$2,350'],
					['Subcontractor', '$900', '$900'],
					['Mileage and extras', '$200', '$310'],
					['**Total cost**', '**$5,500**', '**$6,160**'],
					['**Left over from $8,000**', '**$2,500 (31%)**', '**$1,840 (23%)**']
				]
			}
		},
		{
			heading: 'Look across every job',
			bullets: [
				'**Estimate vs Actual:** quoted value, hours, cost, invoiced amount, and margin for each job. Click through to the lines.',
				'**Open Jobs and Backlog:** what is still in progress and what has not been billed.',
				'**Callbacks and Warranty:** the return trips, and which work caused them.',
				'**Technician Scorecard:** billable hours and jobs completed by person.'
			]
		}
	],
	limits: [
		'Set your own average labor cost first. The cost sheet uses one company-wide figure, and it starts at $50 an hour. With the [HR](/modules/hr) module, people with permission can switch to each person’s real pay rate.',
		'A job made from a quote starts with the quoted materials, mileage, machine hours, and extras already in its cost. Change them to what you really used. Only labor starts at zero.',
		'The percent on the cost sheet is markup on cost, so the example above would read about 30% there, not 23%. The **Estimate vs Actual** report shows margin on what you invoiced.',
		'Clocking in does not add hours to a job. People also log time on the job’s tasks. If you use [Attendance](/modules/attendance), FullVue compares the two so you can see the gap.',
		'A timer that is still running is not in the cost until it is stopped.',
		'There is no separate overhead line. Build overhead into your average labor cost if you want it counted.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, time on tasks, materials, extras, and the cost sheet.' },
		{ key: 'sales', why: 'Quotes, so there is something to compare the job with.' },
		{ key: 'field', why: 'Mileage and the crew’s daily record.' },
		{ key: 'assets', why: 'An hourly rate for each machine.' }
	],
	related: [
		{ href: '/modules/jobs', label: 'Core: jobs and customers', why: 'What is in the module everything else builds on.' },
		{ href: '/modules/sales', label: 'Sales and quotes', why: 'Build the quote you will be measured against.' },
		{ href: '/tools/job-price-calculator', label: 'Job price calculator', why: 'Labor, materials, overhead, and profit for one job.' },
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on each machine costs, and what to charge.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'Quote by labor, material, and machine hours.' },
		{ href: '/industries/remodeling', label: 'Remodeling and trade contractors', why: 'Crews, subs, and costs on one job.' }
	],
	faq: [
		{
			q: 'Do I have to wait until the job is closed?',
			a: 'No. The cost sheet works from the first hour or part logged.'
		},
		{
			q: 'Does the time clock feed job costs?',
			a: 'No, and that is on purpose. A clock punch says someone was at work. Time on a task says which job the hours were for. FullVue keeps both and compares them.'
		},
		{
			q: 'Can my crew see what the job makes?',
			a: 'That is up to you. Costs, prices, and pay rates each have their own permission. The page of a single part shows its cost to anyone who may open parts.'
		},
		{
			q: 'Does this work if my books are in QuickBooks?',
			a: 'Yes. Job costs live in FullVue. [QuickBooks Online](/integrations/quickbooks) gets the invoices, bills, and payments.'
		}
	]
} satisfies PageContent;
