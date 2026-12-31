<script lang="ts">
	import { browser } from '$app/env';
	import { onMount, tick } from 'svelte';
	import { track } from '#lib/analytics.ts';
	import Breadcrumb from '#lib/breadcrumb.svelte';
	import { isModuleKey, moduleByKey, MODULE_GROUPS, PRICED_MODULES } from '#lib/catalog.ts';
	import { LEGAL } from '#lib/legal.js';
	import { modulesInQuery, neededBy, settlePicks } from '#lib/picks.ts';
	import { FIELD_SERVICE_BUNDLE } from '#lib/pricing.ts';
	import {
		COMPANY_SIZES,
		FIELD_MESSAGES,
		MAX_LENGTH,
		readTrial,
		type TrialAnswer,
		type TrialCreated,
		type TrialField,
		type TrialModule,
		type TrialModulesAnswer
	} from '#lib/trial.ts';

	/** Kept for this browser tab, so a refresh does not lose the address. */
	const SAVED_KEY = 'fv-trial-result';
	const GIVE_UP_MS = 25_000;
	const SLOW_MS = 5_000;

	interface Created extends TrialCreated {
		email: string;
		modules: string[];
	}

	// The site's own list: what the form shows until the Console answers, and if
	// it does not. Modules without a price wait for the Console to offer them.
	const OWN_LIST: TrialModule[] = PRICED_MODULES.map((mod) => ({
		key: mod.key,
		label: mod.name,
		description: mod.summary,
		required: mod.key === 'core'
	}));

	let companyName = $state('');
	let firstName = $state('');
	let lastName = $state('');
	let contactEmail = $state('');
	let phone = $state('');
	// On a slow connection people pick a size before the scripts arrive. The other
	// fields keep what was typed by themselves; a list does not.
	const sizeSoFar = browser && document.querySelector<HTMLSelectElement>('#trial-size')?.value;
	let companySize = $state(sizeSoFar || '');
	// Starts empty on purpose: agreeing has to be something the visitor does.
	let termsAccepted = $state(false);
	let website = $state('');

	let offered: TrialModule[] = $state(OWN_LIST);
	let picked: string[] = $state([...FIELD_SERVICE_BUNDLE.keys]);

	/** Names of modules the visitor asked for that cannot be tried online. */
	let leftOut: string[] = $state([]);
	let ownPicks = $state(false);

	// The button waits for the scripts, or an early press would lose what was typed.
	let ready = $state(false);
	let sending = $state(false);
	let slow = $state(false);
	let badField: TrialField | null = $state(null);
	let problem = $state('');
	let created = $state<Created | null>(null);

	/** No box had room. The Console builds these by itself, oldest first, as room comes free. */
	const waitsForRoom = $derived(created?.provisioning === 'no-capacity');

	let started = false;
	let form: HTMLFormElement | undefined = $state();
	let successHeading: HTMLHeadingElement | undefined = $state();

	const label = (mod: TrialModule) => (isModuleKey(mod.key) ? moduleByKey(mod.key).name : mod.label);
	const describe = (mod: TrialModule) =>
		isModuleKey(mod.key) ? moduleByKey(mod.key).summary : mod.description;

	// A module that needs another one brings it along.
	let settled: string[] = [];
	$effect(() => {
		const next = settlePicks(settled, picked, (key) => offered.some((mod) => mod.key === key));
		settled = next;
		if (next.length !== picked.length || next.some((key) => !picked.includes(key))) picked = next;
	});

	const chosen = $derived(offered.filter((mod) => mod.required || picked.includes(mod.key)));

	const groups = $derived.by(() => {
		const known = MODULE_GROUPS.map((group) => ({
			title: group.title,
			modules: group.modules.flatMap((mod) => offered.find((entry) => entry.key === mod.key) ?? [])
		}));
		const other = offered.filter((entry) => !isModuleKey(entry.key));
		return [...known, { title: 'More', modules: other }].filter((group) => group.modules.length);
	});

	/** Takes the Console's list, and leaves out any picked module that is not on it. */
	async function loadOffered() {
		try {
			const response = await fetch('/api/trial-modules', { cache: 'no-store' });
			const { modules } = (await response.json()) as TrialModulesAnswer;
			if (modules?.length) offered = modules;
		} catch {
			// The form already has a list to work with.
		}
		const keys = new Set(offered.map((mod) => mod.key));
		const missing = picked.filter((key) => !keys.has(key));
		picked = picked.filter((key) => keys.has(key));
		leftOut = missing.map((key) => (isModuleKey(key) ? moduleByKey(key).name : key));
	}

	onMount(() => {
		try {
			const saved = JSON.parse(sessionStorage.getItem(SAVED_KEY) ?? 'null');
			if (saved?.slug && saved.email) created = saved;
		} catch {
			// Storage is blocked, or an older version wrote it. Start fresh.
		}

		const exact = modulesInQuery(location.search);
		const extra = modulesInQuery(location.search, 'with');
		if (exact.length) picked = exact;
		else if (extra.length) picked = [...new Set([...picked, ...extra])];
		ownPicks = exact.length > 0;

		ready = true;
		void loadOffered();
	});

	function begin() {
		if (started) return;
		started = true;
		const query = new URLSearchParams(location.search);
		const cameWithPicks = query.has('modules') || query.has('with');
		track('trial_form_start', { from: cameWithPicks ? 'picked-modules' : 'plain' });
	}

	async function fail(message: string, reason: string, field: TrialField | null = null) {
		problem = message;
		badField = field;
		track('trial_error', { reason: field ? `field:${field}` : reason });
		if (!field) return;
		await tick();
		const input = form?.elements.namedItem(field);
		if (input instanceof HTMLElement) {
			const box = input.closest('details');
			if (box) box.open = true;
			input.focus();
		}
	}

	async function send(event: SubmitEvent) {
		event.preventDefault();
		if (sending) return;
		problem = '';
		badField = null;

		const names = chosen.map(label);
		const read = readTrial({
			companyName,
			firstName,
			lastName,
			contactEmail,
			phone,
			companySize,
			modules: chosen.map((mod) => mod.key),
			termsAccepted
		});
		if (!read.ok) return fail(FIELD_MESSAGES[read.field], 'field', read.field);

		sending = true;
		const slowTimer = setTimeout(() => (slow = true), SLOW_MS);
		track('trial_submit', { modules: names.length });
		try {
			const response = await fetch('/api/start-trial', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...read.trial, website }),
				signal: AbortSignal.timeout(GIVE_UP_MS)
			});
			const answer = (await response.json()) as TrialAnswer;
			if (answer.ok) await succeed({ ...answer, email: read.trial.contactEmail, modules: names });
			else await explain(answer);
		} catch {
			// Too slow, the signal dropped, or the answer made no sense.
			await explain({ ok: false, reason: 'unsure' });
		} finally {
			clearTimeout(slowTimer);
			slow = false;
			sending = false;
		}
	}

	async function succeed(result: Created) {
		created = result;
		track('generate_lead', { form: 'trial' });
		try {
			sessionStorage.setItem(SAVED_KEY, JSON.stringify(result));
		} catch {
			// Storage is blocked. The address still shows on this visit.
		}
		await tick();
		successHeading?.focus();
	}

	async function explain(answer: Extract<TrialAnswer, { ok: false }>) {
		switch (answer.reason) {
			case 'field': {
				const field = answer.field ?? 'contactEmail';
				return fail(FIELD_MESSAGES[field], 'field', field);
			}
			case 'modules': {
				await loadOffered();
				const names = list(leftOut);
				leftOut = [];
				return fail(
					names
						? `We left out ${names}, which cannot be tried right now. Press the button again.`
						: 'One of those modules cannot be tried right now. Open the list, uncheck any you can do without, and try again.',
					'modules'
				);
			}
			case 'exists':
				return fail(
					'That email already has a FullVue workspace. Check your inbox for the address.',
					'exists'
				);
			case 'throttled': {
				return fail(
					`There have been too many tries. Wait ${waitFor(answer.retryAfter ?? 60)} and try again.`,
					'throttled'
				);
			}
			case 'unsure':
				// It may have worked without the answer reaching us. A second try would
				// be refused as a duplicate, so point to the inbox first.
				return fail(
					'We did not get an answer, so we cannot tell if it worked. Check your email in a few minutes. If nothing comes, try again.',
					'unsure'
				);
			default:
				return fail(
					'We could not start your trial just now. Try again in a minute.',
					'unavailable'
				);
		}
	}

	async function startOver() {
		created = null;
		started = false;
		termsAccepted = false;
		// The Console allows one workspace for each email, so the same one would be refused.
		contactEmail = '';
		try {
			sessionStorage.removeItem(SAVED_KEY);
		} catch {
			// Nothing was saved.
		}
		await tick();
		const first = form?.elements.namedItem('companyName');
		if (first instanceof HTMLElement) first.focus();
	}

	/** "a minute", "20 minutes", "about 3 hours". */
	function waitFor(seconds: number): string {
		const minutes = Math.max(1, Math.ceil(seconds / 60));
		if (minutes === 1) return 'a minute';
		if (minutes <= 90) return `${minutes} minutes`;
		return `about ${Math.ceil(minutes / 60)} hours`;
	}

	const list = (names: string[]) => new Intl.ListFormat('en-US').format(names);

	function longDate(iso: string | null): string {
		const date = new Date(iso ?? '');
		if (Number.isNaN(date.getTime())) return '';
		return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
	}

	const lastDay = $derived(longDate(created?.trialEndsAt ?? null));

	const errorId = (field: TrialField) => (badField === field ? 'trial-problem' : undefined);
