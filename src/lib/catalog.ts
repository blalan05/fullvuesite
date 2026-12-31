/**
 * The module list every page reads: names, order, one-line summaries, prices.
 *
 * Keys and names follow FullVue's `client/src/shared/fullVueModules.ts`; the
 * Console uses the same keys. Add a module here once and it appears on the
 * modules page, in the calculator, in the footer, in the trial form's fallback
 * list and in the sitemap.
 */

export type ModuleKey =
	| 'core'
	| 'field'
	| 'forecasting'
	| 'huddle'
	| 'support'
	| 'sales'
	| 'invoicing'
	| 'counter'
	| 'products'
	| 'purchasing'
	| 'accounting'
	| 'attendance'
	| 'hr'
	| 'hiring'
	| 'assets'
	| 'rentals'
	| 'sds'
	| 'todos'
	| 'planner'
	| 'tether'
	| 'email'
	| 'sms'
	| 'ai'
	| 'printing'
	| 'signage'
	| 'fittings';

export interface ModulePrice {
	/** Dollars per company per year with ten or fewer employees. */
	perYear: number;
	/** What each employee above ten adds, as a share of `perYear`. */
	step: number;
}

export interface CatalogModule {
	key: ModuleKey;
	/** Page address under /modules. Old addresses are kept so rankings and links survive. */
	slug: string;
	name: string;
	/** One line, used in lists, the calculator and the trial picker. */
	summary: string;
	/** null = no published price: shown in words, never in a total. */
	price: ModulePrice | null;
	/** What to say in the price column when there is no price. */
	priceNote?: string;
	/** False = described on the site but not on the Console's sign-up list. */
	inTrial: boolean;
	/** A module this one does not work without. Core is always there. */
	needs?: ModuleKey;
	/** For one kind of shop. On the price list, but not part of the Full Suite. */
	specialty?: true;
}

export interface ModuleGroup {
	title: string;
	blurb: string;
	modules: CatalogModule[];
}

const sold = (
	key: ModuleKey,
	name: string,
	perYear: number,
	step: number,
	summary: string,
	slug: string = key
): CatalogModule => ({ key, slug, name, summary, price: { perYear, step }, inTrial: true });

const byQuote = (
	key: ModuleKey,
	name: string,
	priceNote: string,
	summary: string
): CatalogModule => ({ key, slug: key, name, summary, price: null, priceNote, inTrial: true });

const unpriced = (key: ModuleKey, name: string, summary: string): CatalogModule => ({
	key,
	slug: key,
	name,
	summary,
	price: null,
	priceNote: 'Ask us',
	inTrial: false
});

