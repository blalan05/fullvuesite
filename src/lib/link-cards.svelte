<script lang="ts">
	interface Item {
		href: string;
		label: string;
		/** Plain, one sentence. */
		why: string;
		/** Shown at the right of the name, such as a price. */
		note?: string;
	}

	interface Props {
		items: Item[];
	}

	let { items }: Props = $props();
</script>

<ul>
	{#each items as item (item.href)}
		<li>
			<a href={item.href}>
				<span class="top">
					<strong>{item.label}</strong>
					{#if item.note}<span class="note">{item.note}</span>{/if}
				</span>
				<span class="why">{item.why}</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
		gap: var(--fv-space-3);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		height: 100%;
		padding: var(--fv-space-4);
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
		background: var(--fv-bg-card);
		color: var(--fv-text);
		text-decoration: none;
		transition: border-color 0.15s ease;
	}

	a:hover {
		border-color: var(--fv-accent-hover);
	}

	.top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--fv-space-3);
	}

	strong {
		font-family: var(--fv-font-display);
		font-weight: 550;
	}

	.note {
		color: var(--fv-text-muted);
		font-size: 0.88rem;
		white-space: nowrap;
	}

	.why {
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}
</style>
