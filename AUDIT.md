# AUDIT — Flash Luxe / FlashLux Bundle

Audit date: 17 Nov 2026. Read-only: no application code, Git state, accounts or production systems were changed; nothing was deployed or sent. Originals were left untouched; all checks ran on copies.

## 1. Project identification

| Item | Result |
|---|---|
| Project path | **No single project folder exists.** Related files: `~/Desktop/flashlux bundle files/`, `~/Desktop/flashlux_landing_page_*.html`, `~/Downloads/Flash Lux Bundle Design/`, `~/Downloads/flashluxe_landing_page.html`, `~/Downloads/flashlux bundle files.zip`, `~/Documents/FlashLux_*`, `~/Downloads/AI_Tech_Projects/Flash_Luxe_Wedding_Bundle/` |
| Git repository | **None found** (no `.git` in any FlashLux-related folder) → branch, commit, working-tree status, remotes: *not applicable* |
| Searched | Desktop, Documents, Downloads, PSPL HQ, PSPL_AI_SYSTEM (to depth 5–6) |
| Not searched | Other home folders (Library, Pictures, Movies, `nuptial-ai-orchestrator`, `ps obsidian folder`, `OpenHuman`, `Claude`, hidden folders) — access not granted. No Claude Code session history for this project was reachable |
| Developer's local preview | Not on this Mac in the searched folders → *unknown* |

## 2. Check log

Environment note: the audit sandbox blocks `unpkg.com` and Google Fonts. For the browser tests the same pinned React 18.3.1 and the same font families were served locally so the pages rendered as they would for a user with internet. Without that, the design-export pages are blank — that blank result is **environmental, not a product defect**.

| # | Check (command / action) | Result | Classification |
|---|---|---|---|
| 1 | Search granted folders for FlashLux files, `.git`, `package.json`, lockfiles, bundler configs | Files found; no repo/manifest/lockfile | Confirmed finding |
| 2 | Unit/integration tests, lint, type-check, production build | **Not applicable** — no `package.json`, scripts or lockfile exist. Not run, not "passed" | Confirmed: none exist |
| 3 | Static server + headless Chromium: load design hub and all 10 `.dc.html` pages at 1440 px and 390 px | Hub + 9 pages render (text 1.2k–8k chars each) once React/fonts are available. **Mobile: all 10 pages overflow horizontally** (864 px, 560 px or 1104 px wide at a 390 px viewport) | Confirmed defect (mobile) |
| 4 | Click-through of the hub's 8 module links | **8/8 return HTTP 404** (`FlashLux-0N-…` vs files `FlashLuxe-0N-…`) | Confirmed defect |
| 5 | Inspect hub nav items (Moodboards / Invitations / Checklists / Budget) | 4/4 are `<span>`, `cursor:auto`, no anchor, no handler | Confirmed defect |
| 6 | Hub image slots | 4 empty placeholders; `/.image-slots.state.json` → 404 | Confirmed (incomplete) |
| 7 | Budget module in browser: change total to ₹1,00,00,000 | Allocations and per-head cost update correctly (₹25,000 → ₹50,000/head) | **Pass** |
| 8 | Landing pages A/B/C at 1440 px and 390 px | No horizontal overflow, no broken `<img>` (none used), no JS errors | **Pass** |
| 9 | Landing A/B link check | `#configure-payment` and `#support` have no target; `/privacy`, `/refund`, `/terms` point to pages not in the package | Confirmed defect |
| 10 | Landing C: buy click, FAQ toggle, waitlist | Buy → `RAZORPAY_LINK_HERE` (relative, goes nowhere); FAQ toggles work; waitlist shows success text but stores nothing | Confirmed defects (buy, waitlist) |
| 11 | Budget XLSX: formulas + LibreOffice headless recalc | 43 formulas, allocation % sum = 100%, no `#REF!/#NAME?/#VALUE!/#DIV/0!` in recalculated export | **Pass** (LibreOffice only) |
| 12 | Timeline XLSX structure | 5 sheets (READ FIRST, Customise Here, Day 1, Day 2, Vendor Run Sheet), 0 formulas — static schedule | Observed |
| 13 | PDF content vs landing/cover claims (`pdftotext`) | Several counts overstated (see §4) | Confirmed defect |
| 14 | PDF font/glyph check (`pdffonts` + page render) | Non-embedded Helvetica; ₹ and Devanagari render as black boxes in 04 and 05; 02 checklist bullets render as solid bars | Confirmed defect |
| 15 | Secret scan of every file selected for the ZIP (keys, tokens, passwords, private keys, emails, phone numbers, `.env`) | Nothing found; only placeholder `your@email.com` | **Pass** |
| 16 | Byte-comparison of received copies vs files on the Mac (md5) | Identical for the 8 product files, 13 design-export files, landing original/Downloads copy | Pass |

