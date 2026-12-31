/** The arithmetic behind the free calculators under /tools. */

/** An empty box counts as zero. */
export type Amount = number | null;

const n = (value: Amount): number => (Number.isFinite(value) ? Math.max(0, value!) : 0);
const share = (percent: Amount): number => n(percent) / 100;

/** Price that leaves this share of itself as profit. Null at 100% and above: no price can do that. */
export function priceFor(cost: number, margin: Amount): number | null {
	return share(margin) < 1 ? cost / (1 - share(margin)) : null;
}

/** 25 (% added to cost) for 20 (% of the price kept). */
export const markupFor = (margin: number): number => (margin / (100 - margin)) * 100;

/** 20 (% of the price kept) for 25 (% added to cost). */
export const marginFor = (markup: number): number => (markup / (100 + markup)) * 100;

export interface MachineShop {
	/** Dollars paid for the machine, and what it should fetch when you sell it. */
	price: Amount;
	resale: Amount;
	years: Amount;
	/** Dollars a year. */
	repairs: Amount;
	tooling: Amount;
	power: Amount;
	space: Amount;
	/** Hours it is running a customer's part. */
	hoursPerWeek: Amount;
	weeks: Amount;
	/** Dollars an hour, and what the employer pays on top, in percent. */
	wage: Amount;
	onTop: Amount;
	/** How many machines one person runs at the same time. */
	machinesEach: Amount;
	/** Dollars a year that belong to no machine, and the hours they are spread over. */
	overhead: Amount;
	shopHours: Amount;
	/** Percent of the price. */
	margin: Amount;
}

export interface HourlyRate {
	machine: number;
	person: number;
	shop: number;
	cost: number;
	rate: number | null;
}

/** What an hour on a machine costs, and what to charge for it. Null until it has hours to divide by. */
export function machineRate(shop: MachineShop): HourlyRate | null {
	const hours = n(shop.hoursPerWeek) * n(shop.weeks);
	if (!hours) return null;
	const lostValue = n(shop.years) ? Math.max(0, n(shop.price) - n(shop.resale)) / n(shop.years) : 0;
	const aYear = lostValue + n(shop.repairs) + n(shop.tooling) + n(shop.power) + n(shop.space);
	const machine = aYear / hours;
	const person = (n(shop.wage) * (1 + share(shop.onTop))) / (n(shop.machinesEach) || 1);
	const overhead = n(shop.shopHours) ? n(shop.overhead) / n(shop.shopHours) : 0;
	const cost = machine + person + overhead;
	return { machine, person, shop: overhead, cost, rate: priceFor(cost, shop.margin) };
}

export interface Job {
	hours: Amount;
	wage: Amount;
	onTop: Amount;
	/** Of the hours you pay for, the percent spent on jobs. */
	onJobs: Amount;
	materials: Amount;
	other: Amount;
	/** Dollars a year to keep the doors open, and the job hours they are spread over. */
	overhead: Amount;
	jobHours: Amount;
	margin: Amount;
}

export interface JobPrice {
	/** What one hour on a job costs you in pay. */
	laborHour: number;
	labor: number;
	materials: number;
	other: number;
	overhead: number;
	cost: number;
	price: number | null;
	/** The price you get by adding the same percent to the cost, and what that leaves. */
	byMarkup: number;
	byMarkupMargin: number;
}

export function jobPrice(job: Job): JobPrice {
	const onJobs = share(job.onJobs) || 1;
	const laborHour = (n(job.wage) * (1 + share(job.onTop))) / Math.min(1, onJobs);
	const labor = laborHour * n(job.hours);
	const overhead = n(job.jobHours) ? (n(job.overhead) / n(job.jobHours)) * n(job.hours) : 0;
	const cost = labor + n(job.materials) + n(job.other) + overhead;
	return {
		laborHour,
		labor,
		materials: n(job.materials),
		other: n(job.other),
		overhead,
		cost,
		price: priceFor(cost, job.margin),
		byMarkup: cost * (1 + share(job.margin)),
		byMarkupMargin: marginFor(n(job.margin))
	};
}
