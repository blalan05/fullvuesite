<script lang="ts">
	import { LOGIN_URL, MODULE_LINKS, type NavLink } from '#lib/site.ts';
	import { INDUSTRY_LINKS } from '#lib/industries.ts';

	const PRODUCT: NavLink[] = [
		{ label: 'All modules', href: '/modules' },
		{ label: 'Pricing', href: '/pricing' },
		{ label: 'Free trial', href: '/trial' },
		{ label: 'Job costing', href: '/features/job-costing' },
		{ label: 'Inventory', href: '/features/inventory' },
		{ label: 'Working offline', href: '/features/offline-field-app' },
		{ label: 'Card payments', href: '/features/card-payments' },
		{ label: 'Online requests', href: '/features/online-booking' },
		{ label: 'QuickBooks Online', href: '/integrations/quickbooks' },
		{ label: 'Moving your data', href: '/features/moving-your-data' },
		{ label: 'What is ERP?', href: '/erp' },
		{ label: 'Job price calculator', href: '/tools/job-price-calculator' },
		{ label: 'Machine rate calculator', href: '/tools/machine-shop-rate-calculator' },
		{ label: 'Log in', href: LOGIN_URL }
	];

	const COMPANY: NavLink[] = [
		{ label: 'About us', href: '/company' },
		{ label: 'Contact', href: '/contact' },
		{ label: 'All comparisons', href: '/compare' },
		{ label: 'FullVue vs Jobber', href: '/compare/jobber' },
		{ label: 'FullVue vs Housecall Pro', href: '/compare/housecall-pro' },
		{ label: 'FullVue vs RepairShopr', href: '/compare/repairshopr' }
	];

	const LEGAL: NavLink[] = [
		{ label: 'Privacy policy', href: '/privacypolicy' },
		{ label: 'Terms of use', href: '/termsofuse' },
		{ label: 'Subscription agreement', href: '/subscription-agreement' }
	];

	const columns = [
		{ title: 'FullVue', links: PRODUCT },
		{ title: 'Company', links: COMPANY },
		{ title: 'Modules', links: MODULE_LINKS, wide: true },
		{ title: 'Industries', links: INDUSTRY_LINKS, wide: true }
	];
</script>

<footer>
	<div class="inner">
		<nav class="columns" aria-label="Footer">
			{#each columns as column (column.title)}
				<div class={['column', column.wide && 'is-wide']}>
					<h2>{column.title}</h2>
					<ul>
						{#each column.links as link (link.href)}
							<li><a class="link" href={link.href}>{link.label}</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</nav>

		<div class="fine">
			<p>
				FullVue is made by
				<a class="link" href="https://foundtechsolutions.com">Foundational Technologies, LLC</a>,
				veteran-owned, in Appleton, Wisconsin.
			</p>
			<ul>
				{#each LEGAL as link (link.href)}
					<li><a class="link" href={link.href}>{link.label}</a></li>
				{/each}
			</ul>
			<p>&copy; {new Date().getFullYear()} Foundational Technologies, LLC</p>
		</div>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--fv-border);
		background: var(--fv-bg-elevated);
		color: var(--fv-text-muted);
		font-size: 0.9rem;
	}

	.inner {
		max-width: calc(var(--fv-max-content) + 48px);
		margin: 0 auto;
		padding: var(--fv-space-7) var(--fv-space-4) var(--fv-space-5);
	}

	.columns {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--fv-space-6) var(--fv-space-5);
	}

	.is-wide {
		grid-column: 1 / -1;
	}

	.is-wide ul {
		columns: 2;
		column-gap: var(--fv-space-5);
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		color: var(--fv-text);
		font-size: 0.95rem;
		letter-spacing: 0;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.link {
		display: inline-block;
		padding: 0.25rem 0;
		color: var(--fv-text-muted);
		text-decoration: none;
	}

	.link:hover {
		color: var(--fv-text);
		text-decoration: underline;
	}

	.fine {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--fv-space-3) var(--fv-space-5);
		margin-top: var(--fv-space-6);
		padding-top: var(--fv-space-4);
		border-top: 1px solid var(--fv-border);
		font-size: 0.85rem;
	}

	.fine p {
		margin: 0;
	}

	.fine p .link {
		color: var(--fv-text);
		text-decoration: underline;
	}

	.fine ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--fv-space-4);
	}

	@media (min-width: 900px) {
		.columns {
			grid-template-columns: 1fr 1fr 2.4fr 2.4fr;
		}

		.is-wide {
			grid-column: auto;
		}
	}
</style>
