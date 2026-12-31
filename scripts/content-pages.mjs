import { readdirSync } from 'node:fs';
import { sharePicture } from '../src/lib/share-picture.ts';

export { sharePicture };

const root = new URL('../src/lib/server/content/', import.meta.url);

/** Every page made from a content file, with its address. */
export async function contentPages() {
	const pages = [];
	for (const folder of ['modules', 'industries', 'features', 'compare', 'tools', 'pages']) {
		for (const name of readdirSync(new URL(`${folder}/`, root))) {
			if (name === 'index.ts') continue;
			const { default: content } = await import(new URL(`${folder}/${name}`, root).href);
			// Pages under content/pages live at addresses of their own.
			const section = name === 'quickbooks.ts' ? '/integrations' : folder === 'pages' ? '' : `/${folder}`;
			const path = `${section}/${content.slug}`;
			pages.push({ path, content, isTool: folder === 'tools' });
		}
	}
	return pages;
}
