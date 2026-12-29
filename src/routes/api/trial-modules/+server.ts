import { json } from '@sveltejs/kit';
import { callConsole, ConsoleError } from '#lib/server/console.ts';
import type { TrialModule, TrialModulesAnswer } from '#lib/trial.ts';
import type { RequestHandler } from './$types';

/**
 * The modules the Console will switch on for a trial right now. The form shows
 * its own list at once and swaps to this one when it arrives, so an empty
 * answer is fine.
 */
const TIMEOUT_MS = 8_000;
const KEEP_MS = 60_000;
const KEY = /^[a-z][a-z0-9-]{0,31}$/;

let kept: { modules: TrialModule[]; until: number } | null = null;

/** Staff can edit the list, so take only what looks like a module. */
function clean(list: unknown): TrialModule[] {
	const found = new Map<string, TrialModule>();
	for (const entry of Array.isArray(list) ? list : []) {
		const key = String(entry?.key ?? '').trim();
		if (!KEY.test(key) || found.has(key)) continue;
		found.set(key, {
			key,
			label: String(entry.label ?? '').trim().slice(0, 60) || key,
			description: String(entry.description ?? '').trim().slice(0, 240),
			required: entry.required === true
		});
	}
	return [...found.values()];
}

async function ask(): Promise<TrialModule[]> {
	try {
		const response = await callConsole('/apps/fullvue/modules', { timeout: TIMEOUT_MS });
		const modules = clean((await response.json().catch(() => null))?.modules);
		if (response.ok && modules.length) return modules;
		console.error(`[trial-modules] the Console answered ${response.status} with no modules`);
	} catch (error) {
		const reason = error instanceof ConsoleError ? error.reason : 'unreachable';
		console.error(`[trial-modules] no answer from the Console: ${reason}`);
	}
	return [];
}

export const GET: RequestHandler = async () => {
	const now = Date.now();
	if (!kept || kept.until < now) kept = { modules: await ask(), until: now + KEEP_MS };
	const answer: TrialModulesAnswer = { modules: kept.modules };
	return json(answer, { headers: { 'Cache-Control': 'no-store' } });
};
