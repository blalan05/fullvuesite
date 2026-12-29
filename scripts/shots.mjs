/**
 * Which screens the site shows, and where they are in the sample company.
 *
 * `slug` is the folder under static/shots. `steps` runs before the picture.
 * `visitor` opens the page signed out, the way a customer would see it.
 * Record numbers belong to FullVue's own demo seeders; check them after the
 * seeders change.
 */

/** Presses the first thing on the page that says exactly this, once it is there. */
const press = (page, text) =>
	page.waitForFunction(
		(label) => {
			const found = [...document.querySelectorAll('button, a, .v-tab, .v-chip, td')].find(
				(el) => el.textContent.trim() === label
			);
			found?.click();
			return Boolean(found);
		},
		{ timeout: 20_000, polling: 200 },
		text
	);

/** Types into the field with this label. */
const fill = async (page, label, text) => {
	const field = await page.waitForFunction(
		(name) =>
			[...document.querySelectorAll('.v-field')]
				.map((el) => [el.textContent, el.querySelector('input, textarea')])
				.find(([words, input]) => `${words} ${input?.placeholder}`.includes(name))?.[1],
		{ timeout: 20_000, polling: 200 },
		label
	);
	await field.asElement().click();
	await page.keyboard.type(text);
};

/** Shows more of a long screen. It comes out at the same size as the others. */
const WIDER = { width: 1536, height: 960, deviceScaleFactor: 1.25 };

const toTheEnd = async (page, { wait }) => {
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await wait(400);
};

const department = (label) => async (page, { wait }) => {
	await press(page, label);
	await wait(900);
};

export const SHOTS = [
	// Core
	{ slug: 'landing', path: '/', settle: 1800 },
	{ slug: 'jobs', path: '/jobs' },
	{ slug: 'job', path: '/view/17/tasks', steps: department('Manuf') },
	{ slug: 'job-materials', path: '/view/17/materials', steps: department('Manuf') },
	{ slug: 'inventory', path: '/inventory' },
	{ slug: 'customer', path: '/partner/10', steps: toTheEnd },
	{ slug: 'search', path: '/search?q=trailer' },
	{ slug: 'reports', path: '/reports' },
	{
		// The week before the one it opens on, so the days have hours in them.
		slug: 'scheduling',
		path: '/jobs/schedule',
		viewport: WIDER,
		steps: async (page, { wait }) => {
			await page.evaluate(() => localStorage.setItem('fullvue.jobSchedule.colorMode', 'status'));
			await page.reload({ waitUntil: 'networkidle2' });
			await wait(900);
			await page.click('.vuecal__arrow--prev');
			await wait(900);
		}
	},

	// Selling and getting paid
	{ slug: 'sales', path: '/sales' },
	{
		slug: 'quote',
		// The quote screen needs the sales list loaded first.
		path: '/sales',
		steps: async (page, { wait }) => {
			await page.evaluate(() =>
				document
					.querySelector('#app')
					.__vue_app__.config.globalProperties.$router.push('/sales/quote/view/7')
			);
			await wait(2200);
		}
	},
	{
		slug: 'customer-quote',
		visitor: true,
		path: async (post) => {
			const { token } = await post('/sales/signatures/generate-token', {
				quoteId: 7,
				purpose: 'sign'
			});
			return `/sales/quotes/sign/7?token=${token}`;
		}
	},
	{ slug: 'invoicing', path: '/invoicing', steps: (page) => press(page, 'Unpaid Only') },
	{ slug: 'invoice', path: '/invoicing/view/7', viewport: WIDER },
	{
		slug: 'counter',
		path: '/sales/pos',
		steps: async (page, { wait }) => {
			for (const id of ['204276405', '51203', '40012']) {
				await fill(page, 'Scan / barcode', id);
				await page.keyboard.press('Enter');
				await wait(700);
			}
		}
	},
	{ slug: 'products', path: '/products/view/1' },

	// Buying and the books
	{ slug: 'purchasing', path: '/purchasing' },
	{ slug: 'purchase-order', path: '/purchasing/order/5' },
	{ slug: 'accounting', path: '/accounting' },
	{ slug: 'profit-and-loss', path: '/accounting/profit-and-loss' },

	// People, equipment and safety
	{ slug: 'attendance', path: '/payroll/week-schedules' },
	{ slug: 'hiring', path: '/hiring' },
	{ slug: 'assets', path: '/assets' },
	{ slug: 'rentals', path: '/rentals' },
	{ slug: 'sds', path: '/sds' },

	// Running the day
	{ slug: 'forecasting', path: '/forecasting', settle: 1800 },
	{ slug: 'support', path: '/support' },
	{
		slug: 'huddle',
		path: '/productionmeetings',
		steps: async (page, { wait }) => {
			await page.click('tbody tr:nth-child(2)');
			await wait(1500);
		}
	},
	{ slug: 'todos', path: '/todos' },
	{ slug: 'planner', path: '/planner' },
	{ slug: 'tether', path: '/tether/c/2' },
	{
		// The window that opens over any screen, because that is how people use it.
		slug: 'assistant',
		path: '/invoicing',
		steps: async (page, { wait }) => {
			await page.keyboard.down('Control');
			await page.keyboard.press('.');
			await page.keyboard.up('Control');
			await wait(900);
			await fill(page, 'Ask', 'Which invoices are more than 30 days late?');
		}
	},
	{ slug: 'field-records', path: '/fieldrecords' },
	{ slug: 'field-messages', path: '/settings/roadgeneral' },
	{ slug: 'booking', path: '/book', visitor: true },

	// Specialty shops
	{ slug: 'print-queue', path: '/printing/queue' },
	{ slug: 'print-cost', path: '/reports/printCostPerPart' },
	{ slug: 'signage', path: '/signage/playlists/1' },
	{ slug: 'signage-board', path: '/signage/play/playlist/1', settle: 2500 },
	{ slug: 'fittings', path: '/fittings/1' },

	// On a phone
	{ slug: 'field', path: '/view/17/tasks', device: 'phone', steps: department('Manuf') },
	{ slug: 'jobs', path: '/jobs', device: 'phone' },
	{ slug: 'fleet-inspection', path: '/fieldrecords/fleet', device: 'phone' }
];
