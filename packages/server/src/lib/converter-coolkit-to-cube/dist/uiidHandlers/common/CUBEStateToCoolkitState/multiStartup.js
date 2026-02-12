"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = multiStartup;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道使用多通道协议的设备的 CUBEState => coolkitState */
function multiStartup(CUBEState) {
    const coolkitState = {};
    const toggleStartup = (0, lodash_1.get)(CUBEState, [capability_1.Capability.TOGGLE_STARTUP], null);
    if (toggleStartup) {
        coolkitState.configure = [];
        Object.entries(toggleStartup).forEach(([key, values]) => {
            const outlet = parseInt(key);
            if ((0, lodash_1.isNumber)(outlet)) {
                coolkitState.configure?.push({ outlet, startup: values.startup });
            }
        });
    }
    return coolkitState;
}
//# sourceMappingURL=multiStartup.js.map