import type { NavLink } from './site.ts';

export interface Industry {
	/** Page address under /industries. */
	slug: string;
	name: string;
}

export interface IndustryGroup {
	title: string;
	industries: Industry[];
}

export const INDUSTRY_GROUPS: IndustryGroup[] = [
	{
		title: 'Shops and makers',
		industries: [
			{ slug: 'machine-shop', name: 'Machine and fab shops' },
			{ slug: 'manufacturing', name: 'Small manufacturers' },
			{ slug: 'cabinetry', name: 'Cabinet shops' }
		]
	},
	{
		title: 'Service and repair',
		industries: [
			{ slug: 'hvac-heating-cooling', name: 'HVAC' },
			{ slug: 'plumbing', name: 'Plumbing' },
			{ slug: 'electrical', name: 'Electrical' },
			{ slug: 'appliance-repair', name: 'Appliance repair' },
			{ slug: 'garage-door', name: 'Garage doors' },
			{ slug: 'computer-repair', name: 'Computer repair' },
			{ slug: 'fireplace', name: 'Fireplace and hearth' }
		]
	},
	{
		title: 'Crews and projects',
		industries: [
			{ slug: 'remodeling', name: 'Remodeling and trades' },
			{ slug: 'window-door-installation', name: 'Windows and doors' },
			{ slug: 'landscaping', name: 'Landscaping' },
			{ slug: 'tree-cutting', name: 'Tree service' },
			{ slug: 'video-production', name: 'Video production' }
		]
	}
];

export const INDUSTRIES: Industry[] = INDUSTRY_GROUPS.flatMap((group) => group.industries);

export const industryPath = (industry: Industry): string => `/industries/${industry.slug}`;

export const INDUSTRY_LINKS: NavLink[] = INDUSTRIES.map((industry) => ({
	label: industry.name,
	href: industryPath(industry)
}));
