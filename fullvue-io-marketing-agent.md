# Writing for fullvue.io

Read this before you change words on the site. It says who the site is for, what is true about FullVue, and where each fact lives. Last checked on December 31, 2026, against the FullVue release that follows v1.24.4.

## Where the facts live

Change a fact in one place and every page follows.

| Fact | File |
|---|---|
| Module names, order, one-line summaries, prices | `src/lib/catalog.ts` |
| Employee steps, monthly price, bundles | `src/lib/pricing.ts` |
| What each module, trade, feature, comparison and calculator page says | `src/lib/server/content/` |
| Which trades have a page | `src/lib/industries.ts` |
| Trial form rules and messages | `src/lib/trial.ts` |
| Versions of the legal documents | `src/lib/legal.js` |

`npm test` checks prices, page titles and descriptions, and that every module and trade has its page.

When FullVue changes, start with these files in its repo: `client/src/shared/fullVueModules.ts` (module keys and names), `client/src/App.vue` (the menu), and `client/src/core/helpers/settingsCatalog.ts` (settings). The Console's module list must use the same keys, or the trial form cannot switch a module on.

## Who reads the site

Owners and managers of companies with roughly 3 to 50 people that sell time and parts together: job shops, small manufacturers, service and repair, crews and projects. They are busy and skim. Most have never heard of FullVue and are comparing it with spreadsheets, QuickBooks, Jobber or Housecall Pro.

It is not for companies whose work is mostly repeat visits on a route. FullVue has no repeating jobs and no route planning. Say so.

## How to write

- Say what the person can do, then stop. Short, whole sentences.
- Use the words a shop owner uses: jobs, quotes, stock, invoices. Explain any other word where it first appears.
- Write **FullVue**, with a capital V.
- Put the limits on the page. Every module and trade page has a "Good to know before you start" list. It earns trust, and it saves support calls.
- Do not write "seamless", "powerful", "all-in-one", "unlock" or "streamline".
- The main button is always **Start free trial**. Contact is the second choice.

## Never write these

- A customer's name, quote, rating or number that we do not have in writing.
- A price, discount or date that is not in `catalog.ts` or `pricing.ts`.
- A feature that is not in the released FullVue. Work on a branch waits until it ships.
- A claim about a competitor without its public page and the day you read it. Each comparison page shows that date. Check prices again before you change it.

## Easy to get wrong

**Prices**
- The price is for the company and depends on how many employees it has, not on logins. 10 or fewer pay the same. Above that it goes up in steps of 5, to 50. Above 50 people ask us.
- Email, SMS, 3D Printing, Signage and Fittings have no list price. The site says "Ask us" and leaves them out of the total. AI is paid for with credits.
- The Console decides which modules the trial form lists. All but Fittings are on it since December 29, 2026. `inTrial` in `catalog.ts` says which ones the site's buttons bring along.
- Paying every month costs 12.5% more over a year.
- When a page names a price for a set of modules, count every module the page's story needs. Machine hours need Assets. A register needs Counter and Invoicing. The comparison pages work their prices out from the price list, so do not type them in.

**Stock and booking**
- Parts, locations, serial numbers and lots are in Core. Counting stock, moving it and receiving it take Purchasing.
- Customers who ask for a visit pick a day, and a two-hour window if company hours are set in Attendance. The office confirms the time.
- Customers, vendors, parts and employees load from a file. `/features/moving-your-data` says what each file needs, and its starter files are in `static/start/`. Their headings must be the ones FullVue's import looks for.
- Rentals needs Assets, and Hiring is sold together with Human Resources. `needs` in `catalog.ts` adds them to the price and the trial.

**The trial**
- 14 days, no card, and it never becomes a paid plan by itself. After that it is read-only, and it is kept for 30 days.
- It opens as a made-up trailer shop. The sample records cannot be cleared all at once.
- The customer cannot switch modules on. We do it when they ask.

**Leaving**
- The lists of customers, jobs, quotes, invoices and parts each have a download button, and so do many reports.
- While they subscribe, an administrator can download the main records and the uploaded files as one ZIP: Settings, Take your data, Download all data.
- After a paid plan ends, people ask us for their data within 30 days. The agreement says "upon request", so do not promise a button for that.

**QuickBooks Online**
- One way: invoices, returns taken at the counter, vendor bills, customer payments and bill payments go by themselves. Nothing comes back. Jobs, purchase orders and stock are not sent. In the Accounting module, credit memos, vendor credits and customer deposits never go. The QuickBooks page lists them, so someone can enter them there.
- It works with QuickBooks Online. For QuickBooks Desktop there is a file to import.

**AI**
- Ask FullVue answers from the company's own records and shows only what that person may see.
- It can fill in a form for you. A person must read it and press the button before anything is saved. The admin has to switch that on. It is off at first.
- One credit is one cent. 1,000 a month are included. A question costs 5 credits plus the lookups it needs.
- Do not say that it stops when the credits run out.

**Payments**
- Customers can pay an invoice by link. That needs a merchant account, which takes an application.
- The counter register does not charge cards.

**Phones**
- FullVue runs in the browser and can be put on the home screen. There is no iPhone app. Do not mention an Android app until its Google Play page is public. It was not on December 24, 2026.
- Field work can be saved with no signal and is sent later. Not everything works offline: see `/features/offline-field-app`.

**Calculators**
- They run in the visitor's browser. What someone types stays there, and the pages say so.
- The wage and tax figures link to where they come from. Check them once a year.

**Names**
- **Assets** took the place of Equipment and IT Database.
- **Human Resources** is the name. FullVue does not run payroll. Attendance gives checked hours to export for whoever does.
- **Production Meetings** has the key `huddle`, and **Core** lives at `/modules/jobs`.

## Pictures

Every product picture comes from the sample company on a developer's own computer. `scripts/shots.mjs` lists them, `scripts/capture-shots.mjs` takes them, and `scripts/export-shots.py` makes the web sizes. Never photograph a customer's workspace, and never edit a screen. `scripts/share-pictures.mjs` makes the picture that shows when someone shares a link.

## What the site counts

`src/lib/analytics.ts` lists every event sent to Google Analytics. Never put anything a visitor typed into one. Only the campaign parts of an address (`utm_…` and the Google Ads ids) are reported.

The price calculator keeps its picks in the address, such as `/pricing?modules=core,sales&team=15&pay=monthly`, so a price can be sent to someone as a link. `/trial?modules=…` opens the form with exactly that set, and `/trial?with=…` adds to the usual one.

`generate_lead` is the event to mark as a key event.

Three Google Analytics settings must be off. The site cannot turn them off by itself.

- **Page changes based on browser history events** (Data streams, Enhanced measurement, Page views). The site sends its own page views, so this counts them twice. It also sends the whole address, with whatever is in it.
- **Form interactions** (Data streams, Enhanced measurement). The site reports its own forms.
- **Automatically collect user-provided data** (Data collection, User-provided data). It lets Google pick up the email people type into a form and send it on in scrambled form. The privacy policy does not mention that.

The site tells Google not to store advertising cookies, because the privacy policy says there are none. Change both together or neither.
