import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'company',
	crumb: 'Company',
	metaTitle: 'About FullVue: Veteran-Owned Software, Appleton WI',
	metaDescription:
		'FullVue is built and supported by Foundational Technologies, a veteran-owned software company in Appleton, Wisconsin. Meet the people who write the code.',
	h1: 'A small, veteran-owned software company in Appleton, Wisconsin',
	lead: 'FullVue is made by [Foundational Technologies](https://foundtechsolutions.com). We write the code, and we answer the email. When you ask a question, the person reading it can open the program and look.',
	sections: [
		{
			heading: 'Where FullVue came from',
			body: [
				'We build custom software for working businesses: stock systems, shop tools, and the plain programs that keep a company running. After enough of them, the same needs kept coming up. Quote the job, track the time and the parts, buy what is missing, and bill what was really done. FullVue is those needs in one product.',
				'The custom work is still going strong at [foundtechsolutions.com](https://foundtechsolutions.com). FullVue does not have to grow fast to survive, so we can afford to do it properly.'
			]
		},
		{
			heading: 'Our first customer has used it since 2023',
			body: [
				'They have 27 people and build CNC cutting tables. Quotes, jobs, shop time, purchasing, and invoices all run on FullVue, every working day. We will introduce them by name when they are ready.'
			]
		},
		{
			heading: 'How we do business',
			bullets: [
				'**Prices are posted.** Every module with a price is on the [pricing page](/pricing). For the few without one, we say so.',
				'**If it is on this site, it is in the product.** The page for each module and trade also says what it does not do.',
				'**Your trial never turns into a bill.** There is no card to charge.',
				'**You talk to the people who build it.** There is no call center, and no script.'
			]
		},
		{
			heading: 'Your data stays yours',
			body: [
				'An admin can download your main records at any time: customers, jobs, invoices, stock, and time in spreadsheets, plus the files you uploaded. While you are a customer, you do not have to ask us. If you leave, ask within 30 days and we will send you a copy. Hiring records, pay rates, employee reviews and write-ups, stock serial and lot numbers, and safety data sheet files are not in the download yet.',
				'That is also our answer to a fair question about any small company: what if you are gone one day? Keep a copy. It takes one button.'
			]
		}
	],
	limitsHeading: 'What a small company means for you',
	limits: [
		'We answer by email, during the working week. There is no round-the-clock phone line.',
		'If you have a paid plan and report a bug, our agreement says we start on it within two business days.',
		'We cannot build everything. We will tell you if what you need is not coming.'
	],
	related: [
		{ href: '/contact', label: 'Contact us', why: 'Ask a question before you try anything.' },
		{ href: '/subscription-agreement', label: 'The agreement', why: 'What we promise, in plain English.' },
		{ href: '/pricing', label: 'Pricing', why: 'By module and by team size.' },
		{ href: '/modules', label: 'Modules', why: 'What the product covers today.' }
	],
	faq: [
		{
			q: 'Who owns FullVue?',
			a: 'Foundational Technologies, LLC, a veteran-owned company in Appleton, Wisconsin.'
		},
		{
			q: 'Can you build something just for us?',
			a: 'Yes. Custom work is the other half of our business. Tell us what you need on the [contact page](/contact).'
		},
		{
			q: 'Who can see my company’s data?',
			a: 'The people you give a login to, and our staff when they need to run or fix the service. The [privacy policy](/privacypolicy) has the details.'
		}
	]
} satisfies PageContent;
