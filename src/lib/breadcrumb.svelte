<script lang="ts">
	import { page } from '$app/state';
	import { breadcrumbs } from '#lib/site.ts';

	const trail = $derived(breadcrumbs(page.url.pathname, page.data.crumb));
</script>

{#if trail.length > 1}
	<nav aria-label="Breadcrumb">
		<ol>
			{#each trail as crumb, i (crumb.path)}
				<li>
					{#if i === trail.length - 1}
						<span aria-current="page">{crumb.label}</span>
					{:else}
						<a class="crumb" href={crumb.path}>{crumb.label}</a>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
{/if}

<style>
	ol {
		display: flex;
		flex-wrap: wrap;
		margin: 0 0 var(--fv-space-4);
		padding: 0;
		list-style: none;
		color: var(--fv-text-muted);
		font-size: 0.88rem;
	}

	li + li::before {
		content: '/';
		padding: 0 0.5rem;
		opacity: 0.6;
	}

	li > :is(a, span) {
		display: inline-block;
		padding: 0.25rem 0;
	}

	.crumb {
		color: var(--fv-accent-hover);
		text-decoration: none;
	}

	.crumb:hover {
		text-decoration: underline;
	}
</style>
