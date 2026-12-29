<script lang="ts">
	import { page } from '$app/state';
	import { breadcrumbs, DEFAULT_DESCRIPTION, SITE_URL } from '#lib/site.ts';
	import { breadcrumbList, faqPage, siteGraph, toJsonLd } from '#lib/structured-data.ts';

	const title = $derived(page.data.metaTitle ?? 'FullVue');
	const description = $derived(page.data.metaDescription ?? DEFAULT_DESCRIPTION);
	const url = $derived(`${SITE_URL}${page.url.pathname}`);

	const jsonLd = $derived.by(() => {
		const graph = siteGraph();
		const trail = breadcrumbs(page.url.pathname, page.data.crumb);
		if (trail.length > 1) graph.push(breadcrumbList(trail));
		if (page.data.faq?.length) graph.push(faqPage(page.data.faq));
		return toJsonLd(graph);
	});
</script>

<svelte:head>
	{#if page.error}
		<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | FullVue</title>
		<meta name="robots" content="noindex" />
	{:else}
		<title>{title}</title>
		<meta name="description" content={description} />
		<link rel="canonical" href={url} />
		<meta property="og:site_name" content="FullVue" />
		<meta property="og:type" content="website" />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
		<meta property="og:url" content={url} />
		<meta property="og:image" content={`${SITE_URL}/og-image.png`} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta
			property="og:image:alt"
			content="FullVue: jobs, field work, inventory, invoicing, and the books in one place"
		/>
		<meta name="twitter:card" content="summary_large_image" />
		{@html `<script type="application/ld+json">${jsonLd}</${'script'}>`}
	{/if}
</svelte:head>
