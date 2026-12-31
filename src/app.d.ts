// See https://svelte.dev/docs/kit/types#app
// for information about these interfaces
import type { Faq } from '#lib/structured-data.ts';

declare global {
	interface Window {
		dataLayer?: unknown[];
	}

	namespace App {
		// interface Error {}
		interface Locals {
			isAppLauncher: boolean;
		}
		interface PageData {
			isAppLauncher?: boolean;
			metaTitle?: string;
			metaDescription?: string;
			/** This page's name in the breadcrumb. */
			crumb?: string;
			/** Questions shown on the page; also published as structured data. */
			faq?: Faq[];
			/** This page has a picture of its own for shared links. */
			sharePicture?: boolean;
		}
		// interface Platform {}
	}
}

export {};
