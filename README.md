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
