# Flash Luxe / FlashLux Bundle — Developer Handoff Package

Audit date: 17 Nov 2026 · Prepared for Pankhury Sharma Private Limited (PSPL)

> **Read this first.** There is no application codebase, no Git repository, no `package.json`, no backend and no tests for this product. "FlashLux Bundle" currently exists as **three kinds of static artifacts**: (1) 8 finished product files (6 PDFs + 2 XLSX), (2) a landing page in three generations, and (3) a design-tool export of a web "hub" plus 8 module pages. Nothing is deployed from what was found. Everything below is based on files inspected on the owner's Mac and checks run on copies of them.

## What the product is (verified)

A **₹999 digital wedding-planning toolkit for Indian weddings**, sold by PSPL as the entry point of a paid path: Starter ₹999 → Wedding Clarity Session ₹7,999 → Private Consultation ₹25K–₹50K → Full PSPL Planning (custom). The Starter is **8 files** (`product-files/`):

| # | File | Format | Pages / sheets |
|---|------|--------|----------------|
| 01 | Luxury Vendor Script Kit | PDF | 8 pp |
| 02 | Wedding Planning Quickstart Guide | PDF | 5 pp |
| 03 | Ritual Cheat Sheets (7 functions) | PDF | 8 pp |
| 04 | Invitation Wording Kit | PDF | 4 pp |
| 05 | AI Wedding Prompt Pack | PDF | 8 pp |
| 06 | Luxury Colour Palettes (6) | PDF | 6 pp |
| 07 | 2-Day Destination Wedding Timeline | XLSX | 5 sheets, 0 formulas |
| 08 | Wedding Budget Calculator | XLSX | 2 sheets, 43 formulas |

A "Full OS" (60+ tools) is described on the original landing page as *coming next*; none of it exists in the files found.

## Package contents

```
README.md  ARCHITECTURE.md  AUDIT.md  DEVELOPER_HANDOFF.md
product-files/        the 8 deliverables (byte-identical to the owner's Desktop/Downloads copies)
landing-page/
  A_flash-luxe_landing_page_2026-09-15_NEWEST.html     <- recommended base (single static file)
  B_flashlux_landing_page_v2_2026-08-13.html           <- same page, "FlashLux" spelling
  C_flashlux_landing_page_original_2026-08-13.html     <- first version; has placeholder links, waitlist, testimonial
design-export/        design-tool export: hub + print hub + 8 module pages + 3 runtime JS files (names unchanged)
design-references/    mockup PNGs (AI-generated, garbled text) + 3 design PDFs
legacy-reference/     Aug-2025 earlier "FlashLux Bundle" PDF + launch checklists (stale scope, kept for context)
audit-evidence/       screenshots + browser-smoke-test-results.json
```

Not included on purpose: `.git` (none exists), `node_modules` (none exist), `.env`/credentials (none found; all files scanned), `.DS_Store`/`.thumbnail`, large unrelated videos and screenshots in the owner's folders.

## Source of truth used

| Artifact | Used | Why |
|---|---|---|
| Product files | Downloads/`flashlux bundle files.zip` = Desktop/`flashlux bundle files/` | Checksums identical |
| Landing page | Downloads/`flashluxe_landing_page.html` (15 Sep 2026) | Newest; claims match PDF covers; most complete. The file the owner linked (`Desktop/flashlux_landing_page_original.html`) is the 13 Aug first version and is byte-identical to `Downloads/flashlux_landing_page.html` |
| Hub/modules | Downloads/`Flash Lux Bundle Design/` (14 Sep 2026) | Only copy found |

Git: **no repository**. Branch/commit: not applicable. The developer's own "local preview" folder was **not** on this Mac in the folders searched (see Open Questions in `DEVELOPER_HANDOFF.md`).

## Prerequisites

- Landing page: none. It is one HTML file (inline CSS/JS) that loads Google Fonts.
- Design export: a browser **with internet access** — it loads React 18.3.1 + ReactDOM from `unpkg.com` and fonts from Google Fonts at runtime. With either blocked, pages render blank (observed).
- Optional for the checks below: Python 3, `pdftotext`/`pdfinfo` (poppler), LibreOffice.

## Run / view locally

```bash
# landing page
cd landing-page && python3 -m http.server 8000      # open http://localhost:8000/A_flash-luxe_landing_page_2026-09-15_NEWEST.html

# design export (needs internet)
cd design-export && python3 -m http.server 8001     # open http://localhost:8001/FlashLuxe%20Bundle.dc.html
```

There is no build step and no production build output.

## Configuration

No environment variables exist. The newest landing page has two in-file constants that **must be set before launch** (both currently empty strings):

| Constant | Where | Purpose |
|---|---|---|
| `CONFIG.paymentUrl` | inline `<script>` of the newest landing page | Checkout/payment-link URL; when set, every `.buy-link` is redirected to it |
| `CONFIG.whatsappNumber` | same | Digits only incl. country code; sets the footer "WhatsApp Support" link (`wa.me/<number>`) |

Analytics hooks call `window.gtag` / `window.fbq` if present; **no analytics tags are installed**.

## Test commands

None exist in the project. Checks run during this audit are listed in `AUDIT.md` (Check log) and can be reproduced with:

```bash
# 1. hub module links vs files on disk (finds the 8 broken links)
cd design-export
for h in $(grep -o 'href="[^"]*dc.html"' "FlashLuxe Bundle.dc.html" | cut -d'"' -f2); do [ -f "$h" ] && echo "OK   $h" || echo "MISSING $h"; done

# 2. product-claim counts vs PDF content
pdftotext -layout ../product-files/05_PSPL_AI_Wedding_Prompt_Pack.pdf - | grep -c '^ *"'      # prompts
pdftotext -layout ../product-files/01_PSPL_Luxury_Vendor_Script_Kit.pdf - | grep -c 'SCRIPT [0-9]'
pdftotext -layout ../product-files/04_PSPL_Invitation_Wording_Kit.pdf - | grep -c 'TEMPLATE [0-9]'

# 3. PDF fonts (non-embedded Helvetica cannot draw the rupee sign or Devanagari)
pdffonts ../product-files/04_PSPL_Invitation_Wording_Kit.pdf
```

## Known limitations (summary — details in `AUDIT.md`)

1. Payment link, WhatsApp number and legal pages are not set up → the page cannot take a payment.
2. PDFs 04 and 05 render ₹ and all Hindi text as black boxes (non-embedded Helvetica).
3. Cover and landing-page counts overstate the content (8 scripts / 12 templates / 50 prompts vs 7+checklist / 6+RSVP / 29).
4. The design-export hub's 8 module links all 404 (filename spelling `FlashLux-` vs `FlashLuxe-`); its 4 nav items are plain text; its 4 image slots are empty.
5. Nothing has been tested with a real purchase, on a live domain, or in Excel/Numbers/Google Sheets.
