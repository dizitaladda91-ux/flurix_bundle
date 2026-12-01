# DEVELOPER HANDOFF — Flash Luxe Starter (₹999)

Audit date: 17 Nov 2026. Read `README.md` first, then `AUDIT.md` for evidence. No estimates are given because none are supportable from the files.

**Priority labels**
- **P0** — blocks a safe, usable publication
- **P1** — important soon, may not block initial publication
- **P2** — polish or later enhancement

Functional defects and visual preferences are kept separate. Animation is **not** a launch blocker: no requirement or evidence makes it necessary.

---

## A. What the owner can decide or finish tonight

These need a person with authority or account access, not code.

| # | Decision / action | Why it matters | Feeds |
|---|---|---|---|
| D1 | **Name:** confirm "Flash Luxe" (two words) as the only spelling, and the wordmark style (spaced vs one word) | Removes the root cause of the hub bug, URL/canonical/schema inconsistency | P0-8, P1-4 |
| D2 | **Payment gateway** (Razorpay vs Instamojo vs Payhip, all named in earlier notes) and create the **payment link** for ₹999 in that dashboard; confirm the account is approved to take payments | Page cannot sell until `CONFIG.paymentUrl` has a URL | P0-1 |
| D3 | **Delivery method and promise.** Smallest thing that works tonight: payment → you send the Drive link by WhatsApp/email → page says "within X hours" (you choose X, and who is responsible). Alternative: a platform that delivers files automatically | Page currently says "instant access" with no mechanism | P0-3 |
| D4 | **Support WhatsApp number** (digits, country code) | Support link is dead without it | P0-2 |
| D5 | **Refund policy** — keep the original "48 hours, no questions" promise or change it; also privacy and terms wording (draft text, or approve a developer/lawyer draft) | Policy pages must exist and match the page | P0-4 |
| D6 | **Fix the counts: change the copy or add the content?** Fastest: change copy to 7 scripts + checklist / 6 invitation templates + RSVP messages / 29 prompts. Slower: write the missing content | Landing page and PDF covers overstate the product | P0-6 |
| D7 | **Domain/URL** for the page (`pankhurysharma.com/flash-luxe` is assumed; the hub footer uses `psplweddings.com`; PDFs print `pankhurysharma.com`) | Canonical, OG URL, PDF footers | P0-7 |
| D8 | **Is the interactive hub part of the ₹999 Starter?** The landing page sells 6 PDFs + 2 workbooks only; it never mentions a web hub. If the hub is future/Full-OS, it is out of the launch path | Decides whether P1-5 is needed now | P1-5 |
| D9 | "Limited launch price" — is it genuinely limited (date or quantity)? Otherwise remove the wording | Misleading-urgency risk | P1-2 |
| D10 | Full OS waitlist at launch: yes/no, and which tool collects emails | Newest page has no capture | P1-3 |
| D11 | Confirm the original page's testimonial is real, or confirm it will not be reused | Unverifiable endorsement | P1-7 |
| D12 | GST/invoice treatment for ₹999 and trademark check for the name — ask your accountant / IP counsel | Not answerable from files | Open Q |

You can also approve the colour/type direction in `AUDIT.md` §5 and supply real photos/previews if you want them (optional).

## B. What requires the developer

P0-1, P0-2, P0-4 (hosting), P0-5, P0-6 (edits), P0-7, P0-9; all P1 and P2 items below.

## C. Tonight's minimum publication path (real blockers only)

Order matters; each step needs the one before it.

1. **D1, D2, D3, D4, D5, D6, D7** decided (owner).
2. **P0-6** correct the counts in the landing page copy (3 strings) and in the PDF covers.
3. **P0-5** re-issue PDFs 04 and 05 (and 02 if the bullets were meant to be checkboxes) with embedded fonts, so the ₹ sign and Hindi show properly.
4. **P0-1 + P0-2** set `CONFIG.paymentUrl` and `CONFIG.whatsappNumber`.
5. **P0-4** publish `/privacy`, `/refund`, `/terms`.
6. **P0-3** align the page's delivery wording with what will really happen.
7. **P0-7** host the single HTML file at the chosen URL; update canonical/OG if different.
8. **P0-9** run one end-to-end test purchase and confirm the files arrive as promised.

Not on the path: the design-export hub, hero/checklist imagery, animation, Full OS, new mockups, restyling the PDFs/XLSX.

---

## D. Task list

### P0 — blocks a safe, usable publication

