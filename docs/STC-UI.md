# STC UI: shared design system for STC club and event websites

| | |
|---|---|
| **Status** | Draft v0.1, a proposed shared standard (not yet approved by the STC web team) |
| **Reference implementation** | The Synapse site (`synapse-web/`, folder `src/stc-ui/`) |
| **Visual source** | The STC website, <https://www.stciitphybrid.in/>. Values were measured from its live computed styles on 2026-11-05; the live site may have changed since |
| **Audience** | Web developers of STC clubs and event sites; STC web leads |
| **Companion doc** | `SYNAPSE-UI.md` (the first club built on this system) |

---

## 1. Purpose

Every STC club and every event or competition run by a club should look like **one family**: recognisably STC, with a clear identity for the club or event inside it. This document defines the shared layer so that different developers building different sites get the same result without coordinating screen by screen.

Two goals drive every rule below:

1. **Consistency.** Fonts, spacing, shapes, components and page structure are the same everywhere.
2. **One decision per club.** A club chooses **one accent colour** (and its logo). Nothing else needs to be designed.

---

## 2. The three layers

| Layer | Owned by | May change | May NOT change |
|---|---|---|---|
| **1. STC UI** (this document) | STC web team | everything in this document | - |
| **2. Club theme** | The club | `--brand` (accent colour), the club's logo and wordmark, copy | fonts, spacing, radius, shadows, layout, component behaviour |
| **3. Event skin** (optional) | The event | `--brand`, `--font-label`, `--label-case`, `--label-tracking` | body and heading fonts, radius, spacing, layout, components |

**How it works in code.** Layers load in this order, and later layers win:

```
tokens.css  ->  <club>/theme.css  ->  <event>/skin.css
```

- A club theme is one selector, `[data-club="synapse"]`, placed on `<html>`.
- An event skin is one selector, `[data-event="evidence-404"]`, also on `<html>`.
- Keep both selectors at specificity **(0,1,0)** (a single attribute selector) so that load order alone decides the winner. A more specific selector (for example `:root[data-club="x"]`) would stop an event skin from overriding the club colour.
- Every tint, hover colour and gradient is **derived** from `--brand` (see 3.2), so changing one value recolours the whole site consistently.

---

## 3. Design tokens

### 3.1 Typography

| | |
|---|---|
| Body family | **DM Sans** (Google Fonts), variable weight (400, 500, 600 used; 800 for the club wordmark). Paragraphs, buttons, labels, forms, navigation |
| Display family | **Fraunces** (Google Fonts), a soft serif with the optical-size axis (`opsz`), weight 600: every heading (h1 to h4). A serif against a sans body makes the hierarchy obvious at a glance. Fallback `ui-serif, Georgia, Cambria, serif`. Token `--stc-font-display`, utility `font-display`; a base style in `globals.css` applies it to all h1 to h4 |
| Fallback stack | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` |
| Mono (event skins only) | `ui-monospace, "JetBrains Mono", SFMono-Regular, Menlo, Consolas, monospace` |

Each heading level is clearly larger than the next, so the hierarchy is visible at a glance:

| Role | Font | Size | Weight | Line height | Tracking | Colour |
|---|---|---|---|---|---|---|
| Hero heading (h1, home) `text-hero` | Fraunces | `clamp(2.75rem, 1.5rem + 5vw, 4.75rem)` (44 to 76 px) | 600 | 1.04 | -0.025em | ink |
| Page title (h1, inner pages) `text-title` | Fraunces | `clamp(2.25rem, 1.5rem + 3.4vw, 3.5rem)` (36 to 56 px) | 600 | 1.08 | -0.02em | ink |
| Section heading (h2) `text-h2` | Fraunces | `clamp(1.75rem, 1.3rem + 1.8vw, 2.5rem)` (28 to 40 px) | 600 | 1.15 | -0.015em | ink |
| Card title (h3) `text-h3` | Fraunces | 1.375rem (22 px) | 600 | 1.25 | -0.01em | ink |
| Small card title / footer column (h4) `text-h4` | Fraunces | 1.0625rem (17 px) | 600 | 1.3 | normal | ink |
| Lead paragraph | 1.125rem (18 px) | 400 | 1.6 | normal | ink-2 |
| Body | 1rem (16 px) | 400 | 1.6 | normal | ink-2 |
| Small / UI text | 0.875rem (14 px) | 500 | 1.25 | normal | ink-2 or muted |
| **Label** (eyebrow pill, fact captions, stage tags) | 0.75rem (12 px) | 500 to 600 | 1 | 0.08em, UPPERCASE | brand or muted |

Headings use `text-wrap: balance` so they never end on a single orphan word. The label style is the one thing an event skin may restyle (see 6).

### 3.2 Colour

**Neutrals** are the Tailwind gray scale, which is what the STC site uses.

| Token | Value (hex / Tailwind) | Use |
|---|---|---|
| `soft` | `#f9fafb` / gray-50 | Section background (pale grey), hover backgrounds |
| `ink` | `#101828` / gray-900 | Headings, footer background |
| `ink-2` | `#364153` / gray-700 | Body copy |
| `muted` | `#4a5565` / gray-600 | Secondary copy, captions |
| `line` | `#e5e7eb` / gray-200 | Borders and dividers |
| `on-dark-muted` | `#d1d5dc` / gray-300 | Text on the dark footer |
| white | `#ffffff` | Page and card background |

