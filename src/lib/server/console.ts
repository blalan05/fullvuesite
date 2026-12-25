import { FOUNDTECH_DASH_API_KEY, FOUNDTECH_DASH_URL } from '$app/env/private';

/**
 * Calls the FoundTech Console, which creates trials and knows the customers.
 * The key stays here, on the server. Both settings live in Netlify; see
 * .env.example.
 */
export class ConsoleError extends Error {
	/** With 'timeout' and 'dropped' the Console may still have done what was asked. */
	constructor(readonly reason: 'not-configured' | 'timeout' | 'unreachable' | 'dropped') {
		super(reason);
	}
}

/** The call never got as far as the Console. */
const neverSent = (error: unknown): boolean =>
	error instanceof Error &&
	(/^(ECONNREFUSED|ENOTFOUND|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT)$/.test(
		String((error as { code?: unknown }).code)
	) ||
		neverSent(error.cause) ||
		(error instanceof AggregateError && error.errors.some(neverSent)));

const isTimeout = (error: unknown): boolean =>
	error instanceof Error && (error.name === 'TimeoutError' || isTimeout(error.cause));

export async function callConsole(
	path: string,
	{ timeout, body, visitor }: { timeout: number; body?: unknown; visitor?: string }
): Promise<Response> {
	if (!FOUNDTECH_DASH_URL || !FOUNDTECH_DASH_API_KEY) throw new ConsoleError('not-configured');
	try {
		return await fetch(`${FOUNDTECH_DASH_URL}/api/public${path}`, {
			method: body === undefined ? 'GET' : 'POST',
			headers: {
				'Content-Type': 'application/json',
				'X-API-Key': FOUNDTECH_DASH_API_KEY,
				...(visitor ? { 'X-Visitor-IP': visitor } : {})
			},
			body: body === undefined ? undefined : JSON.stringify(body),
			signal: AbortSignal.timeout(timeout)
		});
	} catch (error) {
		if (neverSent(error)) throw new ConsoleError('unreachable');
		throw new ConsoleError(isTimeout(error) ? 'timeout' : 'dropped');
	}
}
