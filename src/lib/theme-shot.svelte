<script lang="ts">
	import { SHOT_SIZES, shotSrcset, type ShotDevice } from '#lib/shots.ts';
	import { theme, type SiteTheme } from '#lib/theme.svelte.ts';

	interface Props {
		/** Folder under /shots, such as landing, jobs or ai. */
		slug: string;
		alt: string;
		device?: ShotDevice;
		class?: string;
		/** Set on the one picture a visitor sees first. */
		priority?: boolean;
		/** How wide the picture is drawn, as an HTML `sizes` value. */
		sizes?: string;
	}

	let {
		slug,
		alt,
		device = 'desktop',
		class: className = '',
		priority = false,
		sizes
	}: Props = $props();

	const size = $derived(SHOT_SIZES[device]);

	// The device's setting picks the picture, until the visitor picks a theme.
	const mediaFor = (value: SiteTheme) => {
		if (theme.override === null) return `(prefers-color-scheme: ${value})`;
		return theme.override === value ? 'all' : 'not all';
	};
</script>

<picture>
	<source
		media={mediaFor('light')}
		srcset={shotSrcset(slug, device, 'light')}
		sizes={sizes ?? size.sizes}
	/>
	<img
		src={`/shots/${slug}/${device}-dark-${size.smaller[0]}.webp`}
		srcset={shotSrcset(slug, device, 'dark')}
		sizes={sizes ?? size.sizes}
		width={size.width}
		height={size.height}
		{alt}
		class={className}
		loading={priority ? 'eager' : 'lazy'}
		fetchpriority={priority ? 'high' : undefined}
		decoding={priority ? 'sync' : 'async'}
	/>
</picture>
