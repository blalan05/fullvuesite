<script lang="ts">
	import type { Component } from 'svelte';
	import ContentPage from '#lib/content-page.svelte';
	import JobPrice from '#lib/tools/job-price.svelte';
	import MachineRate from '#lib/tools/machine-rate.svelte';

	let { data } = $props();

	const CALCULATORS: Record<string, Component> = {
		'machine-shop-rate-calculator': MachineRate,
		'job-price-calculator': JobPrice
	};
	const Calculator = $derived(CALCULATORS[data.content.slug]);
</script>

<ContentPage content={data.content} location="tool">
	{#snippet tool()}<Calculator />{/snippet}
</ContentPage>
