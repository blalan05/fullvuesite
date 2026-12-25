<script lang="ts">
	import { track } from '#lib/analytics.ts';
	import type { ModuleKey } from '#lib/catalog.ts';

	interface Props {
		/** Where on the site this is, for the click counts. */
		location: string;
		/** Modules to tick for the visitor in the trial form. */
		modules?: ModuleKey[];
		showPricing?: boolean;
	}

	let { location, modules = [], showPricing = true }: Props = $props();

	const query = $derived(modules.length ? `?modules=${modules.join(',')}` : '');
	const clicked = (cta: string) => () => track('cta_click', { cta, location });
</script>

<div class="cta">
	<a class="fv-btn fv-btn--primary fv-btn--lg" href={`/trial${query}`} onclick={clicked('trial')}>
		Start free trial
	</a>
	{#if showPricing}
		<a
			class="fv-btn fv-btn--ghost fv-btn--lg"
			href={`/pricing${query}`}
			onclick={clicked('pricing')}>See pricing</a
		>
	{/if}
	<p>14 days, no credit card. It never turns into a paid plan by itself.</p>
</div>

<style>
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--fv-space-3);
	}

	p {
		flex-basis: 100%;
		margin: 0;
		color: var(--fv-text-muted);
		font-size: 0.9rem;
	}
</style>
