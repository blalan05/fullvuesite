import { FOUNDTECH_DASH_API_KEY, FOUNDTECH_DASH_URL } from '$app/env/private';

/**
 * Calls the FoundTech Console, which creates trials and knows the customers.
 * The key stays here, on the server. Both settings live in Netlify; see
 * .env.example.
 */
export class ConsoleError extends Error {
	constructor(readonly reason: 'not-configured' | 'timeout' | 'unreachable') {
		super(reason);
	}
}

const isTimeout = (error: unknown): boolean =>
	error instanceof Error && (error.name === 'TimeoutError' || isTimeout(error.cause));

export async function callConsole(
	path: string,
	{ timeout, body }: { timeout: number; body?: unknown }
): Promise<Response> {
	if (!FOUNDTECH_DASH_URL || !FOUNDTECH_DASH_API_KEY) throw new ConsoleError('not-configured');
	try {
		return await fetch(`${FOUNDTECH_DASH_URL}/api/public${path}`, {
			method: body === undefined ? 'GET' : 'POST',
			headers: { 'Content-Type': 'application/json', 'X-API-Key': FOUNDTECH_DASH_API_KEY },
			body: body === undefined ? undefined : JSON.stringify(body),
			signal: AbortSignal.timeout(timeout)
		});
	} catch (error) {
		throw new ConsoleError(isTimeout(error) ? 'timeout' : 'unreachable');
	}
}
