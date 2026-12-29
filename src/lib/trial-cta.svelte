<script lang="ts">
	import { track } from '#lib/analytics.ts';
	import type { ModuleKey } from '#lib/catalog.ts';

	interface Props {
		/** Where on the site this is, for the click counts. */
		location: string;
		/** Modules to tick for the visitor in the trial form. */
		modules?: ModuleKey[];
		showPricing?: boolean;
		/** For the second button on a page, where the full line has been read already. */
		short?: boolean;
	}

	let { location, modules = [], showPricing = true, short = false }: Props = $props();

	const list = $derived(modules.join(','));
	// One module is an interest, so the trial adds it to its usual set. Several
	// are a whole set, so the trial opens with exactly those.
	const trialQuery = $derived(list && `?${modules.length === 1 ? 'with' : 'modules'}=${list}`);
	const pricingQuery = $derived(list && `?modules=${list}`);
	const clicked = (cta: string) => () => track('cta_click', { cta, location });
</script>

<div class="cta">
	<a class="fv-btn fv-btn--primary fv-btn--lg" href={`/trial${trialQuery}`} onclick={clicked('trial')}>
		Start free trial
	</a>
	{#if showPricing}
		<a
			class="fv-btn fv-btn--ghost fv-btn--lg"
			href={`/pricing${pricingQuery}`}
			onclick={clicked('pricing')}>See pricing</a
		>
	{/if}
	<p>14 days, no credit card.{short ? '' : ' It never turns into a paid plan by itself.'}</p>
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

	/* Both buttons fit on one line of a phone. */
	@media (max-width: 420px) {
		a {
			padding-inline: 1rem;
		}
	}
</style>
