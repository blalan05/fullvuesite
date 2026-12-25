/**
 * Photographs FullVue's screens for the site, in light and dark, at one size.
 *
 * Point it at a FullVue that holds the sample company and nothing else. Never at
 * a customer's workspace: these pictures are public.
 *
 *   npm install --no-save puppeteer-core
 *   $env:SHOTS_PASSWORD = '<the demo login's password>'
 *   node scripts/capture-shots.mjs                       # every picture
 *   node scripts/capture-shots.mjs jobs invoice          # only these
 *   python scripts/export-shots.py                       # then make the web files
 *
 * SHOTS_URL (http://localhost:5159), SHOTS_USER (thartwell) and CHROME_PATH can
 * be set the same way. Raw captures go to .shots/, which git ignores.
 */
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
import { SHOTS } from './shots.mjs';

const BASE = process.env.SHOTS_URL ?? 'http://localhost:5159';
const USER = process.env.SHOTS_USER ?? 'thartwell';
const PASSWORD = process.env.SHOTS_PASSWORD;
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = '.shots';
/** Browsers at work at the same time. */
const LANES = Number(process.env.SHOTS_LANES ?? 3);

/** `desktop` comes out at 1920x1200 and `phone` at 780x1560. */
const VIEWPORTS = {
	desktop: { width: 1200, height: 750, deviceScaleFactor: 1.6 },
	phone: { width: 390, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
};

if (!PASSWORD) throw new Error('Set SHOTS_PASSWORD to the demo login password first.');
if (!/^https?:\/\/(localhost|127\.0\.0\.1)[:/]/.test(`${BASE}/`)) {
	throw new Error('SHOTS_URL must be a FullVue on this computer that holds only sample data.');
}

const wanted = process.argv.slice(2);
const list = SHOTS.filter((shot) => !wanted.length || wanted.includes(shot.slug));
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const failures = [];

async function signIn(page) {
	await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2', timeout: 60_000 });
	await page.waitForFunction(() => document.querySelectorAll('input').length > 1);
	const [user, password] = await page.$$('input');
	await user.type(USER);
	await password.type(PASSWORD);
	await page.keyboard.press('Enter');
	await page.waitForFunction(() => !location.pathname.startsWith('/login'), { timeout: 30_000 });
}

/** Runs in the page: one of the app's own stores. */
const storeSource = `window.__store = (name) => {
	const { provides } = document.querySelector('#app').__vue_app__._context;
	const key = Object.getOwnPropertySymbols(provides).find((s) => s.description === 'pinia');
	return provides[key]._s.get(name);
}`;

/** The same switch as the one in a person's own settings. */
const setTheme = (page, theme) =>
	page.evaluate((dark) => {
		const user = window.__store('user').getUser;
		user.Preferences = { ...user.Preferences, darkMode: dark };
	}, theme === 'dark');

/** Waits until the words on the screen stop changing, so no list is caught half loaded. */
async function settled(page) {
	let last = '';
	let quiet = 0;
	for (let i = 0; i < 60 && quiet < 5; i++) {
		await wait(400);
		const now = await page.evaluate(() => document.body.innerText).catch(() => '');
		quiet = now && now === last ? quiet + 1 : 0;
		last = now;
	}
}

/** Asks the app's server for something, signed in, such as a customer's sign link. */
const post = (page, route, data) =>
	page.evaluate(
		async (to, body) => (await window.__store('core').doPost({ route: to, data: body })).data,
		route,
		data
	);

async function take(signedIn, shot, browser) {
	const device = shot.device ?? 'desktop';
	const path =
		typeof shot.path === 'string' ? shot.path : await shot.path((...a) => post(signedIn, ...a));
	const guest = shot.visitor ? await browser.createBrowserContext() : null;
	const page = guest ? await guest.newPage() : signedIn;
	await page.setViewport({ ...VIEWPORTS[device], ...shot.viewport });
	// The sample company's times are written for a server that runs in UTC. In any
	// other zone its mornings show as nights and its fiscal year starts a day early.
	await page.emulateTimezone('UTC');
	await page.goto(BASE + path, { waitUntil: 'networkidle2', timeout: 45_000 });
	if (!guest) await page.waitForFunction(() => document.querySelector('#app')?.__vue_app__);
	await settled(page);
	await wait(shot.settle ?? 0);
	if (shot.steps) {
		await shot.steps(page, { wait });
		await settled(page);
	}
	// Nothing half-open, focused or blinking in a picture.
	await page.evaluate(() => document.activeElement?.blur());
	const { width, height } = page.viewport();
	await page.mouse.move(width - 2, height - 2);
	fs.mkdirSync(`${OUT}/${shot.slug}`, { recursive: true });
	for (const theme of ['light', 'dark']) {
		if (!guest) await setTheme(page, theme);
		await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
		await wait(450);
		await page.screenshot({ path: `${OUT}/${shot.slug}/${device}-${theme}.png` });
	}
	await guest?.close();
}

async function lane(number) {
	const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
	try {
		const page = await browser.newPage();
		await page.setViewport(VIEWPORTS.desktop);
		await page.evaluateOnNewDocument(storeSource);
		await signIn(page);
		for (const [i, shot] of list.entries()) {
			if (i % LANES !== number) continue;
			try {
				await take(page, shot, browser);
				console.log('ok  ', shot.slug);
			} catch (error) {
				failures.push(shot.slug);
				console.log('FAIL', shot.slug, String(error.message).slice(0, 160));
			}
		}
	} finally {
		await browser.close();
	}
}

await Promise.all(Array.from({ length: Math.min(LANES, list.length) }, (_, n) => lane(n)));
console.log(`${list.length - failures.length} of ${list.length} taken`);
if (failures.length) process.exitCode = 1;
