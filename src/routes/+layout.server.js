// Every page is built once and served as a file, so it opens at the speed of the
// network. The home page opts out: the same address is the app launcher on
// app.fullvue.io (see hooks.server.js and _redirects).
export const prerender = true;

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
	return {
		isAppLauncher: locals.isAppLauncher ?? false
	};
}
