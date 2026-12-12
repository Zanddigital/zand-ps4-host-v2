var GOLDHEN_VERSIONS = {
    'GHv2.4b18': 'goldhen_v2.4b18.bin',
    'GHv2.4b18.12': 'goldhen_v2.4b18.12.bin'
};
var GOLDHEN_DEFAULT = 'GHv2.4b18';
var GOLDHEN_SUPPORTED_FW = [5.05, 6.71, 6.72, 9.00, 9.60, 10.00, 10.01, 10.50, 10.70, 10.71, 11.00, 13.02, 13.50, 13.52];
var HEN_BASE_PATH = './includes/payloads/HEN/';
var DEFAULT_HEN = "GoldHEN";

function isGoldHENFirmwareSupported(fw) {
    var n = Number(parseFloat(fw));
    return GOLDHEN_SUPPORTED_FW.some(function (v) { return Math.abs(v - n) < 0.001; });
}
function GoldHEN() {
    var fw = parseFloat(getPs4FwVersion());
    var version = (fw === 13.02 || fw === 13.50 || fw === 13.52) ? 'GHv2.4b18.12' : storage.getString('GHVer', GOLDHEN_DEFAULT);
    if (!GOLDHEN_VERSIONS[version]) version = GOLDHEN_DEFAULT;
    storage.session.set('payload_path', HEN_BASE_PATH + GOLDHEN_VERSIONS[version]);
}
function PS4HEN() {
    var fw = getPs4FwVersion();
    var file = (fw == 4.74) ? "PS4HEN-474.bin" : ((fw == 4.55) ? "PS4HEN-455.bin" : "PS4HEN.bin");
    storage.session.set('payload_path', HEN_BASE_PATH + file);
}
function nexHEN() {
    storage.session.set('payload_path', HEN_BASE_PATH + 'nexHEN-ps4.bin');
}
function chooseHEN() {
    if (user.currentJbFlavor === 'PS4HEN') PS4HEN();
    else if (user.currentJbFlavor === 'nexHEN') nexHEN();
    else GoldHEN();
}
function isGoldHENVersionAllowed(version) {
    return version === GOLDHEN_DEFAULT && isGoldHENFirmwareSupported(getPs4FwVersion());
}
function setGoldHENVer(value) {
    if (!isGoldHENVersionAllowed(value)) {
        alert(window.lang.unsupportedFirmware + user.ps4Fw);
        value = GOLDHEN_DEFAULT;
    }
    storage.set('GHVer', value);
}
function loadGoldHENVer() {
    var version = storage.getString('GHVer', GOLDHEN_DEFAULT);
    if (!GOLDHEN_VERSIONS[version]) version = GOLDHEN_DEFAULT;
    var radio = document.querySelector('input[name="goldhen"][value="' + version + '"]');
    if (radio) radio.checked = true;
}
function saveJbFlavor(name, value) {
    storage.set('jailbreakFlavor', value);
    var otherName = (name === 'hen') ? 'hen2' : 'hen';
    var other = document.querySelector('input[name="' + otherName + '"][value="' + value + '"]');
    if (other) other.checked = true;
    user.currentJbFlavor = value;
    chooseHEN();
}
function loadJbFlavor() {
    var flavor = user.currentJbFlavor || DEFAULT_HEN;
    ['hen', 'hen2'].forEach(function (name) {
        var radio = document.querySelector('input[name="' + name + '"][value="' + flavor + '"]');
        if (radio) radio.checked = true;
    });
}
function updateHenFlavorVisibility(fwVersion) {
    var fw = parseFloat(fwVersion);
    if (isNaN(fw)) return;
    var hideGold = !isGoldHENFirmwareSupported(fw);
    var hideNex = (fw > commonMax || fw < 4.74);
    var hidePS4 = (fw > commonMax && fw != 4.55 && fw != 4.74);
    ['goldhen-label-initial', 'goldhen-label-exploit', 'chooseGoldHEN'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) toggleVisibility(id, !hideGold);
    });
    ['nexHEN-label-initial', 'nexHEN-label-exploit'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) toggleVisibility(id, !hideNex);
    });
    ['PS4HEN-label-initial', 'PS4HEN-label-exploit'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) toggleVisibility(id, !hidePS4);
    });
    if (!hideGold) {
        // Force GoldHEN on supported firmware, including the Relapse-specific 13.02/13.50/13.52 build.
        user.currentJbFlavor = 'GoldHEN';
        storage.set('jailbreakFlavor', 'GoldHEN');
        GoldHEN();
    }
    if (hideGold) {
        // Never auto-run a non-GoldHEN fallback when the selected firmware has no verified GoldHEN payload.
        storage.set('autoJb', false);
        var inputs = document.querySelectorAll('input[name="hen"][value="PS4HEN"], input[name="hen2"][value="PS4HEN"]');
        for (var i = 0; i < inputs.length; i++) inputs[i].checked = true;
        user.currentJbFlavor = 'PS4HEN';
        storage.set('jailbreakFlavor', 'PS4HEN');
        PS4HEN();
    }
}
