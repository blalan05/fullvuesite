<script lang="ts">
	import LegalPage from '#lib/legal-page.svelte';
	import { LEGAL } from '#lib/legal.js';

	let { data } = $props();
</script>

<LegalPage title="Website Terms of Use" document={LEGAL.termsOfUse} headings={data.headings}>
	<p>
		This website is operated by Foundational Technologies, LLC, a Wisconsin limited liability
		company based in Appleton, Wisconsin (&ldquo;FoundTech,&rdquo; &ldquo;we,&rdquo;
		&ldquo;us&rdquo;). These Terms of Use govern your use of our public websites, including
		fullvue.io (the &ldquo;Site&rdquo;). By using the Site, you agree to these Terms of Use.
	</p>
	<p>
		These terms cover the Site only. Trials and subscriptions to the FullVue service are governed
		by the <a href="/subscription-agreement">FullVue Subscription Agreement</a>, which controls
		over these Terms of Use for anything relating to the service. Our
		<a href="/privacypolicy">Privacy Policy</a> describes how we handle personal data.
	</p>

	<h2 id="use-of-the-site">1. Use of the Site</h2>
	<p>
		You may view, download, and print content from the Site for evaluating and doing business with
		FoundTech. You agree not to: use the Site for any unlawful purpose; interfere with or disrupt
		the Site or the servers and networks that host it; attempt to gain unauthorized access to any
		system, account, or data connected to the Site; or scrape, harvest, or bulk-collect content or
		contact information from the Site by automated means, except for the normal operation of
		public search engines indexing the Site.
	</p>

	<h2 id="content-and-trademarks">2. Content and Trademarks</h2>
	<p>
		All content on the Site &mdash; text, graphics, logos, icons, images, and software &mdash; is
		the property of FoundTech or its licensors and is protected by copyright, trademark, and other
		intellectual-property laws. FullVue, FoundTech, and related logos are trademarks of
		Foundational Technologies, LLC. All rights not expressly granted are reserved. Content on the
		Site is provided for general information and may change without notice; it is not a binding
		offer, and product features and prices are confirmed in the
		<a href="/subscription-agreement">Subscription Agreement</a> and its Order Details.
	</p>

	<h2 id="submissions">3. Submissions</h2>
	<p>
		Personal data you submit through Site forms is handled as described in our
		<a href="/privacypolicy">Privacy Policy</a>. If you send us ideas, suggestions, or feedback
		about our products through the Site, we may use them without restriction or obligation.
	</p>

	<h2 id="third-party-links">4. Third-Party Links</h2>
	<p>
		The Site may link to third-party websites. They are not under our control, we are not
		responsible for their content or practices, and a link does not imply endorsement.
	</p>

	<h2 id="text-messaging-sms-terms">5. Text Messaging (SMS) Terms</h2>
	<p>
		<strong>FullVue</strong> is provided by Foundational Technologies, LLC
		(&ldquo;FoundTech&rdquo;). FullVue includes features that allow FoundTech&rsquo;s business
		customers to send SMS to their own customers&mdash;for example, account notification messages
		such as job status updates. FoundTech delivers those messages through its platform; the
		business using FullVue is responsible for obtaining consent and for the content of messages to
		its customers.
	</p>
	<p>
		<strong>End recipients of SMS sent via FullVue:</strong> If you receive texts in connection
		with a service from a FullVue customer, your agreement to receive those messages is with that
		business. You may opt out by replying <strong>STOP</strong> to the program as provided in the
		messages you receive. Reply <strong>HELP</strong> for assistance with the text program.
		Message frequency varies. Message and data rates may apply. Consent is not a condition of
		purchase. Service-specific questions should be directed to the business that messages you.
	</p>
	<p>
		<strong>FoundTech business customers:</strong> You agree to use SMS features only in
		compliance with applicable law, carrier rules, and your agreements with FoundTech, including
		obtaining proper consent before messaging end users.
	</p>
	<p>
		<strong>Privacy:</strong> Text messaging originator opt-in data and consent will not be shared
		with any third parties, consistent with FoundTech&rsquo;s
		<a href="/privacypolicy">Privacy Policy</a>.
	</p>

	<h2 id="disclaimer">6. Disclaimer</h2>
	<p>
		THE SITE AND ITS CONTENT ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE,&rdquo;
		WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED
		WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO
		NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.
	</p>

	<h2 id="limitation-of-liability">7. Limitation of Liability</h2>
	<p>
		TO THE MAXIMUM EXTENT PERMITTED BY LAW, FOUNDTECH&rsquo;S AGGREGATE LIABILITY ARISING OUT OF
		OR RELATING TO THE SITE OR THESE TERMS OF USE WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS
		(USD 100), AND FOUNDTECH WILL NOT BE LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, OR
		CONSEQUENTIAL DAMAGES. Liability relating to the FullVue service is governed exclusively by
		the <a href="/subscription-agreement">Subscription Agreement</a>.
	</p>

	<h2 id="changes-to-these-terms">8. Changes to these Terms</h2>
	<p>
		We may update these Terms of Use from time to time. The version and effective date at the top
		of this page identify the current terms, and we will post material changes prominently on the
		Site before they take effect. Your use of the Site after a new version takes effect
		constitutes acceptance of it. Archived copies of prior versions are available on request.
	</p>

	<h2 id="governing-law-and-venue">9. Governing Law and Venue</h2>
	<p>
		These Terms of Use are governed by the laws of the State of Wisconsin, without regard to its
		conflict-of-law rules. Any dispute arising out of or relating to the Site or these Terms of
		Use will be brought exclusively in the state courts sitting in Outagamie County, Wisconsin, or
		the United States District Court for the Eastern District of Wisconsin, and each party
		consents to the personal jurisdiction and venue of those courts.
	</p>

	<h2 id="contact">10. Contact</h2>
	<p>
		Questions about these Terms of Use can be sent to
		<a href="mailto:sales@foundtechsolutions.com">sales@foundtechsolutions.com</a> or through our
		<a href="/contact">contact form</a>. Foundational Technologies, LLC is based in Appleton,
		Wisconsin.
	</p>
</LegalPage>
