import type { NavLink } from './site.ts';

export interface Industry {
	/** Page address under /industries. */
	slug: string;
	name: string;
	/** Plain, one sentence: what this trade gets out of it. */
	why: string;
}

export interface IndustryGroup {
	title: string;
	industries: Industry[];
}

export const INDUSTRY_GROUPS: IndustryGroup[] = [
	{
		title: 'Shops and makers',
		industries: [
			{
				slug: 'machine-shop',
				name: 'Machine and fab shops',
				why: 'Quote, buy steel, track shop hours, and see which jobs will be late.'
			},
			{
				slug: 'manufacturing',
				name: 'Small manufacturers',
				why: 'Build to order, keep serial numbers, and support what you sold.'
			},
			{
				slug: 'cabinetry',
				name: 'Cabinet shops',
				why: 'Quote the kitchen, order sheet goods and hardware, and know what it cost.'
			}
		]
	},
	{
		title: 'Service and repair',
		industries: [
			{
				slug: 'hvac-heating-cooling',
				name: 'HVAC',
				why: 'Stock on every truck, unit history, and bills with every part on them.'
			},
			{
				slug: 'plumbing',
				name: 'Plumbing',
				why: 'Truck stock, pipe sketches with cut lengths, and work with no signal.'
			},
			{
				slug: 'electrical',
				name: 'Electrical',
				why: 'Buy to the job, track truck stock, and bill time and materials.'
			},
			{
				slug: 'appliance-repair',
				name: 'Appliance repair',
				why: 'Every unit by serial number, with its repairs and its owner.'
			},
			{
				slug: 'garage-door',
				name: 'Garage doors',
				why: 'Springs and openers in stock, crews on the schedule, quotes signed online.'
			},
			{
				slug: 'computer-repair',
				name: 'Computer repair',
				why: 'A register, a ticket for each repair, and a record of each device.'
			},
			{
				slug: 'fireplace',
				name: 'Fireplace and hearth',
				why: 'Sell from the showroom, order the unit, install it, and service it.'
			}
		]
	},
	{
		title: 'Crews and projects',
		industries: [
			{
				slug: 'remodeling',
				name: 'Remodeling and trades',
				why: 'Crews, subs, materials, and progress bills. Carpentry, painting, and roofing too.'
			},
			{
				slug: 'window-door-installation',
				name: 'Windows and doors',
				why: 'Measure, quote, order, and install, with late orders in plain sight.'
			},
			{
				slug: 'landscaping',
				name: 'Landscaping',
				why: 'Machine hours, bulk material, and crew time on each project.'
			},
			{
				slug: 'tree-cutting',
				name: 'Tree service',
				why: 'Quotes from the site, trucks and chippers inspected, crews on the job.'
			},
			{
				slug: 'video-production',
				name: 'Video production',
				why: 'Gear checked out and back, crew time, and quotes for each shoot.'
			}
		]
	}
];

export const INDUSTRIES: Industry[] = INDUSTRY_GROUPS.flatMap((group) => group.industries);

export const industryPath = (industry: Industry): string => `/industries/${industry.slug}`;

export const INDUSTRY_LINKS: NavLink[] = INDUSTRIES.map((industry) => ({
	label: industry.name,
	href: industryPath(industry)
}));
