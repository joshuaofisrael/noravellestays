# Legal gate report — noravellestays.com (2027-01)

Branch: `legal-gate-2027-01`  
Repo: `joshuaofisrael/noravellestays`  
Operator: Joshua Israel Ventures LLC  
Scope focus: hotel photos/logos without licence; price/availability timestamps & no guarantees; affiliate disclosure accuracy after stopped signups; NPS/Recreation.gov provenance.  
Constraint: draft PR only — **do not merge, do not deploy**.

## Overlapping open PRs (do not assume merged)

| PR | Title | Overlap note |
| --- | --- | --- |
| [#82](https://github.com/joshuaofisrael/noravellestays/pull/82) | Daily SEO 31 Dec 2026 (Windsor, Nashville, Epic Pass) | Edits hotel/guides/travel/sitemap; Epic Pass “current prices” language adjacent to this gate’s price dating |
| [#83](https://github.com/joshuaofisrael/noravellestays/pull/83) | National park reservation windows hub | Adds `/travel/national-park-reservations/` with NPS/Recreation.gov sourcing; overlaps nav/sitemap/travel with #82 and with live-only `/parks/` |

Other open PRs exist (#76–#81); treat #82 and #83 as the named pending overlaps for this sprint.

## Live vs repo

Live Cloudflare Pages is **ahead** of `main` for national-park URLs (`/parks/`, `/parks/yosemite/`, `/parks/rocky-mountain/`, `/parks/zion/`) and for responsive webp derivatives / some legal-copy dates. Live-only content is recorded below; repo-side fixes are in this branch. **Port/fix of live-only parks must happen outside this deploy-blocked PR.**

## Issue table

| domain | exact URL | observed issue | priority | current evidence | fix made | test results | unresolved / owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| noravellestays.com | sitewide `/assets/img/hero-lobby.webp` | Named-hotel lobby photo (Fullerton Bay Hotel, Singapore) used as site imagery; brand/hotel-photo risk even with CC BY-SA | P0 | Captions named The Fullerton Bay Hotel; path in `content-review/image-licences.json` | Copied to `_legal_hold/images/hero-lobby.webp`; removed from `assets/img/`; pages retargeted to `suite-city-view.webp`; image policy text corrected | legal_gate pass (see Tests) | Counsel/brand: whether CC BY-SA named-hotel lobby may return — **Joshua / counsel** |
| noravellestays.com | live `/images/parks/*.webp` | Live park photos not in repo licence manifest | P0 | Live `/parks/` serves park webps; not on disk in this checkout | Documented in `_legal_hold/README.md` + `license-manifest.csv` as live-only; no destructive live change (no deploy) | N/A (live-only) | Port images into repo with documented licences or hold live pages — **Joshua** |
| noravellestays.com | brand logos | Hotel/OTA brand logo image files | monitor | No `.svg`/logo image files; header is text wordmark | no finding (adequate) | visual/file inventory | Trademark clearance for wordmarks remains counsel — **counsel** |
| noravellestays.com | `/hotels/kansas-city/` `/hotels/columbus/` `/hotels/tampa/` | Fee dollar amounts with page “last updated” but weak as-of / no-guarantee stamp | P0 | e.g. Kansas City byline “Last updated 25 Oct 2026” + valet `$40` without fee-read stamp | Added “fee figures were read on [date] … not a live quote or guarantee” + disclaimer “not guaranteed” | manual text check | Other city pages already dated (Austin/Denver/Savannah pattern); spot-recheck remaining cities — **Joshua** |
| noravellestays.com | `/travel/epic-pass-deadlines-2026/` | Title said “Current Prices” after sale window | P1 | Title/og: “Plus Current Prices” | Retitled to “Dated Pass Prices”; body already had recheck dates | text check | PR #82 also edits this URL — coordinate before merge — **Joshua** |
| noravellestays.com | `/affiliate-disclosure/`, footers, `/how-pricing-works/` | Copy implied live affiliate referral while `affiliates.js` is `#` and signups stopped | P0 | Footer “Informational and affiliate referral only.”; how-pricing “affiliate-only”; disclosure “may earn… if you book” | Disclosure rewritten (status: no live links; signups stopped); sitewide footer/notes corrected; `ops/REVENUE_GATE.md` + `js/affiliates.js` hold flag | grep + legal pages check | If any live partner is later wired, update disclosure the same day — **Joshua** |
| noravellestays.com | live AdSense / repo AdSense | AdSense loaded without consent gate on some pages | P0 | `hotels/denver/`, `travel/ryder-cup-2027-adare-manor/` had `adsbygoogle.js`; live parks/home load AdSense | Commented with `LEGAL_HOLD_ADSENSE` on those repo pages | consent test notes AdSense held on branch | Certified CMP for EEA/UK/CH personalized ads — **Joshua**; live AdSense still needs port of hold — **Joshua** |
| noravellestays.com | GA4 `gtag/js` | Script fetched before Accept | P0 | Every HTML loaded `googletagmanager.com/gtag/js` after Consent Mode defaults | Script load deferred until Accept (or stored grant); `page_location` stripped to origin+path; GPC treated as reject | consent test (below) | Live site differs (analytics-on-default outside EEA per explore) — port carefully — **Joshua** |
| noravellestays.com | live `/parks/*` | NPS/Recreation.gov facts live-only | P0 | Live bylines “Park rules read on official NPS pages on 28 November 2026”; citations to nps.gov | Recorded provenance + licence gaps; **not** copied into this PR | light fetch of live hub/Yosemite | Recheck each claim against live NPS pages before any port; respect robots — **Joshua** |
| noravellestays.com | PR #83 `/travel/national-park-reservations/` | Pending NPS hub not on main | P1 | PR claims sources checked 2026-12-31 | Listed as overlapping; **not merged** into this branch | N/A | Provenance review before merge — **Joshua**; do not land via this PR |
| noravellestays.com | `/privacy/` `/terms/` `/disclaimer/` `/affiliate-disclosure/` `/image-policy/` `/editorial-policy/` `/contact/` | Legal pages presence & operator naming | monitor | LLC named; contact + policies linked in footer | Affiliate/privacy/image-policy aligned to stopped signups & consent load; others left adequate | legal-pages check | Counsel review of Terms for nonwaivable rights — **counsel** |
| noravellestays.com | WCAG 2.2 AA | Accessibility | P1 | Automated only | axe-core on home + 2 key pages (see Tests) | axe results below | Manual keyboard/SR flows; no conformance claim — **qualified a11y review** |
| noravellestays.com | city skyline/street heroes | Documented Commons licences | monitor | All on-disk images had documented rows before hold | no finding (adequate) after hero-lobby hold | legal_gate image rules | Keep AI illustrations labeled illustrative — editorial |
| noravellestays.com | Cloudflare beacon | Cookieless beacon loads without banner | monitor | privacy describes cookieless | Left intact per brief (IDs kept); not treated as GA | consent test still sees beacon | Confirm still cookieless in production — **Joshua** |

## Unverified (stated plainly)

- End-to-end re-verification of every dollar fee on every city page against live hotel sites was **not** completed in this sprint.
- Live `/parks/` image licence file pages were **not** fully re-fetched beyond caption text (light requests only).
- PR #83 NPS facts were **not** independently re-read from every cited NPS/Recreation.gov URL in this sprint.
- No claim of legal compliance, zero risk, or WCAG conformance.

## Tests (ran 2027-01-01)

| Check | Result |
| --- | --- |
| `python3 scripts/legal_gate.py --ci` | pass (blocking 0); baseline sha256 refreshed for denver / travel hub / ryder-cup after footer+consent edits; exempted wording unchanged |
| `python3 -m unittest tests/test_legal_gate.py` | 18 OK |
| Consent Playwright local US (`en-US`, `America/New_York`) | Before interaction: **0** gtag/ads requests; equal Accept/Reject; after Reject/withdraw: **0** track; after Accept: gtag loads. Cookie settings opener present |
| Consent Playwright local EEA-like (`de-DE`, `Europe/Berlin`) | Same as US on this branch (defaults denied everywhere). **Note:** real geo-IP cannot be simulated |
| Consent Playwright GPC | `Sec-GPC: 1` alone is not readable from JS; with `navigator.globalPrivacyControl=true` (browser GPC signal): analytics forced denied, Accept disabled, **0** track requests |
| Consent Playwright live US | Live still fetches gtag + AdSense **before** Accept (live ahead of this branch). Recorded; not fixed on live (no deploy) |
| axe-core local `/`, `/affiliate-disclosure/`, `/hotels/tampa/` | affiliate-disclosure & tampa: **no finding**; home: color-contrast (8 nodes, serious) — unresolved a11y |
| Legal pages local+live | privacy/terms/disclaimer/affiliate-disclosure/image-policy/editorial-policy/contact/how-pricing-works all **200**; local affiliate-disclosure states no live links / signups stopped; LLC named on core legal pages |
| Link check (changed pages) | no broken internal links on sampled pages |
| `license-manifest.csv` | present at repo root (on-disk assets + held + live-only parks rows) |

Raw JSON: `content-review/legal-gate-2027-01-test-results.json`
