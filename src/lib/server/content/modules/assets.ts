import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'assets',
	slug: 'assets',
	crumb: 'Assets',
	metaTitle: 'Equipment and Fleet Tracking for Contractors | FullVue',
	metaDescription:
		'Track trucks, tools, machines and devices in one list. Run vehicle inspections, set service by date or mileage, and charge machine hours to jobs.',
	h1: 'Track the trucks, tools, and machines your company owns',
	lead: 'One list of everything you own: who has it, what it cost, and when it is due for service. Put machine hours on a job, and the job’s cost picks them up.',
	heroShot: { slug: 'assets', alt: 'The FullVue asset list with trucks, machines, and tools' },
	sections: [
		{
			heading: 'Who has it, and since when',
			body: [
				'Sign a tool, truck, or laptop out to an employee with the date you expect it back. The history stays on the item. Load your existing list from a CSV file, and make your own types, such as cameras or lifts.'
			]
		},
		{
			heading: 'Service on time',
			bullets: [
				'Set service by days, by miles, or by whichever comes first.',
				'When service is due, FullVue opens a maintenance job from your template. Finishing the job sets the next date.'
			]
		},
		{
			heading: 'Walk-around inspections',
			shot: { slug: 'fleet-inspection', alt: 'The FullVue vehicle inspection form on a phone', device: 'phone' },
			body: [
				'A driver picks the truck, enters the odometer, and marks each line pass, fail, or not applicable. The record stays with the vehicle. An odometer reading lower than the last one is refused, so a typo cannot wind it back.'
			]
		},
		{
			heading: 'Machine hours are a real cost',
			body: [
				'Give an excavator, a lift, or a laser an hourly rate. Put its hours on the job and they count in the [job’s cost](/features/job-costing) next to labor and materials.'
			]
		}
	],
	limits: [
		'Overdue service shows on the screen. FullVue does not email or text you about it. Keep registration and insurance papers in your own files.',
		'The service check runs when someone opens the asset list. It needs the date of the last service and a maintenance job template.',
		'Drivers open the inspection form from Field Records, so inspections need the [Field](/modules/field) module too.',
		'There is no GPS, and no barcode labels for tools.',
		'Every vehicle uses the same inspection checklist, and a failed line does not open a repair job by itself.',
		'It is for what your company owns. Customers’ machines belong in [Products](/modules/products).'
	],
	related: [
		{ href: '/modules/rentals', label: 'Rentals', why: 'Rent out what you own without booking it twice.' },
		{ href: '/modules/field', label: 'Field', why: 'The crews who drive the trucks.' },
		{ href: '/features/job-costing', label: 'Job costing', why: 'Where machine hours show up.' },
		{ href: '/tools/machine-shop-rate-calculator', label: 'Machine shop rate calculator', why: 'What an hour on each machine costs, and what to charge.' },
		{ href: '/industries/tree-cutting', label: 'Tree service', why: 'Big machines, small crews, thin margins.' },
		{ href: '/industries/landscaping', label: 'Landscaping', why: 'Machine hours that decide the profit.' },
		{ href: '/industries/video-production', label: 'Video production', why: 'Cameras and lenses, out and back.' }
	],
	faq: [
		{
			q: 'Can I see which employee has which tool?',
			a: 'Yes, with the date it went out, the date you expect it back, and the history.'
		},
		{
			q: 'Will it tell me when a truck is due for service?',
			a: 'Yes, on the asset screens, by date or by mileage. It does not email or text.'
		},
		{
			q: 'Does it track vehicles by GPS?',
			a: 'No.'
		},
		{
			q: 'Can I load my existing list?',
			a: 'Yes, from a CSV file, after you create the asset types.'
		}
	]
} satisfies ModuleContent;
