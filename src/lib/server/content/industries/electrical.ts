import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'electrical',
	crumb: 'Electrical',
	metaTitle: 'Electrical Contractor Software and Job Costing | FullVue',
	metaDescription:
		'Quote the work, buy material against the job, track stock on trucks, log crew time, and compare the estimate with what the job really cost before you bill.',
	h1: 'Electrical contractor software for service calls and projects',
	lead: 'A panel swap takes a day. A tenant build-out takes two months and nine supply house runs. FullVue handles both on the same kind of job, and shows what each one cost before you send the bill.',
	heroShot: { slug: 'purchase-order', alt: 'A FullVue purchase order with lines and totals' },
	sections: [
		{
			heading: 'Buy to the job',
			body: [
				'Put the job on the purchase order. When wire, gear, and fixtures arrive, receive them to the shop or a truck, and match the bill. **Job Purchase Gaps** lists the parts people have requested for open jobs that are not ordered yet, or not all here.'
			]
		},
		{
			heading: 'Bill a project in stages',
			body: [
				'Set a payment schedule on the [quote](/modules/sales): a deposit, a percentage at rough-in, the balance at trim-out. The last invoice is the quoted price less the earlier stages.'
			]
		},
		{
			heading: 'Example: a small build-out',
			body: ['A made-up project, quoted at $24,000. Copper went up after the quote, and it showed at rough-in.'],
			table: {
				caption: 'Example job: tenant build-out, quoted at $24,000',
				head: ['', 'Quoted cost', 'Cost at rough-in'],
				rows: [
					['Labor, at $50 an hour', '160 hours, $8,000', '104 hours, $5,200'],
					['Wire, conduit, and gear', '$7,600', '$6,900'],
					['Subcontractor (low voltage)', '$1,800', '$0'],
					['Lift and permits', '$600', '$600'],
					['**Total**', '**$18,000**', '**$12,700**']
				],
				note: 'With most of the material budget gone and the fixtures still to buy, this is the day to call the customer, not the day after the last invoice.'
			}
		},
		{
			heading: 'Stock on trucks',
			body: [
				'Count breakers, boxes, and connectors on each truck, and let electricians ask for a restock from the phone. Parts used on a call land on the job, ready to bill.'
			]
		}
	],
	limits: [
		'It does not do takeoffs from plans.',
		'There is no change order document. You would send a second quote for the added work.',
		'It does not print AIA billing forms or track retainage.',
		'It does not connect to supply house catalogs. You can load a price file as a spreadsheet.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, truck stock, subs, and the cost sheet.' },
		{ key: 'field', why: 'Crews, hours, and miles.' },
		{ key: 'sales', why: 'Quotes with a payment schedule.' },
		{ key: 'invoicing', why: 'Progress bills.' },
		{ key: 'purchasing', why: 'Material ordered on the job.' }
	],
	related: [
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Request, order, receive, and bill.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'Every cost on one sheet.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'What is on each truck.' },
		{ href: '/compare/jobber', label: 'FullVue and Jobber', why: 'Side by side, with prices.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'If you do mechanical too.' }
	],
	faq: [
		{
			q: 'Can I track subcontractors on a job?',
			a: 'Yes. Record their bids, accept one, and enter their invoices. The cost lands on the job.'
		},
		{
			q: 'Can I load my supplier’s price file?',
			a: 'Yes, as a CSV or Excel file. FullVue matches part numbers, shows what will change, and remembers the columns for next time.'
		},
		{
			q: 'Does it handle change orders?',
			a: 'Not as a document of their own. Send a second quote for the added work, get it signed the same way, and run it as its own job.'
		}
	]
} satisfies PageContent;
