"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const lodash_1 = require("lodash");
const powerHistoryFormat_1 = require("./utils/powerHistoryFormat");
const zigbee_1 = __importDefault(require("../zigbee"));
/** 水浸 (water immersion sensor)*/
class Uiid7032 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [
                {
                    capability: capability_1.Capability.POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATED_CONFIGURE_QUERY,
                    settings: {
                        resolution: {
                            permission: '01',
                            type: 'numeric',
                            value: 3600
                        },
                        uploadThresholdNode: {
                            permission: '11',
                            type: 'object'
                        }
                    }
                },
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        actions: {
                            permission: '00',
                            type: 'enum',
                            values: ['off', 'on', 'toggle', 'stay']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.INCHING,
                    permission: capability_1.Permission.CONFIGURE,
                    settings: {
                        inchingDelay: {
                            max: 3599500,
                            min: 500,
                            permission: '11',
                            type: 'numeric',
                            unit: 'ms',
                            value: 1000
                        },
                        inchingEnable: {
                            permission: '11',
                            type: 'boolean',
                            value: false
                        },
                        inchingSwitch: {
                            permission: '11',
                            type: 'enum',
                            value: 'off',
                            values: ['on', 'off']
                        }
                    }
                },
                { capability: capability_1.Capability.ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED_CONFIGURE },
                { capability: capability_1.Capability.ELECTRIC_POWER, permission: capability_1.Permission.UPDATED_QUERY },
                { capability: capability_1.Capability.VOLTAGE, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.THRESHOLD_BREAKER,
                    permission: capability_1.Permission.CONFIGURE,
                    settings: {
                        breakerAction: {
                            permission: '11',
                            type: 'enum',
                            value: 'protectedOff',
                            values: ['protectedOff', 'protectedOn']
                        },
                        supportedSetting: {
                            permission: '11',
                            type: 'object',
                            value: {
                                supported: [
                                    {
                                        name: 'lowerPower',
                                        value: {
                                            value: -1,
                                            min_range: 10,
                                            max_range: 400000
                                        }
                                    },
                                    {
                                        name: 'upperPower',
                                        value: {
                                            value: -1,
                                            min_range: 10,
                                            max_range: 400000
                                        }
                                    },
                                    {
                                        name: 'lowerElectricCurrent',
                                        value: {
                                            value: -1,
                                            min_range: 10,
                                            max_range: 1700
                                        }
                                    },
                                    {
                                        name: 'upperElectricCurrent',
                                        value: {
                                            value: -1,
                                            min_range: 10,
                                            max_range: 1700
                                        }
                                    },
                                    {
                                        name: 'lowerVoltage',
                                        value: {
                                            value: -1,
                                            min_range: 16500,
                                            max_range: 27700
                                        }
                                    },
                                    {
                                        name: 'upperVoltage',
                                        value: {
                                            value: -1,
                                            min_range: 16500,
                                            max_range: 27700
                                        }
                                    }
                                ]
                            }
                        }
                    }
                },
                { capability: capability_1.Capability.FAULT, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.LQI, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const switches = (0, lodash_1.get)(coolkitState, 'switches', null);
        let powerState = null;
        if (switches !== null) {
            powerState = (0, lodash_1.get)(switches[0], 'switch', null);
        }
        if (powerState) {
            (0, lodash_1.assign)(CUBEState, { power: { powerState } });
        }
        const today = (0, lodash_1.get)(coolkitState, 'dayKwh', null);
        const yesterday = (0, lodash_1.get)(coolkitState, 'yesterdayKwh', null);
        const current_month = (0, lodash_1.get)(coolkitState, 'monthKwh', null);
        if (today !== null) {
            (0, lodash_1.assign)(CUBEState, { 'power-consumption': { today } });
        }
        if (yesterday !== null) {
            (0, lodash_1.assign)(CUBEState, { 'power-consumption': { yesterday } });
        }
        if (current_month !== null) {
            (0, lodash_1.assign)(CUBEState, { 'power-consumption': { current_month } });
        }
        const configure = (0, lodash_1.get)(coolkitState, 'configure', null);
        if (configure !== null) {
            (0, lodash_1.assign)(CUBEState, { startup: { startup: configure[0].startup } });
        }
        const current = (0, lodash_1.get)(coolkitState, 'current', null);
        if (current !== null) {
            (0, lodash_1.assign)(CUBEState, {
                'electric-current': {
                    'electric-current': current
                }
            });
        }
        const power = (0, lodash_1.get)(coolkitState, 'power', null);
        if (power !== null) {
            (0, lodash_1.assign)(CUBEState, {
                'electric-power': {
                    'electric-power': power
                }
            });
        }
        const voltage = (0, lodash_1.get)(coolkitState, 'voltage', null);
        if (voltage !== null) {
            (0, lodash_1.assign)(CUBEState, { voltage: { voltage } });
        }
        const lqi = (0, lodash_1.get)(coolkitState, 'lqi', null);
        if (lqi !== null) {
            (0, lodash_1.assign)(CUBEState, { lqi: { lqi } });
        }
        const rssi = (0, lodash_1.get)(coolkitState, 'rssi', null);
        if (rssi !== null) {
            (0, lodash_1.assign)(CUBEState, { rssi: { rssi } });
        }
        return CUBEState;
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState) {
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = capabilities.map((item) => {
            if (item.capability === capability_1.Capability.THRESHOLD_BREAKER) {
                /** 设备是否处于保护状态 (Whether the device is protected) */
                const protectedState = (0, lodash_1.get)(coolkitState, 'protectedSet', null);
                if (protectedState !== null)
                    (0, lodash_1.set)(item, ['settings', 'breakerAction', 'value'], protectedState ? 'protectedOn' : 'protectedOff');
                /** 阈值相关 (Threshold related) */
                const supported = (0, lodash_1.get)(item, ['settings', 'supportedSetting', 'value', 'supported'], []);
                /** 有功功率下限阈值范围的最小取值 (he minimum value of the active power lower limit threshold range) */
                const pLowRangeMin = (0, lodash_1.get)(coolkitState, 'pLowRangeMin');
                /** 有功功率下限阈值范围的最大取值 (The maximum value of the active power lower limit threshold range) */
                const pLowRangeMax = (0, lodash_1.get)(coolkitState, 'pLowRangeMax');
                /** 有功功率上限阈值范围的最小取值 (The minimum value of the active power upper limit threshold range) */
                const pUpRangeMin = (0, lodash_1.get)(coolkitState, 'pUpRangeMin');
                /** 有功功率上限阈值范围的最大取值 (The maximum value of the active power upper limit threshold range) */
                const pUpRangeMax = (0, lodash_1.get)(coolkitState, 'pUpRangeMax');
                /** 电流下限阈值范围的最小取值 (The minimum value of the current lower limit threshold range) */
                const cLowRangeMin = (0, lodash_1.get)(coolkitState, 'cLowRangeMin');
                /** 电流下限阈值范围的最大取值 (The maximum value of the current lower limit threshold range) */
                const cLowRangeMax = (0, lodash_1.get)(coolkitState, 'cLowRangeMax');
                /** 电流上限阈值范围的最小取值 (The minimum value of the current upper limit threshold range) */
                const cUpRangeMin = (0, lodash_1.get)(coolkitState, 'cUpRangeMin');
                /** 电流上限阈值范围的最大取值 (The maximum value of the current upper limit threshold range) */
                const cUpRangeMax = (0, lodash_1.get)(coolkitState, 'cUpRangeMax');
                /** 电压下限阈值范围的最小取值 (The minimum value of the voltage lower limit threshold range) */
                const vLowRangeMin = (0, lodash_1.get)(coolkitState, 'vLowRangeMin');
                /** 电压下限阈值范围的最大取值 (The maximum value of the voltage lower limit threshold range) */
                const vLowRangeMax = (0, lodash_1.get)(coolkitState, 'vLowRangeMax');
                /** 电压上限阈值范围的最小取值 (The minimum value of the upper voltage threshold range) */
                const vUpRangeMin = (0, lodash_1.get)(coolkitState, 'vUpRangeMin');
                /** 电压上限阈值范围的最大取值 (The maximum value of the upper voltage threshold range) */
                const vUpRangeMax = (0, lodash_1.get)(coolkitState, 'vUpRangeMax');
                /** 阈值设置值 (Threshold setting value) */
                const overload = (0, lodash_1.get)(coolkitState, 'overload', null);
                if (!overload)
                    return item;
                supported.forEach((item) => {
                    if (item.name === 'lowerPower') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].minAP.en ? overload[0].minAP.val : -1,
                                min_range: pLowRangeMin ? pLowRangeMin : item.value.min_range,
                                max_range: pLowRangeMax ? pLowRangeMax : item.value.max_range
                            }
                        });
                    }
                    if (item.name === 'upperPower') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].maxAP.en ? overload[0].maxAP.val : -1,
                                min_range: pUpRangeMin ? pUpRangeMin : item.value.min_range,
                                max_range: pUpRangeMax ? pUpRangeMax : item.value.max_range
                            }
                        });
                    }
                    if (item.name === 'lowerElectricCurrent') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].minC.en ? overload[0].minC.val : -1,
                                min_range: cLowRangeMin ? cLowRangeMin : item.value.min_range,
                                max_range: cLowRangeMax ? cLowRangeMax : item.value.max_range
                            }
                        });
                    }
                    if (item.name === 'upperElectricCurrent') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].maxC.en ? overload[0].maxC.val : -1,
                                min_range: cUpRangeMin ? cUpRangeMin : item.value.min_range,
                                max_range: cUpRangeMax ? cUpRangeMax : item.value.max_range
                            }
                        });
                    }
                    if (item.name === 'lowerVoltage') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].minV.en ? overload[0].minV.val : -1,
                                min_range: vLowRangeMin ? vLowRangeMin : item.value.min_range,
                                max_range: vLowRangeMax ? vLowRangeMax : item.value.max_range
                            }
                        });
                    }
                    if (item.name === 'upperVoltage') {
                        (0, lodash_1.assign)(item, {
                            value: {
                                value: overload && overload[0].maxV.en ? overload[0].maxV.val : -1,
                                min_range: vUpRangeMin ? vUpRangeMin : item.value.min_range,
                                max_range: vUpRangeMax ? vUpRangeMax : item.value.max_range
                            }
                        });
                    }
                });
                (0, lodash_1.set)(item, ['settings', 'supportedSetting', 'value', 'supported'], supported);
                return item;
            }
            if (item.capability === capability_1.Capability.INCHING) {
                const pulses = (0, lodash_1.get)(coolkitState, 'pulses', null);
                if (!pulses)
                    return item;
                const pulse = (0, lodash_1.get)(pulses[0], 'pulse', null);
                const width = (0, lodash_1.get)(pulses[0], 'width', null);
                const pulseSwitch = (0, lodash_1.get)(pulses[0], 'switch', null);
                (0, lodash_1.set)(item, ['settings', 'inchingEnable', 'value'], pulse === 'on');
                (0, lodash_1.set)(item, ['settings', 'inchingDelay', 'value'], width);
                (0, lodash_1.set)(item, ['settings', 'inchingSwitch', 'value'], pulseSwitch);
                return item;
            }
            return item;
        });
        /**
         * 设备上报只支持上报带有settings字段的能力，只允许修改setting字段中的value属性
         * Device reporting only supports reporting capabilities with the settings field, and only the value attribute in the settings field is allowed to be modified
         */
        return {
            category: this.defaultCategoryAndCapabilities.category,
            capabilities
        };
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const lanState = {};
        const powerState = (0, lodash_1.get)(CUBEState, ['power', 'powerState'], null);
        if (powerState) {
            (0, lodash_1.assign)(lanState, {
                switches: [{ switch: powerState, outlet: 0 }]
            });
        }
        const startup = (0, lodash_1.get)(CUBEState, ['startup', 'startup'], null);
        if (startup) {
            (0, lodash_1.assign)(lanState, {
                configure: [
                    {
                        outlet: 0,
                        startup
                    }
                ]
            });
        }
        return lanState;
    }
    _CUBECapabilitiesToCoolkitState(capabilities) {
        const coolkitState = {};
        capabilities.forEach((item) => {
            if (item.capability === 'threshold-breaker') {
                const protectedState = (0, lodash_1.get)(item, ['settings', 'breakerAction', 'value'], null);
                // 保护模式是否开启 (Is protected mode on)
                if (protectedState) {
                    (0, lodash_1.assign)(coolkitState, {
                        protectedSet: protectedState === 'protectedOn'
                    });
                }
                const supported = (0, lodash_1.get)(item, ['settings', 'supportedSetting', 'value', 'supported'], null);
                if (supported) {
                    const overload = [{ outlet: 0 }];
                    const map = {
                        lowerPower: 'minAP',
                        upperPower: 'maxAP',
                        lowerElectricCurrent: 'minC',
                        upperElectricCurrent: 'maxC',
                        lowerVoltage: 'minV',
                        upperVoltage: 'maxV'
                    };
                    supported.forEach((supportItem) => {
                        const mapKey = map[supportItem.name];
                        const en = supportItem.value.value === -1 ? 0 : 1;
                        if (mapKey) {
                            (0, lodash_1.assign)(overload[0], {
                                [mapKey]: {
                                    en,
                                    val: en ? supportItem.value.value : supportItem.value.min_range
                                }
                            });
                        }
                    });
                    (0, lodash_1.assign)(coolkitState, {
                        overload
                    });
                }
            }
            if (item.capability === 'inching') {
                const pulses = [{ outlet: 0 }];
                const pulse = (0, lodash_1.get)(item, ['settings', 'inchingEnable', 'value'], null);
                if (pulse) {
                    (0, lodash_1.assign)(pulses[0], { pulse: pulse ? 'on' : 'off' });
                }
                const width = (0, lodash_1.get)(item, ['settings', 'inchingDelay', 'value'], null);
                if (width) {
                    (0, lodash_1.assign)(pulses[0], { width });
                }
                const pulseSwitch = (0, lodash_1.get)(item, ['settings', 'inchingSwitch', 'value'], null);
                if (pulseSwitch) {
                    (0, lodash_1.assign)(pulses[0], { switch: pulseSwitch });
                }
                (0, lodash_1.assign)(coolkitState, {
                    pulses
                });
            }
        });
        return coolkitState;
    }
    convertCubeGraphParamsToCoolkitGraphParams(params) {
        const type = (0, lodash_1.get)(params, [capability_1.Capability.POWER_CONSUMPTION, 'type'], null);
        if (!type)
            return null;
        const historyType = 'last' + type;
        return {
            getHistory: historyType
        };
    }
    convertCoolkitGraphResultToCUBEGraphResult(data, options) {
        const supportHistoryTypes = ['last168Hours', 'last180Days', 'last6Months'];
        if ((0, lodash_1.isEmpty)(data) ||
            !supportHistoryTypes.some((key) => data.hasOwnProperty(key)) ||
            !options?.historyType ||
            !supportHistoryTypes.includes(options.historyType)) {
            return null;
        }
        return {
            [capability_1.Capability.POWER_CONSUMPTION]: {
                ...(0, powerHistoryFormat_1.convertPowerHistory)(data, options.historyType)
            }
        };
    }
}
Uiid7032.uiid = uiid_1.Uiid.uiid_7032;
exports.default = Uiid7032;
//# sourceMappingURL=index.js.map