export const MODULE_GROUPS: ModuleGroup[] = [
	{
		title: 'Jobs and field work',
		blurb: 'Plan it, do it, and know what it cost.',
		modules: [
			sold(
				'core',
				'Core',
				1500,
				0.03,
				'Jobs, customers, vendors, parts, employees, permissions, and settings. Always included.',
				'jobs'
			),
			sold('field', 'Field', 200, 0.05, 'Crew schedule, daily field records, mileage, and on-site closeout.'),
			sold(
				'forecasting',
				'Forecasting',
				150,
				0.04,
				'A timeline of linked jobs that shows what will be late, with what-if plans.'
			),
			sold(
				'huddle',
				'Production Meetings',
				150,
				0.04,
				'Run the shop meeting from live jobs, department by department.',
				'production-meeting'
			),
			sold(
				'support',
				'Customer Support',
				150,
				0.05,
				'Support tickets tied to customers, products, and jobs.'
			)
		]
	},
	{
		title: 'Selling and getting paid',
		blurb: 'From first call to money in the bank.',
		modules: [
			sold('sales', 'Sales', 400, 0.05, 'Possible jobs, quotes, and a link your customer can sign without a login.'),
			sold('invoicing', 'Invoicing', 400, 0.05, 'Invoices, payments, and pay-by-link for customers.'),
			sold(
				'counter',
				'Counter',
				400,
				0.05,
				'A register for walk-in sales, with promotions, loyalty points, and gift cards.'
			),
			sold('products', 'Products', 200, 0.04, 'A record of every unit you have sold: serial number, owner, and history.')
		]
	},
	{
		title: 'Buying and the books',
		blurb: 'What you order, what you owe, what you made.',
		modules: [
			sold(
				'purchasing',
				'Purchasing',
				400,
				0.05,
				'Purchase orders, requests, receiving, and vendor bills.'
			),
			sold(
				'accounting',
				'Accounting',
				400,
				0.05,
				'A full set of books: who owes you, what you owe, matching your bank statement, and profit reports.'
			)
		]
	},
	{
		title: 'People',
		blurb: 'Time, records, and the next hire.',
		modules: [
			sold(
				'attendance',
				'Attendance',
				200,
				0.05,
				'Time clock, staff schedules, time off, and pay-period reports.'
			),
			sold('hr', 'Human Resources', 200, 0.1, 'Positions, benefits, employee records, and HR reports.'),
			{
				...sold(
					'hiring',
					'Hiring',
					150,
					0.05,
					'Job openings, candidates, interviews, and offers signed by link. Needs Human Resources.'
				),
				needs: 'hr'
			}
		]
	},
	{
		title: 'Equipment and safety',
		blurb: 'What you own, what you rent out, and the safety sheets for your chemicals.',
		modules: [
			sold(
				'assets',
				'Assets',
				200,
				0.05,
				'One list of the equipment, vehicles, devices, and software you own.'
			),
			{
				...sold('rentals', 'Rentals', 150, 0.04, 'Equipment reservations, checkout, and returns. Needs Assets.'),
				needs: 'assets'
			},
			sold('sds', 'SDS', 50, 0.1, 'A searchable library of safety data sheets.')
		]
	},
	{
		title: 'Staying in touch and on track',
		blurb: 'Messages, lists, and answers in the same place as the work.',
		modules: [
			sold(
				'todos',
				'To-Dos',
				0,
				0,
				'Shared to-do lists with owners, due dates, checklists, and notes.',
				'to-dos'
			),
			sold('planner', 'Planner', 50, 0.04, 'A personal calendar with reminders, next to your jobs.'),
			sold('tether', 'Tether', 150, 0.04, 'Team chat: groups, direct messages, and voice notes, linked to jobs.'),
			byQuote(
				'email',
				'Email',
				'Ask us',
				'Send from your own mailbox, and keep each thread with its job or quote.'
			),
			byQuote('sms', 'SMS', 'Ask us', 'Text customers from the job, keep track of who agreed to it, and ask for reviews.'),
			byQuote(
				'ai',
				'AI',
				'Ask us, plus credits',
				'Ask FullVue about money, stock, and orders, and scan vendor bills.'
			)
		]
	},
	{
		title: 'Specialty shops',
		blurb: 'New in FullVue, for shops with their own kind of work.',
		modules: [
			{
				...sold(
					'printing',
					'3D Printing',
					200,
					0.04,
					'Printers, print queue, filament spools, and what each print costs.',
					'3d-printing'
				),
				specialty: true
			},
			{
				...sold(
					'signage',
					'Signage',
					150,
					0.04,
					'Menu boards, promo loops, and live data on the TVs you own.'
				),
				specialty: true
			},
			unpriced('fittings', 'Fittings', 'Pipe and fitting layouts, cut lengths, and parts lists.')
		]
	}
];

export const MODULES: CatalogModule[] = MODULE_GROUPS.flatMap((group) => group.modules);

const BY_KEY = new Map(MODULES.map((mod) => [mod.key, mod]));

export function moduleByKey(key: ModuleKey): CatalogModule {
	const mod = BY_KEY.get(key);
	if (!mod) throw new Error(`Unknown module: ${key}`);
	return mod;
}

export const isModuleKey = (value: string): value is ModuleKey => BY_KEY.has(value as ModuleKey);

export const modulePath = (mod: CatalogModule): string => `/modules/${mod.slug}`;

export const PRICED_MODULES: CatalogModule[] = MODULES.filter((mod) => mod.price !== null);
