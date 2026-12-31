import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'core',
	slug: 'jobs',
	crumb: 'Core',
	metaTitle: 'Job Management Software for Small Shops | FullVue Core',
	metaDescription:
		'FullVue Core holds your customers, jobs, tasks, materials, parts and staff permissions. It is the base every other module builds on, from $1,500 a year.',
	h1: 'Job management software for small shops and crews',
	lead: 'Core is where every FullVue company starts. It holds your customers, your jobs, the time and parts that go into them, your parts list, and who is allowed to see what. Add other modules when you need them.',
	heroShot: { slug: 'jobs', alt: 'The FullVue jobs list with status, due date, and customer' },
	sections: [
		{
			heading: 'Every job in one place',
			shot: { slug: 'job', alt: 'A FullVue job with its tasks, hours, and notes' },
			bullets: [
				'Start from a template that brings its departments, tasks, and materials with it.',
				'Start and stop time on a task, or type the hours in.',
				'Add materials from stock, extras, subcontractor bids, photos, and files.',
				'Print a cover sheet that travels with the job.',
				'Filter by department, by due date, or by what is ready to close out.'
			]
		},
		{
			heading: 'See the cost while you can still do something',
			body: [
				'The cost sheet adds up labor, materials, and everything else while the job is open. With [Sales](/modules/sales), it sits beside the quote. More on [job costing](/features/job-costing).'
			]
		},
		{
			heading: 'Customers and vendors',
			shot: { slug: 'customer', alt: 'A FullVue customer record with contact details and active jobs' },
			body: [
				'One record holds a company’s people, locations, jobs, quotes, and invoices. Load your list from a CSV file, with ready-made column maps for QuickBooks Online and Google Contacts.',
				'FullVue points out likely duplicates. You decide whether to merge them, and you can undo it for 30 days, as long as nothing that moved has been billed, paid, or turned into a job since. Vendors can sign a W-9 from a link.'
			]
		},
		{
			heading: 'Also in Core',
			bullets: [
				'An [inventory](/features/inventory) of parts by warehouse and truck, with serial numbers and lots. Counting and moving stock takes [Purchasing](/modules/purchasing).',
				'Seven ready-made roles, permissions for each person, and “View as” to check what someone sees.',
				'One search box for jobs, customers, parts, invoices, and more.',
				'122 reports. You see the ones your modules and permissions allow.',
				'A contact book you can download for Google, Apple, or Outlook, to load into your phone.',
				'A home page each person sets up, with 42 widgets to choose from.',
				'An [online request page](/features/online-booking), and a portal where customers see their jobs and quotes.',
				'“Take your data”: one ZIP of spreadsheets and uploaded files, any time you want it.'
			]
		}
	],
	limits: [
		'Quotes, invoices, and the crew schedule are separate modules: [Sales](/modules/sales), [Invoicing](/modules/invoicing), and [Field](/modules/field).',
		'Jobs do not repeat by themselves. If most of your work is the same stop every week, FullVue is not the best fit.',
		'Old jobs, quotes, and paid invoices cannot be imported. Customers, vendors, and parts can. So can stock counts with [Purchasing](/modules/purchasing), and open invoices with [Accounting](/modules/accounting).',
		'You can filter and save report views, but not design your own report.',
		'There is no two-step sign-in or single sign-on yet.'
	],
	video: { id: 'S18ptA8cySc', title: 'Jobs and core workflows in FullVue' },
	related: [
		{ href: '/features/job-costing', label: 'Job costing', why: 'What goes into the cost, with a worked example.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Trucks, warehouses, serial numbers, and lots.' },
		{ href: '/modules/field', label: 'Field', why: 'Schedules, daily records, and closeout.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes your customers sign online.' },
		{ href: '/modules/invoicing', label: 'Invoicing', why: 'Bill from the time and parts on the job.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'How a shop would run on Core and a few modules.' }
	],
	faq: [
		{
			q: 'Do I have to buy Core?',
			a: 'Yes. Every other module builds on it. It is $1,500 a year for up to 10 employees.'
		},
		{
			q: 'Can I limit what my crew sees?',
			a: 'Yes. Pay, customer details, and the costs and prices on your lists each have their own permission.'
		},
		{
			q: 'Can I get my data out?',
			a: 'Yes. An administrator can download one ZIP of spreadsheets and uploaded files at any time while you subscribe. If you leave, ask within 30 days and we will send you a copy. A few lists, such as hiring records and stock serial numbers, are not in it yet.'
		},
		{
			q: 'Is there a phone app?',
			a: 'FullVue runs in the phone’s browser and can be added to the home screen. Much of a crew’s work can be [saved without a signal](/features/offline-field-app). There is no iPhone app in the App Store.'
		}
	]
} satisfies ModuleContent;
