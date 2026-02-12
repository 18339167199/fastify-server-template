"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getMultiProtocolDeviceState;
const capability_1 = require("../../../types/cube/capability");
const lodash_1 = require("lodash");
/**公共逻辑：转化多通道设备的能力状态 */
function getMultiProtocolDeviceState(CUBEState) {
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
    else {
        const toggleObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.TOGGLE, null);
        if (toggleObj) {
            const switches = [];
            for (const toggleIndex in toggleObj) {
                switches.push({
                    switch: toggleObj[toggleIndex].toggleState,
                    outlet: Number(toggleIndex) - 1
                });
            }
            deviceState = { switches };
        }
    }
    return deviceState;
}
//# sourceMappingURL=getMultiProtocolDeviceState.js.map