</script>

<!-- Right under the field it is about, so it is on the screen with it. The field
     takes the focus and names this as its description, so it is read out too. -->
{#snippet fieldProblem(field: TrialField)}
	{#if badField === field}<p id="trial-problem" class="field-problem">{problem}</p>{/if}
{/snippet}

<article class="page">
	{#if created}
		<section class="done fv-card">
			<h1 bind:this={successHeading} tabindex="-1">
				{created.provisioning === 'queued'
					? 'Your workspace is being built'
					: 'Your workspace is reserved'}
			</h1>
			<p>Your address is</p>
			<p class="address">
				{#if created.instanceUrl}
					<a href={created.instanceUrl} rel="external">{created.instanceUrl.replace(/^https?:\/\//, '')}</a>
				{:else}
					{created.slug}.fullvue.io
				{/if}
			</p>
			<ol>
				{#if created.provisioning === 'queued'}
					<li>We are setting it up now. The address will not open until that is done.</li>
				{:else if waitsForRoom}
					<li>
						Every place is taken at the moment, so you are in line. Yours is built when one opens. <a
							href="/contact">Ask us</a
						> if you need it by a certain time.
					</li>
				{:else}
					<li>
						Someone here has to finish the setup by hand, so it will not open right away. <a
							href="/contact">Ask us</a
						> if you need it by a certain time.
					</li>
				{/if}
				{#if created.emailQueued}
					<li>
						We will email <strong>{created.email}</strong> with your username and a temporary password. Look
						in spam if you do not see it.
					</li>
				{:else if waitsForRoom}
					<li>
						Your username and a temporary password come by email once it is built. If nothing has come by
						tomorrow, <a href="/contact">send us a note</a> with this address.
					</li>
				{:else}
					<li>
						Your sign-in details did not go out by themselves. <a href="/contact">Send us a note</a> with
						this address and we will get them to you.
					</li>
				{/if}
				<li>
					{lastDay && !waitsForRoom
						? `You can use everything until ${lastDay}.`
						: 'You can use everything for 14 days.'}
					After that it is read-only, and you are not charged.
				</li>
			</ol>
			<p class="small">Modules: {created.modules.join(', ')}.</p>
			<button type="button" class="fv-btn fv-btn--ghost" onclick={startOver}>
				Start a different trial
			</button>
			<p class="small">
				A second trial needs a different email. To change the modules in this one,
				<a href="/contact">ask us</a>.
			</p>
		</section>
	{:else}
		<div class="layout">
			<header>
				<Breadcrumb />
				<h1>Try FullVue free for 14 days</h1>
				<p class="lead">
					You get your own private workspace, filled with a made-up trailer shop so there is something
					to click on. No credit card.
				</p>
			</header>

			<form
				bind:this={form}
				class="fv-card"
				method="post"
				novalidate
				onsubmit={send}
				oninput={begin}
			>
				<noscript>
					<p class="problem">
						This form needs JavaScript. You can <a href="/contact">contact us</a> instead and we will set
						up your trial.
					</p>
				</noscript>
				<p class="trap" aria-hidden="true">
					<label>
						Leave this empty
						<input name="website" bind:value={website} tabindex="-1" autocomplete="off" />
					</label>
				</p>

				<div class="fields">
					<div class="wide">
						<label for="trial-company">Company</label>
						<input
							id="trial-company"
							name="companyName"
							class="fv-field"
							required
							maxlength={MAX_LENGTH.companyName}
							autocomplete="organization"
							aria-invalid={badField === 'companyName'}
							aria-describedby={errorId('companyName')}
							bind:value={companyName}
						/>
						{@render fieldProblem('companyName')}
					</div>
					<div>
						<label for="trial-first">First name</label>
						<input
							id="trial-first"
							name="firstName"
							class="fv-field"
							required
							maxlength={MAX_LENGTH.firstName}
							autocomplete="given-name"
							aria-invalid={badField === 'firstName'}
							aria-describedby={errorId('firstName')}
							bind:value={firstName}
						/>
						{@render fieldProblem('firstName')}
					</div>
					<div>
						<label for="trial-last">Last name</label>
						<input
							id="trial-last"
							name="lastName"
							class="fv-field"
							required
							maxlength={MAX_LENGTH.lastName}
							autocomplete="family-name"
							aria-invalid={badField === 'lastName'}
							aria-describedby={errorId('lastName')}
							bind:value={lastName}
						/>
						{@render fieldProblem('lastName')}
					</div>
					<div class="wide">
						<label for="trial-email">Work email</label>
						<input
							id="trial-email"
							name="contactEmail"
							type="email"
							class="fv-field"
							required
							autocomplete="email"
							aria-invalid={badField === 'contactEmail'}
							aria-describedby={errorId('contactEmail') ?? 'trial-email-hint'}
							bind:value={contactEmail}
						/>
						{@render fieldProblem('contactEmail')}
						<p id="trial-email-hint" class="hint">We send your login here.</p>
					</div>
				</div>

				<details>
					<summary>
						<span>
							<strong>Modules to try</strong>
							<span class="now">{chosen.map(label).join(', ')}</span>
						</span>
						<span class="change">Change</span>
					</summary>
					<p class="hint">
						{ownPicks ? 'These are the modules you picked.' : 'We checked a useful set to start with.'}
						You can ask us to switch on more during the trial.
					</p>
					{#each groups as group (group.title)}
						<fieldset>
							<legend>{group.title}</legend>
							<ul>
								{#each group.modules as mod (mod.key)}
									<li>
										<label>
											{#if mod.required}
												<input type="checkbox" checked disabled />
											{:else}
												<input
													type="checkbox"
													value={mod.key}
													bind:group={picked}
													onchange={(event) =>
														track('trial_module_toggle', {
															module: mod.key,
															on: event.currentTarget.checked
														})}
												/>
											{/if}
											<span>
												<strong>{label(mod)}</strong>
												<span class="hint">{describe(mod)}</span>
												{#if neededBy(mod.key, picked)}
													<span class="hint needed">Included because {neededBy(mod.key, picked)} needs it.</span>
												{/if}
											</span>
										</label>
									</li>
								{/each}
							</ul>
						</fieldset>
					{/each}
				</details>
				{#if leftOut.length}
					<p class="left-out" role="status">
						We left out {list(leftOut)}, which cannot be tried online yet. <a href="/contact">Ask us</a> if
						you want to see {leftOut.length === 1 ? 'it' : 'them'}.
					</p>
				{/if}

				<details>
					<summary>
						<span>
							<strong>Phone and company size</strong>
							<span class="now">Optional</span>
						</span>
						<span class="change">Add</span>
					</summary>
					<div class="fields">
						<div>
							<label for="trial-phone">Phone</label>
							<input
								id="trial-phone"
								name="phone"
								type="tel"
								class="fv-field"
								maxlength={MAX_LENGTH.phone}
								autocomplete="tel"
								aria-invalid={badField === 'phone'}
								aria-describedby={errorId('phone')}
								bind:value={phone}
							/>
							{@render fieldProblem('phone')}
						</div>
						<div>
							<label for="trial-size">Company size</label>
							<select
								id="trial-size"
								name="companySize"
								class="fv-field"
								aria-invalid={badField === 'companySize'}
								aria-describedby={errorId('companySize')}
								bind:value={companySize}
							>
								<option value="">Rather not say</option>
								{#each COMPANY_SIZES as size (size.key)}
									<option value={size.key}>{size.label}</option>
								{/each}
							</select>
							{@render fieldProblem('companySize')}
						</div>
					</div>
				</details>

				<label class="agree">
					<input
						type="checkbox"
						name="termsAccepted"
						required
						aria-invalid={badField === 'termsAccepted'}
						aria-describedby={errorId('termsAccepted')}
						bind:checked={termsAccepted}
					/>
					<span>
						I have read and agree, on behalf of my company, to the FullVue
						<a href="/subscription-agreement" target="_blank" rel="noopener"
							>Subscription Agreement (v{LEGAL.subscriptionAgreement.version})</a
						>, and I acknowledge the
						<a href="/privacypolicy" target="_blank" rel="noopener">Privacy Policy</a>.
					</span>
				</label>
				{@render fieldProblem('termsAccepted')}

				<div role="alert">
					{#if problem && !badField}
						<p id="trial-problem" class="problem">
							{problem}
							<a href="/contact">Contact us</a> if you are stuck.
						</p>
					{/if}
				</div>

				<button class="fv-btn fv-btn--primary fv-btn--lg" disabled={!ready} aria-disabled={sending}>
					{sending ? 'Creating your workspace…' : 'Start free trial'}
				</button>
				<p class="hint" role="status">
					{slow
						? 'Still working. Please keep this page open.'
						: 'No card, and no automatic charge. It simply ends unless you subscribe.'}
				</p>
			</form>

			<aside>
				<h2>What happens next</h2>
				<ol>
					<li>We build your workspace and email you the address, a username, and a password.</li>
					<li>You sign in to a sample company with jobs, customers, stock, and invoices in it.</li>
					<li>Add your own people and records whenever you like. There is no limit on logins.</li>
					<li>On day 15 it becomes read-only. We keep it for 30 days in case you want it back.</li>
				</ol>
				<h2>Good to know</h2>
				<ul>
					<li>If you subscribe, you keep the same workspace and what you put in it.</li>
					<li>
						The sample records stay beside yours until you delete them. There is no button that clears
						them all at once.
					</li>
					<li>Want to see prices first? <a href="/pricing">Work out yours</a>.</li>
					<li>Would you rather talk? <a href="/contact">Write to us</a>.</li>
				</ul>
			</aside>
		</div>
	{/if}
</article>

<style>
	.layout {
		display: grid;
		gap: var(--fv-space-5);
	}

	header {
		padding-top: var(--fv-space-2);
	}

	h1 {
		margin: 0 0 var(--fv-space-3);
		line-height: 1.12;
	}

	.lead {
		margin: 0;
		max-width: 56ch;
		color: var(--fv-text-muted);
		font-size: 1.1rem;
	}

	form {
		display: grid;
		gap: var(--fv-space-4);
		padding: clamp(1.1rem, 4vw, 2rem);
	}

	.fields {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--fv-space-4);
	}

	.wide {
		grid-column: 1 / -1;
	}

	.fields label {
		display: block;
		margin-bottom: 0.35rem;
		font-weight: 600;
	}

	.hint {
		margin: 0.35rem 0 0;
		color: var(--fv-text-muted);
		font-size: 0.9rem;
	}

	[aria-invalid='true'] {
		border-color: #d9534f;
	}

	.trap {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		margin: 0;
		overflow: hidden;
	}

	details {
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
		padding: 0 var(--fv-space-4);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--fv-space-4);
		margin: 0 calc(-1 * var(--fv-space-4));
		padding: var(--fv-space-3) var(--fv-space-4);
		border-radius: var(--fv-radius-md);
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	.left-out {
		margin: 0;
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.now {
		display: block;
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.change {
		flex: none;
		color: var(--fv-accent-hover);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	details[open] > summary .change {
		visibility: hidden;
	}

	details > .fields {
		padding-bottom: var(--fv-space-4);
	}

	fieldset {
		min-width: 0;
		margin: var(--fv-space-4) 0;
		padding: 0;
		border: 0;
	}

	legend {
		margin-bottom: var(--fv-space-1);
		padding: 0;
		color: var(--fv-text-muted);
		font-size: 0.9rem;
		font-weight: 600;
	}

	fieldset ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	fieldset label,
	.agree {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: var(--fv-space-3);
		align-items: start;
		line-height: 1.5;
		cursor: pointer;
	}

	fieldset label {
		padding: 0.5rem 0;
	}

	fieldset .hint {
		display: block;
		margin: 0.1rem 0 0;
	}

	input[type='checkbox'] {
		width: 1.2rem;
		height: 1.2rem;
		margin: 0.15rem 0 0;
		accent-color: var(--fv-accent);
	}

	.agree [aria-invalid='true'] {
		outline: 2px solid #d9534f;
		outline-offset: 2px;
	}

	.field-problem {
		margin: 0.4rem 0 0;
		color: var(--fv-danger-text);
		font-size: 0.95rem;
		font-weight: 600;
	}

	.agree + .field-problem {
		margin-top: calc(-1 * var(--fv-space-3));
	}

	fieldset .needed {
		color: var(--fv-accent-hover);
	}

	.problem {
		margin: 0;
		padding: var(--fv-space-3) var(--fv-space-4);
		border: 1px solid #d9534f;
		border-radius: var(--fv-radius-md);
		background: rgb(217 83 79 / 0.12);
	}

	button.fv-btn--primary {
		width: 100%;
	}

	button[aria-disabled='true'] {
		opacity: 0.7;
		cursor: progress;
	}

	form > .hint {
		margin: 0;
		text-align: center;
	}

	aside h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: 1.15rem;
	}

	aside ol,
	aside ul,
	.done ol {
		margin: 0 0 var(--fv-space-5);
		padding-left: 1.2rem;
	}

	aside li + li,
	.done li + li {
		margin-top: 0.55rem;
	}

	.done {
		max-width: 680px;
		margin: 0 auto;
		padding: clamp(1.3rem, 5vw, 2.5rem);
	}

	.done h1:focus {
		outline: none;
	}

	.done p {
		margin: 0 0 var(--fv-space-3);
	}

	.address {
		overflow-wrap: anywhere;
		font-family: var(--fv-font-display);
		font-size: clamp(1.2rem, 4.5vw, 1.6rem);
	}

	.small {
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	@media (min-width: 980px) {
		.layout {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			grid-template-rows: auto 1fr;
			column-gap: var(--fv-space-7);
		}

		form {
			grid-row: 1 / span 2;
			grid-column: 2;
			align-self: start;
		}
	}
</style>
