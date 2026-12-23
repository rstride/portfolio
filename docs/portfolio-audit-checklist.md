# Portfolio improvement checklist

11 December 2026 · [Illustrated audit and mobile proposals](../output/pdf/portfolio-audit.pdf)

The [project brief](../README.md) puts recruiters first on the homepage and gives audits and training equal space on Services. Keep those goals, the portrait, the high-contrast primary actions and the links from skills to specific examples. The implementation is complete locally. The checklist below records the original findings and acceptance criteria. A first-time visitor study remains open.

## Verification results

| Check | Local production result |
| --- | --- |
| First contact field at 390 × 844 | 353 px in both languages |
| First article at 390 × 844 | Card starts at 446 px, with article content at 465 px |
| Horizontal overflow | None across 50 pages at 320, 390, 768, 1024 and 1440 px |
| Links and metadata | Internal links and anchors resolved, one H1, correct canonical paths and three language alternates per page |
| Forms | Seven distinct service choices in both languages, matching formatted email previews, empty submission validation and language change confirmation |
| Browser checks | Keyboard table scrolling, filter reset, Back navigation, manual service changes, language switching and menu focus passed |
| Accessibility | No axe violations reported across 14 sampled mobile views. Main content remained visible without scripts and the contact email remained available. |
| Build | Production build, type checking, lint and 49 unit tests passed |

The [interactive comparison](../output/portfolio-comparison.html) contains 60 pairs of viewport screenshots. Open it locally. Services changes below the first screen are covered by the browser checks. Local browser emulation does not establish real-device behavior, email delivery, accessibility conformance or changes in conversion rates.

## 1. Make inquiries easier to start and finish

**Medium effort · Report page 5**
[French page](../app/(fr)/contact/page.tsx) · [English page](../app/(en)/en/contact/page.tsx) · [Form](../features/contact/contact-form.tsx) · [Language switch](../components/navigation.tsx)

- [x] On stacked layouts, put the form immediately after a short introduction. Collapse the three panels into a single optional prompt. Keep name, email, request and message together. Move optional fields below them.
- [x] Remove duplicate labels, add a visible dropdown arrow and underline the privacy link. Keep first-error focus and the warning about sensitive information. Add a visible email alternative.
- [x] Select an API audit in French, enter a name and switch to English. Today both values and the referral source disappear. Preserve valid service and source codes on the destination. Keep the draft in memory where feasible, or offer a way to cancel the change. Never put form text in the URL.
- [x] Verify both directions at 390 × 844. The first field should be visible immediately. It began at 1,531 px in French and 1,491 px in English. The French layout concept reached 357 px.

## 2. Remove horizontal page scrolling

**Small effort · Report page 7**
[Article styles](../app/globals.css) · [Markdown rendering](../lib/markdown.ts) · [French archive](../app/(fr)/blog/page.tsx) · [English archive](../app/(en)/en/blog/page.tsx)

- [x] Wrap each wide table in a labelled, keyboard-scrollable region. Keep column headers, add a visual scrolling cue when needed and allow long inline text to wrap. Keep code blocks independently scrollable.
- [x] Replace the unbreakable archive heading and its detached period with a localised title. Check that the French and English versions wrap at 320 px.
- [x] After fonts load, verify that document scroll width stays within viewport width. Check keyboard access and zoom separately. A temporary browser test with wrappers and line breaking cleared all 44 width checks on the 22 affected routes at 320 and 390 px.

| Screen width | Routes with overflow in both languages |
| --- | --- |
| 390 px | Under `/blog/` and `/en/blog/` check `preparer-saas-pentest`, `autorisation-api-multitenant`, `interpreter`, `monitorsfour`, `overwatch`, `signed`, `darkzero` and `soulmate`. |
| 320 px | All of the above plus `browsed`, `conversor` and the archive index in each language. |
| 768 and 1440 px | No document overflow detected across the 50 reviewed routes. |

## 3. Give recruiters a faster way to assess the work

**Small effort · Report pages 2 and 3**
[Homepage copy](../features/home/home-content.ts) · [Homepage layout](../features/home/home-page.tsx) · [Project cards](../features/projects/project-card.tsx) · [Case studies](../content/projects)

