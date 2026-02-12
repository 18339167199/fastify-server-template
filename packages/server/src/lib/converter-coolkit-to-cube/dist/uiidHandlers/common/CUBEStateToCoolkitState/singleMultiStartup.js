"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = singleMultiStartup;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道使用多通道协议的设备的 CUBEState => coolkitState */
function singleMultiStartup(CUBEState) {
    const coolkitState = {};
    const startup = (0, lodash_1.get)(CUBEState, [capability_1.Capability.STARTUP, 'startup'], null);
    const configure = Array.from({ length: 4 }, (_, index) => {
        return { outlet: index, startup: index === 0 ? startup : 'off' };
    });
    if (startup) {
        (0, lodash_1.merge)(coolkitState, {
            configure
        });
    }
    return coolkitState;
}
//# sourceMappingURL=singleMultiStartup.js.map