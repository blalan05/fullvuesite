// Decided per request: the launcher on app.fullvue.io, the home page elsewhere.
export const prerender = false;

/** @type {import('#lib/structured-data.ts').Faq[]} */
const faq = [
	{
		q: 'Do I need a credit card to try it?',
		a: 'No. The [trial](/trial) runs for 14 days and then becomes read-only. It never turns into a paid plan by itself.'
	},
	{
		q: 'Do you charge for each user?',
		a: 'No. The price goes by how many employees you have, in steps of five above ten. Everyone can have a login.'
	},
	{
		q: 'Does it work on a phone?',
		a: 'Yes, in the browser on any phone. You can add it to the home screen so it opens like an app. There is no iPhone app.'
	},
	{
		q: 'Do I have to leave QuickBooks?',
		a: 'No. FullVue can [send invoices, bills, and payments to QuickBooks Online](/integrations/quickbooks). If you want the books in FullVue, there is an [Accounting](/modules/accounting) module.'
	},
	{
		q: 'How do I get my customers and parts in?',
		a: 'From spreadsheets. You match the columns on screen, and FullVue loads customers, vendors, and employees. Cleaning up the spreadsheet first takes the longest.'
	},
	{
		q: 'What happens to my data if I leave?',
		a: 'You take it with you. Your lists of customers, jobs, quotes, invoices, and parts download as spreadsheets at any time, and so do many reports. After you leave, ask within 30 days and we will send you a copy.'
	}
];

/** @type {import('./$types').PageServerLoad} */
export function load({ locals }) {
	if (locals.isAppLauncher) {
		return {
			metaTitle: 'FullVue',
			metaDescription: 'Enter your company subdomain to open FullVue.'
		};
	}

	return {
		metaTitle: 'Small Business ERP for Trades and Shops | FullVue',
		metaDescription:
			'Run quotes, jobs, field work, stock, purchasing and invoices in one system. Pay only for the modules you pick. Prices are posted, with a 14-day free trial.',
		faq
	};
}
