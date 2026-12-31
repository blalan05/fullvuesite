import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'sales',
	slug: 'sales',
	crumb: 'Sales',
	metaTitle: 'Quoting Software With E-Signature | FullVue Sales',
	metaDescription:
		'Track opportunities, build quotes from labor, materials and equipment, and send a link customers sign without a login. Then make the job from the quote.',
	h1: 'Quoting software with e-signature, built on your real costs',
	lead: 'Know who wants what, price it from the hours, parts, and machine time it will take, and send a link the customer signs by typing their name. When the job is done, see how close you were.',
	heroShot: { slug: 'sales', alt: 'The FullVue opportunities list with quotes sent and signed' },
	sections: [
		{
			heading: 'Build the quote from what it will cost',
			bullets: [
				'Hours by task, materials from stock or typed in, extras, packages, and subcontractors. Mileage lines need [Field](/modules/field), and equipment by the hour needs [Assets](/modules/assets).',
				'See your cost and your price as you type, or set your own price.',
				'Compare subcontractor bids side by side.',
				'Start from a template so you do not build the next one from scratch.'
			]
		},
		{
			heading: 'Decide what the customer sees',
			body: [
				'Choose which lines show, and show or hide the price of each labor and material line. Add saved terms and a payment schedule: a deposit, a percentage, and the balance.'
			]
		},
		{
			heading: 'Signed on a phone, no login',
			shot: { slug: 'customer-quote', alt: 'The page a customer sees to review and sign a FullVue quote' },
			body: [
				'The customer opens your link, reads the quote under your logo, and types their name to sign. FullVue records who signed and when, and locks the quote so it cannot be changed or deleted. If they go quiet, it can follow up by email: after 3 days, again 7 days later, and a last time 14 days after that.'
			]
		},
		{
			heading: 'Carry it into the job',
			body: [
				'Create the job from the signed quote and its tasks, materials, machine hours, and packages come across. Later, one screen shows [quoted against actual](/features/job-costing).'
			]
		},
		{
			heading: 'Learn what wins',
			body: [
				'An opportunity is a job you might win. Each one keeps its calls, visits, emails, and where the lead came from. Reports show close rate, reasons you lost, and which sources bring work.'
			]
		}
	],
	limits: [
		'**Two tips for quotes.** Type a percentage as a decimal, such as 0.4 for 40%, and add saved packages before you first save the quote.',
		'A signature can start a job by itself if you switch that on, but that job starts out empty. To bring over the tasks and materials, a person creates the job from the quote. For that, choose every material on the quote from your parts list. Each one comes in at today’s price.',
		'There are no good, better, best options for the customer to pick from.',
		'There is no change order document, and no sales tax line on a quote.',
		'Follow-up emails are off until you turn them on.'
	],
	video: { id: 'SYIZux4tCZU', title: 'Opportunities and quotes in FullVue' },
	related: [
		{ href: '/modules/invoicing', label: 'Invoicing', why: 'Bill the deposit, the progress, and the balance.' },
		{ href: '/modules/fittings', label: 'Fittings', why: 'Cut lengths and a parts list from a sketch.' },
		{ href: '/modules/email', label: 'Email', why: 'Send quotes from your own mailbox.' },
		{ href: '/tools/job-price-calculator', label: 'Job price calculator', why: 'Labor, materials, overhead, and profit for one job.' },
		{ href: '/industries/cabinetry', label: 'Cabinet shops', why: 'Quote by sheet goods, hardware, and hours.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Quote each opening.' },
		{ href: '/industries/remodeling', label: 'Remodeling and trade contractors', why: 'Crews, subs, and one price.' }
	],
	faq: [
		{
			q: 'Does the customer need an account to sign?',
			a: 'No. They open a private link, read the quote, and type their name to sign. The link works until the quote expires, or for 30 days.'
		},
		{
			q: 'Is quoting part of Core?',
			a: 'No. It is the Sales module, $400 a year for up to 10 employees.'
		},
		{
			q: 'Can I tell when they opened it?',
			a: 'No, but you see when each quote was emailed and when it was signed.'
		},
		{
			q: 'Can I offer three options on one quote?',
			a: 'Not today. You would send separate quotes.'
		}
	]
} satisfies ModuleContent;
