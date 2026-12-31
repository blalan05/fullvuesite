<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { track } from '#lib/analytics.ts';
	import Breadcrumb from '#lib/breadcrumb.svelte';
	import {
		MODULE_GROUPS,
		MODULES,
		moduleByKey,
		modulePath,
		type CatalogModule,
		type ModuleKey
	} from '#lib/catalog.ts';
	import FaqList from '#lib/faq-list.svelte';
	import { carried } from '#lib/carried.svelte.ts';
	import { modulesInQuery, neededBy, settlePicks } from '#lib/picks.ts';
	import {
		annualPrice,
		BASE_EMPLOYEES,
		dollars,
		dollarsAndCents,
		employeeBand,
		FIELD_SERVICE_BUNDLE,
		FULL_SUITE_BUNDLE,
		MAX_EMPLOYEES,
		perMonthBilledAnnually,
		perMonthBilledMonthly,
		type Bundle
	} from '#lib/pricing.ts';

	let { data } = $props();

	const BUNDLES: Bundle[] = [
		{ name: 'Core only', keys: ['core'] },
		FIELD_SERVICE_BUNDLE,
		FULL_SUITE_BUNDLE
	];

	const groups = MODULE_GROUPS.map((group) => ({
		title: group.title,
		modules: group.modules.filter((mod) => mod.price)
	})).filter((group) => group.modules.length);

	const quoted = MODULES.filter((mod) => !mod.price);

	let picked: ModuleKey[] = $state(['core']);
	let employees: number | null = $state(BASE_EMPLOYEES);
	let billing: 'annual' | 'monthly' = $state('annual');

	/** Asked for in the address but not on the price list. They go along to the trial. */
	let unpriced: ModuleKey[] = $state([]);
	let ready = $state(false);

	// The page is built ahead of time, so the address is only known in the browser.
	afterNavigate(({ shallow, type }) => {
		// Our own address changes, below.
		if (shallow && type === 'goto') return;
		const query = new URLSearchParams(location.search);
		// On a slow connection people start before the scripts arrive. Keep what
		// they did, unless the address says otherwise.
		const says = (name: string) => ready || query.has(name);
		if (says('modules')) {
			const wanted = modulesInQuery(location.search);
			picked = ['core', ...wanted.filter((key) => moduleByKey(key).price && key !== 'core')];
			unpriced = wanted.filter((key) => !moduleByKey(key).price);
		}
		if (says('team')) employees = Number(query.get('team')) || BASE_EMPLOYEES;
		if (says('pay')) billing = query.get('pay') === 'monthly' ? 'monthly' : 'annual';
		ready = true;
	});

	// A module that needs another one brings it along.
	let settled: ModuleKey[] = ['core'];
	$effect(() => {
		const next = settlePicks(settled, picked) as ModuleKey[];
		settled = next;
		if (next.length !== picked.length || next.some((key) => !picked.includes(key))) picked = next;
	});

	const team = $derived(employees && employees >= 1 ? Math.ceil(employees) : null);
	const tooBig = $derived(team !== null && team > MAX_EMPLOYEES);
	const priced = $derived(team !== null && !tooBig ? team : null);
	const band = $derived(employeeBand(priced ?? BASE_EMPLOYEES));
	const teamForReport = $derived(
		tooBig ? `over ${MAX_EMPLOYEES}` : priced === null ? 'empty' : String(band)
	);

	const year = $derived(annualPrice(picked, band));
	const month = $derived(
		billing === 'annual' ? perMonthBilledAnnually(year) : perMonthBilledMonthly(year)
	);

	const sameSet = (keys: ModuleKey[]) =>
		keys.length === picked.length && keys.every((key) => picked.includes(key));

	/** What this module adds, at the chosen team size and way of paying. */
	const priceNow = (mod: CatalogModule) => {
		if (mod.price?.perYear === 0) return 'Free';
		if (tooBig) return 'Ask us';
		const annual = annualPrice([mod.key], band);
		const price =
			billing === 'annual'
				? `${dollars(annual)}/yr`
				: `${dollarsAndCents(perMonthBilledMonthly(annual))}/mo`;
		return mod.key === 'core' ? price : `+${price}`;
	};

	const trialSet = $derived([...picked, ...unpriced].join(','));
	const isDefault = $derived(picked.length === 1 && !unpriced.length);

	// Keep the picks in the address, so Back brings them back and the link can be shared.
	$effect(() => {
		if (!ready) return;
		const query = [
			...(isDefault ? [] : [`modules=${trialSet}`]),
			...(team === null || team === BASE_EMPLOYEES ? [] : [`team=${team}`]),
			...(billing === 'annual' ? [] : ['pay=monthly'])
		].join('&');
		const others = [...new URLSearchParams(location.search)]
			.filter(([name]) => !['modules', 'team', 'pay'].includes(name))
			.map((pair) => pair.map(encodeURIComponent).join('='));
		const next = [...others, query].filter(Boolean).join('&');
		if (next === location.search.slice(1)) return;
		void goto(`/pricing${next && `?${next}`}`, { shallow: true, replace: true });
	});

	// The trial button in the header takes the same set along.
	$effect(() => {
		carried.modules = isDefault ? '' : trialSet;
		return () => (carried.modules = '');
	});

	function pickBundle(bundle: Bundle) {
		picked = [...bundle.keys];
		track('pricing_change', { change: 'bundle', value: bundle.name });
	}
