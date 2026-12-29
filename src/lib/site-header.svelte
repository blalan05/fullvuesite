<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { track } from '#lib/analytics.ts';
	import logoMark from '#lib/logo-mark.webp';
	import { carried } from '#lib/carried.svelte.ts';
	import { LOGIN_URL, MAIN_NAV } from '#lib/site.ts';
	import ThemeToggle from '#lib/theme-toggle.svelte';

	let menuOpen = $state(false);
	let menuButton: HTMLButtonElement;

	const isActive = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

	// "Modules" and "Ask FullVue" both match /modules/ai; the closest one wins.
	const current = $derived(
		MAIN_NAV.filter((link) => isActive(link.href)).sort((a, b) => b.href.length - a.href.length)[0]
	);

	afterNavigate(() => (menuOpen = false));

	function closeOnEscape(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !menuOpen) return;
		menuOpen = false;
		menuButton.focus();
	}

	function closeOnLeave(event: FocusEvent & { currentTarget: HTMLElement }) {
		const next = event.relatedTarget;
		if (next instanceof Node && !event.currentTarget.contains(next)) menuOpen = false;
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

<a class="skip" href="#main">Skip to the content</a>

<header class="site-header" onfocusout={closeOnLeave}>
	<div class="bar">
		<a class="brand" href="/" aria-label="FullVue home">
			<img src={logoMark} alt="" width="34" height="34" />
			<span>FullVue</span>
		</a>

		<!-- Before the links it opens, so the next Tab lands on them. Drawn last. -->
		<button
			type="button"
			class="menu-button"
			aria-expanded={menuOpen}
			aria-controls="site-menu"
			aria-label={menuOpen ? 'Close menu' : 'Open menu'}
			bind:this={menuButton}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
				<path
					d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
				/>
			</svg>
		</button>

		<nav id="site-menu" class={['menu', menuOpen && 'is-open']} aria-label="Main">
			<ul>
				{#each MAIN_NAV as link (link.href)}
					<li>
						<a href={link.href} aria-current={link === current ? 'page' : undefined}>{link.label}</a>
					</li>
				{/each}
				<li class="menu-only"><a href={LOGIN_URL}>Log in</a></li>
			</ul>
		</nav>

		<div class="actions">
			<ThemeToggle />
			<a class="login" href={LOGIN_URL}>Log in</a>
			<a
				class="fv-btn fv-btn--primary trial"
				href={carried.modules ? `/trial?modules=${carried.modules}` : '/trial'}
				onclick={() => track('cta_click', { cta: 'trial', location: 'header' })}
			>
				<span class="wide">Start free trial</span><span class="narrow">Free trial</span>
			</a>
		</div>
	</div>
</header>

<style>
	.skip {
		position: absolute;
		left: 12px;
		top: -100px;
		z-index: 120;
		padding: 0.6rem 1rem;
		border-radius: var(--fv-radius-sm);
		background: var(--fv-bg-elevated);
		color: var(--fv-text);
	}

	.skip:focus {
		top: 10px;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: 97;
		border-bottom: 1px solid var(--fv-border);
		background: var(--fv-nav-bg);
		backdrop-filter: saturate(160%) blur(14px);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: var(--fv-space-3);
		max-width: calc(var(--fv-max-content) + 48px);
		height: var(--fv-header-height);
		margin: 0 auto;
		padding: 0 var(--fv-space-4);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		margin-right: auto;
		color: var(--fv-text);
		font-family: var(--fv-font-display);
		font-size: 1.2rem;
		font-weight: 650;
		letter-spacing: -0.01em;
		text-decoration: none;
	}

	.menu a {
		color: var(--fv-text-muted);
		font-family: var(--fv-font-display);
		font-weight: 500;
		text-decoration: none;
	}

	.menu a:hover,
	.menu a[aria-current] {
		color: var(--fv-text);
	}

	.menu ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: var(--fv-space-2);
	}

	.login {
		padding: 0.5rem 0.6rem;
		color: var(--fv-text);
		font-family: var(--fv-font-display);
		font-size: 0.92rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
	}

	.login:hover {
		text-decoration: underline;
	}

	.trial {
		white-space: nowrap;
	}

	.menu-button {
		display: inline-grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		margin-right: -0.5rem;
		order: 1;
		padding: 0;
		border: 0;
		background: none;
		color: var(--fv-text);
		cursor: pointer;
	}

	/* The narrowest phones: keep the theme button off the name. */
	@media (max-width: 359px) {
		.bar {
			gap: var(--fv-space-1);
			padding-inline: var(--fv-space-3);
		}

		.brand {
			flex: none;
			gap: 0.35rem;
			font-size: 1.1rem;
		}

		.actions {
			gap: 0;
		}

		.trial {
			padding-inline: 0.7rem;
		}
	}

	/* Small screens: the links open under the bar. */
	@media (max-width: 1019px) {
		.login,
		.wide {
			display: none;
		}

		.menu {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			max-height: calc(100dvh - var(--fv-header-height));
			overflow-y: auto;
			visibility: hidden;
			opacity: 0;
			border-bottom: 1px solid var(--fv-border-strong);
			background: var(--fv-bg-elevated);
			box-shadow: var(--fv-card-shadow);
			transition:
				opacity 0.15s ease,
				visibility 0.15s;
		}

		.menu.is-open {
			visibility: visible;
			opacity: 1;
		}

		.menu ul {
			padding: var(--fv-space-2) var(--fv-space-4) var(--fv-space-4);
		}

		.menu a {
			display: block;
			padding: 0.85rem 0.25rem;
			border-bottom: 1px solid var(--fv-border);
			color: var(--fv-text);
			font-size: 1.05rem;
		}

		.menu a[aria-current] {
			color: var(--fv-accent-hover);
		}

		.menu li:last-child a {
			border-bottom: 0;
		}
	}

	@media (min-width: 1020px) {
		.menu ul {
			display: flex;
			gap: 0.15rem;
		}

		.menu a {
			display: block;
			padding: 0.45rem 0.7rem;
			border-radius: 999px;
			font-size: 0.92rem;
		}

		.menu a[aria-current] {
			background: var(--fv-accent-muted);
		}

		.menu-only,
		.menu-button,
		.narrow {
			display: none;
		}
	}
</style>
