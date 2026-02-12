"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = iHostStateToDeviceStateCurtain;
const capability_1 = require("../../../types/cube/capability");
const lodash_1 = require("lodash");
/** 窗帘相关 zigbee 设备控制生成 deviceState 的通用方法 */
function iHostStateToDeviceStateCurtain(CUBEState) {
    const MOTOR_CONTROL_MAP = {
        open: 'open',
        close: 'close',
        stop: 'pause'
    };
    const deviceState = {};
    const percentage = (0, lodash_1.get)(CUBEState, [capability_1.Capability.PERCENTAGE]);
    if (percentage) {
        (0, lodash_1.assign)(deviceState, {
            openPercent: percentage.percentage
        });
    }
    const motorControl = (0, lodash_1.get)(CUBEState, [capability_1.Capability.MOTOR_CONTROL]);
    if (motorControl) {
        (0, lodash_1.assign)(deviceState, {
            curtainAction: MOTOR_CONTROL_MAP[motorControl.motorControl]
        });
    }
    return deviceState;
}
//# sourceMappingURL=curtain.js.map