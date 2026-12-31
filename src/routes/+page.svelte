<script lang="ts">
	import AppLauncher from '#lib/app-launcher.svelte';
	import type { ShotRef } from '#lib/content.ts';
	import FaqList from '#lib/faq-list.svelte';
	import { INDUSTRY_GROUPS, industryPath } from '#lib/industries.ts';
	import {
		annualPrice,
		BASE_EMPLOYEES,
		dollars,
		FIELD_SERVICE_BUNDLE,
		FULL_SUITE_BUNDLE,
		MAX_EMPLOYEES,
		perMonthBilledAnnually
	} from '#lib/pricing.ts';
	import ShotFigure from '#lib/shot-figure.svelte';
	import ThemeShot from '#lib/theme-shot.svelte';
	import TrialCta from '#lib/trial-cta.svelte';
	import VideoEmbed from '#lib/video-embed.svelte';

	let { data } = $props();

	interface Step {
		title: string;
		text: string;
		link: { href: string; label: string };
		shot: ShotRef;
	}

	const steps: Step[] = [
		{
			title: 'Quote it, and get it signed',
			text: 'Build the quote from your own parts and labor. Your customer opens a link and types their name to sign, with no account to set up.',
			link: { href: '/modules/sales', label: 'More on quotes' },
			shot: {
				slug: 'customer-quote',
				alt: 'The page a customer sees to read and sign a FullVue quote'
			}
		},
		{
			title: 'Do the work, and keep it on the job',
			text: 'Everyone sees the same job: tasks, drawings, parts, and notes. Hours and parts go on it from the shop or the truck, and a phone saves parts and notes even in a basement with no bars.',
			link: { href: '/features/offline-field-app', label: 'More on working offline' },
			shot: {
				slug: 'scheduling',
				alt: 'The FullVue job schedule for the week, with late work in red'
			}
		},
		{
			title: 'Buy what is missing',
			text: 'Order parts for the job, check them in when they land, and match the vendor’s bill to what came. Stock is counted in every warehouse and on every truck.',
			link: { href: '/modules/purchasing', label: 'More on purchasing' },
			shot: {
				slug: 'purchase-order',
				alt: 'A FullVue purchase order with three lines of bolts and nuts'
			}
		},
		{
			title: 'Bill all of it, and see what you made',
			text: 'Pull the hours and parts into the invoice and send a link to pay. Then look at the job: what you quoted, what it cost, and what was left.',
			link: { href: '/features/job-costing', label: 'More on job costing' },
			shot: {
				slug: 'invoice',
				alt: 'A FullVue invoice with labor and materials lines and a part payment'
			}
		}
	];

	const videos = [
		{ id: 'S18ptA8cySc', title: 'Jobs and everyday work', poster: 'jobs' },
		{ id: 'dBojug0hTr8', title: 'Customers', poster: 'customer' },
		{ id: 'jeWbM4vBzkE', title: 'Field service', poster: 'field-records' },
		{ id: 'SYIZux4tCZU', title: 'Sales and quotes', poster: 'sales' }
	];

	const sets = [
		{
			name: 'Core',
			what: 'Jobs, customers, vendors, parts, and employees. Every plan starts here.',
			keys: ['core' as const]
		},
		{
			name: FIELD_SERVICE_BUNDLE.name,
			what: 'Core, Field, Sales, Invoicing, and Purchasing. The usual choice for crews.',
			keys: FIELD_SERVICE_BUNDLE.keys
		},
		{
			name: FULL_SUITE_BUNDLE.name,
			what: `All ${FULL_SUITE_BUNDLE.keys.length} modules on the price list. Email, texting, AI, 3D Printing, Signage, and Fittings are quoted separately.`,
			keys: FULL_SUITE_BUNDLE.keys
		}
	];
</script>

