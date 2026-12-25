import { browser } from '$app/env';

export type SiteTheme = 'light' | 'dark';

const STORAGE_KEY = 'fv-site-theme';

const isTheme = (value: unknown): value is SiteTheme => value === 'light' || value === 'dark';

function readStored(): SiteTheme | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return isTheme(raw) ? raw : null;
	} catch {
		// Storage can be blocked; the site then follows the device.
		return null;
	}
}

/**
 * The page follows the device's light or dark setting until the visitor picks
 * one. The inline script in app.html paints the right one before first paint;
 * this keeps it right afterwards.
 */
class ThemeState {
	/** What the visitor picked, or null while the page follows the device. */
	override: SiteTheme | null = $state(null);

	/** Call once from the root layout. Returns the clean-up. */
	start(): () => void {
		this.override = readStored();
		const device = window.matchMedia('(prefers-color-scheme: dark)');
		const follow = () => this.#paint(this.override ?? (device.matches ? 'dark' : 'light'));
		follow();
		device.addEventListener('change', follow);
		return () => device.removeEventListener('change', follow);
	}

	toggle() {
		if (!browser) return;
		const next: SiteTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
		this.override = next;
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Not remembered, but it still changes for this visit.
		}
		this.#paint(next);
	}

	#paint(theme: SiteTheme) {
		document.documentElement.dataset.theme = theme;
		document.documentElement.style.colorScheme = theme;
	}
}

export const theme = new ThemeState();
