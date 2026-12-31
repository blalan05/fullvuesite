import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'sms',
	slug: 'sms',
	crumb: 'SMS',
	metaTitle: 'Text Messaging for Contractors | FullVue SMS',
	metaDescription:
		'Text customers about their jobs, record who has agreed to be texted, and send review requests when the work is done. Contact us for texting prices.',
	h1: 'Text your customers from the job, and get the answer on the job',
	lead: 'People answer texts faster than calls. Send an update from the job, and a reply from the customer’s own number lands on their open job, where the crew can see it. You ask the customer first, FullVue confirms it by text, and it keeps track of who said yes.',
	heroShot: { slug: 'field-messages', alt: 'FullVue settings for the messages a crew can send customers from a job' },
	sections: [
		{
			heading: 'Your own wording, ready to send',
			body: [
				'The office writes the messages once, such as “on the way.” On a tablet or a computer they show as buttons on the job, and sending one can start the technician’s travel time. On a phone, the technician opens “Message customer” and picks one from the list. An admin has to allow that first, because the standard technician role can only use the buttons.'
			]
		},
		{
			heading: 'Replies go to the right people',
			body: [
				'A reply from the number on the customer’s record lands on their active job, and the people on that job are told. The texts, and the emails you send from the job, sit in one thread.'
			]
		},
		{
			heading: 'Permission, handled',
			body: [
				'Ask the customer first, using the words FullVue shows you. Then the first text asks them to confirm, and your latest message waits until they reply YES. STOP ends it, and nobody on your staff can override that. If they opted out, the message goes by email when you have their address.'
			]
		},
		{
			heading: 'Ask for a review while they are happy',
			body: [
				'After the job is finished, FullVue can send your Google review link by text or email. You choose the delay, and it will not ask the same customer over and over.'
			]
		}
	],
	limits: [
		'It needs a texting number, which we set up for you. One number for each company, in the US.',
		'The text that asks for permission names FullVue, not your company.',
		'The ready-made messages and the review requests are set up in the [Field](/modules/field) module.',
		'**Text the number on the customer’s record.** That is how FullVue knows which job a reply belongs to.',
		'**A text that starts with Stop or Cancel ends their texts.** Ask customers to call if they need to cancel a visit. If someone asks you to stop in a longer message, stop texting them yourself.',
		'It does not send bulk or marketing texts, pictures, or automatic appointment reminders.',
		'A text from someone with no open job is not saved. The after-hours assistant, which also needs the AI module, can answer it and start a service request.'
	],
	related: [
		{ href: '/modules/field', label: 'Field', why: 'Where the one-tap messages live.' },
		{ href: '/modules/support', label: 'Customer Support', why: 'For problems after the job.' },
		{ href: '/features/online-booking', label: 'Online requests', why: 'Another way for customers to reach you.' },
		{ href: '/modules/email', label: 'Email', why: 'Keep email with the job too.' }
	],
	faq: [
		{
			q: 'Can customers text back?',
			a: 'Yes. If they text from the number on their record and have an open job, the reply shows there and the crew is told.'
		},
		{
			q: 'Do I have to manage permission to text?',
			a: 'Partly. You ask the customer first, using the words on the screen. FullVue then texts them to confirm, waits for a yes, and honors STOP.'
		},
		{
			q: 'Can I send a promotion to everyone?',
			a: 'No. It is for messages about jobs.'
		},
		{
			q: 'What does it cost?',
			a: 'There is no list price. [Ask us](/contact) and we will quote it with your other modules.'
		}
	]
} satisfies ModuleContent;
