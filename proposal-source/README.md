# Proposal sources (not published on the website)

This folder is **not deployed** — the Pages workflow only copies the files listed in
`.github/workflows/pages.yml`.

| File | Purpose |
|---|---|
| `proposal.html` | Personal proposal sent to individual hotels ("Prepared for" field, signature block, 30-day validity). |
| `TAOVEL-Services-and-Introductory-Proposal.pdf` | Latest built version of the personal proposal. |
| `services-and-rates.html` | Public version, built to `/services-and-rates.pdf` and linked from the website. |
| `build-pdf.js` | Rebuilds both PDFs: `node proposal-source/build-pdf.js` |

**Price change (planned after 31 March 2027):** update the pricing table in both HTML files,
rebuild, and commit `services-and-rates.pdf`.