**Not tested (blocked or out of reach):** a real/test purchase; live domain/hosting/canonical URL; Excel, Numbers and Google Sheets opening the XLSX (LibreOffice only); Safari/Firefox/real phones; accessibility tooling beyond colour-contrast arithmetic; PDF viewers other than poppler; email/WhatsApp delivery.

## 3. Verification of the points raised with the developer

| Point | Verdict | Evidence |
|---|---|---|
| The bundle contains multiple modules/pages | **Confirmed** | 8 products; design export has hub + print hub + 8 module pages |
| Budget and other navigation items weren't clickable in the local preview | **Confirmed, with two distinct causes** | (a) hub nav items are plain text; (b) all 8 module cards link to misspelled filenames → 404. The spelling mismatch "FlashLux" vs "FlashLuxe" is literally the bug |
| Checklist may need images | **Partly contradicts / unknown** | The hub's "Wedding Checklist" is a decorative empty card; there is **no checklist module** among the 8 products and no image slot in any module. An Aug-2025 earlier scope did include "Function Checklists"; whether a checklist product is still intended is unknown |
| Hero/banner may need a full-background image | **Unknown / not required by evidence** | Newest landing hero is CSS-only by design; the hub hero is a wordmark on flat peach with 4 empty photo slots below. No code requires a background image |
| UI visually inconsistent and unfinished (fonts, spacing, polish) | **Partly confirmed** | Four different type/colour systems (see §5); mobile overflow in the design export; newest landing page itself is internally consistent |
| Animation discussed; unclear if required | **No requirement found** | Newest landing has 1 CSS line using transition/animation; original has 8; the hub has none. Nothing in the product or sales copy depends on animation |
| Developer needs purpose, structure, gaps | Addressed | `README.md`, `ARCHITECTURE.md`, `DEVELOPER_HANDOFF.md` |

## 4. Findings by status

### Implemented (verified working)
- 8 product files exist and open; 7 ritual functions, 6 palettes with HEX swatches, 4-phase quickstart with 12 decisions, 5-sheet timeline, budget calculator with live formulas.
- Newest landing page: complete responsive layout, no mobile overflow at 390 px, 5 FAQ entries built with native `<details>`/`<summary>` (standard browser behaviour; not click-tested), structured data (`schema.org/Product`, ₹999), consistent "Flash Luxe" naming. No `og:image`, `twitter:image` or favicon is declared (grep).
- Budget module (design export) calculates correctly.

### Partial
- **Landing page A:** content complete but buy link, support number and policy pages missing.
- **Design export:** 9 of 10 pages render; hub incomplete (empty images, dead nav, broken links); modules not mobile-responsive.
- **Delivery:** only an idea (Drive link by WhatsApp in original FAQ). Newest page promises "instant access" with no mechanism.

### Broken
- Hub → module links (8/8, 404).
- Hub nav items (non-interactive).
- PDF 04: all Hindi text and any ₹ unreadable (110 black-box glyphs). PDF 05: 7 black-box ₹ glyphs, including the budget/per-head price tiers. PDF 02: 24 checklist bullets render as solid gold bars (likely meant to be empty checkboxes — intent unverified).
- Original page: `RAZORPAY_LINK_HERE` / `CLARITY_RAZORPAY_LINK` / `wa.me/91XXXXXXXXXX` / footer `#` links; waitlist discards the email.

### Claims that do not match the content (landing A, PDF covers and design export all repeat them)

| Claim | Where | Actual (counted from the PDFs) |
|---|---|---|
| "8 scripts" / "Eight vendor-conversation scripts plus a red-flag checklist" | PDF 01 cover, landing A, hub module 01 | **7 scripts + 1 red-flag checklist** (original landing said 7, correctly) |
| "12 complete invitation templates" / "12 invitation templates plus RSVP scripts" | PDF 04 cover, landing A, hub | **6 templates + 3 RSVP message templates** (original landing said 6, correctly) |
| "50 tested prompts" / "50 AI Wedding Prompts" | PDF 05 cover, landing A, hub | **29 prompts** in 7 sections (original landing said "40+" — also wrong) |
| PDF 05 cover lists "Décor & design prompts" | PDF 05 | No section with that heading in the body (décor prompts may sit under another heading — unverified) |
| PDF 02 cover: "90-day planning framework" and "90-day countdown checklist" | PDF 02 | Phases span 12+ months → 0–3 months; no separate "90-day countdown" section found |
| "6 PDFs + 2 Excel workbooks", 7 ritual functions, 6 palettes, 4 phases, 12 decisions | landing A | **Correct** |

### Missing
- Payment link, WhatsApp number, privacy/refund/terms pages, delivery mechanism, refund policy text.
- Email/waitlist capture (original had a non-functional one; newest has none).
- Real product preview images (see §5), social share image (`og:image`), favicon.
- Analytics tags (hooks exist).
- Anything for the "Full OS" (60+ tools, guest management, Canva/GoodNotes versions, knowledge vault).
- Tests, README, deploy config (this package adds the README).

