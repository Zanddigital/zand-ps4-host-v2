# ZAND DIGITAL — PS4 Host V2

A separate GitHub Pages project for the ZAND DIGITAL PS4 host.

## Current implementation
- First screen: firmware selector.
- Second screen: per-firmware Cache API namespace and verification of local shell files.
- Third screen: same-origin ZAND DIGITAL host panel with GoldHEN section.
- Service Worker shell cache and legacy AppCache experiment.
- GoldHEN execution is deliberately disabled until a firmware-matched exploit chain and payload are audited and tested.

## Offline status
The cache currently contains the launcher shell only, not the exploit chain or GoldHEN payload. Cache API, Service Worker, and legacy AppCache support must be tested on the actual PS4 browser. AppCache is deprecated and may not be supported. A successful shell cache check must not be interpreted as a complete offline jailbreak cache.

## Payload integration
The upstream GitHub GoldHEN release endpoint currently identifies v2.3 as its latest release, published in December 2022. This old release is not automatically suitable for every firmware shown in the selector. Before bundling any version, verify its exact supported firmware range, source revision, checksum where available, license, attribution, and execution requirements. Vendor approved files locally; do not load payloads or redirect users to third-party host domains.

## Hosting
Expected Pages URL: https://zanddigital.github.io/zand-ps4-host-v2/
The site is considered live only after GitHub Pages deployment succeeds.

## Branding
ZAND DIGITAL / فروشگاه زند دیجیتال  
سنندج، خیابان فردوسی، پشت پاساژ آشنا، پاساژ خالص، طبقه بالا، واحد ۴۱  
09187839530 · Instagram: zand_digital