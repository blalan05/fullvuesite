<script lang="ts">
	import { MODULE_GROUPS, moduleByKey, modulePath, type CatalogModule } from '#lib/catalog.ts';
	import HubPage from '#lib/hub-page.svelte';
	import { annualPrice, BASE_EMPLOYEES, dollars } from '#lib/pricing.ts';
	import ShotFigure from '#lib/shot-figure.svelte';

	let { data } = $props();

	const price = (mod: CatalogModule) => {
		if (!mod.price) return mod.priceNote;
		if (mod.price.perYear === 0) return 'Free';
		return `${dollars(mod.price.perYear)}/yr`;
	};

	const groups = MODULE_GROUPS.map((group) => ({
		title: group.title,
		blurb: group.blurb,
		items: group.modules.map((mod) => ({
			href: modulePath(mod),
			label: mod.name,
			why: mod.summary,
			note: price(mod)
		}))
	}));
</script>

<HubPage
	h1="Pick the modules you will use. Skip the rest."
	lead={`Core holds your jobs, customers, and parts. Everything else is optional and works from the same records. Prices are per year for the whole company, up to ${BASE_EMPLOYEES} employees.`}
	{groups}
	faq={data.faq}
	location="modules"
>
	<section class="starts">
		<h2>Three places to start</h2>
		<ul>
			{#each data.starts as start (start.title)}
				<li class="fv-card">
					<h3>{start.title}</h3>
					<p>{start.why}</p>
					<p class="set">{start.keys.map((key) => moduleByKey(key).name).join(', ')}</p>
					<p class="total">
						<strong>{dollars(annualPrice(start.keys))} a year</strong>
						<a href={`/pricing?modules=${start.keys.join(',')}`}
							>Change this set<span class="fv-sr-only">: {start.title}</span></a
						>
					</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="look">
		<div>
			<h2>One job, seen by every module</h2>
			<p>
				The quote, the hours, the parts, the purchase orders, and the invoice are all kept on the same job.
				Add a module and it reads what is already there.
			</p>
		</div>
		<ShotFigure
			shot={{
				slug: 'jobs',
				alt: 'The FullVue jobs list with the department each job is in, due date, and customer'
			}}
			sizes="(min-width: 980px) 600px, 92vw"
		/>
	</section>
</HubPage>

<style>
	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: 1.3rem;
		line-height: 1.2;
	}

	.starts ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
		gap: var(--fv-space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.starts li {
		display: flex;
		flex-direction: column;
		padding: var(--fv-space-5);
	}

	h3 {
		margin: 0 0 var(--fv-space-2);
		font-size: 1.08rem;
	}

	.starts p {
		margin: 0 0 var(--fv-space-3);
	}

	.set {
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.starts .total {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--fv-space-2);
		margin: auto 0 0;
	}

	.look {
		display: grid;
		gap: var(--fv-space-5);
		align-items: center;
	}

	.look p {
		margin: 0;
		max-width: 58ch;
	}

	@media (min-width: 980px) {
		.look {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
			gap: var(--fv-space-7);
		}
	}
</style>
