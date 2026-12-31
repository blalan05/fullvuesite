import type { PageContent } from '#lib/content.ts';

export default {
	slug: 'tree-cutting',
	crumb: 'Tree service',
	metaTitle: 'Tree Service Software for Crews and Equipment | FullVue',
	metaDescription:
		'Quote removals, schedule crews, charge bucket truck and chipper hours to the job, and keep inspections and service dates current. Logs work with no signal.',
	h1: 'Tree service software that counts the chipper',
	lead: 'A bucket truck, a chipper, and a grinder can cost more per hour than the crew. FullVue puts machine hours on the job next to labor, and keeps the paperwork on each truck current.',
	heroShot: { slug: 'assets', alt: 'The FullVue equipment list with trucks and machines' },
	sections: [
		{
			heading: 'Quote it from the driveway',
			body: [
				'Take photos, list each tree as its own line, and send the quote before you leave. The customer signs from a link. If there is no signal, the quote saves on the phone. Email it when you are back in range.'
			]
		},
		{
			heading: 'Charge the machines to the job',
			body: [
				'Give each machine an hourly rate. When the bucket truck spends six hours on a removal you quoted at three, the [job’s cost](/features/job-costing) says so.'
			]
		},
		{
			heading: 'Trucks ready to roll',
			bullets: [
				'A walk-around inspection on the phone, with the odometer.',
				'Service due by date, by miles, or both.',
				'Registration and insurance papers with their expiry dates.',
				'Who has which saw, and since when.'
			]
		},
		{
			heading: 'Storm days',
			body: [
				'Move a whole day’s schedule in one step when the wind picks up. Log emergency work as it happens, and bill it from what was logged.'
			]
		}
	],
	limits: [
		'It has no tree inventory, no maps, and no measuring from photos.',
		'It does not track arborist or crane certifications.',
		'Expiring papers show on the screen. FullVue does not email or text you about them.',
		'Plant health care visits do not repeat by themselves.'
	],
	modules: [
		{ key: 'core', why: 'Jobs, customers, and costs.' },
		{ key: 'field', why: 'Crews, the day’s record, and signatures.' },
		{ key: 'sales', why: 'Quotes from the driveway.' },
		{ key: 'invoicing', why: 'Bills with a payment link.' },
		{ key: 'assets', why: 'Machine hours, inspections, and service.' }
	],
	related: [
		{ href: '/modules/assets', label: 'Assets', why: 'Trucks, chippers, saws, and their papers.' },
		{ href: '/features/offline-field-app', label: 'Working offline', why: 'For lots with no signal.' },
		{ href: '/modules/sales', label: 'Sales', why: 'Quotes signed on a phone.' },
		{ href: '/industries/landscaping', label: 'Landscaping', why: 'If you do both.' }
	],
	faq: [
		{
			q: 'Can I charge the bucket truck to a job?',
			a: 'Yes. Set its hourly rate, and put its hours on the job.'
		},
		{
			q: 'Does it work where there is no signal?',
			a: 'Yes. Time, materials, photos, quotes, and signatures save on the phone and send later.'
		},
		{
			q: 'Does it keep a map of trees?',
			a: 'No. There is no tree inventory or map.'
		}
	]
} satisfies PageContent;
