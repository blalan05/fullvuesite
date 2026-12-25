<script lang="ts">
	import ContentPage from '#lib/content-page.svelte';

	let { data } = $props();
</script>

<ContentPage content={data.content} moduleKey={data.content.key} location="module" />
