import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXAMPLE_JOB, EXAMPLE_SHOP } from './examples.ts';
import { jobPrice, machineRate, marginFor, markupFor, priceFor } from './shop-math.ts';

const cents = (amount: number | null) => (amount === null ? null : Math.round(amount * 100) / 100);

test('the machine example comes out at the figures the page explains', () => {
	const rate = machineRate(EXAMPLE_SHOP)!;
	assert.deepEqual(
		[rate.machine, rate.person, rate.shop, rate.cost, rate.rate].map(cents),
		[20, 35, 15, 70, 100]
	);
	const at = (hoursPerWeek: number) =>
		cents(machineRate({ ...EXAMPLE_SHOP, hoursPerWeek })!.rate);
	assert.deepEqual([10, 20, 30, 40].map(at), [142.86, 107.14, 95.24, 89.29]);
});

test('one person on two machines costs half as much for each', () => {
	assert.equal(machineRate({ ...EXAMPLE_SHOP, machinesEach: 2 })!.person, 17.5);
	assert.equal(machineRate({ ...EXAMPLE_SHOP, machinesEach: null })!.person, 35);
});

test('the job example comes out at the figures the page explains', () => {
	const job = jobPrice(EXAMPLE_JOB);
	assert.deepEqual(
		[job.laborHour, job.labor, job.overhead, job.cost, job.price, job.byMarkup].map(cents),
		[50, 800, 160, 1900, 2375, 2280]
	);
	assert.equal(cents(job.byMarkupMargin), 16.67);
});

test('empty, negative and impossible entries give no nonsense', () => {
	const nothing = { ...EXAMPLE_SHOP, hoursPerWeek: null };
	assert.equal(machineRate(nothing), null);
	const odd = machineRate({ ...EXAMPLE_SHOP, resale: 200_000, years: 0, wage: -5, margin: 100 })!;
	assert.equal(odd.rate, null);
	assert.ok(odd.machine >= 0 && odd.person === 0);
	const empty = jobPrice({
		hours: null,
		wage: null,
		onTop: null,
		onJobs: null,
		materials: null,
		other: null,
		overhead: null,
		jobHours: null,
		margin: null
	});
	assert.deepEqual([empty.cost, empty.price, empty.byMarkup], [0, 0, 0]);
});

test('markup and margin turn into each other', () => {
	assert.equal(cents(markupFor(20)), 25);
	assert.equal(cents(markupFor(50)), 100);
	for (const margin of [10, 15, 20, 25, 30, 35, 40, 50]) {
		assert.equal(cents(marginFor(markupFor(margin))), margin);
	}
	assert.equal(priceFor(70, 30), 100);
	assert.equal(priceFor(70, 120), null);
});
