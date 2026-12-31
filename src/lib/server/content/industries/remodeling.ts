import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'remodeling',
	crumb: 'Remodeling and trades',
	metaTitle: 'Software for Remodeling and Trade Contractors | FullVue',
	metaDescription:
		'Track crews, subcontractors, materials and costs on every remodeling, carpentry, painting or roofing job, and see estimate against actual while it is open.',
	h1: 'Software for remodeling and trade contractors',
	lead: 'For contractors who run their own crews and hire subs for the rest: remodelers, carpenters, painters, roofers, and handyman companies. One job holds the quote, the people, the material, and the bills.',
	heroShot: { slug: 'job', alt: 'A FullVue job with tasks, hours, and a text sent to the customer' },
	sections: [
		{
			heading: 'Your crews and your subs on one job',
			body: [
				'Get bids from subcontractors, accept one, and enter their invoices on the job. Your own crew logs hours and material. Keep each sub’s signed W-9 on their vendor record, and give them a small portal with the jobs you assign them.'
			]
		},
		{
			heading: 'See it going wrong in week two',
			body: [
				'The [cost sheet](/features/job-costing) adds up labor, materials, subs, and extras while the job is open, beside what you quoted. Bill the deposit, the progress, and the balance from the same quote.'
			]
		},
		{
			heading: 'Carpentry and framing',
			body: [
				'Quote by hours, and lumber by the piece. Order lumber and hardware on the job, and see how a crew’s hours compare with what you bid. Trim, decks, and framing can each be a template, so the next quote starts half finished.'
			]
		},
		{
			heading: 'Painting',
			body: [
				'Quote prep and paint as separate tasks, so you learn which one runs over. Track paint and sundries by job. With the [SDS](/modules/sds) module, keep the safety sheets for coatings and strippers where the crew can open them on a phone. FullVue does not price by the square foot for you.'
			]
		},
		{
			heading: 'Roofing',
			body: [
				'Order shingles and underlayment on the job, log crew hours, and keep before and after photos with the signature. FullVue does not measure roofs, write insurance supplements, or order straight from a supplier.'
			]
		},
		{
			heading: 'Handyman companies',
			body: [
				'It fits a handyman company with a few people, a van, and a shelf of parts. If you work alone, it is more than you need, and a simple phone app will cost you less.'
			]
		}
	],
	limits: [
		'There is no change order document. Send a second quote for added work, and get it signed the same way.',
		'It does not track client selections or allowances.',
		'It does not do takeoffs or measure from plans.',
		'It does not track retainage.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, crews, subs, and costs.' },
		{ key: 'sales', why: 'Quotes signed on a phone.' },
		{ key: 'field', why: 'The schedule and the day’s record.' },
		{ key: 'invoicing', why: 'Deposit, progress, and balance.' },
		{ key: 'purchasing', why: 'Lumber and fixtures ordered on the job.' }
	],
	related: [
		{ href: '/modules/jobs', label: 'Core: jobs and customers', why: 'What is in the base module.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Build and sign quotes.' },
		{ href: '/tools/job-price-calculator', label: 'Job price calculator', why: 'Labor, materials, overhead, and profit for one job.' },
		{ href: '/industries/cabinetry', label: 'Cabinet shops', why: 'If you build the boxes too.' },
		{ href: '/industries/electrical', label: 'Electrical contractors', why: 'Projects billed in stages.' },
		{ href: '/industries/window-door-installation', label: 'Window and door installers', why: 'Jobs that wait on an order.' }
	],
	faq: [
		{
			q: 'Can my subs see the job?',
			a: 'You can invite a vendor to a small portal where they see the jobs you assign to them, with the due date and photos. Talk about changes the way you do now, because nobody is alerted when they answer there.'
		},
		{
			q: 'Can the homeowner see progress?',
			a: 'A little. With a portal login they see the job and its due date. They do not see photos or the schedule there.'
		},
		{
			q: 'How do I handle a change in the middle of a job?',
			a: 'Send another quote for the added work, with the materials picked from your parts list, and get it signed. Then make a second job from it under the first one. Each job keeps its own cost and price.'
		}
	]
} satisfies PageContent;
