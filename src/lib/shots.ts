/**
 * Product screenshots under static/shots. Sizes are fixed so the browser can
 * keep the space before a picture arrives. scripts/export-shots.py writes every
 * file listed here.
 */
export type ShotDevice = 'desktop' | 'phone';

interface ShotSize {
	/** Size of the full file, `{device}-{theme}.webp`. */
	width: number;
	height: number;
	/** Extra, narrower files: `{device}-{theme}-{width}.webp`. */
	smaller: number[];
	/** How wide the picture is drawn when the page does not say. */
	sizes: string;
}

export const SHOT_SIZES: Record<ShotDevice, ShotSize> = {
	desktop: {
		width: 1920,
		height: 1200,
		smaller: [640, 800, 1120],
		sizes: '(min-width: 1120px) 1072px, 92vw'
	},
	phone: { width: 780, height: 1560, smaller: [390], sizes: '260px' }
};

export function shotSrcset(slug: string, device: ShotDevice, theme: 'light' | 'dark'): string {
	const { width, smaller } = SHOT_SIZES[device];
	const base = `/shots/${slug}/${device}-${theme}`;
	return [...smaller.map((w) => `${base}-${w}.webp ${w}w`), `${base}.webp ${width}w`].join(', ');
}
