import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MODULES } from './catalog.ts';
import { INDUSTRIES } from './industries.ts';

const routes = new URL('../routes/', import.meta.url);
const rules = readFileSync(new URL('../../_redirects', import.meta.url), 'utf8')
	.split(/\r?\n/)
	.filter((line) => line && !line.startsWith('#'))
	.map((line) => line.split(/\s+/) as [from: string, to: string, status: string]);

const moduleSlugs = new Set<string>(MODULES.map((mod) => mod.slug));
const industrySlugs = new Set<string>(INDUSTRIES.map((industry) => industry.slug));

function exists(path: string): boolean {
	const [section, slug] = path.split('/').slice(1);
	if (section === 'modules' && slug) return moduleSlugs.has(slug);
	if (section === 'industries' && slug) return industrySlugs.has(slug);
	return existsSync(new URL(`.${path}/+page.svelte`, routes));
}

test('old addresses lead to pages that exist, and hide none that do', () => {
	const moved = rules.filter(([from]) => from.startsWith('/'));
	assert.ok(moved.length > 10);
	for (const [from, to] of moved) {
		assert.ok(exists(to), `${from} leads to ${to}, which is not a page`);
		assert.ok(!exists(from), `${from} is a page, so its rule is a mistake`);
	}
});

test('the company finder’s host has a rule for every section of the site', () => {
	const sections = readdirSync(routes, { withFileTypes: true })
		.filter((entry) => entry.isDirectory() && entry.name !== 'api' && !entry.name.includes('.'))
		.map((entry) => entry.name);
	for (const section of sections) {
		assert.ok(
			rules.some(([from]) => from === `https://app.fullvue.io/${section}/*`),
			`_redirects needs a line for /${section}`
		);
	}
});
