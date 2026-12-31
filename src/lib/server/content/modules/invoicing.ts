import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'invoicing',
	slug: 'invoicing',
	crumb: 'Invoicing',
	metaTitle: 'Invoicing Software for Contractors and Shops | FullVue',
	metaDescription:
		'Turn logged time and materials into an invoice, email it with a payment link, and see who still owes you. Works on the same job record your crew uses.',
	h1: 'Invoicing software that starts from the work, not a blank page',
	lead: 'The hours and parts are already on the job. Pull them into an invoice, email it with a payment link, and see who still owes you.',
	heroShot: { slug: 'invoicing', alt: 'The FullVue invoices page with totals by how late they are' },
	sections: [
		{
			heading: 'Build it from the job',
			shot: { slug: 'invoice', alt: 'A FullVue invoice with labor and materials lines and a part payment' },
			body: [
				'Pick the labor, materials, mileage, extras, and packages to bill, or let a template write the lines for you. Hide a line on the printed invoice, or mark it tax exempt. The same package cannot be billed twice.'
			]
		},
		{
			heading: 'Bill in stages',
			body: [
				'With the [Sales](/modules/sales) module, bill a deposit, a percentage, or the balance from the payment schedule on the quote. The last invoice takes off the earlier payments on that schedule. If you billed a different amount, change that line before you send it.'
			]
		},
		{
			heading: 'Send it and see that it arrived',
			body: [
				'Email the PDF with a link the customer can [pay by card](/features/card-payments). The invoice shows when it was sent, and when the customer opened its link.'
			]
		},
		{
			heading: 'Know who owes you',
			body: [
				'Totals at the top show what is current and what is 30, 60, and 90 days late. Record a check across several invoices. With [Accounting](/modules/accounting), you can also mark a batch as deposited.'
			]
		}
	],
	limits: [
		'Every invoice you write here belongs to a job. Only rental invoices do not need one.',
		'It does not chase late payers with reminders, and it does not add late fees.',
		'Card payments need an approved FoundTech Payments account first. Stripe and Square are not supported.',
		'Repeating invoices and customer statements are in the [Accounting](/modules/accounting) module.'
	],
	video: { id: 'EOlB8r5srIU', title: 'Invoicing in FullVue' },
	related: [
		{ href: '/features/card-payments', label: 'Card payments', why: 'How the payment link works and what it needs.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes with a payment schedule.' },
		{ href: '/modules/accounting', label: 'Accounting', why: 'Statements, repeating invoices, and the ledger.' },
		{ href: '/integrations/quickbooks', label: 'QuickBooks Online', why: 'Send invoices and payments there.' },
		{ href: '/modules/field', label: 'Field', why: 'Where the hours and parts are logged.' }
	],
	faq: [
		{
			q: 'Do I still need QuickBooks?',
			a: 'You can keep it. Invoices and payments can go one way to [QuickBooks Online](/integrations/quickbooks). If you want the books inside FullVue, add Accounting.'
		},
		{
			q: 'Can I bill the same customer every month?',
			a: 'Yes, with the Accounting module. Each invoice waits for you to review it, or charges a saved card.'
		},
		{
			q: 'Will I know if they opened it?',
			a: 'Each emailed invoice keeps its sent time and opened time. Some mail programs block that.'
		},
		{
			q: 'Will it remind late payers for me?',
			a: 'No. It shows you who is late and by how much.'
		}
	]
} satisfies ModuleContent;
