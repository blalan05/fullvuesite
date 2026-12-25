<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { CONTACT_SENT_KEY, startAnalytics, track } from '#lib/analytics.ts';

	// Counted once per message: a reload or a bookmark of this page is not a lead.
	afterNavigate(() => {
		try {
			if (sessionStorage.getItem(CONTACT_SENT_KEY) !== '1') return;
			sessionStorage.removeItem(CONTACT_SENT_KEY);
		} catch {
			return;
		}
		startAnalytics({ atOnce: true });
		track('generate_lead', { form: 'contact' });
	});
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<article class="page narrow">
	<h1>Thanks, we got your message</h1>
	<p class="lead">
		A real person will reply within one business day. Your note goes straight to the team that builds
		FullVue, not to a ticket queue.
	</p>
	<p>While you wait:</p>
	<ul>
		<li><a href="/trial">Start a free 14-day trial</a> and look around a sample company.</li>
		<li><a href="/modules">See what each module does</a>.</li>
		<li><a href="/pricing">Work out your price</a>.</li>
	</ul>
</article>

<style>
	.narrow {
		max-width: 720px;
		padding-top: var(--fv-space-5);
	}

	h1 {
		margin: 0 0 var(--fv-space-3);
	}

	.lead {
		color: var(--fv-text-muted);
		font-size: 1.1rem;
	}

	li + li {
		margin-top: 0.5rem;
	}
</style>
