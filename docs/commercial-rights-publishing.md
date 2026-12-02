# Commercial data publishing decision — 2026-12-01

## Competitor approach
- [aNOWysis](https://anowysis.com/analysis-tools/units/tables/engineering-tables/) states that it uses public-domain historical government sources and closed-form equations rather than copying commercial handbooks.
- [LatheCalculator](https://lathecalculator.co.uk/terms/) allows commercial use of calculator results while retaining rights in its own text/design/code. Its [disclaimer](https://lathecalculator.co.uk/disclaimer/) separates basic profiles from formal engineering acceptance.
- [ThreadCalc](https://threadcalc.com/reference/standards/) distinguishes published standard scope from implemented scope. None of these statements establishes a competitor's actual private licenses.

## Decision
No paid standard license is required for this proposed limited publishing scope; this is not a formal legal determination. Use independent mathematical methods, original diagrams, selected nominal facts and user-entered data. Cite government-authored references subject to NIST's policy, identify historical editions, and verify third-party exclusions before importing. NBS H28 (1969) Part I cover and foreword inspected; no new table copied or current ASME equivalence asserted. Do not reproduce protected modern standards or proprietary compilations without permissions. ISO and ASME licensing remain relevant only if expanding to such content. See data/commercial-rights-policy.json.

## Implementation
Both public preview and production exclude pending Unified class, metric class, NPT gage, fit and hardness datasets and UI panels. Keep independent formulas, nominal geometry, and user-supplied arithmetic. Public sources and terms disclose the scope. CI tests the output and browser bundles. Research checkpoints remain in the public repository and prior Git history; this is not an assertion that they are copyrighted or a purge. Prior Cloudflare deployments/caches have not been removed or verified. Do not represent the previous preview as rights-cleared, and do not claim all third-party permissions obtained. Historical release statement superseded: production uses machiningdesk.com and explicit route approvals; preview is noindex. See remaining-route-publication.md. No standard-limit compilation has been approved. No new tools, routes, dependencies or subscriptions.
