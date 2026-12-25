import type { Faq } from '#lib/structured-data.ts';

const faq: Faq[] = [
	{
		q: 'Is it a price for each user?',
		a: 'No. It goes by the size of your company, and the size you sign up for is written in your order. Giving one more of your people a login does not add a fee.'
	},
	{
		q: 'What happens to the price when we grow?',
		a: 'It moves in steps of five people. A team of 11 to 15 pays the price for 15. Ten or fewer all pay the same.'
	},
	{
		q: 'Can I pay by the month?',
		a: 'Yes. It costs 12.5% more over a year than paying once a year.'
	},
	{
		q: 'Are there other charges?',
		a: 'Three that depend on use. Asking the AI uses credits: 1,000 a month are included, and a pack of 2,500 is $25. Texting is quoted when you ask. If you take cards, your card processor charges its own fees.'
	},
	{
		q: 'Is moving my data included?',
		a: 'You can load your own spreadsheets at no charge. If you want us to do it for you, that is separate work and we will quote it first.'
	},
	{
		q: 'What happens after the trial?',
		a: 'After 14 days it becomes read-only, and we keep it for 30 days. You are charged only if you decide to subscribe.'
	}
];

export const load = () => ({
	metaTitle: 'FullVue Pricing: Pay by Module and Team Size',
	metaDescription:
		'Work out your FullVue price by module and number of employees. Core starts at $1,500 a year. No per-user fees, and prices are posted for teams up to 50.',
	crumb: 'Pricing',
	faq
});
