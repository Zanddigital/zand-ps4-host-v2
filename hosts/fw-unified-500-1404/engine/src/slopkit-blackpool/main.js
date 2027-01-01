var rawQuery = location.search || location.hash.slice(1);
var urlParams = new URLSearchParams(rawQuery);
var payload = urlParams.get("payload");
if (payload === "hen" || payload === "goldhen") window.selectedPayload = payload;

/* ZAND: 14.04 bootstrap parameters are local-only; external webhook telemetry disabled. */
var fwMatch = /PlayStation\s+4[\/ ](\d+)\.(\d+)/.exec(navigator.userAgent);
if (fwMatch) {
    var fwMinor = parseInt(fwMatch[2], 16).toString(16);
    if (fwMinor.length < 2) fwMinor = "0" + fwMinor;
    if (fwMatch[1] + "." + fwMinor === "14.04") {
        var origParams = new URLSearchParams(rawQuery);
        origParams.delete("webhook");
        origParams.delete("webhook_ck");
        var origQs = origParams.toString();
        var origUrl = location.pathname + (origQs ? ((location.search ? "?" : "#") + origQs) : "");

        var q1404 = new URLSearchParams(rawQuery);
        q1404.delete("webhook");
        q1404.delete("webhook_ck");
        if (!q1404.has("h1")) q1404.set("h1", "1");
        if (!q1404.has("repl")) q1404.set("repl", "1");
        if (!q1404.has("verbose")) q1404.set("verbose", "1");
        if (!q1404.has("slots")) q1404.set("slots", "5000000");
        if (!q1404.has("primattempts")) q1404.set("primattempts", "3");
        var qs1404 = q1404.toString();
        window.__gr1404Query = qs1404;
        try {
            history.replaceState(
                null,
                "",
                location.pathname + (location.search ? "?" : "#") + qs1404
            );
        } catch (e) {
            window.__gr1404ReplaceErr = String((e && e.message) || e);
        }
        if (location.search.indexOf("slots=") < 0 && location.hash.indexOf("slots=") < 0) {
            try { location.hash = qs1404; } catch (e) { }
        }
        window.__cleanBar = function () {
            try { history.replaceState(null, "", origUrl); } catch (e) { }
        };
    }
}

function loaderError() {
    document.body.className = "fail";
    var m = "Loader files unavailable. Reconnect Wi-Fi and reload index.html to refresh the cache.";
    document.getElementById("msg").textContent = m;
    if (typeof window.__grSendWebhook === "function") {
        try {
            window.__grSendWebhook(
                "PS4 14.04 | FAIL | loaderError (./js/jb.js failed to load)",
                "UA: " + navigator.userAgent + "\nError: " + m,
                "ps4-1404-loader-error.txt",
                false
            );
        } catch (e) { }
    }
}