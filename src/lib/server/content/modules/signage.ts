import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'signage',
	slug: 'signage',
	crumb: 'Signage',
	metaTitle: 'Digital Menu Boards That Follow Your Prices | FullVue',
	metaDescription:
		'Show a menu board on any TV with prices and sold-out items straight from your stock list, plus promotions, announcements and today’s jobs for the shop.',
	h1: 'Digital menu boards and shop TVs that follow your live data',
	lead: 'Turn a TV with a web browser into a price board, a promo loop, a job board, or a live sales board. It reads the prices, stock, and jobs already in FullVue, so nobody retypes a sign. This is for the TVs on your wall, not software for sign makers.',
	heroShot: { slug: 'signage-board', alt: 'A price board for a parts counter, with one item marked sold out' },
	sections: [
		{
			heading: 'A price board that keeps itself right',
			body: [
				'Pick items or a whole category from your [inventory](/features/inventory). Name, price, and category come from the stock list. Change a price once and every board that lists it follows.'
			],
			bullets: [
				'“Sold out” shows by itself when an item runs out. Count your stock first, and turn it off for made-to-order items.',
				'Feature an item, set the order, and add a photo, a description, and tags.',
				'Up to 80 items on a slide.'
			]
		},
		{
			heading: 'Live numbers for the shop or the office',
			body: [
				'Put figures on a wall: revenue invoiced, cash collected, jobs completed, visits scheduled, counter sales, open support tickets, top sellers, and technicians by billable hours. Set a goal and the tile shows whether you are ahead of pace for the day.',
				'Every number comes from a FullVue report, so the TV and the report agree. Staff can only put up figures they are allowed to see.'
			]
		},
		{
			heading: 'Promotions, notices, cameras, and today’s jobs',
			body: [
				'There are eight kinds of slide: menu, picture or video, promo, company announcements, clock, live board, today’s jobs, and cameras that have a web picture address. Today’s jobs hides customer names unless you turn them on.'
			]
		},
		{
			heading: 'Set it up in a few minutes',
			shot: { slug: 'signage', alt: 'The FullVue playlist editor with slides and a preview of the screen' },
			steps: [
				'Open a page in the TV’s browser. It shows a six-character code.',
				'Type the code into FullVue. The TV never signs in and has no password on it.',
				'Start from a ready-made playlist: menu board, promo loop, lobby welcome, sales board, or shop job board.',
				'Schedule what plays by day and time, such as breakfast until eleven and lunch after that.'
			]
		}
	],
	limits: [
		'You supply the TV and something with a modern web browser. We do not sell screens or players.',
		'Live figures come from the modules you have. Revenue, cash, and jobs completed need [Accounting](/modules/accounting). Visits and today’s jobs need [Field](/modules/field). Counter sales and top sellers need [Counter](/modules/counter). Support tickets need [Customer Support](/modules/support).',
		'You can try it in the free trial: check Signage in the module list on the form.',
		'A TV checks for changes about once a minute, and every 15 seconds at the fastest.',
		'Boards show your list price. [Counter](/modules/counter) sale prices do not appear on them.',
		'Videos play without sound, and there is no split screen, web page, or slideshow import.',
		'If the internet drops, the TV keeps showing the last content with a small notice. Do not count on videos during an outage.'
	],
	related: [
		{ href: '/modules/counter', label: 'Counter', why: 'Sell from the same price list the board shows.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Where the prices and the sold-out counts come from.' },
		{ href: '/modules/production-meeting', label: 'Production Meetings', why: 'Run the morning meeting from the same jobs.' },
		{ href: '/industries/fireplace', label: 'Fireplace and hearth stores', why: 'A showroom, a parts counter, and install crews.' }
	],
	faq: [
		{
			q: 'What do I need to buy?',
			a: 'A TV with a web browser, or any TV with a small device that has one. You open a page and type in a six-character code.'
		},
		{
			q: 'If I change a price, does the TV change?',
			a: 'Yes, at its next check, which is about a minute by default.'
		},
		{
			q: 'Can it show a different menu in the morning and the afternoon?',
			a: 'Yes. Set schedules by day and time, and by date for holidays.'
		},
		{
			q: 'Can customers see my sales numbers?',
			a: 'Only if you put that board where they can see it. Each TV plays only the slides you assign to it. An announcement slide shows the notices for the departments you pick, plus any notice with no department, so keep private ones out.'
		},
		{
			q: 'What does it cost?',
			a: 'There is no list price. [Ask us](/contact) and we will quote it with the rest of your modules.'
		}
	]
} satisfies ModuleContent;
