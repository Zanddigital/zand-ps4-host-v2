# GoldHEN integration status

- Official GoldHEN GitHub release v2.4b18: prerelease, published 2024-10-28; the release notes list support through firmware 11.00.
- Community beta v2.4b18.14: referenced by the GoldHEN Local Host maintainer as adding 14.02 support. Its 14.x kernel path is documented as not yet fully verified on physical hardware.
- GoldHEN is closed-source. ZAND's original code is the launcher, firmware routing, cache lifecycle, diagnostics, and same-origin host UI; do not claim authorship of GoldHEN.
- Do not enable a payload until source provenance, binary checksum, redistribution permission, exact firmware route, kernel offsets, cache manifest coverage, and PS4 hardware tests are recorded.
- Current repository contains no GoldHEN binary or exploit chain. The interface is staged, and the execution control remains disabled.

References:
- Official releases: https://github.com/GoldHEN/GoldHEN/releases
- Candidate local-host implementation and validation notes: https://github.com/patnawa/GoldhenPS4
- The candidate host's own release notes mark 14.x offsets as not fully proven on hardware. Review those notes before considering that route.
