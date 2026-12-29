<script lang="ts">
	import { track } from '#lib/analytics.ts';
	import ThemeShot from '#lib/theme-shot.svelte';

	interface Props {
		/** YouTube video id. */
		id: string;
		title: string;
		/** Our own screenshot, shown until the visitor presses play. */
		poster: string;
	}

	let { id, title, poster }: Props = $props();

	let playing = $state(false);

	function play() {
		playing = true;
		track('video_play', { video: title });
	}
</script>

<!-- Nothing is requested from YouTube until the visitor asks for the video. -->
<div class="video">
	{#if playing}
		<!-- svelte-ignore a11y_autofocus -->
		<iframe
			src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			allowfullscreen
			autofocus
		></iframe>
	{:else}
		<button type="button" onclick={play}>
			<ThemeShot slug={poster} alt="" sizes="(min-width: 720px) 50vw, 92vw" />
			<span class="play" aria-hidden="true">
				<svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
			</span>
			<span class="label"><span class="fv-sr-only">Play video: </span>{title}</span>
		</button>
	{/if}
</div>

<style>
	.video {
		position: relative;
		overflow: hidden;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
		background: #11151b;
	}

	iframe {
		width: 100%;
		height: 100%;
		border: 0;
	}

	button {
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
	}

	button :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top left;
	}

	.play {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		background: rgb(12 16 22 / 0.42);
		color: #fff;
		transition: background 0.15s ease;
	}

	.play svg {
		box-sizing: content-box;
		padding: 18px;
		border-radius: 50%;
		background: var(--fv-accent);
		box-shadow: 0 8px 28px rgb(0 0 0 / 0.45);
	}

	button:hover .play {
		background: rgb(12 16 22 / 0.25);
	}

	button:focus-visible {
		outline-offset: -4px;
	}

	.label {
		position: absolute;
		inset: auto 0 0;
		padding: 2rem 1rem 0.8rem;
		background: linear-gradient(transparent, rgb(8 11 16 / 0.92));
		color: #fff;
		font-weight: 600;
		text-align: left;
	}
</style>
