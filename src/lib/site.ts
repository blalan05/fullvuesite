import { MODULES, modulePath } from './catalog.ts';

export const SITE_URL = 'https://fullvue.io';
export const LOGIN_URL = 'https://app.fullvue.io';
export const DEFAULT_DESCRIPTION =
	'FullVue is modular ERP for small businesses that run jobs: quotes, scheduling, field work, inventory, purchasing, invoicing, and accounting in one place.';

export interface NavLink {
	label: string;
	href: string;
}

/** The header, on every page. Keep it short: these are the pages people decide on. */
export const MAIN_NAV: NavLink[] = [
	{ label: 'Modules', href: '/modules' },
	{ label: 'Industries', href: '/industries' },
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'QuickBooks', href: '/integrations/quickbooks' },
	{ label: 'Ask FullVue', href: '/modules/ai' },
	{ label: 'Contact', href: '/contact' }
];

export const MODULE_LINKS: NavLink[] = MODULES.map((mod) => ({
	label: mod.name,
	href: modulePath(mod)
}));

/** Sections with a page of their own, which sit between Home and a page in breadcrumbs. */
export const SECTIONS: Record<string, string> = {
	modules: 'Modules',
	industries: 'Industries',
	compare: 'Compare'
};

export interface Crumb {
	label: string;
	path: string;
}

/** Home, then the section page, then this page. Only addresses that exist. */
export function breadcrumbs(pathname: string, label: string | undefined): Crumb[] {
	const segments = pathname.split('/').filter(Boolean);
	const section = segments[0];
	if (!section) return [];
	const trail: Crumb[] = [{ label: 'Home', path: '/' }];
	const sectionLabel = SECTIONS[section];
	if (sectionLabel) trail.push({ label: sectionLabel, path: `/${section}` });
	if (label && !(sectionLabel && segments.length === 1)) trail.push({ label, path: pathname });
	return trail;
}
