"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = incrementKeys;
/** 将toggle里的通道key加一 (Add one to the channel key in the toggle) */
function incrementKeys(obj) {
    const result = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const newKey = parseInt(key) + 1;
            result[newKey] = obj[key];
        }
    }
    return result;
}
//# sourceMappingURL=incrementKeys.js.map