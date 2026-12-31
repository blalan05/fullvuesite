import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'moving-your-data',
	crumb: 'Moving your data',
	metaTitle: 'Moving to FullVue: Import Your Customers and Parts',
	metaDescription:
		'Load customers, vendors, parts and employees into FullVue from spreadsheets. What each file needs, what stays behind, and four files to start from.',
	h1: 'Moving to FullVue: what comes along, and what stays behind',
	lead: 'Your customers, vendors, parts, and people load from spreadsheets. Finished jobs stay in the old system. Here is what each file needs, and an order that works.',
	sections: [
		{
			heading: 'What you can load',
			body: [
				'Save each list as a CSV file. You choose the file, match its columns to FullVue’s, look at a preview, and load it. Unpaid invoices and bills are the exception: you paste those rows in, headings included. For customers there are ready-made matches for QuickBooks Online, Google Contacts, and NetSuite.'
			],
			table: {
				caption: 'What loads from a file, and what each row needs',
				head: ['Your list', 'Every row needs', 'Good to have', 'Module'],
				rows: [
					['Customers and vendors', 'A name', 'Email, phone, and one address', '[Core](/modules/jobs)'],
					['People at a company', 'First name, last name, and the company', 'Email and phone', '[Core](/modules/jobs)'],
					['More addresses, such as job sites', 'The customer, a name for the place, street, city, and zip code', 'State', '[Core](/modules/jobs)'],
					['Parts', 'Part number, description, group, and type', 'Cost, list price, and unit', '[Core](/modules/jobs)'],
					['A vendor’s price list', 'Part number and cost', 'List price. This one can also be an Excel file.', '[Core](/modules/jobs)'],
					['Employees', 'First name, last name, and a username or email', 'Job title, department, and hire date', '[Core](/modules/jobs)'],
					['Trucks, tools, and equipment', 'A name and a type', 'Serial number, plate, cost, and purchase date', '[Assets](/modules/assets)'],
					['Stock counts', 'Part number and quantity', 'Unit cost and which warehouse or truck', '[Purchasing](/modules/purchasing)'],
					['Unpaid invoices and bills', 'Customer or vendor, number, dates, and open balance', 'A note', '[Accounting](/modules/accounting)'],
					['Chart of accounts', 'The list as QuickBooks exports it', 'Opening balances', '[Accounting](/modules/accounting)']
				]
			}
		},
		{
			heading: 'Four files to start from',
			body: ['The headings are already the ones FullVue looks for, so the columns match by themselves.'],
			bullets: [
				'[Customers](/start/customers.csv)',
				'[Vendors](/start/vendors.csv)',
				'[Parts](/start/parts.csv)',
				'[Employees](/start/employees.csv)'
			]
		},
		{
			heading: 'An order that works',
			steps: [
				'**Clean the lists first.** Delete the customers you have not heard from in years and the parts you no longer buy. This takes longer than the loading.',
				'**Name your part groups in FullVue.** Each part belongs to a group and a type, and the names in your file have to match.',
				'**Load ten rows of each list.** Open a few of them and look: is the phone number where you expect it?',
				'**Load the rest,** a few hundred rows at a time. A row that cannot be loaded is listed with the reason. Correct it in your file and load it again.',
				'**Pick a day to start.** From that day, new jobs go into FullVue. Finish the old ones where they are.',
				'**Count the shelves last,** the evening before. Then the numbers are right on the first morning.'
			]
		},
		{
			heading: 'Small things that save an hour',
			bullets: [
				'**Zip codes.** Set that column to text, or Excel turns 01001 into 1001. Use the first five digits.',
				'**Addresses.** Fill in the city and state as well as the zip code. Many zip codes cover more than one town.',
				'**Accents and symbols.** In Excel, choose “CSV UTF-8” when you save, so é and ½ stay as they are.',
				'**Logins.** Write usernames in small letters, and give each person a first password of at least 8 characters. FullVue asks them to choose their own when they sign in.',
				'**Units.** For parts you buy by length or volume, write the unit the way FullVue does: Feet, Inches, or Gallons. Leave it empty for parts you count by the piece.'
			]
		}
	],
	limitsHeading: 'What stays behind',
	limits: [
		'Old jobs, quotes, and paid invoices cannot be loaded. Keep your old system readable for a year, or save its reports as PDFs.',
		'Photos and files stay in your old system. Attach the ones you need to a job.',
		'Nothing moves by itself from Jobber, Housecall Pro, or another program. If it can save your list as a CSV file, you can load that.',
		'The trial has a made-up company in it. Before you load everything, [ask us](/contact) about the best way to begin.'
	],
	related: [
		{ href: '/integrations/quickbooks', label: 'QuickBooks Online', why: 'Keep your books there, and send invoices and payments over.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Warehouses, trucks, counts, and serial numbers.' },
		{ href: '/compare', label: 'Comparisons', why: 'FullVue beside the program you use today.' },
		{ href: '/pricing', label: 'Price calculator', why: 'Your modules and your team size.' }
	],
	faq: [
		{
			q: 'How long does it take?',
			a: 'Loading a list takes minutes. Cleaning it up takes longer, and that part depends on how tidy it is today. Try one list in the [free trial](/trial) and you will know.'
		},
		{
			q: 'Can you do it for me?',
			a: 'Yes, and we tell you the price before we start. Loading your own files costs nothing.'
		},
		{
			q: 'Do I have to move everything at once?',
			a: 'No. Customers and parts are enough to run the first job. Add equipment, counts, and open invoices when you get to them.'
		},
		{
			q: 'Can I get my data out again?',
			a: 'Yes. An administrator can download one ZIP of spreadsheets and uploaded files at any time while you subscribe. If you leave, ask within 30 days and we will send you a copy.'
		}
	]
} satisfies PageContent;
