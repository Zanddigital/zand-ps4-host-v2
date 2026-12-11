# Official GoldHEN payload handling

The GitHub Pages workflow downloads the genuine **GoldHEN v2.4b18** release archive directly from the official GoldHEN project:

https://github.com/GoldHEN/GoldHEN/releases/tag/2.4b18

During each build, it extracts the single GoldHEN binary, verifies that it is non-empty, and copies the same binary into all five ZAND firmware engines. The workflow records its SHA-256 hash in the build log.

**Firmware compatibility is intentionally restricted** to the versions listed by the official release: 5.05, 6.71, 6.72, 9.00, 9.60, 10.00, 10.01, 10.50, 10.70, 10.71 and 11.00. The host hides GoldHEN on other firmware versions rather than attempting to load an incompatible payload. Other HEN choices are handled separately by the engine when available.

The unified 5.00–14.02 route does not mean GoldHEN supports every firmware in that range. Exploit-chain and payload compatibility are checked independently.
