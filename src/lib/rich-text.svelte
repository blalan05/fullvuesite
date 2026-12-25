<script lang="ts">
	import { parseRich } from '#lib/content.ts';

	let { text }: { text: string } = $props();
</script>

{#each parseRich(text) as piece}{#if piece.href}<a href={piece.href}>{piece.text}</a
		>{:else if piece.bold}<strong>{piece.text}</strong>{:else}{piece.text}{/if}{/each}
