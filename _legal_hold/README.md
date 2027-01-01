# Legal hold archive (reversible)

Copied or withheld assets for the 2027-01 legal gate. Do not publish paths under `_legal_hold/` (Jekyll underscore exclusion / unpublished). Restoring an asset requires: (1) Joshua or counsel approval, (2) a documented row in `content-review/image-licences.json`, (3) accurate captions, (4) removing any `LEGAL_HOLD_*` flag.

## Images

| Asset | Why held | Restores to |
| --- | --- | --- |
| `images/hero-lobby.webp` | Named-hotel lobby photograph (The Fullerton Bay Hotel, Singapore). CC BY-SA 4.0 exists, but site policy / brand risk: hotel photos should not imply reviewed inventory. Replaced on pages with `assets/img/suite-city-view.webp`. | `assets/img/hero-lobby.webp` after counsel/brand OK |

## Live-only content (not in this repo as of main @ legal-gate-2027-01)

Live Cloudflare Pages is ahead of the repo for national-park pages:

- https://noravellestays.com/parks/
- https://noravellestays.com/parks/rocky-mountain/
- https://noravellestays.com/parks/yosemite/
- https://noravellestays.com/parks/zion/
- Images such as `/images/parks/rocky-mountain-np.webp`, `yosemite-tunnel-view.webp`, `zion-canyon-fall.webp` (and `-800` derivatives)

Those pages cite NPS.gov / Recreation.gov with “read on … 28 November 2026” bylines. Park image licences are **not** in `content-review/image-licences.json` because the files are not in this checkout. **Do not merge/deploy park photo HTML until each image has a manifest row and provenance is re-checked.** Open PR #83 proposes a different path (`/travel/national-park-reservations/`) with dated NPS/Recreation.gov sourcing; treat it as overlapping, not approved by this gate.

## Feature flags (documentation)

- `LEGAL_HOLD_AFFILIATE_COMPARE=true` — enforced by `js/affiliates.js` placeholders remaining `#`
- `LEGAL_HOLD_ADSENSE` — AdSense script tags commented out on pages that had them until consent-gated restore is approved
- `LEGAL_HOLD_NAMED_HOTEL_PHOTO` — hero-lobby held as above
