<script lang="ts">
	import type { Snippet } from 'svelte';
	import Breadcrumb from '#lib/breadcrumb.svelte';
	import { moduleByKey, modulePath, type ModuleKey } from '#lib/catalog.ts';
	import type { PageContent } from '#lib/content.ts';
	import FaqList from '#lib/faq-list.svelte';
	import LinkCards from '#lib/link-cards.svelte';
	import ModulePrices from '#lib/module-prices.svelte';
	import { BASE_EMPLOYEES, dollars } from '#lib/pricing.ts';
	import RichText from '#lib/rich-text.svelte';
	import ShotFigure from '#lib/shot-figure.svelte';
	import TrialCta from '#lib/trial-cta.svelte';
	import VideoEmbed from '#lib/video-embed.svelte';

	interface Props {
		content: PageContent;
		/** Where the trial button was clicked, for the counts. */
		location: string;
		/** Set on a module's own page: shows its price under the opening. */
		moduleKey?: ModuleKey;
		/** Something to use, right under the opening. It takes the place of the first trial button. */
		tool?: Snippet;
	}

	let { content, location, moduleKey, tool }: Props = $props();

	const mod = $derived(moduleKey ? moduleByKey(moduleKey) : undefined);

	const priceLine = $derived.by(() => {
		if (!mod) return '';
		if (!mod.price) {
			return mod.key === 'ai'
				? 'No list price. [Ask us](/contact) and we will quote it. Using it takes credits, and 1,000 a month are included.'
				: 'No list price. [Ask us](/contact) and we will quote it.';
		}
		if (mod.price.perYear === 0) return 'Free with Core.';
		const amount = `**${dollars(mod.price.perYear)} a year** for up to ${BASE_EMPLOYEES} employees`;
		if (mod.key === 'core') return `${amount}. Every other module adds to it.`;
		const need = mod.needs && moduleByKey(mod.needs);
		return need
			? `${amount}, on top of Core and [${need.name}](${modulePath(need)}), which it needs.`
			: `${amount}, on top of Core.`;
	});

	/** Tick these for the visitor when they go on to the trial or the calculator. */
	const picks = $derived(
		(moduleKey ? [moduleKey] : (content.modules ?? []).map((entry) => entry.key)).filter(
			(key) => key !== 'core' && moduleByKey(key).inTrial
		)
	);
</script>

