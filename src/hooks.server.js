/** @param {URL} url */
function hasLauncherQuery(url) {
	try {
		return url.searchParams.has('app') || url.searchParams.get('signedOut') === '1';
	} catch {
		// searchParams are unavailable while prerendering static pages.
		return false;
	}
}

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	const host = event.request.headers.get('host') ?? '';
	const hostname = host.split(':')[0];
	const localHost =
		hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost');
	const marketingHost = hostname === 'fullvue.io' || hostname === 'www.fullvue.io';
	const launcherQuery = hasLauncherQuery(event.url);

	event.locals.isAppLauncher =
		hostname.startsWith('app.') || (launcherQuery && (localHost || marketingHost));

	if (event.locals.isAppLauncher) {
		const { pathname } = event.url;
		const launcherAsset =
			pathname === '/' ||
			pathname.startsWith('/_app') ||
			pathname.startsWith('/.well-known') ||
			pathname.startsWith('/icons') ||
			pathname === '/api/resolve-tenant' ||
			pathname === '/manifest.webmanifest' ||
			pathname === '/sw.js' ||
			pathname === '/favicon.ico';

		if (!launcherAsset) {
			return Response.redirect(new URL(`/${event.url.search}`, event.url), 302);
		}
	}

	// Security headers must be set here: Netlify's _headers file applies only to
	// static assets, not SSR function responses.
	const response = await resolve(event, {
		// The two text fonts are needed on every page, so ask for them up front.
		preload: ({ type }) => type === 'font' || type === 'js' || type === 'css'
	});
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	return response;
}
