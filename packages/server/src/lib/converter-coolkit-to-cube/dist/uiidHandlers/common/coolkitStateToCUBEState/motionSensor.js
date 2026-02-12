"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByMotionSensor;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const tools_1 = require("../utils/tools");
function deviceStateToIHostStateByMotionSensor(deviceState) {
    const MOTION_MAP = {
        0: false,
        1: true
    };
    const CUBEState = {};
    const motion = (0, lodash_1.get)(deviceState, 'motion', null);
    if (motion !== null) {
        (0, lodash_1.set)(CUBEState, [capability_1.Capability.MOTION, capability_1.Capability.MOTION], MOTION_MAP[motion]);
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
//# sourceMappingURL=motionSensor.js.map