</script>

<article class="page">
	<header>
		<Breadcrumb />
		<h1>Pay for the modules you use and the size of your team</h1>
		<p class="lead">
			Core is {dollars(annualPrice(['core']))} a year for a company of up to {BASE_EMPLOYEES}. Add only
			what you need. The price is for the whole company, and everyone can have a login.
		</p>
	</header>

	<div class="calculator">
		<form class="options" onsubmit={(event) => event.preventDefault()}>
			<div class="start" role="group" aria-labelledby="start-label">
				<p id="start-label" class="label">Start from</p>
				<div class="chips">
					{#each BUNDLES as bundle (bundle.name)}
						<button
							type="button"
							class="chip"
							aria-pressed={sameSet(bundle.keys)}
							onclick={() => pickBundle(bundle)}
						>
							{bundle.name}
						</button>
					{/each}
				</div>
			</div>

			<div class="row">
				<div>
					<label class="label" for="employees">How many employees?</label>
					<input
						id="employees"
						class="fv-field"
						type="number"
						inputmode="numeric"
						min="1"
						bind:value={employees}
						onchange={() => track('pricing_change', { change: 'employees', value: teamForReport })}
						aria-describedby="employees-hint"
					/>
					<p id="employees-hint" class="hint">
						{#if tooBig}
							We quote teams above {MAX_EMPLOYEES}.
						{:else if priced !== null && priced > BASE_EMPLOYEES}
							Priced as a team of {band}. It goes up in fives.
						{:else}
							{BASE_EMPLOYEES} or fewer pay the same.
						{/if}
					</p>
				</div>
				<fieldset>
					<legend class="label">How would you pay?</legend>
					<div class="chips">
						{#each [['annual', 'Once a year'], ['monthly', 'Every month']] as const as [value, label] (value)}
							<label class="chip">
								<input
									type="radio"
									name="billing"
									{value}
									bind:group={billing}
									onchange={() => track('pricing_change', { change: 'billing', value })}
								/>
								{label}
							</label>
						{/each}
					</div>
					<p class="hint">Paying every month costs 12.5% more.</p>
				</fieldset>
			</div>

			{#each groups as group (group.title)}
				<fieldset class="group">
					<legend>{group.title}</legend>
					<ul>
						{#each group.modules as mod (mod.key)}
							<li>
								<label>
									<input
										type="checkbox"
										value={mod.key}
										bind:group={picked}
										disabled={mod.key === 'core'}
										onchange={() => track('pricing_change', { change: 'module', value: mod.key })}
									/>
									<span class="what">
										<strong>{mod.name}</strong>
										<span>{mod.summary}</span>
										{#if neededBy(mod.key, picked)}
											<span class="needed">In your price because {neededBy(mod.key, picked)} needs it.</span>
										{/if}
									</span>
									<span class="cost">{priceNow(mod)}</span>
								</label>
							</li>
						{/each}
					</ul>
				</fieldset>
			{/each}
		</form>

		<aside class="total fv-card" aria-labelledby="total-heading">
			<h2 id="total-heading">Your price</h2>
			<div role="status">
				{#if tooBig}
					<p class="figure">Let’s talk</p>
					<p class="detail">
						We do not list prices above {MAX_EMPLOYEES} employees. <a href="/contact">Ask us</a> and we will
						quote yours.
					</p>
				{:else if priced === null}
					<p class="detail">Enter the number of employees to see a price.</p>
				{:else}
					<p class="figure">
						<strong>{billing === 'annual' ? dollars(month) : dollarsAndCents(month)}</strong> a month
					</p>
					<p class="detail">
						{#if billing === 'annual'}
							Paid once a year: {dollars(year)}
						{:else}
							Paid monthly: {dollars(month * 12)} over a year
						{/if}
					</p>
					<p class="detail count">
						{picked.length}
						{picked.length === 1 ? 'module' : 'modules'}, team of {band === BASE_EMPLOYEES
							? `up to ${band}`
							: band}
					</p>
					{#if unpriced.length}
						<p class="detail count">
							Not in this price: {unpriced.map((key) => moduleByKey(key).name).join(', ')}.
						</p>
					{/if}
				{/if}
			</div>
			<a
				class="fv-btn fv-btn--primary fv-btn--lg"
				href={`/trial?modules=${trialSet}`}
				onclick={() => track('cta_click', { cta: 'trial', location: 'pricing-total' })}
			>
				Try this set free
			</a>
			<p class="fine">14 days, no credit card.</p>
		</aside>
	</div>

	<section class="quoted">
		<h2>Not on the price list yet</h2>
		<p>These are part of FullVue, but we quote them when you ask. They are not in the total above.</p>
		<ul>
			{#each quoted as mod (mod.key)}
				<li>
					<div>
						<a href={modulePath(mod)}>{mod.name}</a>
						<span>{mod.summary}</span>
					</div>
					<span class="cost">
						<a href="/contact"
							>Ask us<span class="fv-sr-only"> for a price for {mod.name}</span></a
						>{#if mod.key === 'ai'}, plus credits{/if}
					</span>
				</li>
			{/each}
		</ul>
	</section>

	<section class="included">
		<h2>What every plan includes</h2>
		<ul>
			<li>Your own workspace at your own address, kept apart from other companies.</li>
			<li>A login for everyone, with control over who sees prices and costs.</li>
			<li>Updates, with nothing to install.</li>
			<li>Answers by email from the people who build it.</li>
			<li>Spreadsheet downloads of your customers, jobs, quotes, invoices, parts, and many reports.</li>
		</ul>
		<p>
			Weighing us against something else? See <a href="/compare">the comparisons</a>, or
			<a href="/erp">what an ERP costs a small business</a>.
		</p>
	</section>

	<FaqList faqs={data.faq} />
</article>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 5vw, 4rem);
	}

	header {
		max-width: 760px;
		padding-top: var(--fv-space-2);
	}

	h1 {
		margin: 0 0 var(--fv-space-4);
		line-height: 1.12;
	}

	.lead {
		margin: 0;
		max-width: 60ch;
		color: var(--fv-text-muted);
		font-size: 1.12rem;
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: 1.3rem;
		line-height: 1.2;
	}

	.calculator {
		display: grid;
		gap: var(--fv-space-5);
	}

	.options {
		display: grid;
		gap: var(--fv-space-5);
		min-width: 0;
	}

	fieldset {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	.label,
	.group legend {
		display: block;
		margin: 0 0 var(--fv-space-2);
		padding: 0;
		font-family: var(--fv-font-display);
		font-weight: 550;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
		gap: var(--fv-space-5);
	}

	.row .fv-field {
		max-width: 9rem;
	}

	.hint {
		margin: var(--fv-space-2) 0 0;
		color: var(--fv-text-muted);
		font-size: 0.88rem;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: var(--fv-space-2);
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		padding: 0.5rem 0.95rem;
		border: 1px solid var(--fv-border-strong);
		border-radius: 999px;
		background: var(--fv-bg-card);
		color: var(--fv-text);
		font: inherit;
		cursor: pointer;
	}

	.chip:hover {
		border-color: var(--fv-accent-hover);
	}

	.chip[aria-pressed='true'],
	.chip:has(input:checked) {
		border-color: var(--fv-accent-hover);
		background: var(--fv-accent-muted);
	}

	input[type='checkbox'],
	input[type='radio'] {
		flex: none;
		width: 1.15rem;
		height: 1.15rem;
		margin: 0;
		accent-color: var(--fv-accent);
	}

	.group ul,
	.quoted ul {
		margin: 0;
		padding: 0;
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
		background: var(--fv-bg-card);
		list-style: none;
	}

	li + li {
		border-top: 1px solid var(--fv-border);
	}

	.group label {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: var(--fv-space-3);
		align-items: start;
		padding: var(--fv-space-3) var(--fv-space-4);
		cursor: pointer;
	}

	.group label:hover {
		background: var(--fv-glow-accent);
	}

	.group input {
		margin-top: 0.2rem;
	}

	.what,
	.quoted li > div {
		display: grid;
		gap: 0.15rem;
	}

	.what strong {
		font-weight: 600;
	}

	.what span,
	.quoted li span {
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.what .needed {
		color: var(--fv-accent-hover);
	}

	.cost {
		font-family: var(--fv-font-display);
		font-weight: 550;
		white-space: nowrap;
	}

	.total {
		position: sticky;
		z-index: 5;
		bottom: var(--fv-space-3);
		padding: var(--fv-space-4);
	}

	.total h2 {
		margin: 0 0 var(--fv-space-1);
		font-size: 1rem;
	}

	.figure {
		margin: 0;
		font-size: 1.05rem;
	}

	.figure strong {
		font-family: var(--fv-font-display);
		font-size: 1.9rem;
		font-weight: 600;
	}

	.detail,
	.fine {
		margin: 0;
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.total .fv-btn {
		width: 100%;
		margin-top: var(--fv-space-3);
	}

	.fine {
		margin-top: var(--fv-space-2);
		text-align: center;
	}

	.quoted,
	.included {
		max-width: 780px;
	}

	.quoted p {
		margin: 0 0 var(--fv-space-3);
		color: var(--fv-text-muted);
	}

	.quoted li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--fv-space-4);
		padding: var(--fv-space-3) var(--fv-space-4);
	}

	.quoted li .cost {
		color: var(--fv-text);
	}

	.included ul {
		margin: 0 0 var(--fv-space-4);
		padding-left: 1.2rem;
	}

	.included li + li {
		margin-top: 0.5rem;
		border: 0;
	}

	@media (max-width: 979px) {
		.total h2,
		.total .count,
		.fine {
			display: none;
		}

		.total {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			gap: var(--fv-space-3);
			align-items: center;
			/* The list scrolls under this bar, so nothing may show through. */
			background: var(--fv-bg-card);
		}

		.total .fv-btn {
			width: auto;
			margin: 0;
			padding-inline: 1rem;
		}

		.figure strong {
			font-size: 1.5rem;
		}
	}

	@media (min-width: 980px) {
		.calculator {
			grid-template-columns: minmax(0, 1fr) 300px;
			gap: var(--fv-space-6);
			align-items: start;
		}

		.total {
			top: calc(var(--fv-header-height) + var(--fv-space-4));
			bottom: auto;
			padding: var(--fv-space-5);
		}
	}
</style>