{#if data.isAppLauncher}
	<AppLauncher />
{:else}
	<article class="home">
		<section class="hero fv-card">
			<div class="hero-copy">
				<h1>Quotes, jobs, stock, and invoices in one place</h1>
				<p class="lead">
					FullVue is software for small companies that quote it, build it, or fix it. Pay only for the
					modules you pick, from {dollars(annualPrice(['core']))} a year for up to {BASE_EMPLOYEES}
					employees.
				</p>
				<TrialCta location="home-hero" />
			</div>
			<div class="hero-shots">
				<div class="desktop">
					<ThemeShot
						slug="landing"
						alt="The FullVue home page with shortcuts, announcements, and money owed by age"
						priority
						sizes="(min-width: 980px) 560px, 88vw"
					/>
				</div>
				<div class="phone">
					<ThemeShot slug="jobs" device="phone" alt="The FullVue jobs list on a phone" sizes="150px" />
				</div>
			</div>
		</section>

		<section class="steps">
			<header>
				<h2>One job, from the first call to the last payment</h2>
				<p>Type it once. The next step picks it up from there.</p>
			</header>
			<ol>
				{#each steps as step (step.title)}
					<li>
						<div class="copy">
							<h3>{step.title}</h3>
							<p>{step.text}</p>
							<a href={step.link.href}>{step.link.label}</a>
						</div>
						<ShotFigure shot={step.shot} sizes="(min-width: 980px) 600px, 92vw" />
					</li>
				{/each}
			</ol>
		</section>

		<section class="prices" aria-labelledby="prices-heading">
			<header>
				<h2 id="prices-heading">The price is on the page</h2>
				<p>
					It is for the whole company, not for each user. More people cost a little more, up to
					{MAX_EMPLOYEES}. Above that, ask us.
				</p>
			</header>
			<ul>
				{#each sets as set (set.name)}
					<li class="fv-card">
						<h3>{set.name}</h3>
						<p class="amount">
							<strong>{dollars(annualPrice(set.keys))}</strong> a year
						</p>
						<p class="month">
							About {dollars(perMonthBilledAnnually(annualPrice(set.keys)))} a month, up to {BASE_EMPLOYEES}
							employees
						</p>
						<p>{set.what}</p>
					</li>
				{/each}
			</ul>
			<p><a href="/pricing">Pick your own modules and team size</a></p>
		</section>

		<section class="pair">
			<div class="fv-card">
				<h2>Keep your accountant in QuickBooks</h2>
				<p>
					Invoices, vendor bills, and customer payments go to QuickBooks Online by themselves. It only goes one way,
					so nothing in QuickBooks can change your jobs. If you would rather keep your books in FullVue,
					add the Accounting module.
				</p>
				<a href="/integrations/quickbooks">What goes to QuickBooks</a>
			</div>
			<div class="fv-card">
				<h2>Ask it a question</h2>
				<p>
					“How much are we owed, and how much of it is late?” Ask FullVue answers from your own records, shows
					where the number came from, and only shows people what they are allowed to see.
				</p>
				<a href="/modules/ai">What you can ask</a>
			</div>
		</section>

		<section class="trades">
			<header>
				<h2>Who uses it, and who should not</h2>
				<p>
					FullVue suits companies that sell time and parts together. If your week is mostly repeat
					visits on a route, <a href="/industries">it is not the right fit</a>, and we say so.
				</p>
			</header>
			<div class="trade-groups">
				{#each INDUSTRY_GROUPS as group (group.title)}
					<div>
						<h3>{group.title}</h3>
						<ul>
							{#each group.industries as industry (industry.slug)}
								<li><a href={industryPath(industry)}>{industry.name}</a></li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</section>

		<section class="videos">
			<header>
				<h2>Watch it work</h2>
				<p>Four short walk-throughs. Nothing loads until you press play.</p>
			</header>
			<div class="video-grid">
				{#each videos as video (video.id)}<VideoEmbed {...video} />{/each}
			</div>
		</section>

		<section class="who fv-card">
			<h2>Made in Appleton, Wisconsin</h2>
			<p>
				FullVue comes from a small, veteran-owned software company. A manufacturer with 27 people has
				run on it since 2023. Write to us and the person who answers helped build it.
				<a href="/company">More about us</a>
			</p>
		</section>

		<FaqList faqs={data.faq ?? []} />

		<section class="closing fv-card">
			<h2>See it with sample data in it</h2>
			<p>
				Your trial comes with a made-up company in it: jobs, customers, and stock. Pick the modules
				you want to try, click around, break things, and decide later. You only pay for the ones you
				keep.
			</p>
			<TrialCta location="home-end" short />
		</section>
	</article>
{/if}

<style>
	.home {
		display: flex;
		flex-direction: column;
		gap: clamp(3rem, 7vw, 5.5rem);
	}

	h2 {
		margin: 0 0 var(--fv-space-3);
		font-size: clamp(1.45rem, 3vw, 2rem);
		line-height: 1.18;
	}

	section > header {
		max-width: 640px;
		margin-bottom: var(--fv-space-5);
	}

	section > header p {
		margin: 0;
		color: var(--fv-text-muted);
		font-size: 1.05rem;
	}

	.hero {
		display: grid;
		gap: var(--fv-space-6);
		padding: clamp(1.4rem, 4vw, 3rem);
		overflow: hidden;
	}

	h1 {
		margin: 0 0 var(--fv-space-4);
		font-size: clamp(1.95rem, 4.6vw, 3rem);
		line-height: 1.08;
		text-wrap: balance;
	}

	.lead {
		margin: 0 0 var(--fv-space-5);
		max-width: 52ch;
		color: var(--fv-text-muted);
		font-size: 1.12rem;
	}

	.hero-shots {
		position: relative;
		padding: 0 0 var(--fv-space-5) 0;
	}

	.desktop,
	.phone {
		overflow: hidden;
		border: 1px solid var(--fv-border-strong);
		background: var(--fv-bg-elevated);
		box-shadow: var(--fv-card-shadow);
	}

	.desktop {
		margin-right: 9%;
		border-radius: var(--fv-radius-md);
	}

	.phone {
		position: absolute;
		right: 0;
		bottom: 0;
		width: 24%;
		border-radius: 16px;
	}

	.hero-shots :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}

	.steps ol {
		display: grid;
		gap: clamp(2.5rem, 5vw, 4rem);
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: step;
	}

	.steps li {
		display: grid;
		gap: var(--fv-space-5);
		align-items: center;
		counter-increment: step;
	}

	.steps h3 {
		display: flex;
		align-items: center;
		gap: var(--fv-space-3);
		margin: 0 0 var(--fv-space-3);
		font-size: 1.3rem;
		line-height: 1.25;
	}

	.steps h3::before {
		content: counter(step);
		display: grid;
		flex: none;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--fv-accent);
		color: #fff;
		font-size: 1rem;
	}

	.copy p {
		margin: 0 0 var(--fv-space-3);
		max-width: 52ch;
	}

	.prices ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
		gap: var(--fv-space-4);
		margin: 0 0 var(--fv-space-4);
		padding: 0;
		list-style: none;
	}

	.prices li,
	.pair > div,
	.who,
	.closing {
		padding: var(--fv-space-5);
	}

	.prices h3 {
		margin: 0 0 var(--fv-space-2);
		font-size: 1.1rem;
	}

	.prices li p {
		margin: 0;
	}

	.prices .amount strong {
		font-family: var(--fv-font-display);
		font-size: 1.9rem;
		font-weight: 600;
	}

	.prices li .month {
		margin-bottom: var(--fv-space-3);
		color: var(--fv-text-muted);
		font-size: 0.93rem;
	}

	.pair {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: var(--fv-space-4);
	}

	.pair h2,
	.who h2 {
		font-size: 1.3rem;
	}

	.pair p {
		margin: 0 0 var(--fv-space-3);
	}

	.trade-groups {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
		gap: var(--fv-space-5);
	}

	.trade-groups h3 {
		margin: 0 0 var(--fv-space-2);
		font-size: 1rem;
	}

	.trade-groups ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.trade-groups a {
		display: inline-block;
		padding: 0.3rem 0;
	}

	.video-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
		gap: var(--fv-space-4);
	}

	.who p,
	.closing p {
		margin: 0;
		max-width: 66ch;
	}

	.closing p {
		margin-bottom: var(--fv-space-4);
	}

	@media (min-width: 980px) {
		.hero {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
			align-items: center;
		}

		.steps li {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
			gap: var(--fv-space-7);
		}

		.steps li:nth-child(even) .copy {
			order: 2;
		}

		.steps li:nth-child(even) {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
		}
	}
</style>
