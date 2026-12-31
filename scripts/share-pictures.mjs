/**
 * Makes the picture a link shows when someone texts or posts it: the name of the
 * page beside its own screen. One file for every content page that has one,
 * in static/share/. Run it after new product pictures, a new page or a new name.
 *
 *   npm install --no-save puppeteer-core
 *   npm run build; npm run preview                       # in another window
 *   node scripts/share-pictures.mjs                      # every page
 *   node scripts/share-pictures.mjs /modules/field       # only these
 *
 * SITE_URL (http://localhost:4173) and CHROME_PATH can be set.
 */
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
import { contentPages, sharePicture } from './content-pages.mjs';

const BASE = process.env.SITE_URL ?? 'http://localhost:4173';
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const only = process.argv.slice(2);

const logo = fs.readFileSync('src/lib/logo-mark.webp', 'base64');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function card(name, shot) {
	const longest = Math.max(...name.split(' ').map((word) => word.length));
	const size = longest > 12 || name.length > 24 ? 50 : name.length > 14 ? 58 : 68;
	return `<div id="card"><div id="words"><p id="brand"><img src="data:image/webp;base64,${logo}" alt="">FullVue</p>
		<h1 style="font-size:${size}px">${escape(name)}</h1><p id="line">Pay only for the modules you pick. Try it free for 14 days.</p></div>
		<img id="shot" class="${shot.device ?? 'desktop'}" src="${shot.src}" alt=""></div>
	<style>
		body { margin: 0; }
		#card { position: relative; box-sizing: border-box; width: 1200px; height: 630px; overflow: hidden;
			background: linear-gradient(115deg, #fbfcfe, #edf2f9 45%, #dfe8f3); color: #17202c; }
		#words { position: absolute; left: 64px; top: 62px; width: 440px; }
		#brand { display: flex; align-items: center; gap: 16px; margin: 0 0 62px; font: 550 38px 'Lexend Variable'; }
		#brand img { width: 60px; height: 60px; }
		#words h1 { margin: 0 0 30px; font-family: 'Lexend Variable'; font-weight: 600; line-height: 1.12; text-wrap: balance; }
		#line { margin: 0; color: #455366; font: 400 27px/1.42 'IBM Plex Sans Variable'; }
		#shot { position: absolute; left: 556px; top: 92px; border-radius: 16px 0 0 0; box-shadow: 0 0 60px rgba(40, 70, 110, .28); }
		#shot.desktop { width: 1040px; }
		#shot.whole { width: 644px; }
		#shot.phone { left: 690px; width: 330px; border-radius: 30px 30px 0 0; }
	</style>`;
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const tab = await browser.newPage();
await tab.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await tab.setViewport({ width: 1200, height: 630 });
fs.mkdirSync('static/share', { recursive: true });

for (const { path, content, isTool } of await contentPages()) {
	if ((only.length && !only.includes(path)) || !(content.heroShot || isTool)) continue;
	let shot;
	if (isTool) {
		await tab.setViewport({ width: 1000, height: 840, deviceScaleFactor: 1.5 });
		await tab.goto(BASE + path, { waitUntil: 'networkidle0' });
		await tab.$eval('.calculator', (box) => scrollTo(0, box.getBoundingClientRect().top + scrollY - 90));
		const picture = await tab.screenshot({ encoding: 'base64' });
		shot = { device: 'whole', src: `data:image/png;base64,${picture}` };
		await tab.setViewport({ width: 1200, height: 630 });
	} else {
		const { slug, device } = content.heroShot;
		shot = { device, src: `/shots/${slug}/${device ?? 'desktop'}-light.webp` };
	}
	// Any page of the site brings the fonts. Its own content is replaced.
	await tab.goto(`${BASE}/contact`, { waitUntil: 'networkidle0' });
	await tab.evaluate(
		async (html) => {
			document.body.innerHTML = html;
			await Promise.all([...document.images].map((image) => image.decode()));
			await document.fonts.ready;
		},
		card(content.crumb, shot)
	);
	const file = `static${sharePicture(path)}`;
	await tab.screenshot({ path: file, type: 'jpeg', quality: 84 });
	console.log(file, `${Math.round(fs.statSync(file).size / 1024)} KB`);
}
await browser.close();
