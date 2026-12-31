import type { PageContent } from '#lib/content.ts';
import { dollarsAndCents } from '#lib/pricing.ts';
import { EXAMPLE_SHOP } from '#lib/tools/examples.ts';
import { machineRate } from '#lib/tools/shop-math.ts';

const hoursRows = [10, 20, 30, 40].map((hoursPerWeek) => {
	const at = machineRate({ ...EXAMPLE_SHOP, hoursPerWeek })!;
	return [
		`${hoursPerWeek} hours a week`,
		dollarsAndCents(at.machine),
		dollarsAndCents(at.cost),
		dollarsAndCents(at.rate!)
	];
});

export default {
	slug: 'machine-shop-rate-calculator',
	crumb: 'Machine shop rate calculator',
	metaTitle: 'Machine Shop Hourly Rate Calculator, Free | FullVue',
	metaDescription:
		'Work out what an hour on your mill, lathe or laser costs you and what to charge: machine, operator, overhead and profit, with a worked example. No sign-up.',
	h1: 'Machine shop hourly rate calculator',
	lead: 'What does an hour on your mill, lathe, laser, or press really cost, and what should you charge for it? Put in your own figures. It is free, and there is nothing to sign up for.',
	sections: [
		{
			heading: 'How the rate is worked out',
			body: ['The example is a $90,000 machine that does 25 hours of paid work a week.'],
			steps: [
				'**The machine: $20.** It loses $70,000 of its value in 10 years, so $7,000 a year. Repairs, tooling, power, and floor space add $18,000. That is $25,000 a year, spread over 1,250 paid hours.',
				'**The person: $35.** $28 of pay, plus 25% for payroll taxes, insurance, and benefits.',
				'**The rest of the shop: $15.** $75,000 a year for the office, insurance, and software, spread over 5,000 paid hours of all the machines together.',
				'**Your profit: $30.** The hour costs $70. To keep 30% of the price, divide the cost by 0.70. That makes $100.'
			]
		},
		{
			heading: 'Paid hours move the rate more than anything else',
			body: [
				'A machine costs nearly the same whether it runs or stands still. So use the hours it did paid work, not the hours the shop was open. Look back at three months of jobs and take the average.'
			],
			table: {
				caption: 'The $90,000 machine from the example, at a 30% margin',
				head: ['Paid work', 'Machine, per hour', 'Total cost, per hour', 'Rate to charge'],
				rows: hoursRows,
				note: 'The rest of the shop stays at $15 an hour here. In a small shop, more paid hours bring that down too.'
			}
		},
		{
			heading: 'What shops leave out',
			bullets: [
				'**“That machine is paid off.”** It still wears out, and one day you will buy the next one. Keep its loss of value in the rate.',
				'**What an employee costs beyond pay.** In September 2026, private companies in the US paid $33.17 an hour in wages and $14.22 more in benefits and required taxes, on average ([Bureau of Labor Statistics](https://www.bls.gov/news.release/ecec.nr0.htm)). That is 43% on top.',
				'**Setups.** Bill them as their own line, or leave them out of the paid hours so the rate covers them.',
				'**Interest.** If you borrowed for the machine, add the yearly interest to repairs and service.',
				'**Markup is not margin.** Add 30% to $70 and you charge $91, which keeps 23%, not 30%. The [job price calculator](/tools/job-price-calculator) shows the difference on a whole job.'
			]
		},
		{
			heading: 'One rate for the shop, or one for each machine?',
			body: [
				'One rate is fine when your machines cost about the same to run. When a laser stands next to a drill press, one rate makes the drill press too expensive and the laser too cheap, and you win the wrong jobs. Fill this in once for each machine, write the answers down, and check them once a year.'
			]
		},
		{
			heading: 'Then check it against real jobs',
			body: [
				'A rate is a good guess until you hold it against finished work. That takes the hours people really spent, next to the hours you quoted. [Job costing in FullVue](/features/job-costing) keeps both on the job, with the materials and outside work, so you can see which kind of work pays.'
			]
		}
	],
	limitsHeading: 'What this calculator does not know',
	limits: [
		'It spreads the machine’s loss of value evenly over the years. Depreciation for your taxes follows other rules, so ask your accountant.',
		'It does not know what your customers will pay. If the answer is far above other shops, look at the paid hours first.',
		'Material, plating, heat treating, and shipping are not part of an hourly rate. Quote them as their own lines.'
	],
	related: [
		{ href: '/tools/job-price-calculator', label: 'Job price calculator', why: 'Labor, materials, overhead, and profit for one whole job.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'How a job shop runs quotes, floor time, and purchasing in FullVue.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'What each job really cost, while it is still open.' },
		{ href: '/erp', label: 'What does ERP cost?', why: 'When a small shop needs one, and when it does not.' }
	],
	faq: [
		{
			q: 'What is a normal hourly rate for a machine shop?',
			a: 'It depends on the machine, the work, and how many paid hours it gets, so another shop’s number can mislead you. The made-up example here comes to $100 an hour. At 10 paid hours a week, the same machine needs $142.86.'
		},
		{
			q: 'What if one person runs two machines?',
			a: 'Put 2 in “Machines one person runs at once.” Each machine then carries half of that person. In the example, the rate drops from $100 to $75.'
		},
		{
			q: 'Does it work for a welding or fab shop?',
			a: 'Yes. A press brake, a plasma table, and a welding station all work the same way. For hand work with little equipment, set the machine’s cost low and let the person carry the rate.'
		},
		{
			q: 'Do you keep what I type?',
			a: 'No. The arithmetic happens in your browser, and your figures are not sent to us. We count that somebody used the calculator, not what they typed.'
		}
	]
} satisfies PageContent;
