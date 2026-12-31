import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'inventory',
	crumb: 'Inventory',
	metaTitle: 'Truck and Warehouse Inventory for Contractors | FullVue',
	metaDescription:
		'See what is on every truck and in every warehouse, move stock between them, set a level for each, and use parts on a job so its cost and bill include them.',
	h1: 'Inventory for contractors: every truck and every warehouse',
	lead: 'Know what parts you have, which warehouse or truck they are in, and which job used them. When a part goes on a job, it lands in the job’s cost and is ready to bill. It comes off stock when someone marks it complete, or sooner if you set it that way. Parts and locations are part of Core. Counting and moving stock takes the [Purchasing](/modules/purchasing) module too.',
	heroShot: { slug: 'inventory', alt: 'The FullVue inventory list with quantity, cost, and price' },
	sections: [
		{
			heading: 'Stock on each truck, not one big number',
			body: [
				'A location is a warehouse or a vehicle. Give every part a minimum and a target amount for each one, and the list shows how many parts are low at each location.'
			],
			bullets: [
				'With [Purchasing](/modules/purchasing), move stock between locations by scanning or typing a part number, or fill a truck back up to its targets in one step.',
				'A technician opens **My Truck** and sees what is on board and what is low.',
				'“Request restock” sends the list to the office, where someone with Purchasing reviews it and moves the stock.',
				'Parts used on a job come off the technician’s own truck when it holds enough, otherwise off the warehouse.'
			]
		},
		{
			heading: 'Serial numbers, lots, and expiry dates',
			body: [
				'Track each part by quantity, by lot, or by serial number. Open one unit to see its history, what it was built from, and which customer has it now. Print a small QR label that opens that unit’s page.',
				'Lots are used oldest expiry first. With the [Products](/modules/products) module, a serial-numbered part you sell becomes the customer’s equipment record.'
			]
		},
		{
			heading: 'A wrong count does not hold up the job',
			body: [
				'Counts drift. When someone uses more than the system thinks you have, the job is still costed and billed in full, and the gap goes on a **Stock Shortages** list, which comes with Purchasing or Accounting. The office clears it with an adjustment, a transfer, or a write-off. Serial-numbered parts are stricter: a unit that is not in stock cannot be used until someone adds it.'
			]
		},
		{
			heading: 'Vendor price files without the retyping',
			body: [
				'Load a vendor’s CSV or Excel price file. FullVue matches part numbers, remembers that vendor’s columns, and shows what will change before you accept it. List prices can come from the file, or from the new cost and your markup. Your old costs stay on record.'
			]
		},
		{
			heading: 'Reports that answer the usual questions',
			bullets: [
				'**Stock on hand:** quantity and value at the end of any day, trucks included.',
				'**Dead and slow stock:** what has been sitting, and what it is worth.',
				'**Stock movements** and **inventory turns:** what moved, and how fast.'
			],
			body: ['Costs show only to people you allow to see them.']
		}
	],
	limits: [
		'It does not email or text you when a part runs low, and it does not reorder by itself. You look at the list and decide.',
		'With Core alone, you see how many of a part each location holds, and an administrator can correct one part’s total by hand. The quantity column on the list, loading counts from a file, moving stock, purchase orders, and receiving all need [Purchasing](/modules/purchasing).',
		'There are no bins or shelves inside a location, and no tracking of offcuts and remnants.',
		'USB and Bluetooth scanners that type like a keyboard work. A scan matches your part number or the maker’s part number, not a store barcode.',
		'Stock counts need a signal. Parts used on a job can be logged [without one](/features/offline-field-app).'
	],
	modules: [
		{ key: 'core', why: 'Parts, locations, trucks, serials, lots, and stock reports.' },
		{ key: 'purchasing', why: 'Counting and moving stock, purchase orders, receiving, and vendor bills.' }
	],
	related: [
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Order against the job and receive it onto the right truck.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'See the parts, the labor, and the rest beside the quote.' },
		{ href: '/modules/counter', label: 'Counter', why: 'Sell over the counter from the same stock.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'Truck stock in a trade that lives out of the van.' }
	],
	faq: [
		{
			q: 'Is inventory an extra module?',
			a: 'Partly. Parts, locations, serial numbers, and lots are in Core. Counting stock, moving it between trucks, purchase orders, and receiving take the Purchasing module.'
		},
		{
			q: 'Can my technicians see what a part cost us?',
			a: 'That is up to you. On the parts list, quantity, cost, and list price each have their own permission. The page of a single part shows its cost to anyone who may open parts.'
		},
		{
			q: 'Can I load my parts list?',
			a: 'Add your parts in FullVue first. After that, vendor prices load from a CSV file, and so do stock counts if you have Purchasing. You match the columns on screen.'
		},
		{
			q: 'Does it warn me when I am low?',
			a: 'It shows what is low at each location, and technicians can request a restock. It does not send an alert or place an order by itself.'
		},
		{
			q: 'Does stock sync to QuickBooks?',
			a: 'No. Counts stay in FullVue. [Invoices, bills, and payments](/integrations/quickbooks) go to QuickBooks Online.'
		}
	]
} satisfies PageContent;
