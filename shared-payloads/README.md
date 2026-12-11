# Official GoldHEN payload drop-in

The ZAND DIGITAL build vendors the AGPL-3.0 WebKitty exploit engine locally in all five firmware routes.

The GoldHEN binary is not copied from third-party mirrors because a separate redistribution grant was not confirmed.

If you have the official GoldHEN release file, place the exact file here:

`shared-payloads/goldhen_v2.4b18.14.bin`

Then run the site's GitHub Pages workflow again. The build copies it into all five local firmware engines and adds it to their AppCache manifests. The route pages check for the local file before enabling automatic launch.

Do not rename an unrelated payload to this filename. Use only a genuine official GoldHEN binary compatible with your console firmware.
