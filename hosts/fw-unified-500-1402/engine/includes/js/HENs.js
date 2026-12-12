var GOLDHEN_VERSIONS = {
    'GHv2.4b18': 'goldhen_v2.4b18.bin',
    'GHv2.4b18.12': 'goldhen_v2.4b18.12.bin'
};
var GOLDHEN_DEFAULT = 'GHv2.4b18';
var GOLDHEN_LEGACY_FW = [5.05, 6.71, 6.72, 9.00, 9.60, 10.00, 10.01, 10.50, 10.70, 10.71, 11.00];
var GOLDHEN_1312_FW = [13.02, 13.04, 13.50];
var HEN_BASE_PATH = './includes/payloads/HEN/';
var DEFAULT_HEN = "GoldHEN";

function fwInList(fw, list) {
    var n = Number(parseFloat(fw));
    return list.some(function (v) { return Math.abs(v - n) < 0.001; });
}
function getGoldHENDefaultForFirmware(fw) {
    return fwInList(fw, GOLDHEN_1312_FW) ? 'GHv2.4b18.12' : GOLDHEN_DEFAULT;
}
function isGoldHENFirmwareSupported(fw) {
    return fwInList(fw, GOLDHEN_LEGACY_FW) || fwInList(fw, GOLDHEN_1312_FW);
}
function GoldHEN() {
    var fw = getPs4FwVersion();
    var preferred = getGoldHENDefaultForFirmware(fw);
    var version = storage.getString('GHVer', preferred);
    if (!isGoldHENVersionAllowed(version)) version = preferred;
    storage.set('GHVer', version);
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
    var fw = getPs4FwVersion();
    if (version === 'GHv2.4b18.12') return fwInList(fw, GOLDHEN_1312_FW);
    if (version === 'GHv2.4b18') return fwInList(fw, GOLDHEN_LEGACY_FW);
    return false;
}
function setGoldHENVer(value) {
    if (!isGoldHENVersionAllowed(value)) {
        alert(window.lang.unsupportedFirmware + user.ps4Fw);
        value = getGoldHENDefaultForFirmware(getPs4FwVersion());
    }
    storage.set('GHVer', value);
    chooseHEN();
}
function loadGoldHENVer() {
    var version = storage.getString('GHVer', getGoldHENDefaultForFirmware(getPs4FwVersion()));
    if (!isGoldHENVersionAllowed(version)) version = getGoldHENDefaultForFirmware(getPs4FwVersion());
    storage.set('GHVer', version);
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
    var fw = getPs4FwVersion();
    var forceGoldHEN = fwInList(fw, GOLDHEN_1312_FW);
    var flavor = forceGoldHEN ? 'GoldHEN' : (user.currentJbFlavor || DEFAULT_HEN);
    user.currentJbFlavor = flavor;
    if (forceGoldHEN) storage.set('jailbreakFlavor', 'GoldHEN');
    ['hen', 'hen2'].forEach(function (name) {
        var radio = document.querySelector('input[name="' + name + '"][value="' + flavor + '"]');
        if (radio) radio.checked = true;
    });
    chooseHEN();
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
    if (hideGold) {
        var inputs = document.querySelectorAll('input[name="hen"][value="PS4HEN"], input[name="hen2"][value="PS4HEN"]');
        for (var i = 0; i < inputs.length; i++) inputs[i].checked = true;
        user.currentJbFlavor = 'PS4HEN';
        storage.set('jailbreakFlavor', 'PS4HEN');
        PS4HEN();
    }
}
