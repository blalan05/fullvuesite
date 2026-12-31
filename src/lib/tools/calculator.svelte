<script lang="ts" module>
	export interface CalcField {
		key: string;
		label: string;
		/** In front of the box: "$". */
		before?: string;
		/** Behind the box: "%", "a year". */
		after?: string;
		hint?: string;
	}

	export interface CalcGroup {
		title: string;
		fields: CalcField[];
	}
</script>

<script lang="ts" generics="Values extends object">
	import type { Snippet } from 'svelte';
	import { track } from '#lib/analytics.ts';
	import type { Amount } from './shop-math.ts';

	interface Props {
		/** Short name for the click counts. */
		tool: string;
		groups: CalcGroup[];
		values: Values;
		example: Values;
		/** The answer. On phones it stays in sight while people type. */
		answer: Snippet;
		/** How the answer is made up. */
		detail: Snippet;
	}

	let { tool, groups, values = $bindable(), example, answer, detail }: Props = $props();

	// Every value is an amount. The names differ for each calculator.
	const amounts = $derived(values as Record<string, Amount>);
	const changed = $derived(JSON.stringify(values) !== JSON.stringify(example));

	const idOf = (field: CalcField) => `calc-${field.key}`;

	let used = false;
	function firstUse() {
		if (used) return;
		used = true;
		track('tool_use', { tool });
	}
</script>

<div class="calculator">
	<form onsubmit={(event) => event.preventDefault()} oninput={firstUse} aria-label="Your figures">
		<p class="example">
			These are made-up figures. Type yours over them. What you type stays in your browser.
		</p>
		{#each groups as group (group.title)}
			<fieldset>
				<legend>{group.title}</legend>
				<div class="fields">
					{#each group.fields as field (field.key)}
						<div class="field">
							<label for={idOf(field)}>{field.label}</label>
							<div class="box">
								{#if field.before}<span aria-hidden="true">{field.before}</span>{/if}
								<input
									id={idOf(field)}
									class="fv-field"
									type="number"
									inputmode="decimal"
									min="0"
									step="any"
									bind:value={amounts[field.key]}
									aria-describedby={field.hint || field.after ? `${idOf(field)}-hint` : undefined}
								/>
								{#if field.after}<span aria-hidden="true">{field.after}</span>{/if}
							</div>
							{#if field.hint || field.after}
								<p id={`${idOf(field)}-hint`} class={['hint', !field.hint && 'fv-sr-only']}>
									{#if field.after}<span class="fv-sr-only">In: {field.after}.</span>{/if}
									{field.hint}
								</p>
							{/if}
						</div>
					{/each}
				</div>
			</fieldset>
		{/each}
		{#if changed}
			<button type="button" class="fv-btn fv-btn--ghost" onclick={() => (values = { ...example })}>
				Back to the example
			</button>
		{/if}
	</form>

	<aside aria-labelledby="calc-answer">
		<div class="answer fv-card">
			<h2 id="calc-answer">Your answer</h2>
			<div role="status">{@render answer()}</div>
		</div>
		<div class="detail">{@render detail()}</div>
	</aside>
</div>

<style>
	form {
		display: grid;
		gap: var(--fv-space-5);
		min-width: 0;
	}

	.example {
		margin: 0;
		color: var(--fv-text-muted);
	}

	fieldset {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	legend {
		margin: 0 0 var(--fv-space-3);
		padding: 0;
		font-family: var(--fv-font-display);
		font-size: 1.12rem;
		font-weight: 550;
	}

	.fields {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
		gap: var(--fv-space-4) var(--fv-space-5);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	label {
		font-weight: 550;
		line-height: 1.35;
	}

	.box {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--fv-text-muted);
	}

	.box input {
		width: 8.5rem;
	}

	.hint {
		margin: 0;
		color: var(--fv-text-muted);
		font-size: 0.88rem;
	}

	button {
		justify-self: start;
	}

	aside {
		display: contents;
	}

	.answer {
		position: sticky;
		z-index: 5;
		bottom: var(--fv-space-3);
		margin-top: var(--fv-space-5);
		padding: var(--fv-space-3) var(--fv-space-4);
		/* The form scrolls under this bar, so nothing may show through. */
		background: var(--fv-bg-card);
	}

	h2 {
		margin: 0 0 var(--fv-space-1);
		font-size: 1rem;
	}

	.detail {
		margin-top: var(--fv-space-5);
	}

	@media (max-width: 979px) {
		h2 {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}

	@media (min-width: 980px) {
		.calculator {
			display: grid;
			grid-template-columns: minmax(0, 1fr) 340px;
			gap: var(--fv-space-6);
			align-items: start;
		}

		aside {
			position: sticky;
			top: calc(var(--fv-header-height) + var(--fv-space-4));
			display: block;
		}

		.answer {
			position: static;
			margin: 0;
			padding: var(--fv-space-5);
		}
	}
</style>
