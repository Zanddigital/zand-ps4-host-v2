# ZAND DIGITAL — Local exploit engine

This folder vendors ArabPixel/WebKitty at commit df37e9510f569dd1ae0923be3226b85a724e9c1c.
Upstream license: GNU AGPL-3.0. The upstream LICENSE and README are retained.
Exploit implementations and firmware-specific cache manifests are served from this ZAND DIGITAL origin.
The upstream HTTP redirect to its own host is removed.

GoldHEN binary files are not mirrored because a separate redistribution grant was not confirmed.
Add shared-payloads/goldhen_v2.4b18.14.bin once in the repository and run this deployment again.
The build copies it into all five routes and adds it to each AppCache manifest.
