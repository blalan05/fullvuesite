import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { MODULES, moduleByKey } from './catalog.ts';
import type { ModuleContent, PageContent } from './content.ts';
import { INDUSTRIES } from './industries.ts';

const root = new URL('./server/content/', import.meta.url);

async function load(folder: string): Promise<PageContent[]> {
	const names = readdirSync(new URL(`${folder}/`, root)).filter((n) => n !== 'index.ts');
	return Promise.all(
		names.map(async (name) => (await import(new URL(`${folder}/${name}`, root).href)).default)
	);
}

const [modules, industries, features, compare] = await Promise.all(
	['modules', 'industries', 'features', 'compare'].map((folder) => load(folder).catch(() => []))
);
const all = [modules!, industries!, features!, compare!].flat();

test('every module has a page, at the address the catalog gives', () => {
	const pages = modules as ModuleContent[];
	for (const page of pages) assert.equal(page.slug, moduleByKey(page.key).slug);
	assert.deepEqual(pages.map((p) => p.key).sort(), MODULES.map((m) => m.key).sort());
});

test('every listed industry has a page, and every page is listed', () => {
	assert.deepEqual(industries!.map((p) => p.slug).sort(), INDUSTRIES.map((i) => i.slug).sort());
});

test('titles and descriptions are unique and fit in a search result', () => {
	assert.equal(new Set(all.map((p) => p.metaTitle)).size, all.length);
	assert.equal(new Set(all.map((p) => p.metaDescription)).size, all.length);
	assert.equal(new Set(all.map((p) => p.h1)).size, all.length);
	for (const p of all) {
		assert.ok(p.metaTitle.length <= 60, `${p.slug} title is ${p.metaTitle.length}`);
		const length = p.metaDescription.length;
		assert.ok(length >= 110 && length <= 158, `${p.slug} description is ${length}`);
	}
});

test('every page links on, answers questions, and says what it does not do', () => {
	for (const p of all) {
		assert.ok(p.related.length >= 3, `${p.slug} related`);
		assert.ok(p.faq.length >= 3, `${p.slug} faq`);
		assert.ok(p.sections.length >= 3, `${p.slug} sections`);
		assert.ok(p.limits?.length, `${p.slug} limits`);
	}
});
