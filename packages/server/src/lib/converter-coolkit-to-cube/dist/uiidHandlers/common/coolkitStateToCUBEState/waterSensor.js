"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByWaterSensor;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const tools_1 = require("../utils/tools");
function deviceStateToIHostStateByWaterSensor(deviceState) {
    const CUBEState = {};
    const water = (0, lodash_1.get)(deviceState, 'water', null);
    if (water !== null) {
        (0, lodash_1.set)(CUBEState, [capability_1.Capability.WATER_LEAK, 'waterLeak'], water === 1);
    }
    const battery = (0, lodash_1.get)(deviceState, 'battery', null);
    if (battery !== null) {
        (0, lodash_1.merge)(CUBEState, {
            battery: {
                battery: (0, tools_1.toIntNumber)(battery)
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=waterSensor.js.map