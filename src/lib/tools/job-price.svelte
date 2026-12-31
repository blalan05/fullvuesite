<script lang="ts">
	import { dollarsAndCents } from '#lib/pricing.ts';
	import Breakdown from './breakdown.svelte';
	import Calculator, { type CalcGroup } from './calculator.svelte';
	import { EXAMPLE_JOB } from './examples.ts';
	import { jobPrice } from './shop-math.ts';

	const GROUPS: CalcGroup[] = [
		{
			title: 'The hours',
			fields: [
				{ key: 'hours', label: 'Hours on this job', after: 'hours', hint: 'Everyone’s hours added up.' },
				{ key: 'wage', label: 'Average pay', before: '$', after: 'an hour' },
				{
					key: 'onTop',
					label: 'Payroll taxes, insurance, and benefits',
					after: '%',
					hint: 'On top of pay.'
				},
				{
					key: 'onJobs',
					label: 'Paid time that is spent on jobs',
					after: '%',
					hint: 'The rest is driving, meetings, time off, and waiting.'
				}
			]
		},
		{
			title: 'What else goes into it',
			fields: [
				{ key: 'materials', label: 'Materials', before: '$', hint: 'What you pay, with freight and waste.' },
				{ key: 'other', label: 'Permits, rentals, and subcontractors', before: '$' }
			]
		},
		{
			title: 'Keeping the doors open, and your profit',
			fields: [
				{
					key: 'overhead',
					label: 'Rent, office, trucks, insurance',
					before: '$',
					after: 'a year',
					hint: 'Everything you pay even in a week with no jobs.'
				},
				{
					key: 'jobHours',
					label: 'Hours your crew spends on jobs',
					after: 'a year',
					hint: 'The costs above are spread over these.'
				},
				{ key: 'margin', label: 'Profit you want to keep', after: '% of the price' }
			]
		}
	];

	let job = $state({ ...EXAMPLE_JOB });
	const result = $derived(jobPrice(job));
	const percent = (value: number) => `${Math.round(value * 10) / 10}%`;
</script>

<Calculator tool="job-price" groups={GROUPS} bind:values={job} example={EXAMPLE_JOB}>
	{#snippet answer()}
		{#if result.price === null}
			<p class="say">No price leaves 100% profit. Enter a smaller share.</p>
		{:else}
			<p class="figure">Quote <strong>{dollarsAndCents(result.price)}</strong></p>
			<p class="say">
				It costs you {dollarsAndCents(result.cost)} and leaves {dollarsAndCents(
					result.price - result.cost
				)}.
			</p>
		{/if}
	{/snippet}
	{#snippet detail()}
		<Breakdown
			caption="What the job costs you"
			rows={[
				[`Labor, at ${dollarsAndCents(result.laborHour)} an hour`, result.labor],
				['Materials', result.materials],
				['Permits, rentals, and subs', result.other],
				['Its share of the doors staying open', result.overhead]
			]}
			total={['Your cost', result.cost]}
		/>
		{#if result.price !== null && job.margin}
			<p class="trap">
				<strong>Adding {percent(job.margin)} to the cost is not the same.</strong> That gives {dollarsAndCents(
					result.byMarkup
				)}, and you keep {percent(result.byMarkupMargin)}, not {percent(job.margin)}. On this job the
				difference is {dollarsAndCents(result.price - result.byMarkup)}.
			</p>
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

	.trap {
		margin: var(--fv-space-5) 0 0;
		padding: var(--fv-space-3) var(--fv-space-4);
		border-left: 3px solid var(--fv-accent-hover);
		background: var(--fv-accent-muted);
	}
</style>
