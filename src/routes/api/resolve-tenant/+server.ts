import { json } from '@sveltejs/kit';
import { findTenant, normalizeSubdomainInput, type LookupAnswer } from '#lib/app-launcher.ts';
import { callConsole } from '#lib/server/console.ts';
import { throttle } from '#lib/server/throttle.ts';
import tenantsData from '#lib/tenants.json';
import type { RequestHandler } from './$types';

const TIMEOUT_MS = 5_000;
const SLUG = /^[a-z0-9][a-z0-9-]{0,62}$/;
// Slows down anyone trying a dictionary of company names.
const tooMany = throttle(10);

const answer = (status: number, body: LookupAnswer) => json(body, { status });

/**
 * Checks that a company address exists. New trials are not in the list that
 * ships with the site, so those are looked up in the Console.
 *
 * Only the address comes back, never the company's name.
 */
export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	if (tooMany(getClientAddress)) return answer(429, { ok: false, reason: 'throttled' });

	const body = await request.json().catch(() => null);
	const slug = normalizeSubdomainInput(String(body?.slug ?? ''));
	if (!SLUG.test(slug)) return answer(404, { ok: false, reason: 'not-found' });

	if (findTenant(slug, tenantsData.tenants)) return answer(200, { ok: true, slug });

	try {
		const response = await callConsole(`/apps/fullvue/tenants/${encodeURIComponent(slug)}`, {
			timeout: TIMEOUT_MS
		});
		const found = response.ok ? (await response.json().catch(() => null))?.slug : null;
		if (typeof found === 'string' && found) return answer(200, { ok: true, slug: found });
		if (response.status === 404 || response.status === 400) {
			return answer(404, { ok: false, reason: 'not-found' });
		}
		console.error(`[resolve-tenant] the Console answered ${response.status}`);
	} catch (error) {
		console.error(`[resolve-tenant] no answer from the Console: ${String(error)}`);
	}
	return answer(503, { ok: false, reason: 'unavailable' });
};
