import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'sds',
	slug: 'sds',
	crumb: 'SDS',
	metaTitle: 'SDS Management Software for Small Shops | FullVue',
	metaDescription:
		'Keep your safety data sheets in one searchable, tagged library that staff can open from any phone. The SDS module adds $50 a year for up to 10 employees.',
	h1: 'Safety data sheets your crew can find on a phone',
	lead: 'Replace the binder nobody can find. Upload the PDF for each product, tag it, and anyone you allow can open the right one from a phone or a computer.',
	heroShot: { slug: 'sds', alt: 'The FullVue safety data sheet library with names and tags' },
	sections: [
		{
			heading: 'Build the library',
			body: [
				'Add a name, the PDF from your supplier, and tags such as Solvents, Paints, or Lubricants. You make the list of tags.'
			]
		},
		{
			heading: 'Find the sheet when it matters',
			body: [
				'In the library, search by name or tag, tap the sheet, and the PDF opens. The search box at the top of every FullVue screen finds sheets by name and takes you to the library.'
			]
		},
		{
			heading: 'Know who changed what',
			body: ['Viewing, adding, editing, and deleting are separate permissions, and every change is logged with a name.']
		}
	],
	limits: [
		'The sheets do not come with it. You upload the PDFs your suppliers give you.',
		'It keeps no old versions. When a supplier sends a new sheet, add it and delete the old one.',
		'It does not remind you to review old sheets or record who has read one.',
		'Opening a sheet needs a signal and a login.'
	],
	video: { id: 'jg24D6ihl7s', title: 'The SDS library in FullVue' },
	related: [
		{ href: '/modules/hr', label: 'HR', why: 'The rest of your employee paperwork.' },
		{ href: '/modules/purchasing', label: 'Purchasing', why: 'Where the products come from.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'Coolants, solvents, and welding gas.' },
		{ href: '/industries/remodeling', label: 'Remodeling and trade contractors', why: 'Paints, adhesives, and strippers on site.' }
	],
	faq: [
		{
			q: 'Can my crew open a sheet on their phone?',
			a: 'Yes, with a signal and permission to see the library.'
		},
		{
			q: 'Does this make me OSHA compliant?',
			a: 'No software does that by itself. This stores your sheets and makes them easy to find.'
		},
		{
			q: 'Can it remind me to review old sheets?',
			a: 'Not today.'
		}
	]
} satisfies ModuleContent;
