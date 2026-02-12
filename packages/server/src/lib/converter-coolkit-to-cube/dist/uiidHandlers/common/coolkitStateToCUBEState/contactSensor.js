"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByContactSensor;
const capability_1 = require("../../../types/cube/capability");
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
function deviceStateToIHostStateByContactSensor(deviceState) {
    // 门窗传感器：0关闭，1开门 (Door and window sensor: 0 to close, 1 to open the door)
    // iHost 门窗传感器 detected，false关闭，1打开 (iHost door and window sensor detected, false to turn off, 1 to turn on)
    const DOOR_SENSOR_LOCK_MAP = {
        0: false,
        1: true
    };
    const CUBEState = {};
    const lockStatus = (0, lodash_1.get)(deviceState, 'lock', null);
    if (lockStatus !== null && [0, 1].includes(lockStatus)) {
        (0, lodash_1.set)(CUBEState, [capability_1.Capability.CONTACT, capability_1.Capability.CONTACT], DOOR_SENSOR_LOCK_MAP[lockStatus]);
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
//# sourceMappingURL=contactSensor.js.map