import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MODULES, PRICED_MODULES } from './catalog.ts';
import {
	FIELD_SERVICE_BUNDLE,
	FULL_SUITE_BUNDLE,
	annualPrice,
	employeeBand,
	perMonthBilledAnnually,
	perMonthBilledMonthly
} from './pricing.ts';

const cents = (amount: number) => Math.round(amount * 100) / 100;

test('the catalog has every FullVue module once', () => {
	assert.equal(MODULES.length, 26);
	assert.equal(new Set(MODULES.map((mod) => mod.key)).size, 26);
	assert.equal(new Set(MODULES.map((mod) => mod.slug)).size, 26);
	assert.equal(PRICED_MODULES.length, 22);
	assert.equal(FULL_SUITE_BUNDLE.keys.length, 20);
});

test('prices match the published examples at ten employees', () => {
	const examples: [Parameters<typeof annualPrice>[0], number, number, number][] = [
		[['core'], 1500, 125, 140.63],
		[FIELD_SERVICE_BUNDLE.keys, 2900, 241.67, 271.88],
		[FULL_SUITE_BUNDLE.keys, 5500, 458.33, 515.63],
		[['core', 'signage'], 1650, 137.5, 154.69],
		[['core', 'printing'], 1700, 141.67, 159.38]
	];
	for (const [keys, year, monthOnAnnual, monthOnMonthly] of examples) {
		assert.equal(annualPrice(keys), year);
		assert.equal(cents(perMonthBilledAnnually(year)), monthOnAnnual);
		assert.equal(cents(perMonthBilledMonthly(year)), monthOnMonthly);
	}
});

test('employees round up to the next five, and ten or fewer pay the listed price', () => {
	assert.deepEqual([1, 10, 11, 15, 16, 50].map(employeeBand), [10, 10, 15, 15, 20, 50]);
	assert.equal(annualPrice(['core'], 1), 1500);
	assert.equal(annualPrice(['core'], 12), 1725);
	assert.equal(annualPrice(['core', 'sds'], 20), 2050);
});

test('totals are whole cents, the same as on the Console', () => {
	for (let team = 1; team <= 50; team++) {
		for (const mod of MODULES) {
			const total = annualPrice(['core', mod.key], team);
			assert.equal(total, cents(total), `${mod.key} for ${team}`);
		}
	}
	assert.equal(annualPrice(['core', 'sds'], 45), 3300);
});

test('a module without a price never adds to a total', () => {
	assert.equal(annualPrice(['core', 'fittings', 'ai', 'sms', 'email']), 1500);
});
