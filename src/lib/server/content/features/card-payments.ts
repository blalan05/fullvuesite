import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'card-payments',
	crumb: 'Card payments',
	metaTitle: 'Invoice Payment Links and Card Payments | FullVue',
	metaDescription:
		'Email an invoice with a link your customer can pay by card, no login needed. The payment lands on the invoice, and in your books, without retyping it.',
	h1: 'Get paid by card from a link on the invoice',
	lead: 'Email the invoice. The customer taps the link, pays by card, and the payment lands on the invoice by itself. It is part of [Invoicing](/modules/invoicing), and it runs on FoundTech Payments.',
	heroShot: { slug: 'invoice', alt: 'A FullVue invoice with a payment link button and a payment recorded' },
	sections: [
		{
			heading: 'How it works',
			steps: [
				'Email the invoice, or copy its payment link and send it any way you like.',
				'The customer sees your company, the invoice number, and the amount, and pays. No login.',
				'The invoice is marked paid. With [Accounting](/modules/accounting), the ledger entry is made too. If you use [QuickBooks Online](/integrations/quickbooks), the payment goes there.'
			]
		},
		{
			heading: 'Other ways to take a card',
			bullets: [
				'Type in a card at the desk or over the phone, for all or part of the amount.',
				'Keep a card on file, with the customer’s agreement recorded.',
				'Charge that card for a repeating invoice, with the Accounting module.',
				'Void or refund without leaving FullVue.'
			]
		},
		{
			heading: 'Card numbers never touch your system',
			body: [
				'They go straight to the payment processor. FullVue keeps the card brand, the last four digits, and the expiry date.'
			]
		}
	],
	limits: [
		'You need an approved FoundTech Payments account first. You apply from inside FullVue.',
		'Stripe, Square, and PayPal are not supported, and customers cannot pay by bank transfer online.',
		'**If a charge or a refund ends in an error, look in your FoundTech Payments account before you try again.** It may have gone through.',
		'If you have applied a credit or a deposit, tell the customer the balance when you send the link.',
		'A payment link works for 30 days. After that, send a new one.',
		'The payment link takes the full balance. Only your staff can charge part of it.',
		'It does not work with a card reader. At the [Counter](/modules/counter), you run the card on your own terminal.',
		'FullVue does not email the customer a receipt after they pay.'
	],
	modules: [
		{ key: 'core', why: 'Jobs and customers.' },
		{ key: 'invoicing', why: 'Invoices, payment links, and saved cards.' }
	],
	related: [
		{ href: '/modules/invoicing', label: 'Invoicing', why: 'Where the link comes from.' },
		{ href: '/modules/accounting', label: 'Accounting', why: 'Repeating invoices and the ledger.' },
		{ href: '/integrations/quickbooks', label: 'QuickBooks Online', why: 'Payments sent on to your accountant.' },
		{ href: '/contact', label: 'Ask about rates', why: 'We will tell you what card processing costs.' }
	],
	faq: [
		{
			q: 'Does my customer need an account to pay?',
			a: 'No. The link opens a page with the amount and a pay button.'
		},
		{
			q: 'Can I use my Stripe or Square account?',
			a: 'No. Card payments run through FoundTech Payments only.'
		},
		{
			q: 'What does it cost to take a card?',
			a: '[Ask us](/contact) for the current rate before you sign up. The links themselves are part of Invoicing.'
		},
		{
			q: 'Can customers pay by bank transfer?',
			a: 'Not from the link. You can record a check or a transfer that arrives another way.'
		}
	]
} satisfies PageContent;
