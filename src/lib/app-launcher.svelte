<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { browser } from '$app/env';
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import logo from '#lib/logo.png';
	import {
		clearTenant,
		getLastTenantHost,
		goToLastTenant,
		goToTenant,
		normalizeSubdomainInput,
		parseLastTenantHost,
		rememberLastTenantHost,
		rememberTenant,
		resolveTenant,
		TENANT_DOMAIN
	} from '#lib/app-launcher.ts';

	type View = 'loading' | 'redirecting' | 'form';

	let view = $state<View>('loading');
	let subdomain = $state('');
	let signedOutNotice = $state(false);
	let errorMessage = $state('');
	let submitting = $state(false);
	let stripSignedOutQueued = $state(false);
	let offline = $state(false);

	const LOOKUP_MESSAGES = {
		'not-found': 'We could not find that company. Check the address with whoever runs FullVue for you.',
		throttled: 'That was a lot of tries. Wait a minute, then try again.',
		unavailable:
			'We cannot look that up right now. Try again in a minute, or type your full address, such as your-company.fullvue.io, in the browser.'
	};

	const canContinue = $derived(subdomain.trim().length > 0 && !submitting);

	function lastTenantHost(): string | null {
		return getLastTenantHost();
	}

	function hostFromSlug(slug: string): string | null {
		return parseLastTenantHost(`${normalizeSubdomainInput(slug)}.${TENANT_DOMAIN}`);
	}

	function stripSignedOutFromUrl() {
		if (!stripSignedOutQueued) {
			return;
		}

		const url = new URL(page.url.href);
		if (!url.searchParams.has('signedOut')) {
			stripSignedOutQueued = false;
			return;
		}

		url.searchParams.delete('signedOut');
		url.searchParams.set('pick', '1');

		try {
			goto(url, { shallow: true, replace: true });
			stripSignedOutQueued = false;
		} catch {
			// Router not ready yet; onMount/afterNavigate will retry.
		}
	}

	function handleSwitchCompany() {
		clearTenant();
		subdomain = '';
		errorMessage = '';
		signedOutNotice = false;
		view = 'form';

		const url = new URL(page.url.href);
		url.searchParams.set('pick', '1');
		url.searchParams.delete('signedOut');

		try {
			goto(url, { shallow: true, replace: true });
		} catch {
			// User-initiated; router should be ready, but avoid crashing if not.
		}
	}

	async function handleContinue() {
		errorMessage = '';
		submitting = true;

		try {
			const host = hostFromSlug(subdomain);
			if (!host) {
				errorMessage = LOOKUP_MESSAGES['not-found'];
				return;
			}

			if (!navigator.onLine) {
				const known = lastTenantHost();
				if (known && known === host) {
					rememberLastTenantHost(host);
					goToLastTenant(host);
					return;
				}

				errorMessage =
					'This company has to be opened once while you are online before it works offline.';
				return;
			}

			const found = await resolveTenant(subdomain);

			if (!found.ok) {
				errorMessage = LOOKUP_MESSAGES[found.reason];
				return;
			}

			rememberTenant(found.slug);
			goToTenant(found.slug);
		} catch {
			errorMessage = navigator.onLine
				? 'Something went wrong. Please try again.'
				: 'This company has to be opened once while you are online before it works offline.';
		} finally {
			submitting = false;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (canContinue) {
			handleContinue();
		}
	}

	$effect(() => {
		if (!browser) {
			return;
		}

		const params = page.url.searchParams;
		const signedOut = params.get('signedOut') === '1';
		const forceForm = params.has('pick') || signedOut;

		if (signedOut) {
			clearTenant();
			signedOutNotice = true;
			subdomain = '';
			errorMessage = '';
			view = 'form';
			stripSignedOutQueued = true;
			void tick().then(stripSignedOutFromUrl);
			return;
		}

		if (forceForm) {
			if (params.has('pick') && !signedOut) {
				clearTenant();
				subdomain = '';
			}

			view = 'form';
			return;
		}

		const host = lastTenantHost();

		if (host) {
			view = 'redirecting';
			goToLastTenant(host);
			return;
		}

		subdomain = '';
		view = 'form';
	});

	onMount(() => {
		document.body.classList.add('app-launcher');
		const host = location.hostname;
		const canInstall =
			host.startsWith('app.') || host === 'localhost' || host.endsWith('.localhost');
		if (canInstall && 'serviceWorker' in navigator && navigator.onLine !== false) {
			navigator.serviceWorker.register('/sw.js').catch(() => {
				// Installing the app is a bonus; the launcher works without it.
			});
		}

		const syncOnline = () => {
			offline = navigator.onLine === false;
		};
		syncOnline();
		window.addEventListener('online', syncOnline);
		window.addEventListener('offline', syncOnline);
		stripSignedOutFromUrl();
		return () => {
			window.removeEventListener('online', syncOnline);
			window.removeEventListener('offline', syncOnline);
			document.body.classList.remove('app-launcher');
		};
	});

	afterNavigate(({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		stripSignedOutFromUrl();
	});
</script>

<svelte:head>
	<title>FullVue</title>
	<meta name="description" content="Enter your company subdomain to open FullVue." />
	<meta name="robots" content="noindex" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
	<meta name="theme-color" content="#417505" />
	<meta name="mobile-web-app-capable" content="yes" />
	<link rel="manifest" href="/manifest.webmanifest" />
	<link rel="icon" href="/icons/icon-192x192.png" />
	<link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
</svelte:head>

<div class="launcher">
	<header class="launcher-header">
		<img class="launcher-logo" src={logo} alt="FullVue" width="180" height="112" />
	</header>

	{#if view === 'loading'}
		<div class="launcher-card" role="status" aria-live="polite">
			<p class="launcher-status">Loading…</p>
		</div>
	{:else if view === 'redirecting'}
		<div class="launcher-card" role="status" aria-live="polite">
			<p class="launcher-status">Opening your company…</p>
			{#if offline}
				<p class="launcher-notice" role="status">
					If your company does not open, connect once while online so it can be saved for offline use.
				</p>
			{/if}
			<button type="button" class="launcher-link" onclick={handleSwitchCompany}>
				Switch company
			</button>
		</div>
	{:else}
		<div class="launcher-card">
			<h1>Connect to your company</h1>

			{#if signedOutNotice}
				<p class="launcher-notice" role="status">Signed out. Enter your company subdomain to continue.</p>
			{:else if offline}
				<p class="launcher-notice" role="status">
					You are offline. A company has to be opened once while online before FullVue can reopen it here.
				</p>
			{/if}

			<form class="launcher-form" onsubmit={handleSubmit}>
				<label class="launcher-field" for="tenant-subdomain">
					<span class="launcher-label">Company subdomain</span>
					<div class="subdomain-input">
						<input
							id="tenant-subdomain"
							type="text"
							inputmode="url"
							autocapitalize="off"
							autocomplete="off"
							spellcheck="false"
							placeholder="your-company"
							bind:value={subdomain}
							aria-describedby={errorMessage ? 'subdomain-error' : 'subdomain-hint'}
							aria-invalid={errorMessage ? 'true' : undefined}
						/>
						<span class="subdomain-suffix" aria-hidden="true">.fullvue.io</span>
					</div>
					<p id="subdomain-hint" class="launcher-hint">
						Enter the subdomain your administrator provided (the part before .fullvue.io).
					</p>
				</label>

				{#if errorMessage}
					<p id="subdomain-error" class="launcher-error" role="alert">{errorMessage}</p>
				{/if}

				<button type="submit" class="launcher-continue" disabled={!canContinue}>
					{submitting ? 'Checking…' : 'Continue'}
				</button>
			</form>

			<footer class="launcher-footer">
				<a href="https://fullvue.io">About FullVue</a>
			</footer>
		</div>
	{/if}
</div>

<style lang="scss">
	:global(body.app-launcher) {
		background: #f8e71c;
		color: #1a1f14;
	}

	.launcher {
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding:
			max(1.5rem, env(safe-area-inset-top))
			max(1rem, env(safe-area-inset-right))
			max(1.5rem, env(safe-area-inset-bottom))
			max(1rem, env(safe-area-inset-left));
		background: #f8e71c;
		color: #1a1f14;
	}

	.launcher-header {
		margin-bottom: 1.5rem;
	}

	.launcher-logo {
		display: block;
		max-width: min(180px, 60vw);
		height: auto;
	}

	.launcher-card {
		width: min(100%, 420px);
		background: #fff;
		border-radius: 14px;
		padding: 1.5rem;
		box-shadow:
			0 1px 2px rgba(26, 31, 20, 0.08),
			0 12px 32px rgba(26, 31, 20, 0.12);
	}

	h1 {
		margin: 0 0 1rem;
		font-family: var(--fv-font-display, inherit);
		font-size: 1.35rem;
		font-weight: 650;
		line-height: 1.25;
		color: #1a1f14;
	}

	.launcher-status {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 500;
		text-align: center;
	}

	.launcher-notice {
		margin: 0 0 1rem;
		padding: 0.65rem 0.75rem;
		border-radius: 8px;
		background: rgba(65, 117, 5, 0.1);
		color: #2d5010;
		font-size: 0.9rem;
	}

	.launcher-form {
		margin: 0;
	}

	.launcher-field {
		display: block;
		margin-bottom: 1rem;
	}

	.launcher-label {
		display: block;
		margin-bottom: 0.35rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: #3d4a32;
	}

	.subdomain-input {
		display: flex;
		align-items: stretch;
		border: 1px solid rgba(26, 31, 20, 0.18);
		border-radius: 8px;
		overflow: hidden;
		background: #fff;

		&:focus-within {
			outline: 2px solid #417505;
			outline-offset: 1px;
			border-color: #417505;
		}
	}

	input[type='text'] {
		flex: 1;
		min-width: 0;
		padding: 0.7rem 0.85rem;
		border: none;
		font: inherit;
		background: transparent;
		color: #1a1f14;

		&:focus {
			outline: none;
		}
	}

	.subdomain-suffix {
		display: flex;
		align-items: center;
		padding: 0 0.85rem;
		background: rgba(26, 31, 20, 0.05);
		color: #5a6650;
		font-size: 0.9rem;
		white-space: nowrap;
		border-left: 1px solid rgba(26, 31, 20, 0.1);
	}

	.launcher-hint {
		margin: 0.5rem 0 0;
		font-size: 0.82rem;
		color: #5a6650;
		line-height: 1.45;
	}

	.launcher-error {
		margin: 0 0 1rem;
		padding: 0.65rem 0.75rem;
		border-radius: 8px;
		background: rgba(180, 40, 40, 0.08);
		color: #8b1a1a;
		font-size: 0.9rem;
	}

	.launcher-continue {
		width: 100%;
		padding: 0.85rem 1rem;
		border: none;
		border-radius: 999px;
		background: #417505;
		color: #fff;
		font: inherit;
		font-weight: 650;
		cursor: pointer;
		transition:
			background 0.15s ease,
			opacity 0.15s ease;

		&:hover:not(:disabled) {
			background: #356004;
		}

		&:disabled {
			opacity: 0.45;
			cursor: not-allowed;
		}
	}

	.launcher-footer {
		margin-top: 1rem;
		text-align: center;
		font-size: 0.875rem;

		a {
			color: #417505;
			text-decoration: none;
			font-weight: 600;

			&:hover {
				text-decoration: underline;
			}
		}
	}

	.launcher-link {
		display: block;
		margin: 1rem auto 0;
		padding: 0;
		border: none;
		background: none;
		color: #417505;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
		text-decoration: underline;
	}
</style>
