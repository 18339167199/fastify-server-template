"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = singleMultiStartup;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道使用多通道协议设备的 coolkitState => CUBEState */
function singleMultiStartup(deviceState) {
    const CUBEState = {};
    const configure = (0, lodash_1.get)(deviceState, 'configure', null);
    if (configure) {
        const { startup } = configure[0];
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.STARTUP]: {
                startup
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=singleMultiStartup.js.map