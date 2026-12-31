import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'purchasing',
	slug: 'purchasing',
	crumb: 'Purchasing',
	metaTitle: 'Purchase Order Software for Contractors | FullVue',
	metaDescription:
		'Raise purchase requests, send POs, receive parts and enter the vendor bill, all tied to the job that needs them. See what is late or not yet billed.',
	h1: 'Purchase order software that knows which job the parts are for',
	lead: 'Someone asks for a part, you order it, it arrives, the bill comes, and you pay it. FullVue keeps the request, the order, the delivery, and the bill on one purchase order, tied to the job, so nobody has to dig through email to find out where the parts are.',
	heroShot: { slug: 'purchase-order', alt: 'A FullVue purchase order with its lines, received and billed icons, and totals' },
	sections: [
		{
			heading: 'Ask, order, receive, bill',
			steps: [
				'**Request.** Anyone you allow can ask for a part, with a quantity and the date it is needed.',
				'**Order.** Open requests sit beside the purchase order you are writing. One click adds each one. Email the vendor a PDF.',
				'**Receive.** Take full or partial deliveries into the warehouse or onto a truck, with lot or serial numbers where you track them.',
				'**Bill.** Enter the vendor’s bill against the order. Icons on each line show what is received and what is billed.',
				'**Pay.** Pay the bills your usual way, then record the date you paid each one on a pay list.'
			]
		},
		{
			heading: 'Know what is late before the crew does',
			bullets: [
				'**Job Purchase Gaps:** parts people have requested for open jobs that are not ordered yet, or not all here.',
				'**PO Lead Time and On-Time:** how long each vendor takes, how often they hit the date, and what is late today.',
				'**Purchase orders you have sent,** on your home page.'
			],
		},
		{
			heading: 'Take a photo of the bill',
			body: [
				'With [Ask FullVue](/modules/ai) set up, “Scan Bill” reads a photo of a vendor bill and fills in a draft. You check it before it is saved. It uses AI credits.'
			]
		}
	],
	limits: [
		'**Choose a Ship Via on every order.** FullVue needs it to print or email the purchase order.',
		'There is no approval step. Permissions decide who can request and who can order.',
		'It does not reorder by itself or send low-stock alerts.',
		'It records payments but does not send money. You still write the check or make the transfer.',
		'It does not connect to supplier catalogs or place orders electronically.',
		'Scan Bill reads photos, not PDF files.'
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'Where received parts go, by truck and warehouse.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'What those parts did to the job.' },
		{ href: '/modules/accounting', label: 'Accounting', why: 'Bills, checks, and what you owe, in the ledger.' },
		{ href: '/modules/forecasting', label: 'Forecasting', why: 'See which jobs a late delivery will move.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Jobs that wait on a factory order.' },
		{ href: '/industries/electrical', label: 'Electrical contractors', why: 'Buying to the job, project by project.' }
	],
	faq: [
		{
			q: 'Can I see what I ordered, what came in, and what I was billed in one place?',
			a: 'Yes. The purchase order opens panels for receiving and bills, and every line has an icon for both.'
		},
		{
			q: 'Will it reorder parts for me?',
			a: 'No. FullVue shows what is low at each location, and a person decides what to order.'
		},
		{
			q: 'Do I need the Accounting module too?',
			a: 'No. Purchasing works without it, and bills can be sent to [QuickBooks Online](/integrations/quickbooks).'
		},
		{
			q: 'Can I require approval before someone buys?',
			a: 'Not today. You control who is allowed to write purchase orders.'
		}
	]
} satisfies ModuleContent;
