'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.commonLock = commonLock;
exports.commonSpecialLocks = commonSpecialLocks;
function commonLock(controlItem) {
    const { lock } = controlItem;
    return {
        lock: lock ? 1 : 0
    };
}
function commonSpecialLocks(controlItem) {
    const { locks = [] } = controlItem;
    return {
        locks
    };
}
