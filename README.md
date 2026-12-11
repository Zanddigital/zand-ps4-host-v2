# ZAND DIGITAL — PS4 Host V2

A separate GitHub Pages project for the ZAND DIGITAL PS4 host.

## Current implementation
- First screen: firmware selector.
- Second screen: per-firmware Cache API namespace and verification of local shell files.
- Third screen: same-origin ZAND DIGITAL host panel with GoldHEN section.
- Service Worker shell cache and legacy AppCache experiment.
- GoldHEN execution is deliberately disabled until a firmware-matched exploit chain and payload are audited and tested.

## GoldHEN research status
The official GoldHEN GitHub release v2.4b18 is a prerelease published on 28 October 2024. Its release notes list firmware support through 11.00 (including 5.05, 6.72, 9.00, 9.60, 10.00/10.01, 10.50, 10.70/10.71 and 11.00). It does not cover every firmware button currently shown in this prototype.

A later community-hosted beta, v2.4b18.14, is referenced by the maintainer of the GoldHEN Local Host project as adding firmware 14.02 support. That host also documents that its 14.x kernel offsets are not fully proven on physical hardware. This is a candidate for review, not a claim that our own build is ready or tested.

Before bundling a payload, verify the exact binary provenance, checksum, redistribution terms, matching exploit chain, firmware-specific offsets, and real-console test status. The GoldHEN payload is closed-source; this project must preserve its author attribution and must not imply that we wrote GoldHEN itself. Our own code will be the launcher, cache manager, firmware routing, diagnostics, and same-origin orchestration.

## Offline status
The cache currently contains the launcher shell only, not the exploit chain or GoldHEN payload. Cache API, Service Worker, and legacy AppCache support must be tested on the actual PS4 browser. AppCache is deprecated and may not be supported. A successful shell cache check must not be interpreted as a complete offline jailbreak cache.

## Hosting
Expected Pages URL: https://zanddigital.github.io/zand-ps4-host-v2/
The site is considered live only after GitHub Pages deployment succeeds.

## Branding
ZAND DIGITAL / فروشگاه زند دیجیتال  
سنندج، خیابان فردوسی، پشت پاساژ آشنا، پاساژ خالص، طبقه بالا، واحد ۴۱  
09187839530 · Instagram: zand_digital


## Five independent host routes

The root selector now opens five separate same-origin directories:
- `hosts/fw-900/` — 9.00
- `hosts/fw-1000-1100/` — 10.00–11.00
- `hosts/fw-1252-1300/` — 12.52–13.00
- `hosts/fw-1360-1402/` — 13.60–14.02
- `hosts/fw-unified-500-1402/` — unified 5.00–14.02 router

Each directory has its own HTML entry page, stylesheet, JavaScript, and AppCache manifest. Its Cache API namespace is also isolated. The current pages are independent host shells and local cache/debug tests, not complete jailbreak implementations.

## Reference architecture research

Reviewed these public projects to understand their structure:
- https://github.com/psx8/psx8.github.io — static firmware router, separate firmware folders, local payload files, firmware-specific AppCache manifests, and exploit-to-GoldHEN handoff.
- https://github.com/eddieygaming/ps4aio — firmware-specific host collections and AppCache patterns.
- https://github.com/patnawa/GoldhenPS4 — local hosting, per-firmware patch blobs, loader and kernel-offset organization, and deployment integrity checks.
- https://github.com/Chrisser73/ps4-host-offline-goldhen — self-hosting and MIME/cache considerations.

We did not copy exploit binaries or third-party source files into this repository during this step. The reviewed psx8 tree did not expose a root license file in its repository tree; redistribution rights must be confirmed before vendoring its code or payload binaries. GoldHEN itself is not our authored code. ZAND-authored code should cover the selector, route isolation, cache manager, diagnostics, and local orchestration.

### Current test boundary

You can test that all five pages open and that each route independently stores/rechecks its own shell cache. The GoldHEN execution control remains disabled until the exact firmware-specific exploit chain, GoldHEN payload, kernel patch data, licenses/provenance, and hardware validation are in place.
