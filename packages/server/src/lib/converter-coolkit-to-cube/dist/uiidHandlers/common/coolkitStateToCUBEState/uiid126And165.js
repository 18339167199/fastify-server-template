"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateBy126And165;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
const capability_1 = require("../../../types/cube/capability");
/** 多通道设备 126、165 生成 CUBEState 方法 */
function deviceStateToIHostStateBy126And165(eWeLinkDeviceData, deviceState, toggleLength) {
    // const CUBEState = getMultiProtocolIHostState(deviceState as IDeviceStateMultipleSwitch, toggleLength);
    const CUBEState = {};
    const currLocation = (0, lodash_1.get)(deviceState, 'currLocation', null);
    if (currLocation !== null) {
        (0, lodash_1.assign)(CUBEState, {
            percentage: {
                percentage: 100 - currLocation
            }
        });
    }
    const motorTurn = (0, lodash_1.get)(deviceState, 'motorTurn', null); //0-电机停止；1-电机正传；2-电机反转 (0:Motor stops; 1:Motor forwards; 2:Motor reverses)
    const motorTurnArr = ['stop', 'open', 'close'];
    if (motorTurn !== null) {
        (0, lodash_1.assign)(CUBEState, {
            'motor-control': {
                motorControl: motorTurnArr[motorTurn]
            }
        });
    }
    const calibState = (0, lodash_1.get)(deviceState, 'calibState', null);
    if (calibState !== null) {
        (0, lodash_1.assign)(CUBEState, {
            //normal 表示正常模式（已校准），calibration 表示正在校准。
            //normal Indicates normal mode (calibrated），calibration Indicates calibration is in progress。
            'motor-clb': {
                motorClb: calibState === 0 ? 'calibration' : 'normal'
            }
        });
    }
    const lanWorkMode = (0, lodash_1.get)(deviceState, 'workMode', null);
    const eWeLinkWorkMode = (0, lodash_1.get)(eWeLinkDeviceData, ['params', 'workMode'], null);
    const workMode = lanWorkMode ?? eWeLinkWorkMode;
    // 为开关模式添加有功功率、无功功率、视在功率、电流、电压。
    if (workMode === 1) {
        const channelList = [0, 1];
        channelList.forEach((channel) => {
            const name = channel + 1;
            // 电流 (Electric current)
            const current = (0, lodash_1.get)(deviceState, `current_0${channel}`, null);
            if (current !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-current': {
                        [name]: {
                            electricCurrent: (0, tools_1.toIntNumber)(current, 2)
                        }
                    }
                });
            }
            // 电压 (Voltage)
            const voltage = (0, lodash_1.get)(deviceState, `voltage_0${channel}`, null);
            if (voltage !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-voltage': {
                        [name]: {
                            voltage: (0, tools_1.toIntNumber)(voltage, 2)
                        }
                    }
                });
            }
            // 有功功率 (Active power)
            const actPow = (0, lodash_1.get)(deviceState, `actPow_0${channel}`, null);
            if (actPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            electricPower: (0, tools_1.toIntNumber)(actPow, 2)
                        }
                    }
                });
            }
            // 无功功率 (reactive power)
            const reactPow = (0, lodash_1.get)(deviceState, `reactPow_0${channel}`, null);
            if (reactPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            reactivePower: (0, tools_1.toIntNumber)(reactPow, 2)
                        }
                    }
                });
            }
            // 视在功率 (Apparent power)
            const apparentPow = (0, lodash_1.get)(deviceState, `apparentPow_0${channel}`, null);
            if (apparentPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            apparentPower: (0, tools_1.toIntNumber)(apparentPow, 2)
                        }
                    }
                });
            }
        });
    }
    if (workMode !== 1) {
        CUBEState.toggle && delete CUBEState.toggle;
        CUBEState['toggle-electric-current'] && delete CUBEState['toggle-electric-current'];
        CUBEState['toggle-voltage'] && delete CUBEState['toggle-voltage'];
        CUBEState['toggle-electric-power'] && delete CUBEState['toggle-electric-power'];
    }
    else {
        CUBEState.percentage && delete CUBEState.percentage;
        CUBEState['motor-control'] && delete CUBEState['motor-control'];
        CUBEState['motor-clb'] && delete CUBEState['motor-clb'];
    }
    if ((0, lodash_1.isEmpty)(CUBEState?.toggle)) {
        CUBEState.toggle && delete CUBEState.toggle;
    }
    const sledBright = (0, lodash_1.get)(deviceState, 'sledBright') ?? (0, lodash_1.get)(eWeLinkDeviceData, ['params', 'sledBright']);
    (0, lodash_1.assign)(CUBEState, {
        [capability_1.Capability.NETWORK_LED]: {
            powerState: sledBright ? 'on' : 'off'
        }
    });
    return CUBEState;
}
//# sourceMappingURL=uiid126And165.js.map