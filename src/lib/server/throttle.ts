const WINDOW_MS = 60_000;
const MAX_VISITORS = 5000;

/**
 * Counts requests for each visitor over a minute. It is kept in memory by each
 * copy of the function, so it slows a burst down; it is not a guarantee.
 */
export function throttle(maxPerMinute: number) {
	const seen = new Map<string, { start: number; count: number }>();

	/** True when this visitor has asked too often. */
	return function tooMany(getClientAddress: () => string): boolean {
		let visitor = 'unknown';
		try {
			visitor = getClientAddress();
		} catch {
			// Local tools may have no address to give.
		}
		const now = Date.now();
		const entry = seen.get(visitor);
		if (!entry || now - entry.start > WINDOW_MS) {
			if (seen.size >= MAX_VISITORS) seen.clear();
			seen.set(visitor, { start: now, count: 1 });
			return false;
		}
		entry.count += 1;
		return entry.count > maxPerMinute;
	};
}