**P0-1 · Set the payment URL** *(functional)*
- Smallest change: put the gateway link in `CONFIG.paymentUrl` (inline `<script>`, newest landing page). The script then points every `.buy-link` at it. Today they point to `#configure-payment`, which does not exist.
- Where: `landing-page/A_flash-luxe_landing_page_2026-09-15_NEWEST.html`, `const CONFIG`.
- Verify: click nav CTA, hero CTA, buy-card button and sticky bar on desktop and a phone → each reaches the gateway page showing ₹999 and the right product name. Check the gateway is in test mode first.
- Depends on: D2.

**P0-2 · Set the support number** *(functional)*
- Smallest change: `CONFIG.whatsappNumber = '91XXXXXXXXXX'` (digits only). The footer link `#support-link` is otherwise a dead `#support`.
- Verify: footer "WhatsApp Support" opens `https://wa.me/<number>`.
- Depends on: D4.

**P0-3 · Make delivery real and the copy honest** *(functional/content)*
- Smallest change: replace "Get instant access — ₹999" and the sticky "Get access" wording with wording that matches D3; add one FAQ entry "How do I receive the files?" stating the real mechanism and time. Set up whatever the mechanism needs (e.g., a Drive folder with view-only link, or the platform's auto-delivery).
- Where: buy card, sticky bar, FAQ in landing A.
- Verify: a test purchase ends with the customer holding all 8 files within the stated time.
- Depends on: D2, D3.

**P0-4 · Publish the legal pages** *(functional/legal)*
- Footer links `/privacy`, `/refund`, `/terms` point to pages that are not in the package; the buy card says "Please review the refund and terms pages before purchase." Create the three pages on the same host. (Payment gateways commonly require these to approve a merchant account — confirm the specific gateway's requirements.)
- Verify: each returns HTTP 200, is linked from the footer, and the refund text equals the promise on the page.
- Depends on: D5.

**P0-5 · Fix unreadable ₹ and Hindi in the paid PDFs** *(functional)*
- Cause: PDFs are made with ReportLab using non-embedded Helvetica (WinAnsi), which has neither the rupee sign (U+20B9) nor Devanagari. Affected: **04 Invitation Wording Kit** (all Hindi, 110 black-box glyphs), **05 AI Prompt Pack** (7 ₹ signs, incl. the budget and per-head tiers). **02 Quickstart:** 24 checklist bullets show as solid bars — decide whether they were meant to be empty checkboxes.
- Smallest change: regenerate those PDFs with embedded Unicode fonts (e.g., Noto Sans + Noto Sans Devanagari — confirm the font licence), or print the corresponding design-export module pages to PDF from Chromium (untested here, but the web modules render ₹ correctly because they use web fonts).
- Where: generator script **not found** — ask who produced the PDFs (ReportLab). Otherwise rebuild from `design-export/FlashLuxe-0{2,4,5}-*.dc.html`.
- Verify: `pdffonts <file>` lists embedded fonts (`emb = yes`); `pdftotext <file> | grep -c "■"` → 0 (or the intended bullet glyph); open the pages containing Hindi/₹ and look.
- Depends on: generator source or the hub export route.

**P0-6 · Correct counts that overstate the product** *(content accuracy)*
- Actual counts: **7 scripts + 1 red-flag checklist; 6 invitation templates + 3 RSVP message templates; 29 prompts.**
- Smallest change (copy route): landing A "Eight vendor-conversation scripts…" → "Seven…"; "12 invitation templates plus RSVP scripts" → "6 invitation templates plus RSVP message templates"; "50 tested prompts" / "50 AI Wedding Prompts" → "29 tested prompts". Same on the covers of PDFs 01 ("8 scripts"), 04 ("12 complete…"), 05 ("50 tested prompts") and in design-export hub/print/modules 01, 04, 05. Reconcile PDF 05's cover list (it lists "Décor & design prompts"; no such heading in the body) and PDF 02's "90-day countdown checklist" (not found in the body).
- Verify: re-run the count commands in `README.md`; grep every file for "50 ", "12 ", "8 scripts".
- Depends on: D6.

**P0-7 · Host the page and align URLs** *(functional)*
- Single static file. Ensure `<link rel="canonical">`, `og:url` and the JSON-LD `url` match the real address (currently `https://pankhurysharma.com/flash-luxe`).
- Verify: page loads over HTTPS at the final URL; view-source shows matching canonical.
- Depends on: D7.

**P0-8 · One name everywhere on the buyer path** *(consistency)*
- Landing A and the six PDFs already say "Flash Luxe". Confirm nothing the buyer sees says "FlashLux" (check the XLSX tabs/headers, gateway product title, delivery message, support replies).
- Verify: search every deliverable and the gateway listing for "FlashLux" and "FLASHLUX".
- Depends on: D1.

**P0-9 · End-to-end test purchase** *(verification)*
- Pay (test mode, then one real low-risk purchase if the gateway allows), receive the files, open all 8 on a phone and a laptop, open both XLSX in Excel **and** Google Sheets, check the refund route works.
- Depends on: P0-1…P0-5.

### P1 — important soon

**P1-1 · Remove internal-strategy copy from the newest page.** The "AI layer" section ("Ship first / Ship next / Full OS", "The product roadmap should add guided intelligence…") and the line "This distinction protects the product and the PSPL premium service at the same time" read as internal notes and imply features that do not exist (Wedding Brief Builder, Vendor Question Generator, Copilot). Remove, or relabel clearly as "Coming later" without roadmap wording.

**P1-2 · "Limited launch price".** Define the limit or remove (D9).

**P1-3 · Waitlist/email capture** if wanted (D10): connect a real tool; no capture exists on the newest page, and the original's handler discarded emails.

**P1-4 · Standardise naming in the design export and metadata.** Hub footer "PSPL FLASHLUX BUNDLE · MODULE nn", wordmark "FLASHLUXE", file names, schema `name`, canonical. (Spelling in the hub hrefs is also what breaks the links — P1-5.)

**P1-5 · If the hub is in scope (D8):**
- Fix the 8 hrefs `FlashLux-0N-…` → `FlashLuxe-0N-…` in `FlashLuxe Bundle.dc.html` (or rename the files). One-letter change ×8.
- Make Moodboards / Invitations / Checklists / Budget real links, or remove them. They do not match the 8 modules.
- Fill or remove the 4 empty `<image-slot>`s and the fake "Rachel & Ethan"/"Wedding Checklist" cards.
- Add a way back from each module to the hub.
- Fix mobile overflow (all 10 pages overflow at 390 px).
- Stop depending on `unpkg.com`/Google Fonts at runtime (vendor React 18.3.1 and the fonts), or document the internet requirement; handle `/.image-slots.state.json` 404.
- Verify: re-run the link loop and browser checks in `AUDIT.md`; open each module from the hub on desktop and a phone.

**P1-6 · Replace the garbled AI mockups** in `design-references/` before any public use (text such as "Motol Boards", "Wedding Budger"; shows modules that are not in the product). Use real thumbnails of the actual PDFs/XLSX instead.

**P1-7 · Original-page copy** must not be reused unverified: testimonial, "Value: ₹4,999+", planner-bashing lines.

**P1-8 · Contrast.** Gold text on ivory is 4.1:1 (landing A) / 2.9:1 (landing C) / 2.6:1 (hub). Use `#85591F` for small gold text (5.4:1) — see `AUDIT.md` §5.

**P1-9 · Make the PDFs match the sales page visually** (ivory/ink/antique-gold, Cormorant + Inter) — design decision, not a defect in function.

### P2 — polish or later

- Hero photography / full-background image; checklist imagery (no checklist product exists today).
- Animation of any kind.
- `og:image`/`twitter:image` (card is declared `summary_large_image` with no image), favicon.
- Analytics tags (hooks exist; none installed).
- Budget calculator: "Accommodation (hosted nights)" is allocated 0% — confirm intentional for a destination-wedding product; consider protecting formula cells.
- Full OS items (60+ tools, guest management, Canva/GoodNotes versions, knowledge vault) — nothing exists yet.
- Light-background print-friendly PDF variants.

---

## E. Open questions (cannot be answered from the files)

1. Where is the developer's own project/preview folder or repository, and what is the hosting target? Nothing like it was on the Mac in the folders searched.
2. Is the interactive hub part of the Starter or the future Full OS?
3. Who generated the six PDFs and two workbooks, and where is the generator source?
4. Final payment gateway; is the merchant account approved?
5. Who delivers the files, how fast, and through what?
6. Final domain/URL, and does `pankhurysharma.com/flash-luxe` already exist?
7. Refund, privacy and terms wording; GST/invoice treatment.
8. Is the "Limited launch price" real; is the testimonial real?
9. Trademark clearance for "Flash Luxe".
10. Are the Aug-2025 scope items (Guestlist & RSVP tracker, mood boards, function checklists) still intended? The hub's four nav labels echo that older scope, not the current 8 files.
11. Do the XLSX files open correctly in Excel, Numbers and Google Sheets? (Only LibreOffice was tested.)
12. Does PDF 05 contain décor prompts under another heading, and does PDF 02 contain the "90-day countdown checklist" its cover promises?
13. Is a Claude Code or other tool session history for this project available anywhere (none was reachable from the folders searched)?
