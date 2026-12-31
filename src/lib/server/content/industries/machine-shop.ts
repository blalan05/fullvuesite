import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'machine-shop',
	crumb: 'Machine shops',
	metaTitle: 'Job Shop Software for Machine and Fab Shops | FullVue',
	metaDescription:
		'Quote with labor, material and machine hours, log the actuals on the floor, and see estimate against actual on every job. For machine, fab and weld shops.',
	h1: 'Job shop software that knows what every part actually cost',
	lead: 'For CNC machining, laser, plasma, and waterjet cutting, welding, and custom fabrication. Quote with material and machine time, run the job on the floor, and bill what really happened, all on one job.',
	heroShot: { slug: 'jobs', alt: 'The FullVue jobs list for a fabrication shop' },
	sections: [
		{
			heading: 'One job, from the quote to the invoice',
			steps: [
				'**Quote it from costs.** Material from your stock list, labor, and machine hours are separate lines, so the price is built up and not guessed.',
				'**Get it signed.** Send a link. The customer types their name to sign, on a phone and with no login.',
				'**Create the job from the quote.** Pick its materials from your stock list, and they come with it at today’s prices, along with the tasks and machine hours. The quoted labor hours stay on the quote to compare with. Print a cover sheet to travel with the parts.',
				'**Log the work.** People start and stop time on a task at the machine, and add the extra plate they had to cut.',
				'**Buy the steel on the job.** Order it, receive it, and enter the bill on one purchase order.',
				'**Bill it.** Pull the logged time and material into the invoice, adjust it, and send it.'
			]
		},
		{
			heading: 'Where job shops lose money',
			body: ['Three leaks that show up again and again, and what to look at for each.'],
			bullets: [
				'**You find out after it ships.** The [cost sheet](/features/job-costing) works while the job is open, so a run that is going long shows up on day two.',
				'**Machine time gets left out.** Give the laser or the mill an hourly rate in [Assets](/modules/assets), and its hours count in the job’s cost.',
				'**Hours at work are not hours on jobs.** With [Attendance](/modules/attendance), pick a person and one report puts their punched hours beside their job hours.'
			]
		},
		{
			heading: 'Example: 40 brackets',
			body: [
				'A made-up job, quoted at $1,850. The second setup was missed, and it shows.'
			],
			table: {
				caption: 'Example job: 40 laser-cut and welded brackets, quoted at $1,850',
				head: ['', 'Quoted cost', 'Actual cost'],
				rows: [
					['Plate and wire', '$420', '$465'],
					['Laser, at $90 an hour', '2 hours, $180', '2.5 hours, $225'],
					['Labor, at $50 an hour', '14 hours, $700', '18 hours, $900'],
					['**Total cost**', '**$1,300**', '**$1,590**'],
					['**Left over from $1,850**', '**$550 (30%)**', '**$260 (14%)**']
				]
			}
		},
		{
			heading: 'Who runs a shop on it today',
			body: [
				'A 27-person company that builds CNC cutting tables has run its day on FullVue since 2023: quotes, jobs, purchasing, and invoices.'
			]
		}
	],
	limits: [
		'There are no routings, work centers, or machine schedules. Jobs move by department and task.',
		'Parts lists are one level deep: a kit of parts, not assemblies inside assemblies.',
		'It does not track remnants, make cut lists, or nest parts.',
		'It does not read drawings or price from a CAD file.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, time on tasks, stock, and the cost sheet.' },
		{ key: 'sales', why: 'Quotes built from labor, material, and machine hours.' },
		{ key: 'invoicing', why: 'Bill from the job.' },
		{ key: 'purchasing', why: 'Steel and outside services, ordered on the job.' },
		{ key: 'assets', why: 'An hourly rate for the laser and the mill.' },
		{ key: 'attendance', why: 'Clock in and out, and compare with job hours.' }
	],
	related: [
		{ href: '/features/job-costing', label: 'Job costing', why: 'What counts, and where each number comes from.' },
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on each machine costs, and what to charge.' },
		{ href: '/modules/forecasting', label: 'Forecasting', why: 'See which jobs will be late.' },
		{ href: '/modules/sds', label: 'SDS', why: 'Coolants, solvents, and gases.' },
		{ href: '/modules/3d-printing', label: '3D Printing', why: 'If you print fixtures or parts as well.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'If you build your own product.' }
	],
	faq: [
		{
			q: 'Can it replace our spreadsheets and QuickBooks?',
			a: 'The spreadsheets, yes. For the books, you choose: keep QuickBooks Online and [send it](/integrations/quickbooks) your invoices, bills, and payments, or add the Accounting module.'
		},
		{
			q: 'Does this make sense for a shop of four people?',
			a: 'It can. The price covers up to 10 employees, so a small shop pays the same as one with ten. If you quote a handful of jobs a month, a spreadsheet may still be enough. The trial is a cheap way to find out.'
		},
		{
			q: 'How long does it take to get going?',
			a: 'Load your customers from a spreadsheet, add the parts you use most, set up your departments, and run one real job through it. Start with jobs and quotes, then add the rest.'
		},
		{
			q: 'Who owns our data if we leave?',
			a: 'You do. Your lists of customers, jobs, quotes, invoices, and parts download as spreadsheets at any time, and so do many reports. If you leave, ask within 30 days and we will send you a copy of your data.'
		}
	]
} satisfies PageContent;
