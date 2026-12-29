import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'support',
	slug: 'support',
	crumb: 'Customer Support',
	metaTitle: 'Service Ticket Software for Small Teams | FullVue',
	metaDescription:
		'Log support tickets against the customer, the product they own and the job it leads to, so anyone who picks up the phone can see what has happened so far.',
	h1: 'Service tickets that keep the whole story',
	lead: 'When a customer calls back, anyone who picks up can see the problem, the exact unit, who owns it, and what has been tried. Tickets are your team’s own record. Customers do not see them.',
	heroShot: { slug: 'support', alt: 'The FullVue support ticket list with status, priority, and due times' },
	sections: [
		{
			heading: 'Give every problem an owner and a deadline',
			body: [
				'Set a priority and FullVue works out when you should answer and when you should fix it, from targets you choose. Late tickets are labeled, and you can filter to only those.'
			]
		},
		{
			heading: 'Keep the calls with the ticket',
			body: [
				'Log each contact with the time, the method, and notes. Mark the one that fixed it as the solution, and the ticket is marked resolved. Take the mark off and it opens again.'
			]
		},
		{
			heading: 'See what the fix cost you',
			body: [
				'Put jobs on a ticket and see their labor, materials, and mileage there. That is how you learn what a bad batch of parts really cost.'
			]
		},
		{
			heading: 'Requests from customers come with Core',
			body: [
				'Customers can [ask for work online](/features/online-booking), and your team can turn a request into a ticket, a job, or a quote without retyping it.'
			]
		}
	],
	limits: [
		'Tickets do not email the customer, and customer emails do not become tickets.',
		'No alert goes out when a ticket runs late. You see the label.',
		'Due times count nights and weekends.',
		'Naming the exact unit on a ticket needs the [Products](/modules/products) module.',
		'There is no live chat, help center, or customer rating.'
	],
	related: [
		{ href: '/modules/products', label: 'Products', why: 'The unit each ticket is about.' },
		{ href: '/modules/sms', label: 'SMS', why: 'Text the customer from the job.' },
		{ href: '/modules/email', label: 'Email', why: 'Keep their emails with the job, quote, or invoice.' },
		{ href: '/industries/computer-repair', label: 'Computer repair', why: 'How tickets fit a repair bench.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'Support what you build.' }
	],
	faq: [
		{
			q: 'Can customers open a ticket themselves?',
			a: 'Not a ticket. They can send a request from your booking page or the portal, and your team turns it into a ticket, job, or quote.'
		},
		{
			q: 'Does the customer get emails about their ticket?',
			a: 'No. You contact them the way you do now, and log it.'
		},
		{
			q: 'Can I see what warranty work costs me?',
			a: 'You can see the labor and parts on each ticket’s jobs. FullVue does not track warranty dates.'
		}
	]
} satisfies ModuleContent;
