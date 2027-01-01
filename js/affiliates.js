/**
 * Noravelle Stays — optional affiliate URL slots
 * ---------------------------------------------
 * LEGAL GATE 2027-01: Affiliate program signups were STOPPED.
 * All slots remain "#" — there are no live affiliate booking links.
 * PRIMARY CTAs on hotel pages are official hotel websites (not this file).
 * Do not invent partner URLs. Do not claim affiliate commissions while slots are "#".
 *
 * Pages may use: <a data-affiliate="flights|hotels|cars" href="#">…</a>
 * Label those clearly as "not live" — never as the only hotel action.
 * main.js rewrites href from this config on DOMContentLoaded.
 *
 * Feature flag (documentation only; values stay "#"):
 *   LEGAL_HOLD_AFFILIATE_COMPARE=true
 */
window.NORAVELLE_AFFILIATES = {
  hotels: "#",
  flights: "#",
  cars: "#"
};

window.NORAVELLE_LEGAL_HOLDS = window.NORAVELLE_LEGAL_HOLDS || {};
window.NORAVELLE_LEGAL_HOLDS.AFFILIATE_COMPARE = true;
