<script lang="ts">
	import { moduleByKey, modulePath } from '#lib/catalog.ts';
	import type { ModuleReason } from '#lib/content.ts';
	import {
		annualPrice,
		BASE_EMPLOYEES,
		dollars,
		perMonthBilledAnnually
	} from '#lib/pricing.ts';

	interface Props {
		modules: ModuleReason[];
		heading?: string;
	}

	let { modules, heading = 'What you would use, and what it costs' }: Props = $props();

	const rows = $derived(modules.map((entry) => ({ ...entry, mod: moduleByKey(entry.key) })));
	const total = $derived(annualPrice(modules.map((entry) => entry.key)));
	const unpriced = $derived(rows.filter((row) => !row.mod.price));
</script>

<section class="prices">
	<h2>{heading}</h2>
	<ul>
		{#each rows as { mod, why } (mod.key)}
			<li>
				<div>
					<a class="name" href={modulePath(mod)}>{mod.name}</a>
					<p>{why}</p>
				</div>
				<span class="price">
					{#if !mod.price}{mod.priceNote}{:else if mod.price.perYear === 0}Free{:else}{dollars(
							mod.price.perYear
						)}{/if}
				</span>
			</li>
		{/each}
		{#if total > 0}
			<li class="total">
				<div>
					<strong>Per year, for up to {BASE_EMPLOYEES} employees</strong>
					<p>
						About {dollars(perMonthBilledAnnually(total))} a month when you pay once a year. Paying by
						the month costs 12.5% more. The price is for the company, not per user.{unpriced.length
							? ` ${unpriced.map((row) => row.mod.name).join(' and ')} not included.`
							: ''}
					</p>
				</div>
				<span class="price">{dollars(total)}</span>
			</li>
		{/if}
	</ul>
	<p class="more">
		More than {BASE_EMPLOYEES} people?
		<a href={`/pricing?modules=${modules.map((entry) => entry.key).join(',')}`}
			>Work out the price for your team</a
		>.
	</p>
</section>

<style>
	.prices {
		max-width: 780px;
	}

	h2 {
		margin: 0 0 var(--fv-space-4);
	}

	ul {
		margin: 0;
		padding: 0;
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-lg);
		background: var(--fv-bg-card);
		list-style: none;
	}

	li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--fv-space-4);
		padding: var(--fv-space-4);
	}

	li + li {
		border-top: 1px solid var(--fv-border);
	}

	li p {
		margin: 0.2rem 0 0;
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.name {
		color: var(--fv-text);
		font-family: var(--fv-font-display);
		font-weight: 550;
	}

	.price {
		font-family: var(--fv-font-display);
		font-weight: 550;
		white-space: nowrap;
	}

	.total .price {
		font-size: 1.25rem;
	}

	.more {
		margin: var(--fv-space-3) 0 0;
		color: var(--fv-text-muted);
	}
</style>
