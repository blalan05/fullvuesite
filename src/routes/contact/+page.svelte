<script lang="ts">
	import { CONTACT_SENT_KEY } from '#lib/analytics.ts';
	import Breadcrumb from '#lib/breadcrumb.svelte';

	let sending = $state(false);

	/** Sends once, however often the button is pressed. */
	function send(event: SubmitEvent) {
		if (sending) return event.preventDefault();
		sending = true;
		markSent();
	}

	/** Tells the thank-you page that a message really was sent, so it counts once. */
	function markSent() {
		try {
			sessionStorage.setItem(CONTACT_SENT_KEY, '1');
		} catch {
			// Storage is blocked. The message still goes; it is only not counted.
		}
	}
</script>

<!-- Back from the next page, or from an error: the form can be sent again. -->
<svelte:window onpageshow={() => (sending = false)} />

<article class="page narrow">
	<header>
		<Breadcrumb />
		<h1>Contact FullVue</h1>
		<p class="lead">
			Ask about modules, pricing, moving your data, or a problem you are having. Your note goes to the
			people who build FullVue, and we reply within one business day.
		</p>
	</header>

	<!-- Netlify finds this form in the built page and removes its own attributes.
	     netlify-honeypot is not standard HTML, so it is spread in to keep the
	     type check quiet. -->
	<form
		name="contact"
		method="POST"
		action="/thank-you"
		data-netlify="true"
		{...{ 'netlify-honeypot': 'bot-field' }}
		class="fv-card"
		onsubmit={send}
	>
		<input type="hidden" name="form-name" value="contact" />
		<p class="trap" aria-hidden="true">
			<label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
		</p>

		<div class="fields">
			<div>
				<label for="name">Name</label>
				<input id="name" name="name" class="fv-field" required autocomplete="name" />
			</div>
			<div>
				<label for="email">Email</label>
				<input id="email" name="email" type="email" class="fv-field" required autocomplete="email" />
			</div>
			<div>
				<label for="company">Company <span class="optional">(optional)</span></label>
				<input id="company" name="company" class="fv-field" autocomplete="organization" />
			</div>
			<div>
				<label for="phone">Phone <span class="optional">(optional)</span></label>
				<input id="phone" name="phone" type="tel" class="fv-field" autocomplete="tel" />
			</div>
			<div class="wide">
				<label for="message">Message</label>
				<textarea
					id="message"
					name="message"
					class="fv-field"
					rows="6"
					required
					aria-describedby="message-hint"
				></textarea>
				<p id="message-hint" class="optional">
					Tell us how you quote, schedule and invoice today, and we can answer with your work in mind.
				</p>
			</div>
		</div>
		<button class="fv-btn fv-btn--primary fv-btn--lg" aria-disabled={sending}>
			{sending ? 'Sending…' : 'Send message'}
		</button>
	</form>

	<p class="more">
		Would you rather look around first? <a href="/trial">Start a free 14-day trial</a>, no card needed.
		Most prices are <a href="/pricing">on the pricing page</a>, and you can read
		<a href="/company">who we are</a>.
	</p>
</article>

<style>
	.narrow {
		max-width: 720px;
	}

	h1 {
		margin: 0 0 var(--fv-space-3);
	}

	.lead {
		margin: 0 0 var(--fv-space-5);
		color: var(--fv-text-muted);
		font-size: 1.1rem;
	}

	form {
		padding: clamp(1.1rem, 4vw, 2rem);
	}

	.fields {
		display: grid;
		gap: var(--fv-space-4);
		margin-bottom: var(--fv-space-5);
	}

	label {
		display: block;
		margin-bottom: 0.35rem;
		font-weight: 600;
	}

	.optional {
		color: var(--fv-text-muted);
		font-size: 0.93rem;
		font-weight: 400;
	}

	p.optional {
		margin: 0.35rem 0 0;
	}

	.trap {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		margin: 0;
		overflow: hidden;
	}

	.more {
		margin: var(--fv-space-5) 0 0;
	}

	@media (min-width: 560px) {
		.fields {
			grid-template-columns: 1fr 1fr;
		}

		.wide {
			grid-column: 1 / -1;
		}
	}
</style>