### Unable to verify
Hosting/domain, whether `pankhurysharma.com/flash-luxe` exists, GST/invoicing treatment, trademark status of "Flash Luxe"/"FlashLux", the generator source for the PDFs/XLSX, truthfulness of the original page's testimonial and of "Value: ₹4,999+", whether the "Limited launch price" is genuinely time- or quantity-limited.

## 5. Name and visual direction (recommendations only — nothing was changed)

### Name
- **Variants in use:** "FlashLux" (original/v2 landing, hub footer "PSPL FLASHLUX BUNDLE", mockup PNGs, owner's Documents), "Flash Luxe" (newest landing, all six PDFs' headers/footers), "FLASHLUXE" one-word (hub wordmark, file names `FlashLuxe-*`), "Flash Lux" (folder names).
- **Recommendation: keep one name — "Flash Luxe" (two words), as the product line, with "Starter" as the ₹999 edition and "by PSPL" as the endorsement.** It already matches the six PDFs the customer will actually receive and the newest sales page, and it is the spelling recorded as your final choice. Treat "FlashLux"/"FLASHLUXE" as retired.
- This is not purely cosmetic: the hub bug above, the canonical URL (`/flashlux` vs `/flash-luxe`), structured-data names and file names are all downstream of the spelling.
- **Risks to weigh (judgement, not verified):** "Flash" suggests speed/discount, which can sit awkwardly beside a UHNI-luxury house brand; "Luxe" carries the luxury signal. **Trademark clearance was not verified** — run a proper search before paid ads.
- **Decision for you:** is the wordmark "FLASH LUXE" (spaced, as in the newest page header) or "FLASHLUXE" (one word, as in the hub)? Pick one.

### Visual inconsistency (credibility)
| Surface | Palette | Type |
|---|---|---|
| Six PDFs (what the customer opens after paying) | near-black pages, gold `#C9A84C` | Helvetica (not embedded) |
| Design export | peach `#F3E4D7`, gold `#C0842E` | Playfair Display + Cormorant Garamond |
| Landing A/B | ivory `#F6F1EA`, ink `#211B17`, gold `#9B6B2F` | Cormorant Garamond + Inter |
| Landing C (original) | cream + gold `#B8872A` | Cormorant Garamond + Jost |
| Mockup PNGs | peach/champagne | AI-generated, garbled text |

Most important issues, in order: (1) the product the customer receives (black Helvetica PDFs) looks unrelated to the page that sold it (ivory serif); (2) black-box glyphs in the paid PDFs; (3) the mockups show **garbled text** ("Motol Boards", "Intinutions", "Checkiss", "Wedding Chekist", "Wedding Budger", "Manual Exine") and modules that are not in the product (Mood Boards, Invitations, Checklist, Budget) — they must not be used as product imagery; (4) gold-on-ivory text contrast is low (below).

### Small coherent direction (proposal)
Use the newest landing page's system everywhere and fix its one weak token.

| Token | Value | Use | Contrast |
|---|---|---|---|
| Ivory | `#F6F1EA` | page background | — |
| Sand | `#EDE4D8` | section/card tint | — |
| Ink | `#211B17` | headings/body | 15.2:1 on ivory |
| Antique Gold (text) | `#85591F` | links, eyebrows, small gold text | 5.4:1 on ivory, 4.8:1 on sand (passes AA) |
| Soft Gold (decorative only) | `#C6A36F` | rules, ornaments, large display | 2.1:1 — never for text |

Currently measured: newest page accent `#9B6B2F` = 4.1:1 on ivory (fails AA for small text); original `#B8872A` = 2.9:1; hub gold on peach = 2.6:1.
Type: **Cormorant Garamond** for display, **Inter** for body/UI; retire Playfair Display, Jost and Helvetica. Embed Noto Sans Devanagari (or similar) for Hindi in the PDFs. Light-background PDFs would also print better than near-black pages (judgement).

### Needed for first publication?
| Item | Required to publish? |
|---|---|
| Hero photography / full-background image | **No.** Newest page works without it |
| Checklist images | **No** (no checklist product exists) |
| Animation | **No** (P2) |
| One accurate product preview (e.g., real thumbnails of the actual PDFs) | Not blocking; strongly useful for conversion (P1, judgement) |
| Replace garbled AI mockups wherever they would be used publicly | **Yes if used**; the newest page does not use them |

## 6. Original-page-only copy risks (do not carry into launch without a decision)
Unverifiable testimonial ("Early Access Member, Delhi NCR"); "Value: ₹4,999+" anchor; "Your planner just wasn't going to share it until you signed" and "without hiring a ₹25 lakh planner" (conflicts with PSPL being a planning house selling planning services); "Most couples sign ₹5–15 lakh contracts…" (unsourced); "No-Questions Refund" promise with no policy page. The newest page removed these but introduced others — see `DEVELOPER_HANDOFF.md` P1.
