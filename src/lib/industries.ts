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
		title: 'Service and repair',
		industries: [
			{ slug: 'hvac-heating-cooling', name: 'HVAC' },
			{ slug: 'plumbing', name: 'Plumbing' },
			{ slug: 'electrical', name: 'Electrical' },
			{ slug: 'appliance-repair', name: 'Appliance repair' },
			{ slug: 'garage-door', name: 'Garage doors' },
			{ slug: 'computer-repair', name: 'Computer repair' },
			{ slug: 'chimney-maintenance', name: 'Chimney service' },
			{ slug: 'pest-control', name: 'Pest control' },
			{ slug: 'handyman', name: 'Handyman' }
		]
	},
	{
		title: 'Shops and makers',
		industries: [
			{ slug: 'machine-shop', name: 'Machine shops' },
			{ slug: 'manufacturing', name: 'Manufacturing' },
			{ slug: 'cabinetry', name: 'Cabinet shops' },
			{ slug: 'crane-and-rigging', name: 'Crane and rigging' },
			{ slug: 'fireplace', name: 'Fireplace stores' },
			{ slug: 'video-production', name: 'Video production' }
		]
	},
	{
		title: 'Building and remodeling',
		industries: [
			{ slug: 'remodeling', name: 'Remodeling' },
			{ slug: 'roofing', name: 'Roofing' },
			{ slug: 'carpentry', name: 'Carpentry' },
			{ slug: 'painting', name: 'Painting' },
			{ slug: 'window-door-installation', name: 'Windows and doors' }
		]
	},
	{
		title: 'Grounds and property care',
		industries: [
			{ slug: 'landscaping', name: 'Landscaping' },
			{ slug: 'lawn-care', name: 'Lawn care' },
			{ slug: 'plowing', name: 'Snow plowing' },
			{ slug: 'tree-cutting', name: 'Tree service' },
			{ slug: 'home-cleaning', name: 'Home cleaning' },
			{ slug: 'window-cleaning', name: 'Window cleaning' }
		]
	}
];

export const INDUSTRIES: Industry[] = INDUSTRY_GROUPS.flatMap((group) => group.industries);

export const industryPath = (industry: Industry): string => `/industries/${industry.slug}`;

export const INDUSTRY_LINKS: NavLink[] = INDUSTRIES.map((industry) => ({
	label: industry.name,
	href: industryPath(industry)
}));
