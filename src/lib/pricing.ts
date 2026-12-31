import { PRICED_MODULES, moduleByKey, type ModuleKey } from './catalog.ts';

/** Employees covered by the listed prices. */
export const BASE_EMPLOYEES = 10;
/** Above this there is no published price. */
export const MAX_EMPLOYEES = 50;
/** Paying monthly costs this much more over a year. */
export const MONTHLY_SURCHARGE = 0.125;

/** Prices step up in fives: 11 to 15 employees price as 15. */
export function employeeBand(employees: number): number {
	return Math.max(BASE_EMPLOYEES, Math.ceil(employees / 5) * 5);
}

// Rounded for each module, as the Console does, so both show the same total to the cent.
const toCents = (amount: number): number => Math.round((amount + Number.EPSILON) * 100) / 100;

/** Yearly price for a set of modules, billed annually. Modules without a price add nothing. */
export function annualPrice(keys: Iterable<ModuleKey>, employees: number = BASE_EMPLOYEES): number {
	const extra = employeeBand(employees) - BASE_EMPLOYEES;
	let total = 0;
	for (const key of keys) {
		const price = moduleByKey(key).price;
		if (price) total += toCents(price.perYear * (1 + price.step * extra));
	}
	return toCents(total);
}

export const perMonthBilledAnnually = (annual: number): number => annual / 12;
export const perMonthBilledMonthly = (annual: number): number =>
	(annual * (1 + MONTHLY_SURCHARGE)) / 12;

/** "$242": what a set costs each month for a team, paid once a year. */
export const yearlyPlan = (keys: Iterable<ModuleKey>, team: number): string =>
	dollars(perMonthBilledAnnually(annualPrice(keys, employeeBand(team))));

/** "$272": the same set, paid every month. */
export const monthlyPlan = (keys: Iterable<ModuleKey>, team: number): string =>
	dollars(perMonthBilledMonthly(annualPrice(keys, employeeBand(team))));

export interface Bundle {
	name: string;
	keys: ModuleKey[];
}

export const FIELD_SERVICE_BUNDLE: Bundle = {
	name: 'Field Service',
	keys: ['core', 'field', 'sales', 'invoicing', 'purchasing']
};

/** Every module with a price, except the ones for one kind of shop. Always the sum of its parts. */
export const FULL_SUITE_BUNDLE: Bundle = {
	name: 'Full Suite',
	keys: PRICED_MODULES.filter((mod) => !mod.specialty).map((mod) => mod.key)
};

const wholeDollars = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	maximumFractionDigits: 0
});

export const dollars = (amount: number): string => wholeDollars.format(amount);

const exactDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** "$271.88": what a monthly bill really says. */
export const dollarsAndCents = (amount: number): string => exactDollars.format(amount);