**Status and form colours** (used by form controls and messages; every pairing is verified in section 7):

| Token | Value (hex / Tailwind) | Use |
|---|---|---|
| `field` | `#6a7282` / gray-500 | Border of inputs, selects and text areas |
| `danger` | `#c10007` / red-700 | Error text and the border of an invalid field |
| `danger-tint` | `#fef2f2` / red-50 | Error message background |
| `success` | `#008236` / green-700 | Confirmation text |
| `success-tint` | `#f0fdf4` / green-50 | Confirmation message background |

`line` is only 1.24:1 against white. That is fine for decorative card borders, but **too faint for a form control**: WCAG 1.4.11 requires 3:1 for the boundary of an input. That is why fields use `field` (4.84:1).

**Brand: the one colour a club chooses.** Default (when no club theme is loaded) is the STC council blue, `oklch(0.546 0.245 262.881)`, about `#155dfc`.

Everything else is derived from `--brand` with CSS `color-mix()` in the `oklch` colour space:

| Token | Definition | Use |
|---|---|---|
| `--brand` | chosen by the club | Primary buttons, accent words in headings, links in active state, icons |
| `--on-brand` | `#fff` | Text on `--brand` |
| `--brand-hover` | `--brand` + 14% black | Button hover |
| `--brand-deep` | `--brand` + 26% black | Dark end of the CTA band, label on light buttons |
| `--brand-end` | `--brand` + 28% white | Decorative only |
| `--brand-tint` | 8% `--brand` in white | Pill background, active nav item, icon tile |
| `--brand-tint-2` | 16% `--brand` in white | Soft glow in the hero background |
| `--brand-line` | 28% `--brand` in white | Hover border on cards and buttons |

> The derived tokens are re-declared on `:root, [data-club], [data-event]`. This matters: a CSS custom property is resolved on the element that declares it, so derived values must be recomputed wherever `--brand` is overridden, otherwise they would silently keep the default blue.

**Wing accents on the STC site (reference only, approximate).** Wings already use one accent each; clubs follow the same idea.

| Wing / council | Accent seen on the STC site |
|---|---|
| Council (home) | blue, Tailwind blue-600 |
| DISHA | red, about red-600 |
| ARTHNITI | amber / orange, about amber-600 |
| TATVA | teal, about `#0d9488` |

**Choosing a club accent.** It must (a) pass the contrast rules in section 7, and (b) not be confusable with a neighbouring club. Keep lightness (`L` in oklch) at or below about **0.56** so white button text stays at 4.5:1 or better.

### 3.3 Shape, depth and layout

| Token | Value |
|---|---|
| Radius (default) | 0.625rem (10 px): cards, buttons, nav items, icon tiles |
| Radius (large) | 1.125rem (18 px): facts strip, CTA band |
| Radius (pill) | fully rounded: eyebrow labels |
| Shadow small | `0 1px 3px rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1)` |
| Shadow medium | `0 14px 32px -14px rgb(15 23 42 / .22)` (hover, mobile menu) |
| Container | max width 72rem (1152 px), side gutter `clamp(1rem, 4vw, 2rem)` |
| Section padding | `clamp(3.5rem, 2rem + 5vw, 6rem)` top and bottom (56 to 96 px), so two sections are 112 to 192 px apart. Card grid gap 20 px; section heading block 40 px (48 px from 832 px wide) above the cards |
| Nav height | 4rem (64 px) |
| Breakpoint | **52rem (832 px)**: nav collapses, hero and split sections stack. Footer goes to 2 columns at 32rem and 4 columns at 64rem |
| Motion | 150 to 200 ms colour/transform transitions; scroll-reveal 500 ms ease-out |

---

## 4. Components

Each component lists what it is, how it is built, and the rules that keep it consistent. Source files are in `src/stc-ui/` of the reference implementation.

