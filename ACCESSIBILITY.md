# REF Builders v3: accessibility release check

Standard: Anthony's Agency Accessibility Standard (WCAG 2.2 AA, every audited page 90+ on AccessibilityChecker.org, no unresolved confirmed A/AA failures).
Checked Dec 4 2026 on the local build (http://localhost:5521), 27 pages.

## Result: PRE-RELEASE NOT READY

The local build passes every automated and keyboard check we can run here. It is not release-ready until the open items below are done.

## Done and verified (Dec 4)

| Check | Result |
| --- | --- |
| axe-core 4.10.2, WCAG 2.0/2.1/2.2 A + AA, all 27 pages at 1440, 768 and 390px | 0 violations. "Needs review" items were checked by hand: they are white text on the red gradient buttons and credit bar (about 5:1) and text on pseudo-element panels, all above 4.5:1. |
| Link not shown by colour alone (credit bar "Apex Operations", legal links) | Fixed: underlined. |
| Muted text contrast | `--muted` darkened to #5c635d (about 6.2:1 on white, 5.6:1 on stone, 5:1 on sand). |
| Form errors (3.3.1, 3.3.3, 4.1.3) | Each error is text under the field, linked with `aria-describedby` and `aria-invalid`, plus a summary in `role="alert"`. Focus moves to the first invalid field. Checked in the browser on the footer form. |
| Hero video (2.2.2) | 44px pause/play button, bottom right, with `aria-pressed` and a changing label. Starts paused with reduced motion. Checked in the browser. |
| Desktop dropdowns and mega menu | No `role="menu"` or `aria-haspopup`; links carry `aria-expanded` and `aria-controls`. Arrow Down opens and moves into the panel, Arrow Up/Down move, Escape closes and returns focus. Checked with keyboard events. |
| One H1 per page, inside `<main>` | Yes on all 27 pages (the inner hero now sits inside `<main>`). |
| Contact cards | `<h3>` no longer inside an inline `<span>`. |
| 400% zoom (320px wide) and WCAG text spacing | No sideways scroll and no clipped headings, buttons or footer links on any page. |
| Touch targets | Buttons 256x56, footer links about 32px tall, pause button 44px. |
| Repeatable check | `build/a11y-check.js` (paste into the console on the local server). |

## NOT TESTED (needs a person or a deployed URL)

- **AccessibilityChecker.org score (every audited page 90+).** Needs the staging URL. Not run, no score claimed.
- **VoiceOver (macOS Safari and iOS Safari).** Cannot run on Windows. Script below.
- 200% browser zoom with real Ctrl/Cmd + on a desktop browser (the 320px check covers 400% reflow).
- Cookie preferences link (Termly) behaviour on the live site.

## VoiceOver test script (macOS Safari, then iPhone Safari) - NOT TESTED

1. Open the homepage. Turn on VoiceOver (Cmd+F5). Press VO+U and check the Landmarks list has banner, Main navigation, main and contentinfo.
2. Press Tab once: "Skip to content" is announced. Activate it: focus lands in main at the hero.
3. Tab to "Pause background video". Activate it: it is announced as "Play background video, toggle button, selected" (or similar) and the video stops.
4. In the header, move to "Services". Press Down Arrow: the mega menu opens and the first link is read. Press Escape: the menu closes and focus returns to "Services", announced as collapsed.
5. Repeat step 4 on "About" (FAQs and Blogs are inside).
6. Use VO+Cmd+H to move through headings on the homepage: one heading level 1, then level 2 per section, level 3 for cards, no jumps.
7. In the footer form, press Submit with every field empty. The summary "8 fields need your attention" is announced; focus goes to First name and its error "Please enter your first name" is read.
8. Type a bad email (abc) and Tab away: "Please enter a valid email address" is read for the email field.
9. Check both SMS boxes, fill every field and submit: the thank-you message is announced.
10. On a phone (iOS VoiceOver), open the menu button, swipe through the menu, open a sub-menu toggle, and close the menu.
11. Open the Contact page and one service page and repeat steps 1, 6 and 7.

Record pass or fail for each step with the device and OS version.

## Blockers by owner

- **John (developer):** deploy staging, run AccessibilityChecker.org on every page and record scores.
- **Anthony (accessibility):** run the VoiceOver script above and sign off.
- **Chris:** hero video is 33 MB; compress it (it also still has an audio track).
- **Paid ads team:** review Privacy and Terms (effective date is a placeholder).
- **Mary:** real office photo (the homepage map card uses a stock placeholder), logo vector file.
