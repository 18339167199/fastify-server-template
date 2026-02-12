"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = singleStartup;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道设备的 coolkitState => CUBEState */
function singleStartup(deviceState) {
    const CUBEState = {};
    const startup = (0, lodash_1.get)(deviceState, 'startup', null);
    if (startup) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.STARTUP]: {
                startup: startup ?? 'off'
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=singleStartup.js.map