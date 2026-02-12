"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const lodash_1 = require("lodash");
/** 窗帘 (curtain)*/
class Uiid258 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CURTAIN,
            capabilities: [
                { capability: capability_1.Capability.MOTOR_CONTROL, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.MOTOR_REVERSE, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.MOTOR_CLB,
                    permission: capability_1.Permission.UPDATE_UPDATED_CONFIGURE,
                    settings: {
                        // 全开补偿时间 可选
                        allOpenTimeOffset: {
                            type: 'numeric',
                            permission: '11',
                            min: 0, // 补偿时间最小值单位【毫秒】。
                            max: 120000, // 补偿时间最大值【毫秒】。
                            value: 1000, // 全关补偿时间，单位【毫秒】。可选。
                            step: 500
                        }
                    }
                },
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
                }
            ]
        };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = capabilities.map((item) => {
            if (item.capability === capability_1.Capability.MOTOR_CLB) {
                const fullCompTime = (0, lodash_1.get)(coolkitState, ['fullCompTime']);
                if (fullCompTime && fullCompTime.enable) {
                    (0, lodash_1.set)(item, ['settings', 'allOpenTimeOffset', 'value'], fullCompTime.time);
                }
                return item;
            }
            return item;
        });
        return { capabilities, category: this.defaultCategoryAndCapabilities.category };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        const CUBEState = coolkitStateToCUBEState_1.default.curtain(coolkitState);
        const SWITCH_MODE_REVERSE = {
            1: 'FOLLOW',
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
                    motorClb: calibState === 1 ? 'calibrated' : 'uncalibrated'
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
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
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
            FOLLOW: 1,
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
                calibration: CALIBRATION_STATUE[motorClb.motorClb] || 0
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
        const switchReverse = (0, lodash_1.get)(CUBEState, [capability_1.Capability.SWITCH_MODE, 'switchReverse'], null);
        if (switchReverse !== null) {
            (0, lodash_1.assign)(deviceState, {
                switchReverse: true
            });
        }
        const backlight = (0, lodash_1.get)(CUBEState, [capability_1.Capability.BACKLIGHT_LED, 'powerState'], null);
        if (backlight !== null) {
            (0, lodash_1.assign)(deviceState, { backlight });
        }
        return deviceState;
    }
    _CUBECapabilitiesToCoolkitState(capabilities) {
        const coolkitState = {};
        capabilities.forEach((item) => {
            if (item.capability === capability_1.Capability.MOTOR_CLB) {
                const allOpenTimeOffsetVal = (0, lodash_1.get)(item, ['settings', 'allOpenTimeOffset', 'value'], null);
                if (allOpenTimeOffsetVal !== null) {
                    (0, lodash_1.assign)(coolkitState, {
                        fullCompTime: {
                            enable: true,
                            time: allOpenTimeOffsetVal
                        }
                    });
                }
            }
        });
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false } = options ?? {};
        if (!isInLan)
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        let path;
        if (state) {
            const coolkitState = this._CUBEStateToCoolkitState(state, options);
            const setclose = (0, lodash_1.get)(coolkitState, 'setclose');
            if (setclose)
                path = device_1.ControlPath.SET_CLOSE;
            path = device_1.ControlPath.SWITCH;
            return [
                {
                    path,
                    state: coolkitState
                }
            ];
        }
        return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
    }
}
Uiid258.uiid = uiid_1.Uiid.uiid_258;
exports.default = Uiid258;
//# sourceMappingURL=index.js.map