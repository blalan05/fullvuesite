import { browser } from '$app/env';

/** Set when the contact form is sent, so the thank-you page counts it once. */
export const CONTACT_SENT_KEY = 'fv-contact-sent';

export const GA_ID = 'G-RDLSJ6V11K';

/**
 * What the site reports to Google Analytics. Names and values only: never put
 * anything a visitor typed (name, email, company, notes) in a parameter.
 */
export interface SiteEvents {
	/** A link to the trial, pricing or contact page was used. */
	cta_click: { cta: string; location: string };
	/** The price calculator changed. */
	pricing_change: { change: 'module' | 'employees' | 'bundle' | 'billing'; value: string };
	/** Someone typed in one of the free calculators. Never what they typed. */
	tool_use: { tool: string };
	/** The trial form was touched for the first time on this visit. */
	trial_form_start: { from: string };
	/** A module was switched on or off in the trial form. */
	trial_module_toggle: { module: string; on: boolean };
	/** The trial form was sent. */
	trial_submit: { modules: number };
	/** The trial could not be created. */
	trial_error: { reason: string };
	/** A product video was started. */
	video_play: { video: string };
	/** A trial was created, or the contact form was sent. The one to mark as a key event. */
	generate_lead: { form: 'trial' | 'contact' };
}

/** Visitors on the real site only: local runs, previews and tests are not counted. */
const isLiveSite = () =>
	browser && (location.hostname === 'fullvue.io' || location.hostname === 'www.fullvue.io');

/** The parts of an address that say where a visit came from. Anything else stays here. */
const ADDRESS_NAMES = [
	'utm_source',
	'utm_medium',
	'utm_campaign',
	'utm_term',
	'utm_content',
	'gclid',
	'gbraid',
	'wbraid'
];

function reportedAddress(): string {
	const seen = new URL(location.href);
	const kept = new URL(seen.pathname, seen.origin);
	for (const name of ADDRESS_NAMES) {
		const value = seen.searchParams.get(name);
		if (value) kept.searchParams.set(name, value);
	}
	return kept.href;
}

function gtag(...args: unknown[]) {
	window.dataLayer ??= [];
	// Google's library only reads `arguments` objects, not arrays.
	(function push(..._: unknown[]) {
		window.dataLayer!.push(arguments);
	})(...args);
}

let started = false;

/**
 * Loads Google Analytics once the page has settled, so it never delays a visitor.
 * With `atOnce` it does not wait, for a page people may close right away.
 */
export function startAnalytics({ atOnce = false } = {}) {
	if (started || !isLiveSite()) return;
	started = true;
	// The privacy policy says there are no advertising cookies. Without this,
	// Google leaves one after a click on an ad, and tells its ad network.
	gtag('consent', 'default', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied'
	});
	gtag('js', new Date());
	gtag('config', GA_ID, { send_page_view: false });

	const load = () => {
		const script = document.createElement('script');
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
		document.head.append(script);
	};
	if (atOnce) load();
	else if (document.readyState === 'complete') setTimeout(load, 1500);
	else window.addEventListener('load', () => setTimeout(load, 1500), { once: true });
}

export function trackPageView(path: string) {
	if (!started) return;
	// "set" applies to every later event too, so none of them reads the address itself.
	gtag('set', { page_location: reportedAddress() });
	gtag('event', 'page_view', { page_title: document.title, page_path: path });
}

export function track<Name extends keyof SiteEvents>(name: Name, params: SiteEvents[Name]) {
	if (!started) return;
	gtag('event', name, params);
}
