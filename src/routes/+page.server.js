// Decided per request: the launcher on app.fullvue.io, the home page elsewhere.
export const prerender = false;

/** @type {import('./$types').PageServerLoad} */
export function load({ locals }) {
	if (locals.isAppLauncher) {
		return {
			metaTitle: 'FullVue',
			metaDescription: 'Enter your company subdomain to open FullVue.'
		};
	}

	return {
		metaTitle: 'Small Business ERP & Job Costing Software | FullVue',
		metaDescription:
			'FullVue runs jobs, field, and invoicing in one system—with one-way QuickBooks Online push and Ask FullVue AI for answers from your data.'
	};
}
