"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getSingleProtocolDeviceState;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** 单通道协议 CUBEState 转化成 deviceState 的方法 */
function getSingleProtocolDeviceState(CUBEState, getSwitchState = (powerState) => powerState) {
    let deviceState = {};
    const power = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER, null);
    if (power) {
        const { powerState } = power;
        deviceState = { switch: getSwitchState(powerState) };
    }
    return deviceState;
}
//# sourceMappingURL=getSingleProtocolDeviceState.js.map