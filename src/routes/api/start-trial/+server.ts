import { json } from '@sveltejs/kit';
import { LEGAL } from '#lib/legal.js';
import { callConsole, ConsoleError } from '#lib/server/console.ts';
import { throttle, visitorAddress } from '#lib/server/throttle.ts';
import {
	FIELD_MESSAGES,
	readTrial,
	type TrialAnswer,
	type TrialField,
	type TrialRefusal
} from '#lib/trial.ts';
import type { RequestHandler } from './$types';

// Creating a trial starts real work on the other side, so allow a slow answer.
const TIMEOUT_MS = 15_000;
const tooMany = throttle(5);

const answer = (status: number, body: TrialAnswer) => json(body, { status });
const refuse = (status: number, reason: TrialRefusal, more: { field?: TrialField; retryAfter?: number } = {}) =>
	answer(status, { ok: false, reason, ...more });

interface ConsoleReply {
	slug?: unknown;
	instanceUrl?: unknown;
	trialEndsAt?: unknown;
	provisioning?: unknown;
	emailQueued?: unknown;
	error?: unknown;
	details?: { path?: unknown[] }[];
}

const text = (value: unknown): string | null => (typeof value === 'string' && value ? value : null);

/** The form field the Console did not like, when it says which. */
function refusedField(reply: ConsoleReply): TrialField | undefined {
	const name = String(reply.details?.[0]?.path?.[0] ?? '');
	return name in FIELD_MESSAGES ? (name as TrialField) : undefined;
}

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	if (tooMany(getClientAddress)) return refuse(429, 'throttled', { retryAfter: 60 });

	const body = await request.json().catch(() => null);
	// People never see the "website" field. Programs fill it in.
	if (body?.website) return refuse(400, 'unavailable');

	const read = readTrial(body);
	if (!read.ok) return refuse(400, 'field', { field: read.field });

	const { termsAccepted: _, ...trial } = read.trial;
	const acceptedAt = new Date().toISOString();
	const terms = LEGAL.subscriptionAgreement.version;
	const privacy = LEGAL.privacyPolicy.version;

	let response: Response;
	try {
		response = await callConsole('/signups', {
			timeout: TIMEOUT_MS,
			// The Console counts tries for each visitor. Without this, everyone who
			// comes through this server shares one count.
			visitor: visitorAddress(getClientAddress),
			body: {
				appSlug: 'fullvue',
				...trial,
				phone: trial.phone || null,
				companySize: trial.companySize || null,
				// Versions come from the documents deployed with this code, so the
				// record shows what the visitor could read. An older Console drops
				// these three, which is why the note says it too.
				termsVersion: terms,
				privacyVersion: privacy,
				termsAcceptedAt: acceptedAt,
				notes:
					'Signed up via fullvue.io trial form. ' +
					`Accepted Subscription Agreement v${terms} and acknowledged Privacy Policy v${privacy} ` +
					`via required checkbox at ${acceptedAt}.`
			}
		});
	} catch (error) {
		const reason = error instanceof ConsoleError ? error.reason : 'dropped';
		// Visitors get a general message. This line is for whoever reads the log.
		console.error(`[start-trial] no answer from the Console: ${reason}`);
		const maybeCreated = reason === 'timeout' || reason === 'dropped';
		return maybeCreated ? refuse(504, 'unsure') : refuse(503, 'unavailable');
	}

	const reply: ConsoleReply = (await response.json().catch(() => null)) ?? {};
	const slug = text(reply.slug);

	// Without an address there is nothing to show the visitor, so it is no success.
	if (response.status === 201 && slug) {
		return answer(201, {
			ok: true,
			slug,
			instanceUrl: text(reply.instanceUrl),
			trialEndsAt: text(reply.trialEndsAt),
			provisioning: text(reply.provisioning),
			emailQueued: reply.emailQueued === true
		});
	}
	if (response.status === 201) {
		console.error('[start-trial] the Console created a trial but its answer had no address');
		return refuse(502, 'unsure');
	}
	if (response.status === 429) {
		const seconds = Number(response.headers.get('retry-after'));
		return refuse(429, 'throttled', { retryAfter: seconds > 0 ? seconds : 60 });
	}
	// Say nothing about the workspace that is there: anyone can type an email.
	if (response.status === 409) return refuse(409, 'exists');

	console.error(`[start-trial] the Console answered ${response.status}: ${text(reply.error) ?? ''}`);
	if (response.status === 400) {
		if (text(reply.error)?.startsWith('Unknown module')) return refuse(400, 'modules');
		const field = refusedField(reply);
		if (field) return refuse(400, 'field', { field });
	}
	return refuse(502, 'unavailable');
};
