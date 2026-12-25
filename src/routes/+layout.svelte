<script lang="ts">
	import '../app.scss';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { startAnalytics, trackPageView } from '#lib/analytics.ts';
	import SeoHead from '#lib/seo-head.svelte';
	import SiteFooter from '#lib/site-footer.svelte';
	import SiteHeader from '#lib/site-header.svelte';
	import { theme } from '#lib/theme.svelte.ts';
	import { onMount, type Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	onMount(() => theme.start());

	let lastPath = '';

	afterNavigate(() => {
		const path = page.url.pathname;
		// The price calculator keeps its picks in the address. That is not a page view.
		if (page.data.isAppLauncher || path === lastPath) return;
		lastPath = path;
		startAnalytics();
		trackPageView(path);
	});
</script>

{#if page.data.isAppLauncher}
	{@render children()}
{:else}
	<SeoHead />
	<SiteHeader />
	<main class="site-main" id="main" tabindex="-1">
		{@render children()}
	</main>
	<SiteFooter />
{/if}
