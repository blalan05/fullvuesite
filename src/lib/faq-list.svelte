<script lang="ts">
	import RichText from '#lib/rich-text.svelte';
	import type { Faq } from '#lib/structured-data.ts';

	interface Props {
		faqs: Faq[];
		heading?: string;
	}

	let { faqs, heading = 'Questions people ask' }: Props = $props();
</script>

<section class="faq">
	<h2>{heading}</h2>
	{#each faqs as faq (faq.q)}
		<details>
			<summary><h3>{faq.q}</h3></summary>
			<p><RichText text={faq.a} /></p>
		</details>
	{/each}
</section>

<style>
	.faq {
		max-width: 780px;
	}

	h2 {
		margin: 0 0 var(--fv-space-4);
	}

	details {
		border-top: 1px solid var(--fv-border-strong);
	}

	details:last-child {
		border-bottom: 1px solid var(--fv-border-strong);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--fv-space-4);
		padding: var(--fv-space-4) 0;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '';
		flex: none;
		width: 0.6rem;
		height: 0.6rem;
		margin-right: 0.3rem;
		border: solid var(--fv-text-muted);
		border-width: 0 2px 2px 0;
		transform: rotate(45deg);
		transition: transform 0.15s ease;
	}

	details[open] summary::after {
		transform: rotate(-135deg);
	}

	h3 {
		margin: 0;
		font-size: 1.05rem;
		line-height: 1.35;
	}

	p {
		margin: 0 0 var(--fv-space-4);
		max-width: 68ch;
		color: var(--fv-text-muted);
	}
</style>
