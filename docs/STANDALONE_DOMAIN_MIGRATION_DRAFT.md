# Library standalone-domain migration — draft only

Base: 0ea74c3a8330067d8dc67902b47219ef4623f786
Target: https://library.thiepn.dev/

This is a non-deployable intermediate source checkpoint. Do not merge or deploy it.
The existing production origin must remain operational until qualification.

Implemented in this checkpoint:
- Astro root mount and standalone canonical site identity
- Root-scoped manifest, icon paths, shortcuts and generated offline asset URLs
- Root navigation fallback and callback-page links
- Runtime media URL mapping from immutable legacy release registries (registry bytes, checksums and R2 keys unchanged)
- Initial Hub continuation links and browser preview root paths

Remaining blockers:
- Audit all hardcoded /library paths across runtime, publication tooling, source certifications, browser tests, and docs; distinguish disk paths such as dist/library, storage identifiers, legacy migration links, and immutable registry URLs from public routes. Keep all release/security assertions meaningful.
- Verify static media staging and production verifier against the new public origin while preserving canonical legacy artifact registrations and R2 keys. Check all relative/absolute publication references, same-origin fetches, range responses and offline caching.
- Update the Account OAuth registration and allowlist for https://library.thiepn.dev/auth/callback/ while retaining the legacy callback during migration. Do not widen unrelated allowed origins.
- Hub bridge currently checks parent.location.pathname and same-origin postMessage. Coordinate the Hub consumer and design an explicit cross-origin trust contract, including frame-ancestors/CSP and regression tests; do not simply remove checks.
- Provide legacy-origin backup/export access and import/restore at the new origin. Backup metadata is not personal book bytes; original files must be retained or transferred via separately verified support. Do not redirect legacy backup or reader routes before users can recover data.
- Bind and verify the custom domain at GitHub Pages (or equivalent certified hosting); use Cloudflare DNS only after hosting is correctly configured. No DNS, deployment or CI was performed by this checkpoint.
- Build, run the full source and browser suites, verify root manifest, service-worker control, hosted EPUB/PDF, local import, offline reload, backup and Account flows. Update Hub links and add path-preserving redirects only after new origin acceptance.