### 4.1 Navigation bar (`site-nav.tsx`, `brand.tsx`)
- Sticky at the top, 64 px high, solid, in the page's own top blue (`--page-1`) with a faint 8%-white bottom border, so it blends into the page and the animated background never shows through it. The brand group uses its `onDark` form.
- **Brand group, always in this order:** `[STC logo badge] | [club lockup]`.
  - STC badge: 40 px rounded square, white background (the STC logo is a white JPG), small shadow, links to the STC site.
  - Divider: 1 px wide, 28 px tall, `line` colour.
  - Club lockup: club mark (40 px tall), club name, and a one-line descriptor in label style (10 px, uppercase, muted).
- Links are real routes (Home, Resources...): 14 px / 500, padding 8 x 14 px, radius 10. Text `on-dark-muted`. **Hover:** an 8%-white background, white text, and a 2 px `--accent` bar under the label that grows from the centre to half width (200 ms; instant for reduced motion). **Current page** (worked out from the URL, marked `aria-current="page"`): a `--brand` pill at 30% with a fine inset `--brand-on-dark` ring, white text, and the amber bar at full width. The CTA button gets a 2 px `--accent` ring while you are on its page.
- One optional primary CTA button (small size) at the right from 832 px up. The reference site uses it for **Contact Us**, the way the STC site uses a button for its Brochure.
- Below 832 px: links collapse behind a 40 px menu button. The panel opens full width under the bar, repeats the CTA at the bottom, closes on Escape or after a tap, and the button carries `aria-expanded` and an accurate label.

### 4.2 Button (`button.tsx`)
All calls to action are links styled as buttons (to a section, a form, or another page).

| Variant | Look | Where |
|---|---|---|
| `primary` | `--brand` fill, white text, `--brand-hover` on hover | Main action |
| `secondary` | 5%-white glass fill, 25%-white border, white text; hover = 10%-white fill, 45%-white border | Second action on a dark card (for example View on a resource card) |
| `light` | white fill, `--brand-deep` text | Primary action **on a brand background** (CTA band) |
| `outlineLight` | transparent, 55% white border, white text | Second action on a brand background **or on the dark page** (hero, 404), so the filled primary stays the one that stands out |

Sizes: default (padding 12 x 20, about 44 px tall) and small (padding 8 x 16, about 36 px tall, desktop nav only). Text 14 px / 500, radius 10, optional 16 px icon with an 8 px gap.

### 4.3 Eyebrow label (`eyebrow.tsx`)
A small pill above a heading, made for the dark page: 10%-white "glass" background with a 15%-white ring, `--brand-on-dark` text (about 5:1), label type style, padding 6 x 14 px, fully rounded.

### 4.4 Section heading (`section-head.tsx`): the STC "two-tone" heading
Eyebrow pill, then a white h2 whose **last words are in `--brand-on-dark`** (light blue), then an optional `on-dark-muted` paragraph (max 40rem). **Centred by default** (a left-aligned heading is possible but not used on STC sites). 40 px gap below. An optional action (for example a **Leaderboard** button) can sit at the right of the heading on wide screens.
Example: "Learn it, build it, **break it**".

### 4.5 Card (`card.tsx`)
**Dark card**, made for the dark page: solid `--surface` background (the top page blue lightened 7%, opaque so the animated background never shows through text), 1 px 10%-white border, radius 18, small shadow, 20 px padding. Text inside: white headings, `on-dark-muted` body text, `on-dark-subtle` labels and captions (about 6.6:1), `--brand-on-dark` accents. Pills and status tags are `--brand` at 25% with `--brand-on-dark` text; dividers are 10% white. On hover a clickable card lifts 3 px and gains a `--brand-on-dark` border and the brand glow (the movement is removed for reduced motion). Boxes that are not clickable (a form, a list of facts) switch the hover off.
Icon tile: 44 px square, `--brand` at 25% with a 10%-white ring, `--brand-on-dark` icon (24 px, 1.75 stroke).

### 4.6 Facts strip (`facts-strip.tsx`), an event pattern
A single bordered box (radius 18, small shadow) holding label/value pairs such as **Format / Duration / Participation / Registration**. Four across on desktop; 2 x 2 on phones. Label = label style in `muted`; value = 600 weight, `ink`.

### 4.7 Stage timeline (`timeline.tsx`), an event pattern
Numbered rows ("Stage 01", "Day 02" ...) separated by `line` dividers. Desktop grid: 8rem tag | title | description (1 : 2). Tag = label style in `--brand`; title 17 px / 600; description 15 px / `muted`. Rows stack on phones.

### 4.8 CTA band (`cta-band.tsx`)
Large rounded block (radius 18) with a 135-degree gradient from `--brand` to `--brand-deep`, centred white h2, a paragraph at 92% white, and one `light` plus one `outlineLight` button. White on `--brand` is the lightest pairing in the band, so it must stay at or above 4.5:1.

