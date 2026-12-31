import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'email',
	slug: 'email',
	crumb: 'Email',
	metaTitle: 'Connect Gmail, Outlook or IMAP Mail | FullVue Email',
	metaDescription:
		'Read and send from your own Google, Microsoft or IMAP mailbox inside FullVue, next to the jobs, quotes and invoices the mail is about. Contact us for pricing.',
	h1: 'Keep the email about a job with the job',
	lead: 'Connect your own mailbox. Quotes and invoices go out from your address, the customer replies to you, and the whole conversation shows on the record. Coworkers see those threads without seeing your inbox.',
	sections: [
		{
			heading: 'Send from your own address',
			body: [
				'When you email a quote, invoice, or purchase order, it goes from your mailbox and the thread is linked to that record. The reply lands there too. You can also pick a company mailbox for each kind of document.'
			]
		},
		{
			heading: 'The conversation stays when the person leaves',
			body: [
				'A thread you link yourself is saved on the job, quote, or invoice right away. One that starts when you email a quote or an invoice is saved the first time someone opens it there. The copy stays if the employee disconnects their mailbox, so open their threads before they go.'
			]
		},
		{
			heading: 'Your inbox stays yours',
			body: [
				'Nobody else can read your mailbox. Coworkers see only the threads linked to a record they are allowed to open.'
			]
		},
		{
			heading: 'Help with the words',
			body: [
				'With [Ask FullVue](/modules/ai), you can draft a reply or get a long thread summed up. It never sends anything by itself.'
			]
		}
	],
	limits: [
		'Keep using Gmail or Outlook for daily mail. FullVue shows your newest messages, and is for messages that belong to a job.',
		'New messages go to one address in plain text. To attach a document, send it from the quote or invoice.',
		'There is no shared team inbox, and it does not send newsletters.',
		'You do not need this module to email a quote or an invoice. Without it, they go out from a FullVue address.'
	],
	related: [
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes that go out from your own address.' },
		{ href: '/modules/support', label: 'Customer Support', why: 'Tickets and the history behind them.' },
		{ href: '/modules/sms', label: 'SMS', why: 'When a text gets the faster answer.' },
		{ href: '/modules/ai', label: 'Ask FullVue', why: 'Draft and sum up.' }
	],
	faq: [
		{
			q: 'Can my staff read my email?',
			a: 'No. They see only threads linked to a record they can open.'
		},
		{
			q: 'Which providers work?',
			a: 'Google, Microsoft, and most others through IMAP.'
		},
		{
			q: 'What does it cost?',
			a: 'There is no list price. [Ask us](/contact) and we will quote it with your other modules.'
		}
	]
} satisfies ModuleContent;
