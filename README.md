# DoW SciTechCONNECT — Static Site

A polished, GitHub Pages-ready multi-page site for **DoW SciTechCONNECT** — the
central hub for HBCUs, Tribal Colleges, research universities, and innovators
translating academic research into Department of War science and technology
capabilities.

Built with plain **HTML / CSS / vanilla JavaScript** (no frameworks, no build
step) and designed from the start to be embedded into **Wix Studio** iframe /
frame elements, then later migrated into Wix CMS collections and Velo code.

## File structure

```
/
├── index.html                 Home
├── journey.html               Your Journey (Learn → Bridge → Pitch)
├── ai-profile-builder.html    AI Profile Builder (coming-soon page)
├── resources.html             Resource hub (learning, funding, marketplaces, events)
├── network.html               Ecosystem map + partner directory
├── about.html                 Mission, FAQ, contact CTA
├── login.html                 Login / Sign Up placeholder (no fake auth)
├── assets/
│   ├── css/
│   │   ├── styles.css         Design system + components
│   │   └── responsive.css     320px → desktop breakpoints
│   ├── js/
│   │   ├── data.js            ALL content data + configurable URLs (ROUTES)
│   │   ├── main.js            Shared header/footer + page renderers
│   │   └── animations.js      Scroll reveal + network line animation
│   └── img/
│       ├── logo-placeholder.svg
│       └── network-placeholder.svg
└── README.md
```

## Run locally

No build step. Either open `index.html` directly, or (recommended, so relative
paths behave exactly as on Pages) serve the folder:

```bash
# any static server works
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (default branch, e.g. `main`).
2. In the repo: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch** → branch `main`, folder `/ (root)`.
4. Save. The site publishes at:
   `https://<username>.github.io/<repo-name>/`

Every page is then directly addressable, e.g.
`https://<username>.github.io/<repo-name>/resources.html` — this matters for
Wix embedding (below). All links between pages are **relative**, so the site
works at any base path.

## Embed in Wix Studio (iframe / frame elements)

Each page is self-contained and iframe-safe: no fixed body heights, fluid from
320px up, and no dependency that breaks when sandboxed (the Google Fonts link
degrades gracefully to system fonts).

Per page you want to embed:

1. In Wix Studio, add an **Embed → Embed a site** (iframe) element, or a
   custom-element/frame section.
2. Set the URL to the GitHub Pages address of the specific page, e.g.
   `https://<username>.github.io/<repo>/journey.html`.
3. Size the frame: width 100%; height either fixed-per-breakpoint or driven by
   a `postMessage` height script (see below).
4. Repeat per page/section. Sections are modular — if you later want to embed
   *just* the marketplace grid or *just* the funding database, copy that
   `<section>` into its own HTML file and embed that file's URL.

**Auto-height tip (optional):** inside an iframe Wix can't know the content
height. If needed, add to each page:

```js
// child (this site)
new ResizeObserver(() =>
  parent.postMessage({ type: 'stc:height', h: document.body.scrollHeight }, '*')
).observe(document.body);
```

and listen in the Wix page's Velo code to set the iframe height.

**Navigation tip:** if each page is embedded as a separate Wix section/page,
you may want to hide this site's own header/footer inside Wix and use Wix's
native nav instead — both are injected by `main.js`, so commenting out
`renderHeader()` / `renderFooter()` (or adding a `?chrome=off` query check)
turns them off globally.

## Configuration — one place for every URL

`assets/js/data.js` → `ROUTES` holds **every** external/configurable link:
login & signup, Learning Hub, webinars, the Access Granted podcast, office
hours scheduling, sample executive summary, SBIR resources, MSI opportunities,
partner email, LinkedIn, privacy/accessibility pages. Replace the `"#"`
placeholders as destinations come online — pages pick them up via
`data-route="key"` attributes automatically.

### Login / authentication

`login.html` is a front-end placeholder only ("Member access coming soon").
It deliberately contains **no credential form** — wire the Log In / Create
Account buttons to Wix Members, ARI Pathfinder SSO, or another hosted identity
provider via `ROUTES.login` / `ROUTES.signup`. Integration notes are commented
directly in `login.html`.

### Placeholders to replace

- `assets/img/logo-placeholder.svg` — swap for the official logo asset.
- Partner logo carousel (`data.js → partnerLogoTiles`) — neutral tiles until
  real logos (and usage permission) are supplied.
- Partner directory (`data.js → partnerCards`) — placeholder profiles.
- Funding opportunities (`data.js → fundingOpportunities`) — sample records.
- Events (`data.js → events`) — sample records.
- Brand fonts: headers are **Mont**, body is **TS Qamus** (per brand guide);
  both are commercial, so the site ships with Montserrat/Inter stand-ins. To
  use the real fonts, add licensed `@font-face` rules — the CSS font stacks
  already list `"Mont"` / `"TS Qamus"` first, so they activate automatically.

## Wix CMS migration plan

Every rendered list on the site reads from a structured array in
`assets/js/data.js`, shaped to map 1:1 onto a Wix CMS collection. When
migrating into Wix/Velo, replace each array with a `wixData` query.

Suggested collections:

| Collection | Source array | Fields |
|---|---|---|
| **Resources** | `resourceCategories`, `faqs` | title, category, description, link, date, tags, audience, status |
| **FundingOpportunities** | `fundingOpportunities` | title, sponsor, focusArea, deadline, eligibility, amount, link, status |
| **Marketplaces** | `marketplaceCards` | name, bestFor, description, readinessLevel, link, icon |
| **NetworkPartners** | `partnerCards`, `networkNodes` | name, partnerType, institutionType, location, description, link, logo |
| **Events** | `events` | title, date, time, location, registrationLink, description, audience |

Example Velo replacement:

```js
import wixData from 'wix-data';
const { items } = await wixData.query('FundingOpportunities')
  .eq('status', 'Open')
  .find();
// feed `items` to the same render function used in main.js
```

## Design system

- **Palette (brand guide):** primary `#004AAD`, ink `#100D28`, mid blue
  `#265CAA`, bright accent `#38B6FF`, white `#FFFFFF`; neutrals `#F6F8FA`
  (off-white) and `#5D6978` (muted gray); signal green `#5BAA7D` used
  sparingly. All exposed as CSS variables in `styles.css`.
- **Type:** Mont (headers) / TS Qamus (body) with Montserrat / Inter
  stand-ins and full system fallbacks.
- **Motion:** fade-up on scroll, soft network-line draw-in, card hover lift,
  accordion expand — all suppressed under `prefers-reduced-motion`.
- **Accessibility:** semantic HTML, skip link, keyboard-operable nav,
  accordions (`aria-expanded`) and ecosystem map nodes (focusable,
  Enter/Space), visible focus rings, `aria-live` filter results.

## Quality notes / iframe constraints honored

- No fixed body heights; every page scrolls naturally inside a frame.
- Responsive 320px → desktop (`responsive.css`).
- No JS libraries; total JS is three small vanilla files.
- Relative links only between pages.
- Abstract SVG motifs instead of stock photography.
