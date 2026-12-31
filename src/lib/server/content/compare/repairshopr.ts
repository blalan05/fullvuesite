import type { ModuleKey } from '#lib/catalog.ts';
import type { PageContent } from '#lib/content.ts';
import { yearlyPlan } from '#lib/pricing.ts';

const set: ModuleKey[] = ['core', 'invoicing', 'counter', 'purchasing', 'products', 'support'];
const withExtras: ModuleKey[] = [...set, 'sales', 'attendance', 'accounting'];

export default {
	slug: 'repairshopr',
	crumb: 'FullVue and RepairShopr',
	metaTitle: 'RepairShopr Alternative for Computer Shops | FullVue',
	metaDescription:
		'FullVue and RepairShopr side by side for computer and electronics repair shops: parts, purchasing, counter sales, price, and where RepairShopr still wins.',
	h1: 'FullVue and RepairShopr: which one fits your repair shop?',
	lead: 'RepairShopr was built for the repair bench, and it does that job well: check-in, tickets, parts, and a register, for less money than we charge. FullVue makes sense when repair is only part of what you do, and you also build, install, quote projects, or want the books inside.',
	heroShot: { slug: 'counter', alt: 'The FullVue register with items on a ticket and payment options' },
	sections: [
		{
			heading: 'Side by side',
			table: {
				caption: 'FullVue and RepairShopr, checked on December 24, 2026',
				head: ['', 'FullVue', 'RepairShopr'],
				rows: [
					['Repair tickets', '[Yes](/modules/support). Parts and labor go on a job', 'Yes, with parts and labor on the ticket'],
					['Check-in kiosk and website form', 'An [online request page](/features/online-booking)', 'Yes, both'],
					['Customer devices with history', '[Yes](/modules/products)', 'Yes'],
					['Stock, serial numbers, purchase orders', '[Yes](/features/inventory)', 'Yes, with low-stock alerts'],
					['Links to parts suppliers', 'No', 'It lists a few. Ask which ones still work'],
					['Stock on trucks', 'Yes', 'By store'],
					['Register', '[Yes](/modules/counter), but it does not charge cards', 'Yes'],
					['Quote against actual on a job', '[Yes](/features/job-costing)', 'We did not find it'],
					['Time clock and time off', '[Yes](/modules/attendance)', 'A time clock. We did not find time off'],
					['A full set of books inside', '[Yes](/modules/accounting)', 'No. Works with QuickBooks and Xero'],
					['QuickBooks Online', '[One way](/integrations/quickbooks): invoices, bills, payments', 'Yes, including products and purchase orders']
				],
				note: 'RepairShopr facts come from [its pricing page](https://www.repairshopr.com/pricing), features page, and help center, read on December 24, 2026. Tell us if something has changed and we will fix it.'
			}
		},
		{
			heading: 'What each one costs',
			body: ['For a shop of up to 10 people with one location, paid yearly.'],
			table: {
				caption: 'Price per month, paid yearly',
				head: ['', 'FullVue', 'RepairShopr'],
				rows: [
					['What is included', 'Core, Invoicing, Counter, Purchasing, Products, and Support', 'The Repair Shop plan, with every feature'],
					['Price', yearlyPlan(set, 10), '$164.99'],
					['Texting', 'We quote it', '200 texts a month included']
				],
				note: `Our price leaves out quotes, the time clock, and the ledger. With those three modules it is ${yearlyPlan(withExtras, 10)}. Regular prices before tax, read on December 24, 2026. RepairShopr also has a Starter plan at $74.99 for one user and 75 tickets a month, and a Big Chain plan at $174.99 for two or more locations.`
			}
		},
		{
			heading: 'Stay with RepairShopr if',
			bullets: [
				'Nearly all your work is device repair, and it is working for you.',
				'You use one of the parts suppliers it lists.',
				'Price decides it. It costs less.'
			]
		},
		{
			heading: 'Look at FullVue if',
			bullets: [
				'You also do installs, network jobs, or custom builds, and want to know what each one made.',
				'You want a signature on a quote. RepairShopr customers can approve an estimate online, but we did not find a signature there.',
				'You want job scheduling, time off, and accounting in the same place.',
				'You want to deal with the people who write the software.'
			]
		},
		{
			heading: 'Moving over',
			body: [
				'RepairShopr has a separate export for customers, tickets, assets, invoices, and inventory. Customers load into FullVue from a CSV file, and you match the columns. Parts are added in FullVue. Old tickets and invoices do not come over, so keep those files.'
			]
		}
	],
	limitsHeading: 'Where RepairShopr is ahead of us',
	limits: [
		'It costs less for a pure repair shop.',
		'Check-in is quicker: a kiosk, a website form, and labels for devices.',
		'It sends low-stock alerts and lists parts suppliers it works with. We do neither.'
	],
	related: [
		{ href: '/industries/computer-repair', label: 'Computer repair', why: 'A repair from drop-off to pickup in FullVue.' },
		{ href: '/modules/counter', label: 'Counter', why: 'What the register does and does not do.' },
		{ href: '/modules/support', label: 'Customer Support', why: 'How tickets work.' },
		{ href: '/features/moving-your-data', label: 'Moving your data', why: 'What loads from a file, and what stays behind.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Serial numbers, warehouses, and trucks.' }
	],
	faq: [
		{
			q: 'Is FullVue cheaper than RepairShopr?',
			a: 'No. For a repair shop of up to 10 people, RepairShopr costs about a third less than our set above, and about half as much once you add quotes, the time clock, and the ledger. FullVue covers more kinds of work.'
		},
		{
			q: 'Does FullVue manage computers remotely?',
			a: 'No. We have no remote monitoring tool. RepairShopr’s sister product, Syncro, does that.'
		},
		{
			q: 'Can I bring my RepairShopr data?',
			a: 'Customers, from a CSV file. Old tickets and invoices stay in the files you export.'
		}
	]
} satisfies PageContent;
