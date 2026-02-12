"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = singleStartup;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道设备的 CUBEState => coolkitState */
function singleStartup(CUBEState) {
    const coolkitState = {};
    const startup = (0, lodash_1.get)(CUBEState, [capability_1.Capability.STARTUP, 'startup'], null);
    if (startup) {
        (0, lodash_1.merge)(coolkitState, {
            startup
        });
    }
    return coolkitState;
}
//# sourceMappingURL=singleStartup.js.map