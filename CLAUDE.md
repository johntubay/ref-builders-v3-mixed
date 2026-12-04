# REF Builders website: Version 3 (Light + Dark)

This is the handoff for continuing the **Version 3 (Light + Dark)** build in Claude Code. It stands on its own and doesn't depend on the other versions' folders.

**Why v3 exists (Dec 1, 2026):** Anthony asked for something more elegant, with light and dark combined. v3 is a copy of Version 2 (Dark) with `THEME = "mixed"`: light ivory pages with dark sections mixed in. Anton headings stay (John's call). v1 and v2 are unchanged, so all three can be compared. Everything below marked "v2 only" (corners, type, hero, accents, texture, About CTA, footer map) also applies to v3; in v3 those rules live in `mixed.css` instead of `dark.css`.

- **Client:** REF Builders (RObedgardflam Corporation DBA REF Builders), a residential and commercial general contractor in Campbell, CA.
- **Podio item:** https://podio.com/outsource-plug/website-ticketing/apps/web-dev-accounts/items/95
- **Podio task (assigned to John Tubay):** https://podio.com/tasks/320005269, "REF Builders | Website Development"
- **Status:** first-build HTML prototype. All copy is a developer draft for Gelmarc's audit. Nothing is published. Not yet reviewed by Aryan, Mary or Anthony.
- **Sibling versions:** Version 1 (Light), ref-builders-v1-light, and Version 2 (Dark), ref-builders-v2-dark. Same layout and content; only the theme differs.
- **Origin:** rebuilt Nov 26, 2026 from the v1-light generator (including its Nov 25 design refresh) with `THEME = "dark"`, replacing the older ref-builders-v2-dark.zip handoff, which predated that refresh. `build/` and `content.py` must stay in sync with v1: port generator or copy changes across, then rebuild both.

## Rules this build must follow
Every change must follow both workflows. Re-check the build against them before showing anything.
1. **Aryan's Developer Layout Workflow:** https://docs.google.com/document/d/13S1iT7avVAWgXMc8UTiTb_Lo_CzG9QJB3bpbaW4jy7E/edit (header, hero, homepage order, forms, footer, page types, legal).
2. **Gelmarc's SEO Workflow and page templates:** https://docs.google.com/document/d/1vcfNmyldq5y0H_mADSxokD2qe-twiWL6KUfbT4_yVi4/edit (section order per page, FAQ counts, metadata, headings).

The key rules already applied, which you should keep:
- **Pages:** exactly the 25 in the Podio Website Pages doc (https://docs.google.com/document/d/1zycOmfqc9XPYibUX6th_TFWyaJ3xFSQb4bzMpcVB1nY/edit), plus Privacy and Terms. Don't add pages.
- **Menu:** Home, About (with FAQs and Blogs in its dropdown), Services, Projects, Service Areas, Contact. Every parent has a dropdown. There is one header button, and it goes to `contact.html#form`.
- **Hero:** full-screen muted looping video with only an H1, a subtitle and one button.
- **Homepage order:** About, Why choose us, Services, How we work, Service areas, Featured projects, FAQ (10), then the footer form band. Professional Affiliations and Reviews are left out because nothing is verified for either.
- **FAQs:** 10 on every non-project page, 20 on `faqs.html`, and none on Projects or project pages.
- **Footer form band** on every page except Contact, which has its own form and no band.
- **Form:** two SMS boxes, non-marketing first. Both are required and start unticked, with the paid ads team's wording and daily frequency. Privacy and Terms links go under the submit button.
- **Footer credit, exactly:** `© 2026 REF Builders | Designed & Managed by Apex Operations`, with "Apex Operations" linking to https://apexops.agency.
- **Banned:** em dashes, hover zoom on images, tilted cards, marquees, a giant footer wordmark, and any fact that isn't in Podio.
- **Headings:** one H1 per page, no skipped levels. The generator sentence-cases H1 and H2.

## Verified facts (Podio onboarding form and brief only)
- Phone (831) 566-9040 (`tel:+18315669040`). Owner (669) 299-9204. Email refbuilders@gmail.com.
- Address: 710 E McGlincy Ln, Ste 109, Campbell, CA 95008.
- Instagram https://www.instagram.com/refbuilders/ and Yelp https://www.yelp.com/biz/ref-builders-campbell.
- Coverage: Santa Clara County, San Mateo County, Alameda County and San Francisco. City pages: Palo Alto, Stanford, Redwood City, Saratoga and Los Gatos.
- People: Roberto Flamenco (owner, 25+ years, rough construction) and Paula (finishes).
- Services (8): Full Home Remodeling, New Home Construction, Kitchen Remodeling, Bathroom Remodeling, Home Additions, ADU Construction, Commercial Construction & Tenant Improvements, Fire Restoration & Reconstruction.

## Project structure
```
ref-builders-v2-dark/
  CLAUDE.md              this handoff
  build/
    theme.py             THEME = "mixed"  (dark = v2, light = v1)
    content.py           all page copy: services, cities, projects, blog posts, FAQs
    build.py             static site generator; writes every page into ../site/
    make-hero-video.sh   turns a Drive drone clip into the hero video (needs ffmpeg)
  site/                  generated output; open site/index.html
    assets/css/site.css  design system (base, shared with v1)
    assets/css/mixed.css Version 3 overrides, loaded after site.css (light palette, scoped dark areas, eyebrows, plus every v2 rule from corners on)
    assets/js/site.js    menu, reveals, service explorer, accordion, slider, form validation
    assets/img/          webp photos (1800px and -sm 900px), logos, favicon, hero poster
    assets/video/ref-hero.mp4
```
**How to work:** edit copy in `build/content.py`, page markup in `build/build.py` and styles in `site/assets/css/`. Then run:
```
cd build && python3 build.py      # rebuilds all 27 HTML pages in ../site
```
On Windows, if the folder path is very long the build can fail with FileNotFoundError (260-character limit). Map a short drive first: `subst Q: <project folder>`, build from `Q:\build`, then `subst Q: /D`.
Don't hand-edit the generated `site/*.html` files, because the next build overwrites them.

## Design system (Version 3 (Light + Dark))
**Version 3, mixed (Dec 1):** `site.css` plus `mixed.css`. The generator's `MIXED` flag loads `mixed.css` and uses the Anton/Jost fonts and the white footer logo (`ANTON = DARK or MIXED`).
- Light palette: paper `#f7f4ee` (warm ivory), stone `#efe9df`, ink `#151715`, body text `#3a3f3b`, hairline rules `rgba(21,23,21,.11)`.
- Dark areas: the header (dark glass on every page, white logo), the mobile menu, the homepage hero, every `.grid-bg` section (homepage Why choose us and How we work, one on Services) with the roofline texture, the inner-page heroes and `.sec--dark` panels, the service-area map panel, the featured-projects panel, the footer form band and the footer. They get the v2 palette by re-scoping the CSS variables on those containers, so shared components follow automatically. A new dark component only needs adding to that selector list.
- Homepage rhythm: dark hero, light About, dark Why, light Services, dark How we work, light Service areas (dark map panel), dark Projects panel, light FAQ, dark form band and footer.
- Elegance: eyebrows are tracked small caps after a 34px red hairline (no pill, no running border, no pulse); the inner-hero kicker matches. Light-section cards are white with a hairline edge and a softer shadow.

**Motion and luxury pass (v3, Dec 1):** Anthony asked for more elegant and luxurious, with the animations of the Pruneyard Cabinets light build (Duda preview 8233d51d; source in the sibling `pruneyard-light` folder).
- `assets/js/motion.js` (v3 only, after `site.js`) loads with GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 from CDNs (`_motion()` in `build.py`). It adds Lenis smooth scroll (paused while the mobile menu is open), the hero video zooming in on load then shrinking into a framed panel on scroll, the inner-hero photo uncovering from the bottom, stacking `.stack__i` cards stepping back, and footer links rising in.
- CSS reveals in `mixed.css`, driven by the `in` class from `site.js`: headings blur in word by word, `.rv` soft rise, eyebrow red rules draw in, and `.wipe` photos uncover from the bottom while settling from a 1.25 zoom.
- Hero content uses Pruneyard's timing: motion.js adds `in` to the hero H1 on load (words blur in from 0.2s, 55ms apart), then the eyebrow, subtitle and button rise 24px and fade in, 0.1s apart from 0.5s (GSAP, so `.js-motion .hero .rv` turns off the CSS fade). Pruneyard's hero footer line ("Scroll to explore") is not added, because the hero may only hold an H1, a subtitle and one button.
- Hero layout: Pruneyard's left-aligned layout was tried and reverted on request; the content stays centred near the bottom (v2 layout) with Pruneyard's animation and its glass pill label (small house icon).
- Roofline shape divider (end of `mixed.css`): at the bottom of every `.grid-bg` dark section the ivory rises as a shallow gable (34-84px tall), with one full-width red roofline just above the edge, echoing the logo. Those sections and the hero have square corners so the edge runs to the screen sides. Every `.grid-bg` is followed by a light section (homepage x2, Services x1); a new `.grid-bg` followed by a dark section would need the divider turned off.
- Homepage services strip (`.mq`): names alternate solid and outline (1px ink stroke, red on hover).
- Pruneyard's tilt-in cards were left out (tilted cards are banned). Without the CDN scripts or with reduced motion, the site falls back to the CSS reveals.
- Luxury touches: paper grain on light pages, more section padding (80-144px), light 300 ledes, warmer whites in dark areas, tracked small-caps nav and buttons, a fine inner keyline on photos, longer softer shadows, and hairlines between consecutive light sections.
- `main>section{overflow-x:clip}` stops the About house outline causing a 9px sideways scroll at 768px.

The v2 notes below are kept for reference; their rules now sit in `mixed.css`.

**Version 2, dark:** the same components as v1 with `dark.css` layered on top. Palette: paper `#0f1110`, stone `#161917`, sand `#202421`, ink `#f2f0eb`, body text `#c9ccc7`, `.sec--dark` panels `#0a0b0b`, brand red `#d9161d` unchanged. White buttons (`.btn--light`), white logo in header and footer (`ref-logo-white.png`), dark glass header, and a dark-cartography version of the homepage service-area map. Any new component added in v1 needs a matching rule in `dark.css`.

**Near-square 5px corners (v2 only, Nov 26):** every corner is a small 5px radius (first fully square, then softened to 5px on feedback). The end of `dark.css` sets `--r-lg/--r-md/--r-sm` to 5px, forces `border-radius:5px` on all elements, gives the clip-path reveals (`ih-frame`, `.xcard`, `.wipe`, `.scard`) and the map labels the same 5px, and sets `--round:5`. `site.js` reads `--round` as a fixed px radius for the footer band's clip-path reveal; when it's unset (v1) the original 56 to 40px rounding is used. Port that `site.js` change to v1 to keep the shared JS identical. Map pins and their two legend dots stay round on purpose.

**Type (v2 only, Nov 26):** headings are **Anton**, all caps (client's pick); paragraphs are **Jost**, a refined geometric sans, with 1.7 line height. Montserrat, Archivo Expanded, Plus Jakarta Sans and Be Vietnam Pro were tried first. Anton has a single 400 weight, so heading weights are pinned to 400 and `font-synthesis-weight:none` stops faux bold. The generator loads both from Google Fonts when `THEME = "dark"`, and `--head`/`--body` point to them. Heading sizes are set per context in `dark.css` sets every heading context explicitly (sizes bumped ~25-30% on Nov 26 at the client's request). `.ihero h1` and `.faq__side h2` are capped so RECONSTRUCTION fits, and the `.scope`/`.card` titles drop to 17px on phones. When adding a heading style, check long words such as RECONSTRUCTION at 390px.

**Stone section background (v2 only, Dec 1):** the 64px grid on `.grid-bg` (two homepage sections and one on Services) was replaced because it repeated earlier Apex sites. `dark.css` now layers an oversized double roofline from the logo's house outline (top right, with a short red segment), fine SVG grain, a soft light from the top left and a faint red glow at the bottom right. Don't bring back grid or dot patterns.

**Footer map strip (v2 only, Dec 1):** the client supplied the Google Business Profile, https://maps.google.com/?cid=8041913552765024381 (`GBP` / `GBP_EMBED` in `build.py`). The small "Our Office" map column is gone (the link grid is 4 columns on desktop). Below the columns, a full-width map strip (`.ftr__mapband`) embeds the GBP listing with Google's place card. Under it, a red credit bar (`.ftr__base`) holds the copyright and legal links. The "Visit the office" contact card and a Google icon in the footer social links (next to Instagram and Yelp) both link to the GBP.

**Homepage About CTA (v2 only, Dec 1):** the Roberto/Paula cards (`.ab__duo`) are removed and the "Meet Roberto and Paula" button is replaced by a CTA pair (`.ab__cta`): "Start Your Project" to `contact.html#form` and "Call (831) 566-9040" (`tel:`).

**Red heading accents (v2 only, Nov 26):** every red heading word (`h1 em`, `h2 em` in all contexts) uses the red button's gradient, `linear-gradient(180deg,#dc1d24,#b3121a)`, instead of the flat `#b8141b`/`#f0464c`. The hero outline uses the solid `#dc1d24`, since text strokes can't take a gradient.

**Centered homepage hero (v2 only, Nov 26):** the eyebrow, H1, subtitle and button sit in one centered column near the bottom of the video, at the same bottom spacing as v1 (v1 keeps the bottom-left headline with the subtitle and button on the right). A soft radial shade behind the text keeps it readable. "to finish." in the H1 is a red outline (`.ol`, `-webkit-text-stroke` ~.035em, `#dc1d24`); it sits outside the `<em>` because the em paints its red fill through every letter inside it.

**Wider sections, less padding (v2 only, Nov 26):** `dark.css` raises `--wrap` from 1360px to 1600px, cuts `--gutter` to 16-36px and `--sec` (section top/bottom padding) to 64-112px, pulls the inner-page dark panels and footer form band closer to the screen edge (8-14px), and widens the form band to 1680px.

For reference, Version 1 (Light):
**Version 1, light: "Modern architectural"** (inspired by Nuvo ADU and the Vericlean preview)
- Palette in `site.css` `:root`: paper `#f8f7f3`, stone `#efece6`, ink `#1c1f1d`, forest `#262b28` (dark panels), sage `#8a9a86` / `#5f6f5c`, and brand red `#d9161d` on buttons and badges only.
- Headings are Outfit 500. The second phrase in `<em>` is muted grey, for example "Built right. *From foundation to finish.*"
- Light sections alternate with stone sections that have a faint grid (`.grid-bg`; v2 replaces it with the roofline texture). The map, featured projects and form band are dark rounded panels.
- In v1 the footer is light and uses the dark logo; in v2 it is `#0a0b0b` with the white logo.

Shared components (in `site.css`, defined once for both versions):
- Floating pill header with a blur effect. It's see-through over the home hero and becomes a dark bar once you scroll.
- Rounded corners: 28px for large panels, 20px for cards. Eyebrows are small pills with a red dot.
- Buttons are red pills with a dark arrow circle; `.btn--light` is the white variant.
- Home components: `.ab` (About, with a floating 25+ badge; v2 drops its Roberto/Paula cards), `.vcards` (four staggered value cards), `.sx` (service explorer: hovering a tile swaps the large photo), `.scards` (six step cards with red number badges), `.mappanel` (dark map with a city list), `.inset` (featured-projects drone panel with glass cards).
- Motion: word-by-word heading reveals (`data-split`), rounded image reveals (`.wipe`), fade-ups (`.rv`) and light parallax (`data-para`). All of it respects reduced motion.
- Fonts: Outfit for headings and Inter for body, both from Google Fonts. There's no brand font guide, so the headings use a sans serif as the rules require.

**Dec 2 huddle revisions (Anthony, Podio task https://podio.com/tasks/320675690), applied Dec 3:**
- Compact v2 menu (no uppercase tracking). Services opens a mega menu (`mega_services()` in `build.py`, `.dd--mega` in `mixed.css`): a kitchen feature card, three columns (Remodeling, New construction, Commercial & restoration) and View All Services. The mobile menu is unchanged.
- Hero: second button "View Portfolio" (`.btn--glass`, to `projects.html`); the "General Contractor in Campbell, CA" label stays, its house icon is now a small red dot.
- Light sections are pure white (`--paper:#fff`, `--stone:#f4f5f4`); the soft black panels stay.
- The scrolling services strip (`marquee()`) is no longer rendered on the homepage.
- Why choose us cards and How we work cards sit in straight rows (no stagger).
- Homepage services: no counts or "8 services" badge, the two Commercial & Restoration tiles span the row (`.sx__grid--wide`), View All Services sits under the tiles (`.sx__more`).
- How we work step "Meet at the office" is now "Consultation" (`content.py`).
- Featured projects panel uses the kitchen photo (`int-kitchen-island`) instead of the rear drone shot.
- Footer: a top row with a short lead and Start Your Project / Call buttons, plus a Service Areas column (5 columns on desktop). Credit bar unchanged.
- Homepage Services heading is centred (`.head-row--c`: eyebrow, H2 and a centred red rule).
- One button size everywhere (Dec 3): 256x56, 12.5px type, 42px arrow, header, mega menu and form submits included (end of `mixed.css`).
- Tablet and mobile polish (Dec 3): footer link columns sit 4 across on tablet and 2 across on phones (larger tap targets), the Commercial & Restoration tiles go full width on phones, and the inner-page CTA strip button keeps the shared size.
- Footer column headings (Dec 3): Anton caps, 20-24px, on a hairline with a short red segment.
- Homepage map card photo (Dec 3): `office-stock.webp` is a free Unsplash photo (photo-1706689656095-168768dc20a5, Unsplash License) used as a PLACEHOLDER office image, alt="" so it is not presented as REF's office. Replace with a real photo of the Campbell office from Mary.
- Section B standards fixes (Dec 4): text and ARIA form errors (`site.js`), `--muted` #5c635d, hero video pause button (`.hero__pause`), plain disclosure dropdowns with `aria-controls` (no `role="menu"`), inner-hero H1 moved inside `<main>` by `write()`, contact-card headings in a `<div>`, one CTA wording per action (Start Your Project, View All Services / Projects / Service Areas, View Project), 15 meta descriptions rewritten to 129 characters with "REF Builders", `robots.txt` + `sitemap.xml` generated by `write_seo_files()` (base `SITE_URL`, confirm the launch domain), underlined credit-bar links. Results and the VoiceOver script are in `ACCESSIBILITY.md`; `build/a11y-check.js` reruns axe-core.
- Eyebrows (Dec 3, Anthony): back to the v2 pill on every eyebrow (red dot, running red border, 5px corners) and the v2 dot on inner-page kickers; the v3 hairline small-caps style was removed from `mixed.css`.
- Open for Aryan: the second hero button and the hero label go beyond "H1, subtitle and one button".

- **Mobile and tablet menu (Dec 4):** the hamburger menu rows are Anton caps (20px phone, 24px from 600px), 56 to 62px tall, in a centred 640px column on tablets. The chevron toggles are visible (they were black on black) and turn red when open. Sub-links sit behind a red left rule, are at least 44px tall and are hidden from Tab while closed. The phone number and the standard 256x56 button stay in view at 375x812.

- **Desktop dropdowns all use the mega design (Dec 4):** About, Services, Projects and Service Areas share one builder, `mega()` / `mega_for()` in `build.py`: a photo card with a short caption, labelled columns of the exact page names, and a 256x56 "View All" button. About has Company and Resources columns; Projects are grouped by project type; Service Areas by county (from `content.py`). The panel width follows the column count (`--mcols`). Home and Contact have no sub-pages, so they have no dropdown.

- **Homepage without names (Dec 5):** on John's request the homepage no longer mentions Roberto or Paula (hero subtitle, About text, the third Why choose us card, the last process step and two FAQs). The About mega menu caption in the header also dropped the names. The About page and other pages still name them. Homepage copy stays within the SOP v3 limits (10 FAQs, about 900 words in main).

- **Project pages (Dec 5):** every gallery photo is a link that opens a photo viewer (native `<dialog>` in `site.js`: previous/next buttons, arrow keys, swipe, Escape, "Photo n of N", focus returns to the photo; Lenis pauses while it is open). A new dark "The Finished Project" showcase (one large and two smaller photos, also clickable) sits after Project Overview. "More Projects" became "Other Projects": a wide card per other project with View Project, then Related services as pill links. No FAQs on project pages, as before. The numbered Scope of Work section was removed from both project pages on John's request (the `scope` data stays in `content.py`).

## Open items before handoff or launch
1. **Hero video.** Replaced Dec 1 with the client's final header video ("REF BUILDERS WEBSITE HEADER FINAL VER.m4v": 37.8 s, 1280x720, H.264). At the client's request it was used as-is, uncompressed, at **33.4 MB**; the old hero was 1.4 MB. It still has an audio track, which never plays because the hero is muted. To speed up the page, compress it later with ffmpeg (not installed on this machine), e.g. `ffmpeg -i ref-hero.mp4 -an -c:v libx264 -crf 28 -preset slow -movflags +faststart out.mp4`. The poster `hero-poster.jpg` is the video's first frame. Video and poster links carry content-hash `?v=` tags, so browsers fetch new versions.
2. **Logo.** There's no official file in Podio or Drive; the current one was captured from refbuilders.com. Ask Mary to get the vector file.
3. **Privacy and Terms.** REF has no entry in the paid ads master, so these adapt the standard contractor format. The paid ads team needs to review them, and the effective date is a placeholder.
4. **Project photos.** Both project placeholders use the Nov 17 shoot (one house), with the house number blurred. Replace them with Paula's organized Dropbox photos once they arrive, and confirm the project names with Gelmarc.
5. **Commercial and fire pages** use residential photos for now.
6. **License.** The logo shows LIC #977818, but Podio has no license field, so the license isn't shown anywhere else until Mary confirms it.
7. **Google Business Profile.** Supplied by the client on Dec 1 (cid 8041913552765024381) and used in v2's footer map and "Visit the office" link.
8. **Content route.** Gelmarc audits all copy; this is the developer draft. Per John (Dec 4), developer content/SEO work stays minimal: only mechanical checks were done (meta titles max 54, meta descriptions max 129 with "REF Builders", H1 max 54, H2/H3 max 69, unified CTA labels, sitemap.xml and robots.txt). Left for Gelmarc: SOP v3 word counts, the 15 related keywords per page, final copy and voice, and "View Portfolio" vs "View All Projects" in the hero.
9. **Branding check.** REF is pre-branded per Mary (Nov 9), so the build goes straight to the developer.

## Next steps (Aryan's workflow)
1. Present Version 1 (light) and Version 2 (dark) to Anthony as the two homepage directions, and get his pick.
2. Push the chosen version to an Apex GitHub org repo and deploy a staging preview on Vercel, Cloudflare Pages, Hostinger or GitHub Pages. Put both links in the Podio project fields and leave a Podio note each night.
3. Run QC (section 12 of Aryan's workflow) at 1440px, 768px and 390px: no console errors and no sideways scroll. Check that the menus and forms work, and aim for 90+ on accessibilitychecker.org.
4. Port to Duda: save a native Site Backup first. Use one HTML element per section, put the header and footer in Duda's global header and footer, CSS in site.css under Developer Mode, and media in the File Library. Wire the forms to a hidden Duda form with default notifications. **Never publish** until Aryan types "publish REF Builders".
5. Once it's on Duda, assign Gelmarc the content and SEO audit task.

## QC script idea
Playwright and Chromium work in Claude Code. Screenshot each page at 1440px and 390px and check:
- `document.documentElement.scrollWidth - innerWidth === 0`
- exactly one `<h1>` per page
- the FAQ count (`.acc__i`)
- that every internal `href` resolves to an existing file