<article class="page">
	<header class={['hero', content.heroShot && 'has-shot']}>
		<div class="hero-copy">
			<Breadcrumb />
			<h1>{content.h1}</h1>
			<p class="lead"><RichText text={content.lead} /></p>
			{#if priceLine}<p class="price"><RichText text={priceLine} /></p>{/if}
			{#if !tool}<TrialCta {location} modules={picks} />{/if}
		</div>
		{#if content.heroShot}
			<ShotFigure
				shot={content.heroShot}
				priority
				sizes={content.heroShot.device === 'phone' ? '260px' : '(min-width: 980px) 600px, 92vw'}
			/>
		{/if}
	</header>

	{@render tool?.()}

	{#each content.sections as section (section.heading)}
		<section class={['block', section.shot && 'has-shot']}>
			<div class={['copy', section.table && 'is-wide']}>
				<h2>{section.heading}</h2>
				{#each section.body ?? [] as paragraph}
					<p><RichText text={paragraph} /></p>
				{/each}
				{#if section.steps}
					<ol>
						{#each section.steps as step}<li><RichText text={step} /></li>{/each}
					</ol>
				{/if}
				{#if section.bullets}
					<ul>
						{#each section.bullets as bullet}<li><RichText text={bullet} /></li>{/each}
					</ul>
				{/if}
				{#if section.table}
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<div class="table-wrap" tabindex="0" role="region" aria-label={section.table.caption}>
						<!-- On phones the rows are stacked, and a browser stops calling that a
						     table. The roles keep it one for screen readers. -->
						<!-- svelte-ignore a11y_no_redundant_roles -->
						<table role="table" class={[section.table.head.length > 2 && 'stacks']}>
							<caption>{section.table.caption}</caption>
							<thead role="rowgroup">
								<tr role="row">
									{#each section.table.head as cell}
										{#if cell}<th scope="col" role="columnheader">{cell}</th>{:else}<td role="cell"
											></td>{/if}
									{/each}
								</tr>
							</thead>
							<tbody role="rowgroup">
								{#each section.table.rows as [first = '', ...rest]}
									<tr role="row">
										<th scope="row" role="rowheader"><RichText text={first} /></th>
										{#each rest as cell, column}
											<td role="cell">
												<span class="column" aria-hidden="true">{section.table.head[column + 1]}</span>
												<span><RichText text={cell} /></span>
											</td>
										{/each}
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
					{#if section.table.note}
						<p class="note"><RichText text={section.table.note} /></p>
					{/if}
				{/if}
			</div>
			{#if section.shot}
				<ShotFigure
					shot={section.shot}
					sizes={section.shot.device === 'phone' ? '260px' : '(min-width: 980px) 560px, 92vw'}
				/>
			{/if}
		</section>
	{/each}

	{#if content.video}
		<section class="block">
			<div class="video">
				<h2>See it working</h2>
				<VideoEmbed
					id={content.video.id}
					title={content.video.title}
					poster={content.heroShot?.slug ?? 'jobs'}
				/>
			</div>
		</section>
	{/if}

	{#if content.limits?.length}
		<section class="limits fv-card">
			<h2>{content.limitsHeading ?? 'Good to know before you start'}</h2>
			<ul>
				{#each content.limits as limit}<li><RichText text={limit} /></li>{/each}
			</ul>
		</section>
	{/if}

	{#if content.modules?.length}
		<ModulePrices modules={content.modules} />
	{/if}

	{#if content.faq.length}
		<FaqList faqs={content.faq} />
	{/if}

	<section>
		<h2>Read next</h2>
		<LinkCards items={content.related} />
	</section>

	<section class="closing fv-card">
		{#if tool}
			<h2>Know this for every job</h2>
			<p>
				FullVue is software for shops and trades. It keeps the hours, parts, and costs of each job next to
				what you quoted. The trial has a made-up company in it, so you can look around right away.
			</p>
		{:else}
			<h2>Try it with sample data in it</h2>
			<p>
				Your trial comes with a made-up company already in it, so you can look around before you add your
				own work. Would you rather talk it through first? <a href="/contact">Ask us</a>.
			</p>
		{/if}
		<TrialCta location={`${location}-end`} modules={picks} short />
	</section>
</article>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: clamp(2.75rem, 6vw, 4.5rem);
	}

	.hero {
		display: grid;
		gap: var(--fv-space-6);
		padding-top: var(--fv-space-2);
	}

	.hero-copy {
		max-width: 720px;
	}

	h1 {
		margin: 0 0 var(--fv-space-4);
		line-height: 1.12;
	}

	.lead {
		margin: 0 0 var(--fv-space-4);
		max-width: 62ch;
		color: var(--fv-text-muted);
		font-size: 1.12rem;
	}

	.price {
		margin: 0 0 var(--fv-space-4);
	}

	.block {
		display: grid;
		gap: var(--fv-space-5);
		align-items: center;
	}

	.copy {
		min-width: 0;
		max-width: 720px;
	}

	.copy.is-wide {
		max-width: none;
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: clamp(1.35rem, 2.6vw, 1.75rem);
		line-height: 1.2;
	}

	.copy p,
	.copy li,
	.limits li {
		max-width: 68ch;
	}

	.copy p {
		margin: 0 0 var(--fv-space-3);
	}

	.copy ul,
	.copy ol,
	.limits ul {
		margin: 0;
		padding-left: 1.2rem;
	}

	li + li {
		margin-top: 0.55rem;
	}

	li::marker {
		color: var(--fv-accent-hover);
	}

	.table-wrap {
		overflow-x: auto;
		margin-top: var(--fv-space-3);
		border: 1px solid var(--fv-border-strong);
		border-radius: var(--fv-radius-md);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		background: var(--fv-bg-card);
		font-size: 0.95rem;
	}

	caption {
		padding: var(--fv-space-3) var(--fv-space-4) 0;
		background: var(--fv-bg-card);
		color: var(--fv-text-muted);
		font-size: 0.88rem;
		text-align: left;
	}

	th,
	td {
		padding: 0.75rem var(--fv-space-4);
		border-top: 1px solid var(--fv-border);
		text-align: left;
		vertical-align: top;
	}

	thead th {
		border-top: 0;
		font-family: var(--fv-font-display);
		font-weight: 550;
	}

	tbody th {
		font-weight: 600;
	}

	.column {
		display: none;
	}

	/* A phone is too narrow for three columns side by side: the last ones would be
	   out of sight. Each row becomes a small block with the column names in it. */
	@media (max-width: 640px) {
		.stacks,
		.stacks caption,
		.stacks tbody,
		.stacks tr,
		.stacks tbody th {
			display: block;
		}

		.stacks caption {
			padding-bottom: var(--fv-space-3);
		}

		.stacks thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.stacks tbody tr {
			padding: var(--fv-space-3) var(--fv-space-4);
			border-top: 1px solid var(--fv-border-strong);
		}

		.stacks tbody th,
		.stacks tbody td {
			padding: 0;
			border: 0;
		}

		.stacks tbody td {
			display: grid;
			grid-template-columns: 6.5rem minmax(0, 1fr);
			gap: var(--fv-space-3);
			margin-top: var(--fv-space-2);
		}

		.stacks .column {
			display: block;
			color: var(--fv-text-muted);
		}
	}

	.copy .note {
		margin-top: var(--fv-space-3);
		max-width: 80ch;
		color: var(--fv-text-muted);
		font-size: 0.88rem;
	}

	.video {
		width: 100%;
		max-width: 780px;
	}

	.limits {
		padding: var(--fv-space-5);
		max-width: 820px;
	}

	.closing {
		padding: var(--fv-space-6) var(--fv-space-5);
	}

	.closing p {
		margin: 0 0 var(--fv-space-4);
		max-width: 62ch;
	}

	@media (min-width: 980px) {
		.hero.has-shot {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			align-items: center;
		}

		.block.has-shot {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
			gap: var(--fv-space-7);
		}
	}
</style>
