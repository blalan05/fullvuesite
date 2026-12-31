# fullvue.io

The marketing site for FullVue: what it does, what it costs, the free trial, and the company finder at `app.fullvue.io`. SvelteKit, hosted on Netlify.

```bash
npm install
npm run dev       # work on it
npm test          # prices, page titles, trial form rules
npm run lint      # types and accessibility; any warning fails
npm run build     # also fails on a broken link or a missing picture
npm run preview   # look at the build
```

Before you change words, read [fullvue-io-marketing-agent.md](fullvue-io-marketing-agent.md). It says where each fact lives.

## How it is put together

- Pages are built ahead of time and served as files. Only `/` is made on request, because `app.fullvue.io` shows the company finder at the same address.
- `src/lib/server/content/` holds the words of the module, trade, feature and comparison pages. `src/lib/content-page.svelte` draws them all.
- `src/routes/api/` has the three calls to the FoundTech Console: start a trial, list the modules it offers, and look up a company. Copy `.env.example` to `.env` to run them.
- `_redirects` sends old addresses to new ones and keeps `app.fullvue.io` to the company finder. A new top-level address needs a line there.
- `static/sw.js` is the offline page for the app host only.

## Pictures of the product

See the notes at the top of `scripts/capture-shots.mjs`. They need a FullVue on your own computer with only the sample company in it.

Each page also has a picture for links that people text or post. After new product pictures, a new page or a new name, make them again with `scripts/share-pictures.mjs`.
