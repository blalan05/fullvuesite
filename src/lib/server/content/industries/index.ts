import type { PageContent } from '#lib/content.ts';

const files = import.meta.glob<{ default: PageContent }>(['./*.ts', '!./index.ts'], {
	eager: true
});

export const INDUSTRY_CONTENT = new Map(
	Object.values(files).map((file) => [file.default.slug, file.default])
);
