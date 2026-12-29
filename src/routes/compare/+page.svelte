<script lang="ts">
	import HubPage from '#lib/hub-page.svelte';
	import { annualPrice, BASE_EMPLOYEES, dollars, FIELD_SERVICE_BUNDLE } from '#lib/pricing.ts';

	let { data } = $props();

	const groups = [
		{
			title: 'Side by side',
			items: [
				{
					href: '/compare/jobber',
					label: 'FullVue and Jobber',
					why: 'Jobber suits repeat visits to homes. FullVue goes further into stock, buying, and the books.'
				},
				{
					href: '/compare/housecall-pro',
					label: 'FullVue and Housecall Pro',
					why: 'Housecall Pro is strong on booking, reviews, and calls. FullVue is strong on stock and job cost.'
				},
				{
					href: '/compare/repairshopr',
					label: 'FullVue and RepairShopr',
					why: 'RepairShopr is made for the repair bench. FullVue is for shops that also build, install, or sell.'
				}
			]
		}
	];
</script>

<HubPage
	h1="How FullVue compares with the names you know"
	lead="Each page shows what both products do, what both cost for a team of ten, and when you should pick the other one. The facts come from their own public pages, with the date."
	{groups}
	faq={data.faq}
	location="compare-hub"
>
	<section>
		<h2>What is different about FullVue</h2>
		<ul>
			<li>
				<strong>Stock and buying are built in.</strong> Parts sit in a warehouse or on a truck, go out on a
				job, and show up on the bill. See <a href="/features/inventory">inventory</a>.
			</li>
			<li>
				<strong>The price goes by team size, not logins.</strong> A field service set is
				{dollars(annualPrice(FIELD_SERVICE_BUNDLE.keys))} a year for up to {BASE_EMPLOYEES} employees. See
				<a href="/pricing">pricing</a>.
			</li>
			<li>
				<strong>You can close the books in it.</strong> Or send bills and invoices to
				<a href="/integrations/quickbooks">QuickBooks Online</a>.
			</li>
			<li>
				<strong>It has no repeat visits and no route planning.</strong> If that is most of your week, one of
				the others will suit you better.
			</li>
		</ul>
	</section>
</HubPage>

<style>
	section {
		max-width: 780px;
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: 1.3rem;
	}

	ul {
		margin: 0;
		padding-left: 1.2rem;
	}

	li + li {
		margin-top: 0.6rem;
	}
</style>
