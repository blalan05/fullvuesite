import type { ModuleContent } from '#lib/content.ts';
import { annualPrice, BASE_EMPLOYEES, dollars } from '#lib/pricing.ts';

export default {
	key: 'printing',
	slug: '3d-printing',
	crumb: '3D Printing',
	metaTitle: '3D Print Farm Software With Job Costing | FullVue',
	metaDescription:
		'Queue prints across Klipper, OctoPrint, Prusa and Bambu printers, track spools by the gram, and see what each part cost with failed prints counted in.',
	h1: '3D print farm software that knows what each part cost',
	lead: 'For shops that sell or use 3D printed parts. Queue plates from a job, see what every printer is doing, count filament by the gram, and get the real cost of each good part. Filament printers only, and always as part of your jobs, stock, and invoices.',
	heroShot: { slug: 'print-queue', alt: 'The FullVue 3D print queue with jobs, printers, and time estimates' },
	sections: [
		{
			heading: 'Plan the plates from the job',
			body: [
				'Open a job and FullVue works out how many parts are needed, printed, on open prints, and still to go. It then suggests the number of plates. Each plate becomes one print in the queue.'
			],
			bullets: [
				'Upload a sliced .3mf, .gcode, or .bgcode file. Grams, print time, and printer model are read from the file when your slicer writes them there. Fill in the rest by hand.',
				'A file with a printer model on it cannot be sent to a different model.',
				'A job cannot be marked complete while it still has open prints.'
			]
		},
		{
			heading: 'Run the queue',
			body: [
				'Every printer has a card with its state, current print, percent done, time left, temperatures, and the spools that are loaded. Printers you run by hand show time since start against the estimate.'
			],
			bullets: [
				'Reorder, assign, start, pause, resume, cancel, or reprint.',
				'Starting a print asks someone to confirm the bed is clear, and records who did.',
				'Finishing a print records good parts, scrap, minutes, and grams. A failed print asks for the reason.'
			]
		},
		{
			heading: 'Count filament by the spool',
			body: [
				'Each spool is a lot in your inventory, counted in grams. Load it into a printer, and every finished or failed print takes its grams off the spool and puts them on the job. Spools arrive on a [purchase order](/modules/purchasing) like any other part.'
			]
		},
		{
			heading: 'See what a good part really costs',
			shot: { slug: 'print-cost', alt: 'The cost per printed part report, with filament, machine time, and failed prints' },
			body: [
				'Give each printer an hourly rate. FullVue adds filament and machine time to the [job’s cost](/features/job-costing), next to labor and materials.'
			],
			bullets: [
				'**Cost per printed part:** failed prints raise the cost of the good ones, as they do in real life.',
				'**Print success and failure:** which printers and which reasons cost you the most.',
				'**Printer utilization** and **filament usage**, with a flag on filament that is running short.'
			]
		},
		{
			heading: 'Printers it can connect to',
			body: [
				'You can run everything by hand with no connection at all. To see live status and start prints from FullVue, a small program runs on a computer or Raspberry Pi in your shop. We help you set it up.'
			],
			table: {
				caption: 'Printer connections',
				head: ['Printers', 'How they connect'],
				rows: [
					['Klipper machines (Voron, RatRig, Sovol, Elegoo Neptune 4, and others)', 'Moonraker'],
					['Anything running OctoPrint', 'OctoPrint'],
					['Prusa MK4, MK4S, MK3.9, XL, MINI+, CORE One', 'PrusaLink'],
					['Bambu Lab X1, P1, A1', 'Your local network, in Developer Mode only'],
					['Any other filament printer', 'By hand: you press Start and Finish']
				]
			}
		}
	],
	limits: [
		'It does not slice. Slice in the software you use now and upload the result.',
		'Bambu Lab printers must be in LAN Only mode with Developer Mode on. Bambu’s cloud and phone app do not work on the printer while it is.',
		'The connections were built from each maker’s published documents. Check 3D Printing in the module list when you start a trial, and try it with your own printers.',
		'One filament per print file. No multi-color prints and no resin or powder printers.',
		'It does not text or email you when a print fails. You see it on the screen.'
	],
	related: [
		{ href: '/features/job-costing', label: 'Job costing', why: 'Filament and machine time land next to labor and materials.' },
		{ href: '/features/inventory', label: 'Inventory', why: 'Spools are counted in the same stock as everything else.' },
		{ href: '/industries/machine-shop', label: 'Machine and fab shops', why: 'For shops where printing is one process among several.' },
		{ href: '/modules/sales', label: 'Sales and quotes', why: 'Quote printed parts and get them signed.' }
	],
	faq: [
		{
			q: 'Will it run my printers?',
			a: 'It can start, pause, and watch Klipper, OctoPrint, and Prusa (PrusaLink) printers through a small program on your network, and Bambu printers in Developer Mode. Any other printer can be tracked by hand.'
		},
		{
			q: 'Does it replace my slicer?',
			a: 'No. Slice the way you do now and upload the file.'
		},
		{
			q: 'Will it start the next print by itself?',
			a: 'Only on printers that eject their own parts, and only if an administrator turns that on. Otherwise a person confirms the bed is clear.'
		},
		{
			q: 'Does it know when a spool will run out?',
			a: 'It counts grams off each spool as prints end, and a report flags filament that will run short. It does not warn you in the middle of a print.'
		},
		{
			q: 'What does it cost?',
			a: `${dollars(annualPrice(['printing']))} a year for a company of up to ${BASE_EMPLOYEES} employees, on top of Core. It is the same price for one printer or ten.`
		}
	]
} satisfies ModuleContent;