### 4.9 Footer (`site-footer.tsx`)
The darkest page blue (`--page-3`), the colour the page ends on, so there is no edge; white headings, `on-dark-muted` text. Four columns: **brand group + one-sentence blurb** (the STC badge sits on white so it works on dark), **club links**, **STC links** (council site, the wing page, STC events, Instagram, LinkedIn), **contact** (address, wing email, council email). Final row: a 12%-white top border and the legal line. Link hover = white with underline; focus ring = white.

### 4.10 Reveal on scroll (`reveal.tsx`)
Content fades in and rises 8 px (250 ms, ease-out, once) as soon as it enters the view. Keep it short: after a jump to a section, cards must not look faded or unloaded.

**Background motion.** One animated layer runs behind the whole site, every page and section, except the header and footer, which are solid and cover it: a fixed full-screen canvas (`synapse/site-background.tsx`, rendered once in `app/layout.tsx`). It runs the neural-network animation (`synapse/backgrounds/network.ts`): a slowly drifting web of neurons, amber signals running along its links, twinkling star specks and an occasional shooting star. All small dots and lines (no light patches), links at most 22% opacity so text stays readable, 60 fps on a 4x-slowed 1920 px desktop. `backgrounds/run-canvas.ts` sizes the canvas, stops it while the tab is hidden and shows one still frame for reduced-motion visitors. Sections, page headers and the CTA band have no background effects of their own. Reveal rules: never use it above the fold (it must not delay the hero), skip it entirely for reduced-motion visitors, and make content visible when JavaScript is off.

### 4.11 Container (`container.tsx`)
`max-width: 72rem`, centred, with the responsive gutter from 3.3. Every section wraps its content in it.

### 4.12 App link (`app-link.tsx`)
One link component for the whole site. Routes inside the site (`/resources`) use the framework's client-side link, so pages change without a full reload; everything else (`https://...`, `mailto:`) is a plain anchor. Off-site links can open in a new tab, and then get `rel="noopener noreferrer"` plus a screen-reader note "(opens in a new tab)". Buttons, the nav and the footer all use it, so nobody writes a raw `<a href="/...">` to an internal page.

### 4.13 Section (`section.tsx`)
The standard page section: top and bottom padding from 3.3, content inside the container, and each section names its heading with `aria-labelledby`.

**One dark background for the whole page.** Sections, the hero and page headers have no background of their own. The page has a single gradient (`bg-page` on `<body>`) in three bands that blend where they meet: the top 40% **dark blue** (`--page-1`, `--brand` 20% + `ink`, about `#141c4b`), the next 40% **darker blue** (`--page-2`, `ink` darkened 20%, about `#070b21`), the last 20% **darkest blue** (`--page-3`, `ink` darkened 50%, about `#02030c`). The animated background (4.10) shows through it everywhere except the header and footer. The footer is `--page-3`, so the page runs into it without an edge.
Text placed straight on the page is light: white headings, `--brand-on-dark` accent words, `on-dark-muted` body text (all at least 5:1 on every band). Cards, the form and the CTA band keep their own backgrounds and dark text. Secondary buttons on the page use `outlineLight`. The focus ring is two-tone (`--brand-on-dark` outline around an `ink` halo) so it shows on the dark page and on white cards.

### 4.14 Page header (`page-header.tsx`)
The opening band of every **inner** page (Resources, Contact...): an optional centred eyebrow pill (Events and Resources leave it out; Contact and the 404 keep it), two-tone h1 at page-title size (36 to 56 px), one lead paragraph, on the page background (no band colour of its own). Its bottom padding (24 to 40 px) is smaller than a section's, so the content starts soon after the title. The home page keeps the larger hero; inner pages use this smaller header so the content starts sooner.

### 4.15 Info row, event card, resource card and filter chips (`info-row.tsx`, `event-card.tsx`, `resource-card.tsx`, `filter-chips.tsx`)
**Info row.** One fact with its own icon: a 36 px rounded tile in `--brand-tint` holding an 18 px `--brand` icon, then a label (label style, `muted`) above the value (500 weight, `ink`). In "icon only" mode the caption is hidden visually (screen readers still read it) and only the icon and value show; long values such as file names wrap instead of spilling out of the card. Every row of every card uses it, so each kind of information has the same icon everywhere (speaker = microphone, date = calendar, time = clock, platform = screen, document = file, category = tag).

**Event card** (a webinar or event). Top to bottom: a status pill ("Upcoming" or "Past", `--brand-tint`) and, for draft content, a "Sample" pill with a `field` border; the **event heading** (20 px / 700); then five info rows: **About**, **Speaker**, **Date**, **Time**, **Platform**. Date and time are shown in India time ("15 Dec 2026", "6:00 PM IST").