- [x] Put the role next to the name. Replace repeated discipline labels with direct links to PrismaSec and KFS. Keep the full project index and a clear route to Services.
- [x] Use “Proposer un poste” and “Discuss a role” for a dedicated recruitment link with `service=recruitment&source=home_hero`. Keep generic contact unselected. The README describes preselection, but the current hero only links to projects and the closing link sets only the source.
- [x] Explain PrismaSec through a task someone can complete. Expand CTEM in the article. Prefer a public diagram or a sanitized product view to the abstract cover.
- [x] Surface KFS persistence checks in the summary. Move the campus-attributed participation figure into the event summary and identify the pictured guest speaker. Date any update about the next edition.
- [ ] Ask a first-time visitor which roles fit, what Romain built and where to see the Rust work. Check whether each project opens directly from the first mobile screen.

## 4. Help readers find and return to an article

**Medium effort · Report page 6**
[Archive controls and cards](../components/blog-list.tsx) · [French article](../app/(fr)/blog/[slug]/page.tsx) · [English article](../app/(en)/en/blog/[slug]/page.tsx) · [Metadata](../lib/seo.ts)

- [x] Put search and three content types above the list. Collapse the 57 topic buttons. At 390 px the first French card began at 1,638 px. The draft reached 365 px.
- [x] Persist category selection across Back. Filtering to guides, opening the first and returning should show two guides again. Keep the empty-state reset that restored all 16 posts in testing.
- [x] Use “Retour aux articles” and “Back to articles”. Localise “AUTHOR” and “RESEARCH” in French. Replace “QUERY” and “Search logs...” in English. Align archive metadata with the guides, research and write-ups it contains.
- [x] Replace empty difficulty badges with content type. Raise tag contrast from the measured 3.57 to 1 to at least 4.5 to 1. Increase the smallest metadata from 10 px and remove redundant tags. Show the revision date for updated guides.

## 5. Show buyers what they will receive

**Medium effort · Report page 4**
[Services](../features/services/services-page.tsx) · [Service names](../features/services/services-content.ts) · [Contact options](../features/contact/schema.ts) · [Email formatting](../features/contact/server/send-contact-email.ts)

- [x] Link web and API offers to `/blog/preparer-saas-pentest` and the clearly labelled fictional example at `/blog/rapport-remediation-retest`. Link the simulation offer to `/projects/journees-cybersecurite-42-perpignan`. Use the corresponding English routes.
- [x] Keep the specific training program visible and editable through inquiry and email formatting. All three currently map to one label. Remove or refresh the preselection message after a manual change.
- [x] Test all seven offers per language with an email preview. Confirm the program, source and current choice. No outgoing email is needed.
- [x] Update both privacy pages to explain the source label included in the email and the temporary use of an IP address for rate limiting. The current text describes only visitor-entered information. Treat this as a copy accuracy check.

## 6. Make shared components more resilient

**Medium effort · Report page 8**
[Layouts and pages](../app) · [Navigation](../components/navigation.tsx) · [Shared styles](../app/globals.css)

- [x] Keep page content visible if the entrance animation never runs. With JavaScript disabled, French Services, Contact, Privacy, the archive and the sampled SaaS guide remained at zero opacity. Check that the main text and a contact alternative are available before scripts run.
- [x] Show the destination language consistently in the header and menu. Match the visible language code to the accessible name. Retain the tested Escape behavior that returned focus to the menu button.
- [x] Use one prominent Contact link per navigation view. Repair heading skips on archive search, form and author sections. Add a visible-on-focus skip link.
- [x] Recheck localised routes, headings, metadata, anchors and keyboard navigation. The current 50-page baseline had matching canonical paths, three language alternates and one H1 per page.

## How to evaluate the changes

Use the same tasks before and after the edits. Record first click, completion without help, time to completion and where readers hesitate. Compare each language separately. The audit measured layout and interaction behavior in a local Chrome build. It did not estimate conversion gains.

| Visitor | Task | Successful outcome |
| --- | --- | --- |
| Recruiter | Find evidence of Rust work and start a hiring inquiry. | Opens KFS and reaches contact with the career option selected. |
| Client | Find a sample report and request an API audit in the other language. | Identifies the example as fictional and keeps the selected offer. |
| Reader | Find a guide, read its table and return to the filtered list. | Reaches every column and returns to the same two results. |
