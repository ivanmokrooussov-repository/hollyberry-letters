# Hollyberry Letters

A small static website for personalized letters from Santa. It is built to be uploaded, for free, to Cloudflare Pages.

**En bref.** Le site se modifie dans un seul fichier, `site.config.mjs`. Ensuite : `npm run build`, puis on téléverse le dossier `dist`.

## Build

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm run build
```

| | |
| --- | --- |
| Build command | `npm run build` |
| Output folder | `dist` |

`npm run build` checks that the four languages still match, then creates the finished site in `dist`. That folder is plain HTML, CSS, images, and the sample PDFs. The browser does not need JavaScript.

## Put it on Cloudflare Pages

Direct Upload (what this site is set up for):

1. Run `npm run build`.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Upload the **`dist`** folder (the files inside it, not a zip of the whole project).
4. Name the project `hollyberry-letters`, then attach the custom domain `hollyberryletters.com`.

The file `_worker.js` is the Pages Function already used in production (video range requests). `npm run build` copies it to `dist/_worker.js`, which is where Cloudflare Pages advanced mode reads it. Do not edit a second copy.

If you later connect the Git repository instead of uploading by hand, use the same two settings:

- Build command: `npm run build`
- Build output directory: `dist`

The public address is already `https://hollyberryletters.com` in `site.config.mjs`. A rebuild updates the sitemap, canonical links, and link previews.

## The file you edit

Almost every business change lives in **`site.config.mjs`**.

| What to fill in | Where | Empty means |
| --- | --- | --- |
| Free printable “Letter to Santa” | `gumroad.letterToSanta` | Button says “Coming soon” |
| Starter fill-in-name letter ($2.99) | `gumroad.starter` | “Coming soon” on Packages and on the Letter library |
| Santa’s Personal Letter ($4.99) | `gumroad.personal` | “Coming soon” |
| Santa’s Special Surprise ($7.99) | `gumroad.surprise` | “Coming soon” |
| Santa’s Magical Message ($9.99) | `gumroad.magicalMessage` | Already set. MP4 within 48 hours, English or French, order by December 21 |
| Shop links on Gift ideas | `affiliateLinks` | The category stays, and the line says “coming soon” |
| Contact address | `contactEmail` | Already set to `hello@hollyberryletters.com` |
| Public site address | `site.url` | Already `https://hollyberryletters.com` |
| Order-by day | `orderByMonth`, `orderByDay`, `seasonYear` | December 23, 2026 |
| How fast letters go out | `deliveryHours` | 24 |
| How long letter details are kept | `retentionDays` | 60 days |

Paste a full `https://` Gumroad link. A blank `""` keeps the button on “Coming soon”.

Parents are told, on the site, that Gumroad will ask for the child’s **first name, age, interests, achievements, wishes, and letter language** (English, French, German, or Spanish). Set those up as custom fields on the Gumroad products for the personal letter and the Special Surprise. Use the parent’s email for delivery. Do not ask for a child’s email.

Prices in the file are US dollars. Wording for the four languages lives in `src/i18n/`. You do not need to touch those files to turn the shop buttons on.

### Gift links

```js
books: [
  {
    label: "Name of the book",
    url: "https://…",
    note: "Optional, shown in every language, so keep it short",
  },
],
```

The same shape works for `artSupplies`, `cozyPajamas`, `familyGames`, and `winterFun`. These links are only for the parents’ gift-ideas page. They are marked `rel="sponsored noopener"`. They must never be added inside a letter.

### Another ready-made letter

1. Put the PDF in `public/samples/`.
2. Put a preview JPG in `src/assets/previews/`, named exactly as in the config (for example `winter-night.jpg`).
3. Copy the commented block in `libraryLetters` inside `site.config.mjs` and fill in the title, summary, and alt text in all four languages.

There is a commented example in the file.

## Pages

| Page | English address | What it is |
| --- | --- | --- |
| Home | `/` | “Have You Written to Santa Yet?”, three steps, packages, sample letters, questions, and the December 23 note |
| Letter library | `/library/` | Ready-made letters. Starts with the fill-in-the-name sample |
| Packages | `/packages/` | Free printable, starter, personal letter, Special Surprise, and Magical Message |
| Gift ideas | `/gift-ideas/` | Books, art supplies, pajamas, family games, winter fun. For parents, with an affiliate disclosure |
| A magical letter | `/stories/christmas-magical-with-a-letter-from-santa/` | Seasonal note for parents |
| What to tell Santa | `/stories/what-to-tell-santa/` | What to write at checkout, and what to leave out |
| Privacy | `/privacy/` | General template. PIPEDA, Québec Law 25, COPPA. Not legal advice |
| Terms and refunds | `/terms/` | General template. Refund if the letter is not delivered |
| Affiliate disclosure | `/affiliate-disclosure/` | General template |
| Contact | `/contact/` | The studio email |

French is under `/fr/`, German under `/de/`, Spanish under `/es/`, with the same path after the language. Each page links the other languages (`hreflang`).

Sample PDFs (also linked from the site):

- `public/samples/santas-personal-letter-emma-en.pdf`
- `public/samples/santas-special-surprise-leo-fr.pdf`
- `public/samples/library-letter-fill-in-name-en.pdf`

Emma and Léo are example names on those samples. Do not replace those files with a real family’s letter.

## Artwork

The watercolors live in `brand/originals/`. The site uses prepared copies in `src/assets/`. You do not need to redo them for a normal update.

If you replace the art, install Poppler (`pdftoppm`) and run `npm run prepare-art`, then `npm run build`.
