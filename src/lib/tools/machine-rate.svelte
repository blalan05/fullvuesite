<script lang="ts">
	import { dollarsAndCents } from '#lib/pricing.ts';
	import Breakdown from './breakdown.svelte';
	import Calculator, { type CalcGroup } from './calculator.svelte';
	import { EXAMPLE_SHOP } from './examples.ts';
	import { machineRate } from './shop-math.ts';

	const GROUPS: CalcGroup[] = [
		{
			title: 'The machine',
			fields: [
				{ key: 'price', label: 'What it cost', before: '$', hint: 'With delivery and installation.' },
				{ key: 'resale', label: 'What it will sell for later', before: '$' },
				{ key: 'years', label: 'Years you will keep it', after: 'years' },
				{ key: 'repairs', label: 'Repairs and service', before: '$', after: 'a year' },
				{ key: 'tooling', label: 'Tooling and coolant', before: '$', after: 'a year' },
				{ key: 'power', label: 'Power', before: '$', after: 'a year' },
				{
					key: 'space',
					label: 'Rent for its floor space',
					before: '$',
					after: 'a year',
					hint: 'Its square feet, with room to work, times your rent for a square foot.'
				}
			]
		},
		{
			title: 'The hours it runs',
			fields: [
				{
					key: 'hoursPerWeek',
					label: 'Hours on paid work',
					after: 'a week',
					hint: 'Setups count if you bill them. Waiting does not.'
				},
				{ key: 'weeks', label: 'Weeks it runs', after: 'a year' }
			]
		},
		{
			title: 'The person running it',
			fields: [
				{ key: 'wage', label: 'Pay', before: '$', after: 'an hour' },
				{
					key: 'onTop',
					label: 'Payroll taxes, insurance, and benefits',
					after: '%',
					hint: 'On top of pay.'
				},
				{ key: 'machinesEach', label: 'Machines one person runs at once', after: 'machines' }
			]
		},
		{
			title: 'The rest of the shop, and your profit',
			fields: [
				{
					key: 'overhead',
					label: 'Costs that belong to no machine',
					before: '$',
					after: 'a year',
					hint: 'Office pay, insurance, software, the truck.'
				},
				{
					key: 'shopHours',
					label: 'Paid hours of all your machines together',
					after: 'a year',
					hint: 'The costs above are spread over these.'
				},
				{ key: 'margin', label: 'Profit you want to keep', after: '% of the price' }
			]
		}
	];

	let shop = $state({ ...EXAMPLE_SHOP });
	const result = $derived(machineRate(shop));

	const MORE_HOURS = [10, 20, 30, 40, 60];
	const table = $derived(
		MORE_HOURS.map((hoursPerWeek) => ({
			hoursPerWeek,
			result: machineRate({ ...shop, hoursPerWeek })
		}))
	);
</script>

<Calculator tool="machine-rate" groups={GROUPS} bind:values={shop} example={EXAMPLE_SHOP}>
	{#snippet answer()}
		{#if !result}
			<p class="say">Enter the hours the machine runs.</p>
		{:else if result.rate === null}
			<p class="say">No price leaves 100% profit. Enter a smaller share.</p>
		{:else}
			<p class="figure"><strong>{dollarsAndCents(result.rate)}</strong> an hour</p>
			<p class="say">It costs you {dollarsAndCents(result.cost)} an hour to run.</p>
		{/if}
	{/snippet}
	{#snippet detail()}
		{#if result}
			<Breakdown
				caption="Where the hour goes"
				rows={[
					['The machine', result.machine],
					['The person', result.person],
					['The rest of the shop', result.shop]
				]}
				total={['Your cost for an hour', result.cost]}
			/>
			{#if result.rate !== null}
				<table>
					<caption>The same machine, with more or fewer hours</caption>
					<thead>
						<tr><th scope="col">Hours a week</th><th scope="col">Your cost</th><th scope="col">Rate</th></tr>
					</thead>
					<tbody>
						{#each table as row (row.hoursPerWeek)}
							<tr>
								<th scope="row">{row.hoursPerWeek}</th>
								<td>{row.result ? dollarsAndCents(row.result.cost) : ''}</td>
								<td>{row.result?.rate ? dollarsAndCents(row.result.rate) : ''}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}
		{/if}
	{/snippet}
</Calculator>

<style>
	.figure {
		margin: 0;
		font-size: 1.05rem;
	}

	.figure strong {
		font-family: var(--fv-font-display);
		font-size: 1.9rem;
		font-weight: 600;
	}

	.say {
		margin: 0;
		color: var(--fv-text-muted);
	}

	table {
		width: 100%;
		margin-top: var(--fv-space-5);
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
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
		text-align: right;
	}

	th:first-child {
		text-align: left;
	}

	thead th {
		border-top: 0;
		color: var(--fv-text-muted);
		font-size: 0.88rem;
	}
</style>
