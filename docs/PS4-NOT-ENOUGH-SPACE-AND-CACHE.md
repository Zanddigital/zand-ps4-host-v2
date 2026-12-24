# PS4 13.02 test — memory prompt and offline cache notes

Date: 2026-12-24

## Hardware observation supplied by the operator

- Console: PS4 Fat
- Firmware: 13.02
- Route: ZAND unified Wobkot 9.00–14.02
- The offline cache installed noticeably faster than earlier ZAND builds.
- One run displayed a "Not enough space" / system-memory prompt. After the host's retry interval, a subsequent attempt loaded GoldHEN.
- A second offline attempt reportedly completed quickly.

These are field observations, not a controlled benchmark. They do not prove the prompt is caused by storage capacity or establish which exploit stage emitted it.

## Meaning of the message

The PS4 message "There is not enough free system memory" is not a reliable measurement of free HDD space. The original PS4 WebKit research documents that the same system dialog can follow segmentation faults, invalid instructions, division-by-zero faults, and unimplemented system calls:

- https://cturt.github.io/ps4.html
- https://www.psx-place.com/threads/not-enough-free-system-memory.34219/

Keep this separate from the different application-launch dialog that explicitly says there is not enough free space in system storage to start an application. If that storage-specific dialog appears, inspect actual free internal storage; do not diagnose it as an exploit heap issue.

## Wobkot comparison

The public Wobkot + Afterglow host documents a 3 MiB default spray buffer, a 4 MiB proven ceiling, and a retry ladder that reduces the buffer after a memory-error reload. It also notes that a memory prompt can still occur on some boots when the first allocation crosses the browser heap limit:

- https://github.com/odiecay/pwn

This is a useful candidate for a later, chain-specific comparison. It is not evidence that the same values are safe for every ZAND firmware route. Do not copy spray sizes, offsets, kernel stages, or retry behavior into ZAND without reviewing the exact source lineage and validating on each supported hardware/firmware combination.

## Cache work already in the build pipeline

The build currently removes optional Bins, Linux, Homebrew and Legacy payload files from the initial AppCache and keeps the core host assets and the selected HEN payloads. The post-cache navigation delay was shortened in the cache page; that delay is not the five-second jailbreak retry timer.

Further cache reduction should be measured from the generated per-firmware manifests and actual asset byte sizes. Avoid deleting language files, layout files, scripts, or payloads based only on filename: the offline host can otherwise appear to install successfully while a later UI action or firmware route fails offline.

## Current safe follow-up

1. Keep cache installation and exploit execution timings separate.
2. Record whether the message is the WebKit/system-memory dialog or the literal system-storage launch dialog.
3. Record whether it appears before or after the exploit status log begins.
4. Compare repeat runs after a cold boot and without clearing the browser cache between every attempt.
5. Do not alter kernel offsets or spray allocation parameters as a generic fix.

No kernel exploit offsets, race parameters, spray sizes, or five-second retry timing were changed as part of this documentation.
