<script lang="ts">
	import type { Snippet } from 'svelte';
	import Breadcrumb from '#lib/breadcrumb.svelte';
	import type { Heading } from '#lib/server/headings.ts';

	interface Props {
		title: string;
		document: { version: string; effective: string };
		headings: Heading[];
		children: Snippet;
	}

	let { title, document, headings, children }: Props = $props();
</script>

<article class="page legal">
	<Breadcrumb />
	<h1>{title}</h1>
	<p class="version">Version {document.version}, effective {document.effective}</p>

	<nav aria-labelledby="contents">
		<p id="contents">On this page</p>
		<ul>
			{#each headings as heading (heading.id)}
				<li><a href="#{heading.id}">{heading.title}</a></li>
			{/each}
		</ul>
	</nav>

	{@render children()}
</article>

<style>
	.legal {
		max-width: 760px;
	}

	h1 {
		margin: 0 0 var(--fv-space-2);
	}

	.version {
		margin: 0 0 var(--fv-space-5);
		color: var(--fv-text-muted);
	}

	nav {
		margin-bottom: var(--fv-space-6);
		padding: var(--fv-space-4) var(--fv-space-5);
		border: 1px solid var(--fv-border);
		border-radius: var(--fv-radius-md);
	}

	nav p {
		margin: 0 0 var(--fv-space-2);
		font-weight: 600;
	}

	nav ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	nav a {
		display: inline-block;
		padding: 0.2rem 0;
	}

	.legal :global(:is(p, li)) {
		line-height: 1.65;
	}

	.legal :global(h2) {
		margin: 2.2rem 0 0.8rem;
		font-size: 1.35rem;
		scroll-margin-top: 90px;
	}

	@media (min-width: 640px) {
		nav ul {
			columns: 2;
		}

		nav li {
			break-inside: avoid;
		}
	}
</style>