**Resource card** (a shared document). A 48 px icon tile beside the **heading**; a divider; then three **icon-only** rows with no captions: the full file name (such as `Roadmap.pdf`), the category (a pill) and the date it was provided; a divider; then the buttons. **View** opens the Google Drive link in a new tab; **Download** saves the PDF from the site's own `public/resources` folder; a **Leaderboard** button appears only when one exists. **View is always a button**: while no link has been added it is dimmed, cannot be clicked and does nothing (there is no "coming soon" text). Cards use 20 px padding and 24 px gaps, three across on a wide screen (each about 350 px wide).

**Filter chips.** A row of pill buttons where exactly one is selected (brand fill when selected, `field` border otherwise), each showing how many items it would reveal. They are toggle buttons (`aria-pressed`) in a labelled group. A live "Showing 2 of 2 resources in Revision material" line is announced to screen readers when the choice changes, and an empty category shows a friendly message instead of a blank page.

Shared rules: external links open in a new tab and say so to screen readers; the "Sample" pill marks placeholder content so it cannot be mistaken for real content (remove the flag when the item is real).

### 4.16 Form controls (`form.tsx`)
Text input, select and text area share one look, on a dark card: 5%-white glass fill, white text, 1 px `field-on-dark` border (about 4.5:1 on the card; controls need 3:1), radius 10, padding 12 x 16 px, 16 px text, `on-dark-subtle` placeholder. Focus = `--brand-on-dark` border plus a 2 px `--brand-on-dark` outline. Invalid = `danger-on-dark` border.
A **field** is a white label (14 px / 500; a required field shows a light-red asterisk and, for screen readers, the words "(required)"), an optional hint (14 px, `on-dark-subtle`), the control, and an error line (icon plus text in `danger-on-dark`). Result messages are tinted boxes: `success-on-dark` or `danger-on-dark` text on a 10% tint of the same colour.
Rules for forms:
- Say what is wrong in words, next to the field (never by colour alone). Mark the control `aria-invalid` and link its hint and error with `aria-describedby`.
- After a failed submit: move focus to the first field to fix, **keep everything the visitor typed** (including a chosen option in a select), and show a summary message at the top (`role="alert"`).
- Success messages use `role="status"` and the `success` colours.
- Validate on the server (it is the source of truth). Turn off the browser's own pop-up bubbles so every visitor sees the same messages.
- Ask only for what is needed.

### 4.17 Card grid (`card-grid.tsx`)
A **centred** grid of equal-width cards (each card in an `<li>`): 1 across on phones, 2 across from 640 px, then 3 (or 4, for the focus areas) across from 1024 px, with a 24 px gap. Because it is built on a wrapping flex row rather than a CSS grid, an incomplete last row, or a single card, stays centred instead of hugging the left edge. Cards inside keep their own text left-aligned.

**Centred layout rule.** On every page except the two opening sections of the home page (the hero and About, which are two-column and left-aligned), the section headings, the filter row, the card grids and the intro bands are centred on the page. Forms keep left-aligned text inside a form card (the card itself is centred), and the dark footer stays left-aligned.

### 4.18 Person card (`person-card.tsx`)
A team member in a static card (no hover lift): a 56 px round avatar showing the person's initials (first and last word of the name; replace with a photo when one exists), then the name (18 px / 700) and the position as a pill. Leads get a `--brand`-filled avatar and a `--brand-tint` pill; members get a tinted avatar and a grey pill. The avatar is decorative; the name and position carry the meaning.

---

## 5. Page patterns

A club site has **four pages**: Home, Events, Resources and Contact Us. The nav and footer belong to the page shell (the layout), not to each page.

### 5.1 Club home page
All blocks share the page's single dark background (dark blue, then darker, then darkest into the footer; see 4.13):

1. **Hero** (an animated neural network behind the artwork, see 4.10; the highlight icons sit in white tiles), **left-aligned in two columns**: on the left an eyebrow, two-tone h1, lead paragraph, primary + secondary button, and a divider with three icon highlights; on the right the club's artwork in two faint rings with two small floating tags. On phones the artwork stacks beneath the text
2. **About**, **left-aligned in two columns**: eyebrow, two-tone h2, a larger lead paragraph and a supporting paragraph; beside them an "At a glance" card whose rows (council, wing, focus) each have an icon and divider lines
3. **Key focus areas**: centred heading and eight icon cards in fixed columns (1, then 2 across, then 4 across = two even rows) so no card is left alone on a row
4. **Events**: heading and the next few **upcoming** event cards, with a "See all events" link (or a short note when none are upcoming)
5. **Team**: a heading ("Meet the team") and one person card per member, three across on a wide screen, centred. Leads (any position other than "Member") get a filled avatar
6. **Where we belong** (last, so it fades into the footer): a heading ("Synapse is part of TATVA") and three short cards side by side: the **purpose of the council**, the **purpose of the wing**, and **how the club completes that vision** (highlighted with the brand tint). Keep it to purpose only: no lists of wings, sub-clubs or statistics

