import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'ai',
	slug: 'ai',
	crumb: 'Ask FullVue',
	metaTitle: 'AI Assistant for Contractors and Shops | Ask FullVue',
	metaDescription:
		'Ask in plain words how much you are owed, what you owe or what is on order, and get an answer from your own records. It can read a vendor bill from a photo.',
	h1: 'Ask your business a question in plain words',
	lead: 'How much are we owed? What do we owe? Which purchase orders are still open? Ask FullVue looks it up in your own records, shows where the answer came from, and never shows anyone more than their login allows.',
	heroShot: { slug: 'assistant', alt: 'The Ask FullVue window open over the invoice list, with a question typed in' },
	sections: [
		{
			heading: 'What you can ask about',
			bullets: [
				'Money: revenue and expenses, top customers, how much you are owed and how late it is, what you owe, and vendor spend.',
				'Stock: what it is worth.',
				'Open purchase orders, support tickets, and service requests.',
				'A photo: attach it and ask about it. You can keep any answer as a PDF.',
				'Any table or report on your screen: press the button with the magic wand and ask about the rows you see.'
			],
			body: ['Try “How much are we owed, and how much of it is over 60 days late?” or “Who were my ten biggest customers from January to June?”']
		},
		{
			heading: 'Turn a photo into a record',
			body: [
				'Photograph a vendor bill and FullVue fills in the [bill](/modules/purchasing) for you to check. Scan a business card to start a customer.'
			]
		},
		{
			heading: 'Better words, faster',
			body: [
				'Clean up a message to a customer, make it shorter, or fix the spelling. With the [Email](/modules/email) module, draft a reply or sum up a long thread. It never sends what you are writing. You do.'
			]
		},
		{
			heading: 'Let it fill in a form, if you want',
			body: [
				'An administrator can let it prepare new records, such as a quote, a purchase order, or a to-do. Nothing is saved until a person opens it and presses save. It cannot change or delete what is already there.'
			]
		},
		{
			heading: 'What it costs',
			body: [
				'The module has no list price, so [ask us](/contact). Using it takes credits. One credit is one cent, and 1,000 credits a month are included. If an answer fails, you do not pay for the question, only for what it had already looked up.'
			],
			table: {
				caption: 'Typical costs',
				head: ['What you do', 'Credits'],
				rows: [
					['Ask a question', '5, plus 2 to 5 each time it looks something up'],
					['Scan a vendor bill', '3'],
					['Scan a business card', '2'],
					['Rewrite a message', '3'],
					['Ask about a table', '8'],
					['Prepare a new record', '10, plus the 5 for asking']
				],
				note: 'More credits: 2,500 for $25, 5,000 for $50, or 10,000 for $100. Credits you buy do not expire. The monthly ones do.'
			}
		}
	],
	limits: [
		'**It cannot look up jobs, quotes, schedules, or hours yet.** You can open the job list and ask about the rows on screen.',
		'It answers from the modules you have. Most money questions, and what your stock is worth, need [Accounting](/modules/accounting). Open orders and scanning bills need [Purchasing](/modules/purchasing).',
		'One part of it can write to customers by itself: the after-hours text assistant. It is off until you turn it on, and it needs the [SMS](/modules/sms) module.',
		'It can be wrong. Answers from your records show their source, so check before you act on them.',
		'The question and the data needed to answer it are sent to our AI providers. You can turn it off for the company, for one feature, or for one person. The after-hours text assistant has its own switch.',
		'Attendance, HR, and hiring records are left out unless an administrator includes them.'
	],
	related: [
		{ href: '/modules/accounting', label: 'Accounting', why: 'Where the answers about money come from.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Scan the bill, skip the typing.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'What is low, and where.' },
		{ href: '/pricing', label: 'Pricing', why: 'Modules, team size, and AI credits.' }
	],
	faq: [
		{
			q: 'Will an employee see things they should not?',
			a: 'No. It uses that person’s own permissions.'
		},
		{
			q: 'Can it change my records?',
			a: 'Not on its own. If an administrator allows it, it can fill in a new form, and a person checks and saves it.'
		},
		{
			q: 'Can it see my jobs?',
			a: 'Not yet. It answers about invoices, money, stock, purchase orders, and tickets.'
		},
		{
			q: 'Is it always right?',
			a: 'No. Answers from your records name their source, so you can check them.'
		},
		{
			q: 'Can I turn it off?',
			a: 'Yes, for the whole company, for one feature, or for yourself. The after-hours text assistant has its own switch.'
		}
	]
} satisfies ModuleContent;
