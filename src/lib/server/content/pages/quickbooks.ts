import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'quickbooks',
	crumb: 'QuickBooks Online',
	metaTitle: 'Field Service Software for QuickBooks Online | FullVue',
	metaDescription:
		'Run jobs, stock and purchasing in FullVue and send invoices, bills and payments one way to QuickBooks Online. See what is sent, what stays put, and why.',
	h1: 'Run the work in FullVue. Keep the books in QuickBooks Online.',
	lead: 'Your crew works in FullVue and your accountant stays in QuickBooks. Invoices, vendor bills, and customer payments go across by themselves, one way, so nobody types them twice.',
	heroShot: { slug: 'invoice', alt: 'A FullVue invoice with labor and materials lines and a part payment' },
	sections: [
		{
			heading: 'What goes to QuickBooks, and when',
			table: {
				caption: 'Sent from FullVue to QuickBooks Online once it is connected',
				head: ['What', 'When it goes'],
				rows: [
					['Invoices', 'When you send one or mark it sent. You can choose to send them as soon as they are made.'],
					['Customer payments', 'When a payment is recorded on an invoice you have already sent, or when a customer pays online by card.'],
					['Counter sales', 'At checkout, as an invoice and its payment.'],
					['Returns at the counter', 'When the return is taken, as a credit memo.'],
					['Vendor bills', 'When the bill is saved.'],
					['Bill payments', 'When a bill on a Purchasing pay list is marked paid. Bills paid in the Accounting module go when you press the send button.'],
					['Customers and vendors', 'Only when a document needs one. If the same name is already in QuickBooks, FullVue uses that one.']
				]
			}
		},
		{
			heading: 'What stays in FullVue',
			body: [
				'Jobs, quotes, purchase orders, stock, time, expenses, checks, bank deposits, and journal entries are not sent. With the Accounting module, credit memos and customer deposits you enter there stay in FullVue too. QuickBooks gets the bills and invoices your accountant needs. The detail behind them stays with the job, where you use it.'
			]
		},
		{
			heading: 'Why it only goes one way',
			body: [
				'Two-way links look good in a demo. Then someone fixes a customer in one place and the other place changes it back. We send documents out and never pull anything in, so QuickBooks cannot change your jobs or your stock.',
				'That also means a change made in QuickBooks does not come back. Make corrections in FullVue, not in QuickBooks. If someone edits an invoice there, QuickBooks can refuse the next update FullVue sends for it.'
			]
		},
		{
			heading: 'If something does not go through',
			body: [
				'The QuickBooks page in your settings keeps a list of recent errors with the reason for each. Fix the cause, then press one button to send everything again. What FullVue already sent is updated, not doubled. Press it once and give it time to finish. If you typed older invoices or bills into QuickBooks by hand, talk to us before you press it, because it would add those again.'
			]
		},
		{
			heading: 'How it gets connected',
			steps: [
				'Write to us and we switch the connection on for your workspace.',
				'You sign in to QuickBooks Online and approve it.',
				'You choose one sales item for invoices, and three accounts: one for expenses, one for deposits, and one for paying bills.',
				'Send one invoice and check it with your accountant before you rely on it.'
			]
		},
		{
			heading: 'On QuickBooks Desktop, or thinking of leaving',
			body: [
				'With the [Accounting](/modules/accounting) module you can export your accounts and journal entries in QuickBooks Desktop’s file format (IIF). Your accountant adds the customer and vendor names before importing it. It is a file you move by hand, not a live link.',
				'Accounting is also a full set of books of its own. If you would rather keep everything in one place, you may not need QuickBooks at all. Ask your accountant first.'
			]
		}
	],
	limits: [
		'Every invoice line goes to one sales item, and every bill line to one expense account. Your accountant will see each line that stands by itself and its amount, but not sorted by type of work.',
		'Sales tax goes across as a plain line, not through QuickBooks’ own sales tax tool.',
		'**Compare each day’s invoices in QuickBooks with FullVue.** The main lines that show on the invoice are sent, not the lines grouped under a heading. For counter sales, check that each one is there once, with its payment.',
		'An item that fails is not tried again by itself. Someone needs to look at the error list.',
		'It is set up with our help, so it may not be connected in a free trial. [Ask us](/contact) if you want to see it first.',
		'QuickBooks and QuickBooks Online are trademarks of Intuit Inc. FullVue is not affiliated with or endorsed by Intuit.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, vendors, and stock.' },
		{ key: 'invoicing', why: 'The invoices and payments that go across.' },
		{ key: 'purchasing', why: 'The vendor bills that go across.' }
	],
	related: [
		{ href: '/modules/invoicing', label: 'Invoicing', why: 'Bill from the hours and parts on the job.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Orders, receiving, and vendor bills.' },
		{ href: '/modules/accounting', label: 'Accounting', why: 'If you would rather keep the books here.' },
		{ href: '/features/card-payments', label: 'Card payments', why: 'What lands on the invoice when a customer pays.' },
		{ href: '/features/moving-your-data', label: 'Moving your data', why: 'What loads from a file, and what stays behind.' },
		{ href: '/compare/jobber', label: 'FullVue and Jobber', why: 'Side by side, with prices.' }
	],
	faq: [
		{
			q: 'Does it sync both ways?',
			a: 'No. It sends to QuickBooks Online and brings nothing back. If you need changes made in QuickBooks to show up in FullVue, this is not the right fit.'
		},
		{
			q: 'Is there an extra charge for it?',
			a: 'It is not on the price list as a module. You need [Invoicing](/modules/invoicing) for invoices, and [Purchasing](/modules/purchasing) or [Accounting](/modules/accounting) for bills.'
		},
		{
			q: 'Do I need the Accounting module as well?',
			a: 'No. Use QuickBooks Online, or Accounting, or both. The link works without Accounting.'
		},
		{
			q: 'How do I see what a job cost if the books are in QuickBooks?',
			a: 'In FullVue. Time logged on the job’s tasks and the materials used add up while the job is still open. See [job costing](/features/job-costing).'
		},
		{
			q: 'Can I bring my QuickBooks lists into FullVue?',
			a: 'You can load customers and vendors from spreadsheets, and QuickBooks can export those. With Accounting you can also load your chart of accounts and your open invoices and bills.'
		}
	]
} satisfies PageContent;
