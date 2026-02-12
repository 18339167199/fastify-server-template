"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getSingleMultiProtocolDeviceState;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/**
 * @description 单通道用多通道协议 (Single channel uses multi-channel protocol)
 * @export
 * @param {CUBEState} CUBEState
 * @returns {*}
 */
function getSingleMultiProtocolDeviceState(CUBEState) {
    let deviceState = {};
    const power = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER, null);
    if (power) {
        const switches = [];
        Array(4)
            .fill(null)
            .forEach((item, index) => {
            switches.push({
                switch: power.powerState,
                outlet: index
            });
        });
        deviceState = { switches };
    }
    return deviceState;
}
//# sourceMappingURL=getSingleMultiProtocolDeviceState.js.map