Anchors: `#about`, `#focus`, `#events`, `#team`, `#belonging`.

### 5.2 Events and Resources pages ("list" pages)
Page header, then the lists, then (on Resources) a closing CTA band that points to Contact. The page header and every section use the normal padding (no tightened first section).
- **Events:** two sections, **Upcoming events** and **Past events**, each a grid of event cards. Upcoming is sorted soonest first and past most recent first; an event moves from one to the other by itself (3 hours after it starts), so the page is rebuilt at least hourly. Each section has a friendly empty message.
- **Resources:** one section with no visible heading (a screen-reader-only "Documents" h2): the category filter, showing every category with its count, sits right under the page header, above one grid of resource cards. Categories are a fixed list (Study material, Revision material, Quiz, Roadmap, Cheat sheet) plus "All". Documents are PDFs kept in the site's `public/resources` folder.
- Cards sit in the **centred card grid** (4.17): equal-width cards, three across on a wide screen, and a short last row or a single card stays in the middle of the page.
- Everything is filled from typed data files; adding an item means adding one entry.

### 5.3 Contact page (a "form" page)
Page header (no eyebrow pill), then a two-column section: the form in a static card on the left (wider); on the right a "Talk to a coordinator" card (each lead's avatar, position and email, taken from the team list) above an "Other ways to reach us" card sized to its content (TATVA and STC emails, the address, and a "Follow STC" row of 44 px round social logo buttons side by side), so the right column ends about level with the form. Selects use their own chevron, 16 px inside the right edge, instead of the browser's arrow. Below both, a full-width brand-tinted "Join our WhatsApp community" banner: icon, title and one line on the left, a "Join on WhatsApp" button (opens in a new tab) on the right. Everything stacks on phones.
- The **doubt form** has name, email, topic (a fixed list) and message. Its behaviour is specified in 4.16.
- **Where submissions go** is a deployment decision. The form posts to a server action that forwards the doubt as JSON to the URL in the `DOUBTS_WEBHOOK_URL` environment variable (a Google Apps Script web app that writes to a Sheet, Formspree, a Zapier or Make webhook...). The site itself stores nothing. If the variable is empty the form says it is not switched on yet and shows an email address instead.
- **Spam:** a hidden field that people never see (bots tend to fill it; those submissions are quietly dropped) and length limits. There is no rate limiting and no CAPTCHA.
- **Hosting:** needs a Node host (the form runs on the server). A purely static export cannot run it.

### 5.4 Event or competition page (recommended pattern, based on the WebWiser "Evidence 404" page)
Same nav and footer as the club, with an event skin applied. Suggested order: hero (event name, one-line pitch, dates, primary Register button) -> facts strip -> overview/brief -> how it works (3 to 4 numbered steps) -> stage timeline -> rules, prizes and policy -> sponsors/organisers -> Register CTA band.
Patterns worth keeping from that page: numbered section eyebrows, the Format/Duration/Participation facts strip, a key-dates strip, a day-by-day timeline, and a persistent Register button.
Recommendation: host event sites on an STC or club domain, and show sponsors as a badge or strip, so the STC/club identity stays primary.

---

## 6. Event skins (layer 3)

An event skin is a small CSS file loaded after the club theme:

```css
/* events/evidence-404/skin.css, loaded after the club theme */
[data-event="evidence-404"] {
  --brand: oklch(0.5 0.27 293);        /* event accent */
  --font-label: var(--stc-font-mono);  /* optional: mono labels for a technical feel */
  --label-tracking: 0.12em;            /* optional */
}
```

and `data-event="evidence-404"` on `<html>` next to `data-club`.

- **Allowed:** `--brand`, `--font-label`, `--label-case`, `--label-tracking`. If a mono font is used, load it and put it in `--stc-font-mono`.
- **Not allowed:** body/heading fonts, radius, spacing, layout, component structure, removing the STC badge or the footer.
- The event accent must pass section 7 on its own; the derived tints recompute automatically.
- Tested behaviour: an event skin changes the button, pill tint, CTA band and label font while heading font and radius stay unchanged.

---

## 7. Accessibility

Minimum bar for every STC site: **WCAG 2.2 level AA**.

**Verified contrast ratios** (WCAG relative luminance; normal text needs 4.5:1, large text 3:1):

| Pairing | Ratio |
|---|---|
| ink on white (headings) | 17.75 |
| ink-2 on white (body) | 10.31 |
| muted on white (captions) | 7.56 |
| muted on `soft` | 7.24 |
| white on ink (footer headings) | 17.75 |
| on-dark-muted on ink (footer text) | 12.06 |
| STC blue: white on blue / blue on white | 5.26 |
| form field border (`field`) on white (a UI boundary needs 3:1) | 4.84 |
| `danger` text on white / on `danger-tint` | 6.42 / 5.88 |
| `success` text on white / on `success-tint` | 4.94 / 4.72 |
| `line` on white (decorative card borders only, never for form controls) | 1.24 |

Brand-dependent pairings are checked per club (see `SYNAPSE-UI.md` for Synapse's numbers). The rules:

- **Safe:** white text on `--brand`; `--brand` text on white, on `soft`, and on `--brand-tint`; white text on `--brand-hover` and `--brand-deep`.
- **Never:** `--brand` text on `--brand-tint-2` or on `--brand-end` (these fail for typical accents).
- **Focus:** every interactive element shows a visible 2 px `--brand` outline with 3 px offset on light backgrounds, white on the dark footer.
- **Structure:** a "Skip to content" link, one `h1`, headings in order, landmarks (`header`, `nav`, `main`, `footer`), `lang="en"`, `aria-current` on the active nav link.
- **Images:** meaningful images have alt text; decorative ones use `alt=""`. When the club lockup link already has a label, its mark is decorative.
- **Motion:** respect `prefers-reduced-motion`; no information is conveyed by motion alone.
- **Targets:** default buttons are about 44 px tall; the small nav button is about 36 px, above the 24 px WCAG 2.2 minimum.
- **Forms:** every control has a visible label (a placeholder is not a label); required fields are marked in words as well as with an asterisk; errors are announced (`role="alert"`) and linked to their field (`aria-describedby`, `aria-invalid`); focus moves to the first error.
- **Links to other sites** open in a new tab only when the visitor is told ("opens in a new tab").
- **Logos** are exempt from text-contrast rules (the Synapse gradient wordmark is an example).

---

## 8. Implementing it

### 8.1 Reference stack
Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · class-variance-authority + tailwind-merge (shadcn-style components) · `motion` for scroll reveal · `lucide-react` icons · ESLint. Fonts via `next/font`. The system itself is plain CSS custom properties plus small components, so it can be ported to any framework.

### 8.2 Folder layout (reference implementation)
```
src/
  stc-ui/        layer 1: shared (tokens.css, components, STC logo)
  <club>/        layer 2: theme.css, content/ (one typed file per page), a folder of sections per page, club logo
  app/           Next.js shell: layout.tsx (fonts, data-club, nav and footer), one folder per route, globals.css
  lib/utils.ts   class-name helper (aware of the STC token names)
```
`globals.css` imports in the required order: Tailwind, `stc-ui/tokens.css`, `<club>/theme.css`, then any event skin.

### 8.3 CSS variable reference
Runtime tokens (what themes and skins may set or read):

`--brand` · `--on-brand` · `--brand-hover` · `--brand-deep` · `--brand-end` · `--brand-tint` · `--brand-tint-2` · `--brand-line` · `--font-label` · `--label-case` · `--label-tracking` · `--stc-font-sans` · `--stc-font-display` · `--stc-font-mono` · `--nav-h` · `--gutter` · `--section-y`

Tailwind theme tokens (utilities such as `bg-brand-tint`, `text-ink`, `rounded-stc`, `shadow-stc-sm`, `max-w-stc`, `text-hero`): `--color-soft`, `--color-ink`, `--color-ink-2`, `--color-muted`, `--color-line`, `--color-on-dark-muted`, `--color-field`, `--color-danger`, `--color-danger-tint`, `--color-success`, `--color-success-tint`, `--radius-stc`, `--radius-stc-lg`, `--shadow-stc-sm`, `--shadow-stc-md`, `--container-stc`, `--breakpoint-md`, `--text-hero`, `--text-h2`, `--text-lead`, `--text-label`.

### 8.4 Starting a new club site
1. Copy `src/stc-ui/` and `src/lib/utils.ts` unchanged. (Until a shared package exists, shared changes are made once and re-copied; do not fork the files.)
2. Load DM Sans with `next/font`, exposing it as `--font-dm-sans`, and Fraunces (with `axes: ["opsz"]`), exposing it as `--font-fraunces`.
3. Create `src/<club>/theme.css` containing `[data-club="<club>"] { --brand: ...; }`, and put the club logo in `src/<club>/assets/`.
4. Import `tokens.css` then the theme in `globals.css`; set `data-club="<club>"` on `<html>`.
5. Write each page from the shared components, keeping the copy in typed content files (one per page) so editing text never means editing components. Put the nav and footer in `layout.tsx` so every page gets them.
6. Check the contrast pairings in section 7 for the chosen accent.
7. For an event: add `src/<event>/skin.css` after the theme and set `data-event`.

---

## 9. Do and don't

| Do | Don't |
|---|---|
| Start nav and footer with the STC badge and the club lockup | Replace the STC badge with a sponsor logo |
| Pick one accent and let the tints derive from it | Hard-code extra colours or per-component hex values |
| Use the two-tone heading and eyebrow pill | Invent new heading styles |
| Keep 10 px radius and the shared shadows | Square or heavily rounded corners on cards and buttons |
| Put brand text only on white, `soft` or `--brand-tint` | Put brand text on `--brand-tint-2` or `--brand-end` |
| Keep page copy in typed content files, one per page | Scatter copy across components |
| Leave an item's link empty until it exists (its button is then dimmed and does nothing) | Ship `#` placeholder links that go nowhere |
| Mark draft content with the "Sample" pill | Publish placeholder text that looks real |
| Use `field` for input borders | Use the faint `line` grey on a form control |
| Keep what a visitor typed when a form shows an error | Clear the form on error |
| Use event skins for event personality | Change fonts or layout for an event |

---

## 10. Known gaps and roadmap

- Light theme only (the STC site is light only); no dark mode.
- Three page patterns are built (home, list, form). The **event page template is specified in 5.4 but not yet built**.
- The doubt form needs a Node host and a destination URL, and has no rate limiting or CAPTCHA (see 5.3).
- The Resources list has a category filter but no text search; it is meant for tens of documents, not hundreds. Documents live in the site folder, so very many or very large files would be better served from Drive.
- The shared layer is copied between projects; extracting it into a versioned package (for example an npm workspace `@stc/ui`) is the next step once a second club site exists.
- No design-token export for non-web tools (Figma variables) yet.
- Hex values for the wing accents are approximate readings of the live site, not an official palette.

## 11. Changelog

| Version | Date | Notes |
|---|---|---|
| 0.1 | 2026-11-05 | First draft: tokens, 11 components, club-home pattern, event-skin rules, accessibility baseline. Reference implementation built for Synapse |
| 0.9 | 2026-11-08 | (branch `Improvement`) Fonts replaced after comparing six pairings on real content: DM Sans for body text and the wordmark, Fraunces (serif) for all headings (Outfit, Space Grotesk, Orbitron, Inter and Plus Jakarta Sans removed). Every section tone, and the footer, is now a gradient. The hero and page headers use a pale brand-colour background |
| 0.8 | 2026-11-08 | (branch `Improvement`) Display font for h1 and h2; new heading scale (hero, title, h2, h3, h4) with larger steps; Section `tone` prop (white, soft, tint, dark) and the `--brand-on-dark` token; section padding, card padding and grid gaps reduced |
| 0.7 | 2026-11-07 | Added the person card (4.18) and a Team section on the home page, between Events and Where we belong; section backgrounds re-alternated |
| 0.6 | 2026-11-05 | Home hero and About redesigned: left-aligned two-column layouts instead of centred stacks. Hero gains a dot-grid backdrop, a framed emblem with floating tags and three icon highlights; About gains a lead paragraph and an "At a glance" card |
| 0.5 | 2026-11-05 | Everything centred: section headings, page headers, the home hero and About, the filter row, and all card grids via the new card grid component (4.17); resource cards narrower (about 350 px) with 20 px padding |
| 0.4 | 2026-11-05 | Roomier event and resource cards (more padding and spacing, divider lines); resource rows are icon-only; the View button is always a button and is disabled, not replaced by text, when it has no link; tighter space under inner-page headers; "Where we belong" reduced to three purpose cards; focus areas grid for eight cards |
| 0.3 | 2026-11-05 | Added the Events page and a fourth nav item. New shared components: info row, event card, resource card, filter chips (these replace the generic item card). Resources became one filterable list of documents. New home section "Where we belong". Page pattern 5.2 now covers Events and Resources |
| 0.2 | 2026-11-05 | Three-page club site (Home, Resources, Contact Us). Added: status and form colours (`field`, `danger`, `success`), components 4.12 to 4.16 (app link, section, page header, item card, form controls), page patterns 5.2 (list) and 5.3 (form), form accessibility rules. Nav links are now routes with a URL-driven current state; the card hover can be switched off |
