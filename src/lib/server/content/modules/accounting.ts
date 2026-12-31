import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'accounting',
	slug: 'accounting',
	crumb: 'Accounting',
	metaTitle: 'Contractor Accounting Software | FullVue Accounting',
	metaDescription:
		'A general ledger in the same system as your jobs: receivables, payables, bank reconciliation, budgets and reports. Or keep QuickBooks Online.',
	h1: 'Accounting software for contractors, in the same system as the jobs',
	lead: 'A full general ledger where invoices, payments, and bills post themselves as the work happens. If your accountant would rather stay in QuickBooks Online, leave this module off and [send the numbers there](/integrations/quickbooks) instead.',
	heroShot: { slug: 'accounting', alt: 'The FullVue accounting dashboard with assets, liabilities, revenue, and net income' },
	sections: [
		{
			heading: 'The work posts itself',
			body: [
				'Invoices, payments, bills, checks, deposits, credits, and refunds each make their own ledger entry. If one cannot post, because the month is closed or an account is missing, it goes on a “Needs Posting” list.'
			]
		},
		{
			heading: 'Who owes you, and who you owe',
			bullets: [
				'Aging for customers and vendors, customer statements, credit memos, and deposits.',
				'Recurring invoices, from weekly to yearly, for work without sales tax. They wait for your review or charge a saved card.',
				'Pay several bills with one check, and print checks on pre-printed stock.',
				'A report that shows which vendors still need W-9 details or a tax number check.'
			]
		},
		{
			heading: 'Match the bank',
			body: [
				'Import a file from your bank (CSV, OFX, or QFX). FullVue skips what it has seen, matches entries in your books within three days of the bank’s date, and sorts the rest with rules you set. Reconcile to the statement, and finish only when the difference is zero.'
			]
		},
		{
			heading: 'Statements you can hand over',
			shot: { slug: 'profit-and-loss', alt: 'A FullVue profit and loss statement for the year to date' },
			bullets: [
				'Profit and loss and a balance sheet, by whole months, with every ledger entry there to look up.',
				'Compare with last period or last year, and with a budget.',
				'Close and lock a month or a year with a password.',
				'Add your accountant as a user, and choose what they may see.'
			]
		}
	],
	limits: [
		'**No live bank feed.** You download a file from your bank and import it.',
		'**No payroll and no tax filing.** It tracks sales tax and shows which vendors still need W-9 details, but it does not fill in or file 1099 forms.',
		'**Pay your 1099 vendors from Pay Bills.** That puts the payment in your books.',
		'It does not move money. Checks are printed; bank payments are made at your bank.',
		'The books are on an accrual basis. Cash-basis profit shows as one total, not account by account.',
		'To write, review, or send customer invoices you also need [Invoicing](/modules/invoicing). Vendor bills can be entered here.',
		'The value of your stock does not post to the ledger until we set that up with you.'
	],
	related: [
		{ href: '/integrations/quickbooks', label: 'QuickBooks Online', why: 'Keep your accountant where they are.' },
		{ href: '/modules/invoicing', label: 'Invoicing', why: 'Where the money coming in starts.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Where the bills come from.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'The better report for what a job made.' },
		{ href: '/erp', label: 'What an ERP costs', why: 'When a small shop needs one, and when it does not.' }
	],
	faq: [
		{
			q: 'Can this replace QuickBooks?',
			a: 'For many small shops, yes. It has a ledger, bills, checks, reconciliation, and statements. It has no payroll, live bank feed, or tax filing. You can also keep QuickBooks Online and send it your invoices, bills, and payments.'
		},
		{
			q: 'Does it connect to my bank?',
			a: 'Not live. You import a file from your bank, and rules sort the lines after that.'
		},
		{
			q: 'Can my accountant get in?',
			a: 'Yes. Add them as a user, and choose what they may see.'
		},
		{
			q: 'Can I bring my books over?',
			a: 'You can import a QuickBooks Online chart of accounts, opening balances, open invoices, and open bills.'
		}
	]
} satisfies ModuleContent;
