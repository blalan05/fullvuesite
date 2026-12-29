<script lang="ts">
	import HubPage from '#lib/hub-page.svelte';
	import { INDUSTRY_GROUPS, industryPath } from '#lib/industries.ts';

	let { data } = $props();

	const groups = INDUSTRY_GROUPS.map((group) => ({
		title: group.title,
		items: group.industries.map((industry) => ({
			href: industryPath(industry),
			label: industry.name,
			why: industry.why
		}))
	}));
</script>

<HubPage
	h1="Made for people who quote it, build it, or fix it"
	lead="FullVue fits companies that sell time and parts together. Find your trade to see what you would use, what it costs, and what it will not do for you."
	{groups}
	faq={data.faq}
	location="industries"
>
	<section class="not fv-card">
		<h2>Where it is not the right fit</h2>
		<p>We would rather tell you now than after you have moved in.</p>
		<ul>
			<li>
				<strong>Home cleaning, window cleaning, pest control, and mowing routes.</strong> These run on
				repeat visits and planned routes. FullVue has neither.
			</li>
			<li>
				<strong>Work sold by the square foot or from a flat-rate book.</strong> There is no measuring
				tool and no ready-made price book.
			</li>
			<li>
				<strong>Work that needs special records,</strong> such as pesticide logs or crane lift plans.
			</li>
			<li>
				<strong>One person with a phone and a few bills a month.</strong> A simple invoicing app costs
				less and is quicker to learn.
			</li>
		</ul>
	</section>
</HubPage>

<style>
	.not {
		max-width: 820px;
		padding: var(--fv-space-5);
	}

	h2 {
		margin: 0 0 var(--fv-space-2);
		font-size: 1.3rem;
	}

	p {
		margin: 0 0 var(--fv-space-3);
		color: var(--fv-text-muted);
	}

	ul {
		margin: 0;
		padding-left: 1.2rem;
	}

	li + li {
		margin-top: 0.6rem;
	}
</style>
