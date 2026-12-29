<script lang="ts">
	import type { Snippet } from 'svelte';
	import Breadcrumb from '#lib/breadcrumb.svelte';
	import FaqList from '#lib/faq-list.svelte';
	import LinkCards from '#lib/link-cards.svelte';
	import RichText from '#lib/rich-text.svelte';
	import type { Faq } from '#lib/structured-data.ts';
	import TrialCta from '#lib/trial-cta.svelte';

	interface Group {
		title: string;
		blurb?: string;
		items: { href: string; label: string; why: string; note?: string }[];
	}

	interface Props {
		h1: string;
		/** Rich. */
		lead: string;
		groups: Group[];
		faq: Faq[];
		/** Where the trial button was clicked, for the counts. */
		location: string;
		/** Sections between the lists and the questions. */
		children?: Snippet;
	}

	let { h1, lead, groups, faq, location, children }: Props = $props();
</script>

<article class="hub">
	<header>
		<Breadcrumb />
		<h1>{h1}</h1>
		<p class="lead"><RichText text={lead} /></p>
		<TrialCta {location} />
	</header>

	<div class="groups">
		{#each groups as group (group.title)}
			<section>
				<h2>{group.title}</h2>
				{#if group.blurb}<p class="blurb">{group.blurb}</p>{/if}
				<LinkCards items={group.items} />
			</section>
		{/each}
	</div>

	{@render children?.()}

	<FaqList faqs={faq} />
</article>

<style>
	.hub {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 5vw, 4rem);
	}

	header {
		max-width: 760px;
		padding-top: var(--fv-space-2);
	}

	h1 {
		margin: 0 0 var(--fv-space-4);
		line-height: 1.12;
	}

	.lead {
		margin: 0 0 var(--fv-space-4);
		max-width: 62ch;
		color: var(--fv-text-muted);
		font-size: 1.12rem;
	}

	.groups {
		display: grid;
		gap: var(--fv-space-6);
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: 1.3rem;
		line-height: 1.2;
	}

	.blurb {
		margin: -0.35rem 0 var(--fv-space-3);
		color: var(--fv-text-muted);
	}
</style>
