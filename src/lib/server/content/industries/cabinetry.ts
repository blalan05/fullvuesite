import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'cabinetry',
	crumb: 'Cabinet shops',
	metaTitle: 'Cabinet Shop Management Software | FullVue',
	metaDescription:
		'The business side of a cabinet shop: quotes, sheet goods and hardware, shop hours, install dates, and each kitchen’s cost. Keep the design program you have.',
	h1: 'Cabinet shop software for everything after the drawing',
	lead: 'You already have a design program. What it does not tell you is whether the last kitchen made money. FullVue handles the quote, the sheet goods, the shop hours, the finish, and the install.',
	heroShot: { slug: 'job', alt: 'A FullVue job split into sales, manufacturing, and welding, with tasks and notes' },
	sections: [
		{
			heading: 'A kitchen, department by department',
			body: [
				'Set up departments for the way work moves in your shop: cutting, edge banding, assembly, finish, install. Each has its own status and tasks on the job, so anyone can see where a kitchen is.'
			]
		},
		{
			heading: 'Example: one kitchen',
			body: ['A made-up job, quoted at $18,500. The finish took two extra days.'],
			table: {
				caption: 'Example job: 22-box kitchen, quoted at $18,500',
				head: ['', 'Quoted cost', 'Actual cost'],
				rows: [
					['Sheet goods and lumber', '$3,400', '$3,550'],
					['Hinges, slides, and pulls', '$1,150', '$1,150'],
					['Shop labor, at $50 an hour', '96 hours, $4,800', '98 hours, $4,900'],
					['Finish labor, at $50 an hour', '30 hours, $1,500', '46 hours, $2,300'],
					['Install labor, at $50 an hour', '32 hours, $1,600', '32 hours, $1,600'],
					['**Total cost**', '**$12,450**', '**$13,500**'],
					['**Left over from $18,500**', '**$6,050 (33%)**', '**$5,000 (27%)**']
				],
				note: 'The report tells you where: finish, not cutting. Next time, quote more hours there.'
			}
		},
		{
			heading: 'Sheet goods and hardware',
			body: [
				'Count sheet goods by the sheet, and put the sheets a kitchen used on its job. Save a kit for a standard box with its hinges and slides, and add it to a quote in one step. Order what is missing against the job. More on [inventory](/features/inventory).'
			]
		},
		{
			heading: 'Meet the install date',
			body: [
				'Put the shop work, the countertop, and the install on one [timeline](/modules/forecasting). When the counters slip, change their date and see the install move before you book the crew.'
			]
		}
	],
	limits: [
		'It does not design cabinets, make cut lists, or run a CNC. Keep your design program.',
		'Nothing imports from design programs. Your parts list and prices can come from a spreadsheet, but you enter each kitchen’s materials yourself, or add them from a kit.',
		'It does not track offcuts.',
		'Kits are one level deep.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, shop hours, sheet goods, and hardware.' },
		{ key: 'sales', why: 'Quotes with a deposit.' },
		{ key: 'purchasing', why: 'Material ordered on the job.' },
		{ key: 'invoicing', why: 'Deposit, delivery, and balance.' },
		{ key: 'forecasting', why: 'Shop work that meets the install date.' }
	],
	related: [
		{ href: '/features/job-costing', label: 'Job costing', why: 'Where each number comes from.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes your customers sign online.' },
		{ href: '/industries/remodeling', label: 'Remodeling and trade contractors', why: 'If you run the whole project.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Another trade that waits on orders.' }
	],
	faq: [
		{
			q: 'Does it work with my design program?',
			a: 'It works beside it. FullVue does not read files from design programs, so you enter each kitchen’s materials yourself, or add them from a kit.'
		},
		{
			q: 'Can I see what the finish work costs me?',
			a: 'Yes. Labor opens up by department, by person, and by single time entry.'
		},
		{
			q: 'Can I bill in stages?',
			a: 'Yes: a deposit, a payment at delivery, and the balance, from one quote.'
		}
	]
} satisfies PageContent;
