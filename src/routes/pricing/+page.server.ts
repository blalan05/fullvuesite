import type { Faq } from '#lib/structured-data.ts';

const faq: Faq[] = [
	{
		q: 'Is it a price for each user?',
		a: 'No. It goes by how many employees you have, and we write that number down when you subscribe. Giving one more of your people a login does not add a fee.'
	},
	{
		q: 'What happens to the price when we grow?',
		a: 'It moves in steps of five people. A team of 11 to 15 pays the price for 15. Ten or fewer all pay the same.'
	},
	{
		q: 'Can I pay by the month?',
		a: 'Yes. It costs 12.5% more than paying once a year.'
	},
	{
		q: 'Are there other charges?',
		a: 'Three that depend on use. Asking the AI uses credits: 1,000 a month come with the module, and a pack of 2,500 is $25. Texting is quoted when you ask. Card payments online run on FoundTech Payments, our card service, which charges a fee on each one. Ask us for the rate. Prices are before sales tax, which is added where the law requires it.'
	},
	{
		q: 'Is moving my data included?',
		a: 'You can [load your own spreadsheets](/features/moving-your-data) at no charge. If you want us to do it for you, that is separate work and we will quote it first.'
	},
	{
		q: 'What happens after the trial?',
		a: 'After 14 days it becomes read-only, and we keep it for 30 days. You are charged only if you decide to subscribe. If you want to keep it, [write to us](/contact) before the 30 days are up, and your workspace carries over as it is.'
	},
	{
		q: 'Is there a long contract?',
		a: 'No setup fee is on the price list, and you choose to pay by the month or by the year. Paid plans renew by themselves until you tell us to stop: any time before a month ends, or 30 days before a year ends. Fees already paid are not refunded. The [agreement](/subscription-agreement) has the full terms.'
	}
];

export const load = () => ({
	metaTitle: 'FullVue Pricing: Pay by Module and Team Size',
	metaDescription:
		'Work out your FullVue price by module and number of employees. Core starts at $1,500 a year. No per-user fees, and prices are posted for teams up to 50.',
	crumb: 'Pricing',
	faq
});
