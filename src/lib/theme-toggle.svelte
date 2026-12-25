<script lang="ts">
	import { theme } from '#lib/theme.svelte.ts';

	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();
</script>

<!-- Both icons are always here; the page's theme picks one in CSS, so the
     server's HTML is right for every visitor. -->
<button
	type="button"
	class="theme-toggle {className}"
	onclick={() => theme.toggle()}
	aria-label="Switch between light and dark"
	title="Switch between light and dark"
>
	<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
		<path
			fill="currentColor"
			d="M12 4.5a1 1 0 0 1 1 1V7a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1Zm0 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.5-2.5a1 1 0 1 1 0-2H18a1 1 0 1 1 0 2h1.5ZM6 12a1 1 0 0 1-1 1H3.5a1 1 0 1 1 0-2H5a1 1 0 0 1 1 1Zm10.95 5.45a1 1 0 0 1 0 1.41l-1.06 1.06a1 1 0 1 1-1.41-1.41l1.06-1.06a1 1 0 0 1 1.41 0ZM9.52 5.08A1 1 0 0 1 8.1 6.5L7.05 5.44A1 1 0 0 1 8.46 4L9.52 5.08Zm7.43-1.06a1 1 0 0 1 0 1.41L15.89 6.5A1 1 0 1 1 14.48 5.1l1.06-1.07a1 1 0 0 1 1.41 0ZM8.1 15.89a1 1 0 0 1 1.42 1.41L8.46 18.36A1 1 0 1 1 7.05 16.95l1.06-1.06ZM12 17a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V18a1 1 0 0 1 1-1Z"
		/>
	</svg>
	<svg class="moon" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
		<path
			fill="currentColor"
			d="M12.5 3.5a1 1 0 0 0-1.7-.7A8.5 8.5 0 1 0 20.2 13.2a1 1 0 0 0-.7-1.7 6.5 6.5 0 0 1-7-7.999Z"
		/>
	</svg>
</button>

<style>
	.theme-toggle {
		display: inline-grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border-radius: 999px;
		border: 1px solid var(--fv-border-strong);
		background: transparent;
		color: var(--fv-text-muted);
		cursor: pointer;
		transition:
			color 0.15s ease,
			border-color 0.15s ease;
	}

	.theme-toggle:hover {
		color: var(--fv-text);
		border-color: var(--fv-accent-hover);
	}

	.moon,
	:global(html[data-theme='light']) .sun {
		display: none;
	}

	:global(html[data-theme='light']) .moon {
		display: block;
	}
</style>
