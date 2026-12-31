<script lang="ts">
	import { dollarsAndCents } from '#lib/pricing.ts';

	interface Props {
		caption: string;
		rows: [label: string, amount: number][];
		total: [label: string, amount: number];
	}

	let { caption, rows, total }: Props = $props();
</script>

<table>
	<caption>{caption}</caption>
	<tbody>
		{#each rows as [label, amount] (label)}
			<tr><th scope="row">{label}</th><td>{dollarsAndCents(amount)}</td></tr>
		{/each}
	</tbody>
	<tfoot>
		<tr><th scope="row">{total[0]}</th><td>{dollarsAndCents(total[1])}</td></tr>
	</tfoot>
</table>

<style>
	table {
		width: 100%;
		border-collapse: collapse;
	}

	caption {
		margin-bottom: var(--fv-space-2);
		font-family: var(--fv-font-display);
		font-weight: 550;
		text-align: left;
	}

	th,
	td {
		padding: 0.45rem 0;
		border-top: 1px solid var(--fv-border);
		font-weight: 400;
		text-align: left;
	}

	td {
		padding-left: var(--fv-space-3);
		font-variant-numeric: tabular-nums;
		text-align: right;
		white-space: nowrap;
	}

	tfoot th,
	tfoot td {
		border-top: 1px solid var(--fv-border-strong);
		font-weight: 600;
	}
</style>
