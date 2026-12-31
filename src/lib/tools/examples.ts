import type { Job, MachineShop } from './shop-math.ts';

/** Made-up figures the calculators open with. The text on both pages explains these. */
export const EXAMPLE_SHOP: MachineShop = {
	price: 90_000,
	resale: 20_000,
	years: 10,
	repairs: 4500,
	tooling: 9000,
	power: 2000,
	space: 2500,
	hoursPerWeek: 25,
	weeks: 50,
	wage: 28,
	onTop: 25,
	machinesEach: 1,
	overhead: 75_000,
	shopHours: 5000,
	margin: 30
};

export const EXAMPLE_JOB: Job = {
	hours: 16,
	wage: 30,
	onTop: 25,
	onJobs: 75,
	materials: 840,
	other: 100,
	overhead: 60_000,
	jobHours: 6000,
	margin: 20
};
