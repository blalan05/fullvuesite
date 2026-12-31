import * as sitemap from 'super-sitemap/sveltekit';
import { SITE_URL } from '#lib/site.ts';
import { COMPARE_CONTENT } from '#lib/server/content/compare/index.ts';
import { FEATURE_CONTENT } from '#lib/server/content/features/index.ts';
import { INDUSTRY_CONTENT } from '#lib/server/content/industries/index.ts';
import { MODULE_CONTENT } from '#lib/server/content/modules/index.ts';
import { TOOL_CONTENT } from '#lib/server/content/tools/index.ts';

// Lists every page by itself. Addresses that redirect are not routes, so they
// are never listed; only the "thank you" page has to be left out by hand.
export const GET = () =>
	sitemap.response({
		origin: SITE_URL,
		excludeRoutePatterns: [/^\/thank-you$/, /^\/api\//],
		paramValues: {
			'/modules/[slug]': [...MODULE_CONTENT.keys()],
			'/features/[slug]': [...FEATURE_CONTENT.keys()],
			'/industries/[slug]': [...INDUSTRY_CONTENT.keys()],
			'/compare/[slug]': [...COMPARE_CONTENT.keys()],
			'/tools/[slug]': [...TOOL_CONTENT.keys()]
		}
	});
