"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const zigbee_1 = __importDefault(require("../zigbee"));
/** Zigbee窗帘DIY改装件 (Zigbee Curtain DIY Modification Parts)*/
class Uiid7034 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CURTAIN,
            capabilities: [
                { capability: capability_1.Capability.MOTOR_CONTROL, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.MOTOR_REVERSE, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.MOTOR_CLB, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.SWITCH_MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        supportedModes: {
                            type: 'enum',
                            permission: '01',
                            values: [
                                'PULSE', // 脉冲触发模式
                                'EDGE', // 边缘触发模式
                                'FOLLOW', // 跟随模式
                                'DIMMER', // 分段调光模式
                                'FLEXIBLE', // 灵动模式
                                'OFF' // 关闭所有模式
                            ]
                        }
                    }
                },
                { capability: capability_1.Capability.FAULT, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.PERCENTAGE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        percentageRange: {
                            permission: '01',
                            type: 'numeric',
                            min: 0,
                            max: 100,
                            step: 5
                        }
                    }
                },
                { capability: capability_1.Capability.LQI, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = coolkitStateToCUBEState_1.default.curtain(coolkitState);
        const SWITCH_MODE_REVERSE = {
            2: 'EDGE',
            3: 'PULSE'
        };
        const MOTOR_CONTROL_MAP = {
            on: 'open',
            off: 'close',
            pause: 'stop'
        };
        const calibState = (0, lodash_1.get)(coolkitState, 'calibState', null);
        if (calibState !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'motor-clb': {
                    motorClb: calibState === 1 ? 'normal' : 'calibration'
                }
            });
        }
        const motorDir = (0, lodash_1.get)(coolkitState, 'motorDir', null);
        if (motorDir !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'motor-reverse': {
                    motorReverse: motorDir !== 'reverse'
                }
            });
        }
        const battery = (0, lodash_1.get)(coolkitState, 'battery', null);
        if (battery !== null) {
            (0, lodash_1.merge)(CUBEState, {
                battery: {
                    battery
                }
            });
        }
        const setclose = (0, lodash_1.get)(coolkitState, 'setclose', null);
        if (setclose !== null) {
            (0, lodash_1.merge)(CUBEState, {
                percentage: {
                    percentage: setclose
                }
            });
        }
        const motorControl = (0, lodash_1.get)(coolkitState, 'switch', null);
        if (motorControl !== null && typeof motorControl === 'string') {
            (0, lodash_1.merge)(CUBEState, {
                'motor-control': {
                    motorControl: MOTOR_CONTROL_MAP[motorControl]
                }
            });
        }
        const swMode = (0, lodash_1.get)(coolkitState, 'swMode', null);
        if (swMode !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'switch-mode': {
                    switchMode: SWITCH_MODE_REVERSE[swMode]
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const MOTOR_CONTROL_MAP = {
            open: 'on',
            close: 'off',
            stop: 'pause'
        };
        const CALIBRATION_STATUE = {
            calibrate: 1,
            calibrated: 2,
            'auto-calibrate': 3,
            'auto-calibrated': 4
        };
        const SWITCH_MODE = {
            EDGE: 2,
            PULSE: 3
        };
        const deviceState = {};
        const percentage = (0, lodash_1.get)(CUBEState, capability_1.Capability.PERCENTAGE);
        if (percentage) {
            (0, lodash_1.assign)(deviceState, {
                setclose: percentage.percentage
            });
        }
        const motorControl = (0, lodash_1.get)(CUBEState, capability_1.Capability.MOTOR_CONTROL);
        if (motorControl) {
            (0, lodash_1.assign)(deviceState, {
                switch: MOTOR_CONTROL_MAP[motorControl.motorControl]
            });
        }
        const motorClb = (0, lodash_1.get)(CUBEState, capability_1.Capability.MOTOR_CLB);
        if (motorClb) {
            (0, lodash_1.assign)(deviceState, {
                calibration: CALIBRATION_STATUE[motorClb.motorClb] || 1
            });
        }
        const motorReverse = (0, lodash_1.get)(CUBEState, [capability_1.Capability.MOTOR_REVERSE, 'motorReverse'], null);
        if (motorReverse !== null) {
            (0, lodash_1.assign)(deviceState, {
                motorDir: motorReverse ? 'forward' : 'reverse'
            });
        }
        const switchMode = (0, lodash_1.get)(CUBEState, [capability_1.Capability.SWITCH_MODE, 'switchMode'], null);
        if (switchMode !== null) {
            (0, lodash_1.assign)(deviceState, {
                swMode: SWITCH_MODE[switchMode]
            });
        }
        return deviceState;
    }
}
Uiid7034.uiid = uiid_1.Uiid.uiid_7034;
exports.default = Uiid7034;
//# sourceMappingURL=index.js.map