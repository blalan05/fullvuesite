import { FOUNDTECH_DASH_URL, FOUNDTECH_DASH_API_KEY } from '$app/env/private';

// Module catalog for the /trial picker. Proxies the FoundTech control plane so
// the API key stays server-side. The catalog changes about never, so successful
// responses are held in memory for five minutes; when the control plane is
// unreachable we serve a hardcoded list so the trial form still works.
//   FOUNDTECH_DASH_URL     e.g. https://dash.foundtechsolutions.com
//   FOUNDTECH_DASH_API_KEY minted in FoundTech Dash -> Settings -> API clients

const CACHE_TTL_MS = 5 * 60_000;
// Don't hammer a control plane that just failed, but recover quickly once it's back.
const FALLBACK_TTL_MS = 30_000;
const UPSTREAM_TIMEOUT_MS = 8_000;

// Same shape the control plane validates catalog keys with.
const KEY_RE = /^[a-z][a-z0-9-]{0,31}$/;

/** @typedef {{ key: string, label: string, description: string, required: boolean }} TrialModule */

// Mirrors fullVueModules.ts titles. Core first (always required); remaining
// keys match the product catalog. Only used when the upstream call fails.
/** @type {TrialModule[]} */
const FALLBACK_MODULES = [
	{
		key: 'core',
		label: 'Core',
		description: 'Employees, customers, jobs, settings — the base platform, always included.',
		required: true
	},
	{
		key: 'accounting',
		label: 'Accounting',
		description: 'General ledger, AR/AP, fiscal periods, and financial reports.',
		required: false
	},
	{
		key: 'ai',
		label: 'AI',
		description: 'Ask FullVue — permission-aware answers from your live data.',
		required: false
	},
	{
		key: 'assets',
		label: 'Assets',
		description: 'Equipment, devices, components, software, and fleet inspections.',
		required: false
	},
	{
		key: 'attendance',
		label: 'Attendance',
		description: 'Time punches, schedules, and payroll-period attendance reporting.',
		required: false
	},
	{
		key: 'counter',
		label: 'Counter',
		description: 'Register, checkout, promotions, memberships, and stored value.',
		required: false
	},
	{
		key: 'email',
		label: 'Email',
		description: 'Connected employee mailboxes (Google, Microsoft, or IMAP).',
		required: false
	},
	{
		key: 'forecasting',
		label: 'Forecasting',
		description: 'Job and portfolio timelines, scenarios, baselines, and slip tracking.',
		required: false
	},
	{
		key: 'hiring',
		label: 'Hiring',
		description: 'Job openings, candidates, interviews, offers with e-sign, and hire-to-employee.',
		required: false
	},
	{
		key: 'hr',
		label: 'Human Resources',
		description: 'Employee records, reviews, and documents.',
		required: false
	},
	{
		key: 'huddle',
		label: 'Production Meetings',
		description: 'Huddle and shop-floor meeting workflows.',
		required: false
	},
	{
		key: 'invoicing',
		label: 'Invoicing',
		description: 'Invoices, payments, and customer pay-by-link.',
		required: false
	},
	{
		key: 'planner',
		label: 'Planner',
		description: 'Personal calendar layered on jobs, quotes, and to-dos.',
		required: false
	},
	{
		key: 'products',
		label: 'Products',
		description: 'Serialized and configurable product catalog.',
		required: false
	},
	{
		key: 'purchasing',
		label: 'Purchasing',
		description: 'Purchase orders, requests, receiving, and vendor bills.',
		required: false
	},
	{
		key: 'rentals',
		label: 'Rentals',
		description: 'Rental reservations, checkout, and returns.',
		required: false
	},
	{
		key: 'field',
		label: 'Field',
		description: 'Road sheets, field schedules, mileage, and on-site closeout.',
		required: false
	},
	{ key: 'sales', label: 'Sales', description: 'Opportunities, quotes, and customer e-sign.', required: false },
	{ key: 'sds', label: 'SDS', description: 'Safety data sheets library and lookup.', required: false },
	{
		key: 'sms',
		label: 'SMS',
		description: 'Consented job texts, review invites, and optional AI receptionist.',
		required: false
	},
	{
		key: 'support',
		label: 'Customer Support',
		description: 'Support tickets tied to customers, products, and jobs.',
		required: false
	},
	{
		key: 'tether',
		label: 'Tether',
		description: 'Team messaging, customer chat for staff, and notes.',
		required: false
	},
	{ key: 'todos', label: 'To-Dos', description: 'Shared task lists with statuses, notes, and attachments.', required: false }
];

/** @type {{ modules: TrialModule[], expires: number, upstream: boolean } | null} */
let cache = null;

/**
 * Keep only the fields the page renders, and only entries that look like a
 * catalog entry — the control plane's catalog is operator-editable.
 * @param {unknown} list
 * @returns {TrialModule[]}
 */
function sanitize(list) {
	if (!Array.isArray(list)) return [];
	const seen = new Set();
	/** @type {TrialModule[]} */
	const modules = [];
	for (const entry of list) {
		const key = String(entry?.key ?? '').trim();
		if (!KEY_RE.test(key) || seen.has(key)) continue;
		seen.add(key);
		modules.push({
			key,
			label: String(entry?.label ?? key).trim().slice(0, 60) || key,
			description: String(entry?.description ?? '').trim().slice(0, 240),
			required: entry?.required === true
		});
	}
	return modules;
}

/**
 * @param {TrialModule[]} modules
 * @param {boolean} upstream whether the list came from the control plane
 */
function respond(modules, upstream) {
	// `fallback` lets the page tell the visitor the live list was unavailable
	// instead of silently rendering a possibly-stale one.
	return new Response(JSON.stringify({ modules, fallback: !upstream }), {
		status: 200,
		headers: {
			'Content-Type': 'application/json',
			// Never let a CDN pin the fallback list in place for five minutes.
			'Cache-Control': upstream ? 'public, max-age=300' : 'no-store'
		}
	});
}

/** @type {import('./$types').RequestHandler} */
export async function GET() {
	const now = Date.now();
	if (cache && cache.expires > now) {
		return respond(cache.modules, cache.upstream);
	}

	/** @type {TrialModule[]} */
	let modules = [];

	if (FOUNDTECH_DASH_URL && FOUNDTECH_DASH_API_KEY) {
		try {
			const upstream = await fetch(
				`${FOUNDTECH_DASH_URL}/api/public/apps/fullvue/modules`,
				{
					headers: { 'X-API-Key': FOUNDTECH_DASH_API_KEY },
					signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
				}
			);
			if (upstream.ok) {
				const data = await upstream.json().catch(() => ({}));
				modules = sanitize(data?.modules);
			} else {
				console.error(`[trial-modules] control plane answered ${upstream.status}`);
			}
		} catch (error) {
			// Unreachable, timed out, or not JSON — fall through to the hardcoded list.
			const message = error instanceof Error ? error.message : String(error);
			console.error('[trial-modules] control plane unreachable:', message);
		}
	} else {
		console.error('[trial-modules] FOUNDTECH_DASH_URL / FOUNDTECH_DASH_API_KEY not set — serving fallback catalog');
	}

	const fromUpstream = modules.length > 0;
	if (!fromUpstream) modules = FALLBACK_MODULES;

	cache = {
		modules,
		upstream: fromUpstream,
		expires: now + (fromUpstream ? CACHE_TTL_MS : FALLBACK_TTL_MS)
	};

	return respond(modules, fromUpstream);
}
