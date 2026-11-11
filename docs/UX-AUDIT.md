# Synapse website: UI and UX audit

Date: 28 November 2026. Audited: branch `Redesign` (uncommitted working tree), production build served locally.

## Verdict

The base is solid: clear four-page structure, readable type, passing colour contrast, no horizontal overflow, good form errors. The site loses to the benchmarks on **content and next steps**: sample events are visible, there is no way to join the club or register for an event, nothing shows the club's work or people, and some features are not switched on.

## Benchmarks

No benchmark was named in the request ("[a college club website]" was a placeholder), and I found no independent ranking of club websites. These five are my choice: same kind of organisation, strong institutions, and each does one thing Synapse needs.

| Site | Why chosen | What it does well | Its own faults |
|---|---|---|---|
| [UCLA ACM AI](https://ai.uclaacm.com/) | Same subject, undergraduate AI club. The strongest of the five. | "Next up" banner with day, time and room; one repeated CTA (Discord); real event photo; weekly schedule; FAQ; team with LinkedIn and GitHub links; skip link | Hero text looked faded in my screenshot, probably an entry animation |
| [ML@Berkeley](https://ml.studentorg.berkeley.edu/) | Same subject, mature information architecture | Nav by purpose (About, Education, Partnerships, Research, Apply); persistent "Apply"; partner logos as proof | No `h1`, no `main` landmark, no skip link |
| [Cornell CUAI](https://cuai.github.io/) | AI club that leads with output | Publications with PDF, code and poster links; where members went next; sponsors | Icon-only side nav; none of its 70 images has an `alt` attribute |
| [SDSLabs, IIT Roorkee](https://sdslabs.co/) | Indian peer, project showcase | Very clear hero; named projects up front; news and blog | 13 of 14 images lack `alt` |
| [WnCC, IIT Bombay](https://itc.gymkhana.iitb.ac.in/wncc/) | Indian peer, resources and programmes | Resources, Summer of Code, events, blogs, team, achievements | Announcement overlay collided with the nav in my screenshot; 22 of 54 images lack `alt` |

Warning: `wncc-iitb.org`, an address I guessed first, serves gambling content. Do not link to it.

Benchmarks were checked on their home page only, once, at desktop width.

### Side by side

| Feature | Synapse | UCLA | ML@B | CUAI | SDSLabs | WnCC |
|---|---|---|---|---|---|---|
| Join or apply path | **None** | Yes | Yes | Recruitment section | Not seen | Discord link |
| Shows work (projects, research) | **None** | Yes | Yes | Yes | Yes | Yes |
| Skip link | Yes | Yes | No | No | No | No |
| `main` landmark | Yes | Yes | No | Yes | No | No |
| Images missing `alt` | 0 | 0 of 87 | 0 of 83 | 70 of 70 | 13 of 14 | 22 of 54 |
| Site search / breadcrumbs | No / No | No / No | No / No | Not seen | No / No | No / No |

## Findings

Severity: **High** blocks a task or damages trust; **Medium** causes friction; **Low** is polish.

### 1. Navigation and information architecture

- Works: Home, Events, Resources, Contact Us. Every page is one click away and any document within two. Active page is marked. Meets the three-click test.
- **High:** no "Join Synapse" path anywhere. The main CTA is "Explore resources". UCLA and ML@B keep joining in view.
- **Medium:** one action has two names: "Ask a doubt" buttons lead to a page called "Contact Us".
- **Medium:** no Projects page, although "Projects & research" is a listed focus area.
- **Low:** Team and About sit far down the home page with no nav entry. The footer lists more STC links than Synapse links.
- Not a fault: no search or breadcrumbs. The site is flat and tiny, and none of the benchmarks checked showed them. Add search when resources grow past roughly 15.

### 2. Visual design

- Works: one font pairing, consistent cards and buttons, palette contrast passes (Lighthouse contrast check passed on all four pages; body text 12.5:1).
- **Medium:** imagery is one emblem. No photos of members or events. UCLA's hero photo proves the club is active.
- **Medium:** the 404 page is the unbranded Next.js default. It showed a black body under a light header (it follows the system dark setting while the site is light-only), and keeps the home page title.
- **Medium:** every section repeats the same pattern (pill label, two-colour heading, gradient). The label often repeats the heading ("Our team" / "Meet the team"). With a gradient on every section, boundaries blur. Gradients were your request, so this is a trade-off to decide.
- **Low:** home "About" is left-aligned while the following sections are centred.
- **Low:** the wordmark's light blue-to-violet gradient sits beside the ultramarine primary, so the header shows two different blues.
- **Low:** a single event card or two document cards float in a wide empty row.

### 3. Usability

- Works: empty submit shows a summary plus a message per field, focus jumps to the first error, typed values are kept, the button shows a "Sending" spinner, the privacy line is next to the button. Empty filters explain themselves.
- **High:** the form cannot deliver. Locally it answers "Doubt submissions are not switched on yet". Set `DOUBTS_WEBHOOK_URL` and confirm one real delivery on the host.
- **High:** on a phone, the result banner appears at the top of the form, off screen (its bottom edge was 171 px above the viewport after tapping Send). The user may think nothing happened. Move focus to the banner or place it beside the button. Success uses the same position.
- **High:** event cards have no register, join or add-to-calendar link, and past events have no recording or slides.
- **Medium:** both "View" buttons are disabled with no visible reason.
- **Medium:** download buttons show no file size. The PDFs are 2.3 MB and 5.5 MB.
- **Medium:** date and time sit below "About" and "Speaker" on event cards. Put them directly under the title.
- **Low:** four of the five categories are empty (Study material, Quiz, Roadmap, Cheat sheet). Hide empty ones. The chosen filter is not in the URL, so it cannot be shared.
- **Low:** the message box has a length limit but no counter.

### 4. Responsiveness

- Works: no horizontal overflow on any page at 375, 768 and 1280 px. Body text is readable. Below 832 px the nav becomes a menu.
- **Medium:** touch targets are under the comfortable 44 px: footer links 18 px tall, contact email links 20 px, filter chips 38 px, menu button 40 px. Footer link centres are 28 px apart, which satisfies the WCAG 2.2 AA 24 px spacing exception, so this is comfort, not a measured failure.
- **Medium:** the home page is 7,362 px tall at 375 px, about nine screens. Use two columns for team cards and shorten the focus list.
- **Low:** the "The AI/ML Club" tagline is 10 px. Uppercase labels are 12 px.

### 5. Accessibility

Lighthouse (mobile): Home 93, Events 93, Resources 93, Contact 100.

- Works: skip link, landmarks, one `h1` per page, alt text (decorative images empty), visible focus ring, labelled fields with linked errors, filter results announced.
- **High:** mobile menu keyboard order. After opening it, Tab goes to "Explore resources" behind the menu, not to the menu links, because the links come before the button in the page. Escape closes it. Fix in `stc-ui/site-nav.tsx`: move focus into the menu on open, or place the button before the nav.
- **Medium:** invalid description lists on Home, Events and Resources (`stc-ui/info-row.tsx` and the "At a glance" card). Screen readers may lose the label and value pairing.
- **Low:** the logo link's spoken name does not contain its visible text exactly.
- **Low:** the footer's column titles are `h2`, adding noise to the heading outline.

### 6. Performance perception

- Lab result for Home (local server, Fast 4G and 4x CPU slowdown): LCP 0.8 s, layout shift 0.00. A hosted site on a real network will differ.
- **Medium:** cards start invisible and fade in on scroll, so after a jump they look washed out or unloaded for a moment. Shorten or remove the effect.
- **Low:** no favicon, which also logs a 404 console error and leaves a blank browser tab.
- **Low:** large PDFs with no size warning (see Usability).

### 7. Content and trust

- **High:** three sample events are public: "Event heading", "Speaker name, designation". Remove them or add real ones.
- **High:** the hero promises "Webinars & quizzes" and "Hands-on projects"; there are no quizzes and no projects to see.
- **Medium:** draft copy is unconfirmed: headline, focus descriptions (Computer vision and NLP especially), privacy sentence, and document dates taken from file timestamps.
- **Medium:** no Synapse email or social account. Contacts are TATVA and STC.
- **Medium:** no privacy page (`/privacy` is 404) although the form collects name and email. No code of conduct.
- **Medium:** team entries have initials only, with no photo or profile link.
- **Low:** no `robots.txt`, sitemap, canonical link or social share image.
- Links: internal links and both PDFs load. The three STC site links and Instagram returned 200. LinkedIn returned 403 to my script, which is usual bot blocking; check it in a browser.

## Fix order

| # | Fix | Effort |
|---|---|---|
| 1 | Replace or remove sample events | Small (content) |
| 2 | Connect the form and test delivery | Small (setup) |
| 3 | Show the form result where the user is looking | Small |
| 4 | Fix mobile menu focus order | Small |
| 5 | Add "Join Synapse" button and section | Small, needs a join link |
| 6 | Event register link, recordings; date and time first | Medium |
| 7 | Add Drive view links, file sizes; hide empty filters | Small |
| 8 | Branded 404, favicon, share image | Small |
| 9 | Fix description-list markup | Small |
| 10 | Projects section, photos, team links, Synapse socials | Medium, needs content |
| 11 | Privacy page and confirmed copy | Small, needs decisions |

## Not tested

Real phones, screen readers, Safari and Firefox, a deployed site, real form delivery, and the benchmarks' mobile layout, speed and inner pages.
