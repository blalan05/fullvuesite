import type { PageContent } from '#lib/content.ts';
import { dollars } from '#lib/pricing.ts';
import { markupFor, priceFor } from '#lib/tools/shop-math.ts';

const marginRows = [10, 15, 20, 25, 30, 35, 40, 50].map((margin) => [
	`Keep ${margin}%`,
	`${Math.round(markupFor(margin) * 10) / 10}%`,
	dollars(priceFor(1000, margin)!)
]);

export default {
	slug: 'job-price-calculator',
	crumb: 'Job price calculator',
	metaTitle: 'Job Price Calculator for Contractors, Free | FullVue',
	metaDescription:
		'Add up labor, materials and overhead, pick the profit you want to keep, and see what to quote. Shows markup against margin on your own job. No sign-up.',
	h1: 'Job price calculator for contractors and shops',
	lead: 'Add up the labor, materials, and overhead, pick the profit you want to keep, and see what to quote. It also shows what you give away when you add a percent to the cost instead. Free, with nothing to sign up for.',
	sections: [
		{
			heading: 'How the price is worked out',
			body: ['The example is two people for one day, so 16 hours.'],
			steps: [
				'**Labor: $800.** $30 of pay plus 25% for payroll taxes, insurance, and benefits is $37.50. Only 75% of the paid time is spent on jobs, so an hour on a job costs $50.',
				'**Materials and other costs: $940.** What you pay for them, with freight and waste.',
				'**Overhead: $160.** $60,000 a year to keep the doors open, over 6,000 job hours, is $10 for each hour.',
				'**Profit: $475.** The job costs $1,900. To keep 20% of the price, divide the cost by 0.80. That makes $2,375.'
			]
		},
		{
			heading: 'Markup and margin are not the same',
			body: [
				'Margin is the share of the price you keep. Markup is what you add to the cost. Add 20% to the $1,900 job and you quote $2,280. It sounds like 20%, but you keep 16.7%, and that is $95 less on one job.'
			],
			table: {
				caption: 'What to add to the cost to keep a share of the price',
				head: ['To keep', 'Add to the cost', 'Price for $1,000 of cost'],
				rows: marginRows
			}
		},
		{
			heading: 'Where the money goes missing',
			bullets: [
				'**Paid time that is not on a job.** Driving, the supply house, the morning meeting, and vacation all get paid. The 75% in the example covers them.',
				'**What you pay on top of wages.** Employers pay 7.65% for Social Security and Medicare on most wages ([IRS](https://www.irs.gov/taxtopics/tc751)). Workers’ compensation, unemployment, and health insurance come after that.',
				'**Your own hours.** If you work on the job, count your time at what you would have to pay someone else.',
				'**The trip back.** Nobody pays for a callback. Add up last year’s hours and put them in your overhead.',
				'**The small stuff.** Blades, caulk, fasteners, and dump fees are easy to skip on a quote, and they are on every job.'
			]
		},
		{
			heading: 'Then see if the job came out that way',
			body: [
				'The quote is what you hoped for. The job is what happened. [Job costing in FullVue](/features/job-costing) puts the hours, parts, and subcontractors on a job next to what you quoted, so the next price starts from real figures.'
			]
		}
	],
	limitsHeading: 'What this calculator does not know',
	limits: [
		'Sales tax is not in the price. The rules differ by state and by kind of work.',
		'It gives one price for the whole job. How you split it into lines for your customer is up to you.',
		'It does not know what your market will pay. If the price is too high to win work, look at the hours and the overhead before you cut the profit.'
	],
	related: [
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on a mill, lathe, or laser costs, and what to charge.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'What each job really cost, while it is still open.' },
		{ href: '/modules/sales', label: 'Sales and quotes', why: 'Build a quote from labor and materials, and send it as a link.' },
		{ href: '/industries', label: 'Trades and shops', why: 'What FullVue does for your kind of work, and where it does not fit.' }
	],
	faq: [
		{
			q: 'What profit should I put in?',
			a: 'What is left after every cost, your own pay included. Try 10%, 15%, and 20%, and look at the dollars each one leaves. Then ask if that is enough to replace a truck or get through a slow month.'
		},
		{
			q: 'How do I find my overhead?',
			a: 'Add up a year of what you pay even in a week with no jobs: rent, office pay, trucks, insurance, phones, software. Divide by the hours your crew spends on jobs in a year. In the example that is $60,000 over 6,000 hours, so $10 an hour.'
		},
		{
			q: 'Should materials and labor have different markups?',
			a: 'Many contractors do it that way. What counts is the whole price. If it leaves the share you want to keep, it does not matter which line it sits on.'
		},
		{
			q: 'Do you keep what I type?',
			a: 'No. The arithmetic happens in your browser, and your figures are not sent to us. We count that somebody used the calculator, not what they typed.'
		}
	]
} satisfies PageContent;
