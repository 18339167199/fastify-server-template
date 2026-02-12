'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.deviceType = exports.groupType = void 0;
exports.getDefaultSwitches = getDefaultSwitches;
exports.getDefaultInching = getDefaultInching;
exports.getDefaultStartup = getDefaultStartup;
exports.getDefaultRelaySeparation = getDefaultRelaySeparation;
exports.groupType = [3, 4, 7];
exports.deviceType = [1, 2, 5, 6];
function getDefaultSwitches(length = 4, action = 'off') {
    return {
        switches: Array.from({ length }, (v, k) => ({ switch: action, outlet: k }))
    };
}
function getDefaultInching(length = 4, action = 'off', width = 500) {
    return {
        pulses: Array.from({ length }, (v, k) => ({ pulse: action, width, outlet: k }))
    };
}
function getDefaultStartup(length = 4, action = 'off') {
    return {
        configure: Array.from({ length }, (v, k) => ({ startup: action, outlet: k }))
    };
}
function getDefaultRelaySeparation(length = 4, action = 0) {
    return {
        relaySeparations: Array.from({ length }, (v, k) => ({ enable: action, outlet: k }))
    };
}
