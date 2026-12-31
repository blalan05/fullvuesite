import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'hiring',
	slug: 'hiring',
	crumb: 'Hiring',
	metaTitle: 'Applicant Tracking for Small Business | FullVue Hiring',
	metaDescription:
		'Track openings, candidates, interviews and offers on one board. Candidates sign the offer by link, then become an employee with onboarding to-dos.',
	h1: 'Applicant tracking for a shop that hires a few times a year',
	lead: 'Keep every applicant on one board, from the first resume to the signed offer. Then turn the one you pick into an employee without typing them in again.',
	heroShot: { slug: 'hiring', alt: 'The FullVue hiring board with candidates in columns by stage' },
	sections: [
		{
			heading: 'One board per opening',
			body: [
				'Drag people between Applied, Screening, Interview, and Offer. Drop in a PDF or Word (.docx) resume and FullVue fills in the name and email it finds. It cannot read a scan. Note where they came from, so you learn which sources lead to hires.'
			]
		},
		{
			heading: 'Interviews that compare like with like',
			body: [
				'Give each interviewer permission to see Hiring, then send them the link to the candidate’s page. They rate every requirement from one to four, add notes, and say yes or no. Someone who is only an interviewer sees just their own scores, so the loudest opinion does not win. The hiring manager sees them all.'
			]
		},
		{
			heading: 'An offer they sign on their phone',
			body: [
				'The letter fills in from your template: position, pay, start date, and department. The candidate opens a private link, reads it, and signs. You see when it was sent, opened, and signed.'
			]
		},
		{
			heading: 'Hire in one step',
			body: [
				'“Hire” creates the employee and their login, sets their pay and position, files the signed offer, and turns your checklist into [to-dos](/modules/to-dos). It also emails the new hire a link to fill in their W-4 and I-9 answers.'
			]
		}
	],
	limits: [
		'There is no careers page and no application form for your website. You add each applicant.',
		'It does not post to Indeed or any other job board.',
		'The W-4 and I-9 answers are collected and signed, but you still complete the official forms. FullVue does not show the full Social Security number afterwards, so your payroll person has to ask for it.',
		'It does not send calendar invites, run background checks, or email rejections.',
		'It needs the [HR](/modules/hr) module, which holds your list of positions. The onboarding checklist needs [To-Dos](/modules/to-dos), which is free.',
		'In a trial, the hiring board starts empty. Pick HR too, then add a position and a made-up candidate to try it.'
	],
	related: [
		{ href: '/modules/hr', label: 'HR', why: 'The employee record a new hire lands in.' },
		{ href: '/modules/attendance', label: 'Attendance', why: 'Clock them in on the first day.' },
		{ href: '/modules/to-dos', label: 'To-Dos', why: 'Where the onboarding checklist goes.' },
		{ href: '/industries/manufacturing', label: 'Small manufacturers', why: 'For companies adding people to the floor.' }
	],
	faq: [
		{
			q: 'Can people apply on my website?',
			a: 'Not yet. You add each applicant, usually from their resume, which fills in the name and email.'
		},
		{
			q: 'Do applicants count toward my price?',
			a: 'No. Only employees count, so nothing changes until you hire someone.'
		},
		{
			q: 'Do candidates need an account?',
			a: 'No. They sign the offer and fill in new-hire forms from a private link.'
		},
		{
			q: 'Does AI decide who I should hire?',
			a: 'No. If you turn it on, it points to where a resume shows each requirement, with names and contact details taken out first. You decide.'
		}
	]
} satisfies ModuleContent;
