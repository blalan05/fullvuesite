import { isModuleKey, type ModuleKey } from './catalog.ts';

/**
 * Modules named in an address, such as /pricing?modules=field,sales.
 * Unknown names are dropped, so a mistyped or old link still opens.
 */
export function modulesInQuery(search: string, name = 'modules'): ModuleKey[] {
	const raw = new URLSearchParams(search).get(name) ?? '';
	return [...new Set(raw.split(',').map((key) => key.trim()))].filter(isModuleKey);
}
