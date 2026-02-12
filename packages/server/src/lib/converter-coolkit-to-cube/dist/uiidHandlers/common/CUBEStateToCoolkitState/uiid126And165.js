"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = iHostStateToDeviceState126And165;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const lib_1 = require("../../../lib/coolkit-device-protocol/lib");
function iHostStateToDeviceState126And165(CUBEState, device, isWebSocket) {
    let deviceState = {};
    const motorControl = (0, lodash_1.get)(CUBEState, capability_1.Capability.MOTOR_CONTROL, null);
    const motorTurnObj = {
        stop: 0,
        open: 1,
        close: 2
    };
    if (motorControl) {
        (0, lodash_1.assign)(deviceState, {
            //0-电机停止；1-电机正传；2-电机反转。
            //0 The motor stops; 1 The motor rotates forward; 2 The motor rotates reversely.
            motorTurn: motorTurnObj[motorControl.motorControl]
        });
    }
    const percentage = (0, lodash_1.get)(CUBEState, capability_1.Capability.PERCENTAGE, null);
    if (percentage) {
        //局域网控制，0和100百分比的时候设备没反应
        //LAN control, the device does not respond at 0 and 100 percentages
        if (percentage.percentage === 0) {
            (0, lodash_1.assign)(deviceState, {
                motorTurn: 1
            });
            return deviceState;
        }
        if (percentage.percentage === 100) {
            (0, lodash_1.assign)(deviceState, {
                motorTurn: 2
            });
            return deviceState;
        }
        (0, lodash_1.assign)(deviceState, {
            location: 100 - percentage.percentage
        });
    }
    const toggleIdentifyObj = (0, lodash_1.get)(CUBEState, ['toggle-identify']);
    if (toggleIdentifyObj) {
        const name = Object.keys((0, lodash_1.get)(CUBEState, ['toggle-identify'], {}))[0];
        const channelIndex = Number(name) - 1;
        const proxy = (0, lib_1.controlDevice)(device, 'refreshPowerInfo', { outlet: channelIndex });
        (0, lodash_1.assign)(deviceState, proxy);
    }
    // 网络指示灯控制
    const networkLedCUBEState = (0, lodash_1.get)(CUBEState, [capability_1.Capability.NETWORK_LED]);
    if (networkLedCUBEState) {
        const networkLed = (0, lodash_1.get)(networkLedCUBEState, 'powerState');
        if (networkLed === 'on') {
            (0, lodash_1.assign)(deviceState, { sledBright: 100 });
        }
        else {
            (0, lodash_1.assign)(deviceState, { sledBright: 0 });
        }
    }
    // 设备处于websocket模式（Device is in websocket mode）
    if (isWebSocket) {
        const workMode = (0, lodash_1.get)(device, 'params.workMode', 1);
        // 1 开关，2 电机,3 电表模式（ 1 switch, 2 motor 3 Meter mode）
        if (workMode === 1) {
            // 设备处于开关模式，去掉电机控制字段（The device is in switch mode, remove the motor control field）
            deviceState = (0, lodash_1.omit)(deviceState, ['motorTurn', 'location']);
        }
        else if (workMode === 2) {
            // 设备处于电机模式，去掉开关字段（The device is in motor mode, remove the switch field）
            deviceState = (0, lodash_1.omit)(deviceState, ['switches']);
        }
        else if (workMode === 3) {
            // 设备处于电表模式，去掉所有控制字段（The device is in meter mode, with all control fields removed）
            deviceState = {};
        }
    }
    return deviceState;
}
//# sourceMappingURL=uiid126And165.js.map