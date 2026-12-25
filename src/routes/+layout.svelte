<script lang="ts">
	import '../app.scss';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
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

	// Links within a page scroll smoothly. A new page starts at its top at once,
	// not from where the last one was left.
	beforeNavigate(({ from, to }) => {
		if (!to || from?.url.pathname === to.url.pathname) return;
		document.documentElement.style.scrollBehavior = 'auto';
	});
	afterNavigate(() => {
		requestAnimationFrame(() => document.documentElement.style.removeProperty('scroll-behavior'));
	});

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
