import type { ModuleContent } from '#lib/content.ts';

export default {
	key: 'counter',
	slug: 'counter',
	crumb: 'Counter',
	metaTitle: 'POS for Repair and Parts Counters | FullVue Counter',
	metaDescription:
		'Ring up walk-in sales from the same stock and customers your jobs use. Includes promotions, loyalty points, gift cards, returns and a daily close-out.',
	h1: 'Point of sale for shops with a parts counter and a job list',
	lead: 'Sell to the person at the counter from the same parts, prices, and customers your jobs use. Every sale comes off stock and makes its own invoice. You take the card on your own terminal and record the payment here.',
	heroShot: { slug: 'counter', alt: 'The FullVue register with items on a ticket and payment options' },
	sections: [
		{
			heading: 'Ring up a sale',
			body: ['Scan or type a part number, search the parts list, or tap a quick pick. For more than one of the same item, set the quantity.'],
			bullets: [
				'Change quantity, price, or discount on a line, or add a note.',
				'Add labor to the ticket: the task, who did it, and the minutes.',
				'Park a ticket and bring it back when the customer returns with the rest.',
				'Split a payment up to four ways, spend a gift card, and see the change due.'
			]
		},
		{
			heading: 'Keep prices under control',
			body: [
				'Set how much a cashier can discount before a manager has to enter a PIN. Give each register its own login, let cashiers switch with a PIN, and choose which location each register sells from.'
			]
		},
		{
			heading: 'Promotions and regulars',
			bullets: [
				'Timed sales by item, group, or type, buy-one-get-one offers, and promo codes with limits.',
				'Loyalty points you earn by the dollar and spend by the dollar.',
				'Gift card and store credit balances, with a full history of each one.',
				'Punch cards that pay out in points or store credit.'
			]
		},
		{
			heading: 'Returns and the end of the day',
			body: [
				'Start a return at the register, and ring up what is coming back. FullVue only takes back what was sold, at the price paid, and puts it back in stock.',
				'The daily close-out shows sales, discounts, returns, tax, and money taken for each cashier. You count the drawer.'
			]
		}
	],
	limits: [
		'**It does not charge cards.** Run the card on your own terminal and record the payment. For invoices, customers can [pay by card online](/features/card-payments).',
		'Your barcode scanner works if it types like a keyboard. The code has to match the part number or the maker’s part number in FullVue.',
		'**You also need the Invoicing module** to print or email a receipt and to open a sale as an invoice. See [Invoicing](/modules/invoicing). Receipts print as the invoice, through your computer. A receipt-printer layout is not finished.',
		'Each sale is new. The register cannot open a job that is already under way and ring it up.',
		'A return makes a credit, but FullVue does not record the cash you hand back. Note refunds when you count the drawer.',
		'It needs an internet connection. There is no offline selling.',
		'You cannot sell memberships yet.'
	],
	related: [
		{ href: '/features/inventory', label: 'Inventory', why: 'The stock your register sells from.' },
		{ href: '/modules/signage', label: 'Signage', why: 'Put the same prices on a TV above the counter.' },
		{ href: '/modules/products', label: 'Products', why: 'Keep a record of the serial numbers you sell.' },
		{ href: '/industries/computer-repair', label: 'Computer repair', why: 'Counter sales and bench work in one place.' },
		{ href: '/industries/fireplace', label: 'Fireplace and hearth stores', why: 'A showroom, a parts counter, and install crews.' }
	],
	faq: [
		{
			q: 'Does it take credit cards?',
			a: 'Not at the register. You run the card on your own terminal and record the payment. Customers can pay an invoice online by link once your card payment account is approved.'
		},
		{
			q: 'Does stock go down when I sell?',
			a: 'Yes, from the location that register sells from. If the count was wrong, the sale still goes through and the shortage is flagged for the office. A part tracked by serial number has to be in stock.'
		},
		{
			q: 'Can I sell gift cards?',
			a: 'You can set up a gift card or store credit balance and spend it at the register. Money taken for the card is a separate entry.'
		},
		{
			q: 'How do I close out at night?',
			a: 'A manager runs the close-out report: sales, tax, returns, and money taken for each cashier that day.'
		}
	]
} satisfies ModuleContent;
