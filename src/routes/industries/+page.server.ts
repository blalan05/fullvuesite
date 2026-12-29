import type { Faq } from '#lib/structured-data.ts';

const faq: Faq[] = [
	{
		q: 'My trade is not listed. Can I still use it?',
		a: 'Probably, if you quote work, do it with people and parts, and send a bill. The [modules](/modules) are the same for everyone. [Tell us how you work](/contact) and we will say if it fits.'
	},
	{
		q: 'Is there a different version for each trade?',
		a: 'No. There is one FullVue. Your trade decides which modules you turn on and how you name the steps of a job.'
	},
	{
		q: 'What size of company is it for?',
		a: 'Our prices are listed for teams of up to 50 employees. The price starts at ten or fewer, so a team of three pays the same as a team of ten.'
	}
];

export const load = () => ({
	metaTitle: 'Software for Trades, Shops and Contractors | FullVue',
	metaDescription:
		'See which trades FullVue suits, from machine shops and plumbers to repair counters, what each would use, and the kinds of work it is not the right fit for.',
	crumb: 'Industries',
	faq
});
