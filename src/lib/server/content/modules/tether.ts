import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'tether',
	slug: 'tether',
	crumb: 'Tether',
	metaTitle: 'Team Messaging for Crews and Office | FullVue Tether',
	metaDescription:
		'Channels, direct messages and notes for your staff, inside the system where the jobs are. Keep shop talk out of group texts, in a history you can search.',
	h1: 'Team chat that knows what a job is',
	lead: 'Get shop talk out of group texts. Message one person or a group, send photos and voice notes, and turn a message into a job, a quote, or a to-do without retyping it.',
	heroShot: { slug: 'tether', alt: 'A FullVue team chat about a customer’s quote' },
	sections: [
		{
			heading: 'Say it once',
			bullets: [
				'Direct messages and named groups. Groups are private to the people in them.',
				'Photos, files, and voice notes. A voice note in English is written out as text when you send it, if your browser can do it.',
				'Search your chats by words or by tag, and pin what matters.'
			]
		},
		{
			heading: 'Tie the talk to the work',
			body: [
				'Type #job/ and the job number, such as #job/TM001, and it becomes a link. #quote/ and #po/ work the same way. Or turn the message into a job, a quote, a to-do, or a note on a job.'
			]
		},
		{
			heading: 'Chat with a customer',
			body: [
				'Open a chat with a customer who has a portal login. They write from the portal and your staff answers in Tether. Customers never see your team’s chats.'
			]
		},
		{
			heading: 'A record you control',
			body: [
				'Administrators can search every message, bring back a deleted one, and export the history.'
			]
		}
	],
	limits: [
		'No calls or video, no @mentions, and no reply threads.',
		'It is not instant. An open chat checks for new messages every few seconds.',
		'It needs a connection.',
		'Staff only, apart from customer chats through the portal.'
	],
	related: [
		{ href: '/modules/to-dos', label: 'To-Dos', why: 'Where “can you handle this?” goes.' },
		{ href: '/modules/sms', label: 'SMS', why: 'Text customers, not coworkers.' },
		{ href: '/modules/email', label: 'Email', why: 'The mail that belongs to a job.' },
		{ href: '/modules/production-meeting', label: 'Production Meetings', why: 'For what is easier to say in person.' }
	],
	faq: [
		{
			q: 'Is this like Slack?',
			a: 'It does the basics: groups, direct messages, files, voice notes, and search. It has no calls, @mentions, or threads. What it adds is that a message can become a job, a quote, or a to-do.'
		},
		{
			q: 'Does it work on phones?',
			a: 'Yes, in the phone’s browser.'
		},
		{
			q: 'Can I see what was deleted?',
			a: 'Yes. Administrators can find deleted messages and bring them back.'
		}
	]
} satisfies ModuleContent;
