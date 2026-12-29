import type { ModuleContent } from '#lib/content.ts';

const files = import.meta.glob<{ default: ModuleContent }>(['./*.ts', '!./index.ts'], {
	eager: true
});

export const MODULE_CONTENT = new Map(
	Object.values(files).map((file) => [file.default.slug, file.default])
);
