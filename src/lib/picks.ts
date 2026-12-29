import { isModuleKey, moduleByKey, MODULES, type ModuleKey } from './catalog.ts';

const needOf = (key: string): ModuleKey | undefined =>
	isModuleKey(key) ? moduleByKey(key).needs : undefined;

/** The same set, with the modules it does not work without. */
export function withNeeds<Key extends string>(keys: Key[]): (Key | ModuleKey)[] {
	return [...new Set(keys.flatMap((key) => [key, needOf(key) ?? key]))];
}

/**
 * Keeps a set whole after a box is checked or unchecked. Checking Rentals adds
 * Assets. Unchecking Assets takes Rentals with it. `offered` says whether a
 * module can be picked here at all.
 */
export function settlePicks(
	before: string[],
	after: string[],
	offered: (key: string) => boolean = () => true
): string[] {
	const kept = after.filter((key) => {
		const need = needOf(key);
		const needWasTaken = need && before.includes(need) && !after.includes(need);
		return !(needWasTaken && before.includes(key) && offered(need));
	});
	return withNeeds(kept).filter((key) => kept.includes(key) || offered(key));
}

/** Names of the picked modules that need this one: "Rentals". */
export const neededBy = (key: string, picked: string[]): string =>
	MODULES.filter((mod) => mod.needs === key && picked.includes(mod.key))
		.map((mod) => mod.name)
		.join(', ');

/**
 * Modules named in an address, such as /pricing?modules=field,sales, with the
 * ones they need. Unknown names are dropped, so a mistyped or old link still opens.
 */
export function modulesInQuery(search: string, name = 'modules'): ModuleKey[] {
	const raw = new URLSearchParams(search).get(name) ?? '';
	return withNeeds(raw.split(',').map((key) => key.trim())).filter(isModuleKey);
}
