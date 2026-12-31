import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'fittings',
	slug: 'fittings',
	crumb: 'Fittings',
	metaTitle: 'Pipe Layout, Cut Lengths and Parts Lists | FullVue Fittings',
	metaDescription:
		'Sketch a PEX, drain or gas run, read the cut length of each piece, and get a list of the fittings and pipe to put on your quote.',
	h1: 'Sketch the pipe run, get the cut lengths and the parts list',
	lead: 'A drawing board for small plumbing and gas runs. Place the fixtures, join the pipe, and read off the cut length of each piece. When it looks right, use the parts list to write your quote.',
	heroShot: { slug: 'fittings', alt: 'A water line layout with fixtures, a parts list, and notes about pipe size' },
	sections: [
		{
			heading: 'Draw it the way you would on a scrap of cardboard',
			body: [
				'Start from the water service, gas meter, well tank, or building drain. Drag in a lavatory, kitchen sink, washer box, water closet, range, furnace, or water heater. Press the plus sign on an open end and pick from the fittings that fit it.',
				'Cold, hot, waste, vent, and gas each have their own color. It works with a finger on a phone as well as a mouse.'
			]
		},
		{
			heading: 'Cut lengths without the arithmetic',
			body: [
				'Type the center-to-center distance and FullVue works out the cut length from a standard take-out for the fitting on each end. Or type the cut length and get the center-to-center. The take-out is shown either way, so check it against your own fittings before you cut.'
			]
		},
		{
			heading: 'Notes while you draw',
			body: [
				'FullVue shows notes about pipe size, pressure, and vents as you draw. Treat them as a reminder to look again, and do your own math.'
			]
		},
		{
			heading: 'Put the parts on a quote',
			body: [
				'FullVue counts the fittings and turns the total feet of pipe into stock lengths. Write in the fitting sizes, and check that your cuts fit the lengths. Use that list to pick the parts for your quote in [Sales](/modules/sales), with your own sizes and prices.'
			]
		}
	],
	limits: [
		'It is not on the trial form yet. Start a trial, then [ask us](/contact) to switch it on.',
		'It does not price the job. The list is not linked to your inventory yet.',
		'Fixtures and equipment are not on the parts list, only fittings and pipe.',
		'The fixture list is short: no tub, shower, or tankless heater yet, and you cannot add your own.',
		'It is not a code approval and not engineering. Your local code and your inspector decide.',
		'The drawing is a flat diagram, not a floor plan, and there is no printed cut list. You read the lengths on the screen.'
	],
	related: [
		{ href: '/modules/sales', label: 'Sales and quotes', why: 'Price the job and get it signed.' },
		{ href: '/industries/plumbing', label: 'Plumbing', why: 'How a plumbing shop would run on FullVue.' },
		{ href: '/industries/hvac-heating-cooling', label: 'HVAC', why: 'Units by serial number, truck stock, and install cost.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Know what fittings are on which truck.' }
	],
	faq: [
		{
			q: 'Does it price the job for me?',
			a: 'No. It counts the fittings and pipe. You pick the parts for the quote and set the prices.'
		},
		{
			q: 'Does it use my own parts and stock?',
			a: 'Not yet. The fitting list is built in and is not linked to your inventory.'
		},
		{
			q: 'Will it tell me if my layout meets code?',
			a: 'No. Its notes are a reminder to look again. Your local code and your inspector decide.'
		},
		{
			q: 'Can I use it for a whole house?',
			a: 'It suits small runs. The fixture list is short and the drawing is a diagram, not a floor plan.'
		},
		{
			q: 'What does it cost?',
			a: 'There is no list price. [Ask us](/contact) and we will quote it with the rest of your modules.'
		}
	]
} satisfies ModuleContent;
