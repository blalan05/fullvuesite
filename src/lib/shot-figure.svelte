<script lang="ts">
	import type { ShotRef } from '#lib/content.ts';
	import ThemeShot from '#lib/theme-shot.svelte';

	interface Props {
		shot: ShotRef;
		priority?: boolean;
		sizes?: string;
	}

	let { shot, priority = false, sizes }: Props = $props();
</script>

<figure class={['shot', shot.device === 'phone' && 'is-phone']}>
	<div class="frame">
		<ThemeShot slug={shot.slug} alt={shot.alt} device={shot.device} {priority} {sizes} />
	</div>
	{#if shot.caption}<figcaption>{shot.caption}</figcaption>{/if}
</figure>

<style>
	.shot {
		margin: 0;
	}

	.is-phone {
		width: min(260px, 100%);
		margin-inline: auto;
	}

	.frame {
		overflow: hidden;
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
		background: var(--fv-bg-elevated);
		box-shadow: var(--fv-card-shadow);
	}

	.is-phone .frame {
		border-radius: 26px;
	}

	.frame :global(img) {
		width: 100%;
		height: auto;
	}

	figcaption {
		margin-top: var(--fv-space-2);
		color: var(--fv-text-muted);
		font-size: 0.85rem;
		text-align: center;
	}
</style>
