# ZAND DIGITAL — PS4 Host V2

A separate GitHub Pages project for the ZAND DIGITAL PS4 host.

## Current stage
This commit contains the branded launcher shell, firmware selector UI, GitHub Pages workflow, and an initial offline-cache experiment. **It does not yet contain exploit implementations, firmware-specific payloads, or GoldHEN binaries.** The launch controls remain disabled until each chain is sourced, reviewed, pinned, and tested on the matching firmware.

## Hosting
Expected Pages URL: https://zanddigital.github.io/zand-ps4-host-v2/

All future runtime assets must be served from this repository's own Pages origin. Do not redirect users to third-party host pages or load runtime payloads from other domains.

## Offline cache
- `launcher.appcache` is a legacy AppCache experiment for testing on the target PS4 browser. AppCache is deprecated and may not be supported.
- `sw.js` provides a same-origin service-worker cache for browsers that support service workers. Service workers require a secure context and may not work in the PS4 browser.
- Only the launcher shell is cached at this stage. No exploit or GoldHEN payload is claimed to be available offline.
- Test on the actual target console: open while online, wait for cache completion, close/reopen, then test with network disconnected. Do not assume offline readiness from desktop browser testing.

## Payload integration rules
Before adding a payload: verify its upstream source and exact revision, firmware compatibility, integrity/checksum where available, license, attribution, and required execution order. Vendor approved files into this repository so runtime execution stays same-origin. Never label an untested payload as compatible.

## Branding
ZAND DIGITAL / فروشگاه زند دیجیتال  
سنندج، خیابان فردوسی، پشت پاساژ آشنا، پاساژ خالص، طبقه بالا، واحد ۴۱  
09187839530 · Instagram: zand_digital
