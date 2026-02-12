"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const lodash_1 = require("lodash");
const lodash_2 = require("lodash");
const CUBECapabilitiesToCoolkitState_1 = __importDefault(require("../common/CUBECapabilitiesToCoolkitState"));
/** 空气质量传感器 (air quality sensor) */
class Uiid266 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.AIR_QUALITY_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.IDENTIFY, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.ALARM,
                    permission: capability_1.Permission.UPDATED_CONFIGURE,
                    settings: {
                        enable: {
                            permission: '11',
                            type: 'boolean',
                            value: true // 启用或者禁用报警
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TEMPERATURE,
                    permission: capability_1.Permission.UPDATED_CONFIGURE,
                    settings: {
                        temperatureCalibration: {
                            permission: '11',
                            step: 0.1,
                            type: 'numeric',
                            value: 0,
                            min: -100,
                            max: 100
                        },
                        temperatureUnit: {
                            permission: '11',
                            type: 'enum',
                            value: 'c',
                            values: ['c', 'f']
                        },
                        alarmThreshold: {
                            // 报警阈值
                            type: 'object',
                            permission: '11',
                            value: {
                                thresholdMax: 20, // 报警阈值上限,高于阈值上限时报警,单位:摄氏度
                                thresholdMin: 20 // 报警阈值下限,低于阈值下限时报警,单位:摄氏度
                            }
                        }
                    }
                },
                {
                    capability: capability_1.Capability.HUMIDITY,
                    permission: capability_1.Permission.UPDATED_CONFIGURE,
                    settings: {
                        humidityCalibration: {
                            // 湿度校准，可选
                            type: 'numeric',
                            permission: '11',
                            min: -100, // 最小值 可选
                            max: 100, // 最大值 可选
                            step: 0.1, // 湿度调节步长
                            value: 0 // 表示当前湿度校准值，Number类型，必选。
                        },
                        alarmThreshold: {
                            // 报警阈值
                            type: 'object',
                            permission: '11',
                            value: {
                                thresholdMax: 20, // 报警阈值上限，高于阈值上限时报警，单位：相对湿度
                                thresholdMin: 20 // 报警阈值下限，低于阈值下限时报警，单位：相对湿度
                            }
                        }
                    }
                },
                {
                    capability: capability_1.Capability.INDICATOR_LED,
                    permission: capability_1.Permission.UPDATE_UPDATED
                }
            ]
        };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        const category = this.defaultCategoryAndCapabilities.category;
        const _capabilities = (0, lodash_1.cloneDeep)(this.defaultCategoryAndCapabilities.capabilities);
        const isSupportPm10Threshold = (0, lodash_2.get)(this.deviceInfo, ['params', 'isSupportPm10Threshold'], false);
        const model = (0, lodash_2.get)(this.deviceInfo, ['productModel'], '');
        const params = coolkitState || {};
        if (model === 'SAWF-08P') {
            _capabilities.push({
                capability: capability_1.Capability.CO2,
                permission: capability_1.Permission.UPDATED_CONFIGURE,
                settings: {
                    co2Range: { type: 'numeric', permission: '01', min: 400, max: 10000 },
                    alarm_threshold: {
                        type: 'object',
                        permission: '11',
                        value: { [capability_1.AlarmThreshold.EXCELLENT]: 1000, [capability_1.AlarmThreshold.GOOD]: 1500, [capability_1.AlarmThreshold.UNHEALTHY]: 1501 }
                    }
                }
            });
        }
        else {
            const PM10Capability = {
                capability: capability_1.Capability.PM10,
                permission: capability_1.Permission.UPDATED_CONFIGURE
            };
            if (isSupportPm10Threshold) {
                // 当前设备是否支持PM10阈值配置
                PM10Capability.settings = {
                    alarm_threshold: {
                        type: 'object',
                        permission: '11',
                        value: { [capability_1.AlarmThreshold.EXCELLENT]: 40, [capability_1.AlarmThreshold.GOOD]: 70, [capability_1.AlarmThreshold.UNHEALTHY]: 71 }
                    }
                };
            }
            _capabilities.push(PM10Capability);
        }
        const thresholdConfigKeyMap = {
            [capability_1.Capability.PM25]: 'pm2Threshold',
            [capability_1.Capability.PM10]: 'pm10Threshold',
            [capability_1.Capability.CO2]: 'co2Threshold'
        };
        // 能力 settings 补充
        const capabilities = _capabilities.map((item) => {
            if (item.capability === capability_1.Capability.TEMPERATURE) {
                const tempUnit = (0, lodash_2.get)(params, 'tempUnit', null);
                if (tempUnit !== null) {
                    (0, lodash_1.set)(item, ['settings', 'temperatureUnit', 'value'], tempUnit === 0 ? 'c' : 'f');
                    const temperatureRange = (0, lodash_2.get)(item, ['settings', 'temperatureRange']);
                    (0, lodash_1.merge)(temperatureRange, {
                        max: tempUnit === 0 ? 60 : 140,
                        min: tempUnit === 0 ? -20 : -4
                    });
                }
                const tempCorrection = (0, lodash_2.get)(params, 'tempCorrection', null);
                if (tempCorrection !== null) {
                    (0, lodash_1.set)(item, ['settings', 'temperatureCalibration', 'value'], Number(tempCorrection));
                }
                const min = (0, lodash_2.get)(params, ['tempThreshold', 'min'], null);
                if (min !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarmThreshold', 'value', 'thresholdMin'], Number(min));
                }
                const max = (0, lodash_2.get)(params, ['tempThreshold', 'max'], null);
                if (max !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarmThreshold', 'value', 'thresholdMax'], Number(max));
                }
                return item;
            }
            else if (item.capability === capability_1.Capability.HUMIDITY) {
                const humCorrection = (0, lodash_2.get)(params, 'humCorrection', null);
                if (humCorrection !== null) {
                    (0, lodash_1.set)(item, ['settings', 'humidityCalibration', 'value'], Number(humCorrection));
                }
                const min = (0, lodash_2.get)(params, ['humiThreshold', 'min'], null);
                if (min !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarmThreshold', 'value', 'thresholdMin'], Number(min));
                }
                const max = (0, lodash_2.get)(params, ['humiThreshold', 'max'], null);
                if (max !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarmThreshold', 'value', 'thresholdMax'], Number(max));
                }
                return item;
            }
            else if (thresholdConfigKeyMap[item.capability]) {
                const thresholdKey = thresholdConfigKeyMap[item.capability];
                const min = (0, lodash_2.get)(params, [thresholdKey, 'min'], null);
                if (min !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarm_threshold', 'value', capability_1.AlarmThreshold.GOOD], Number(min));
                    (0, lodash_1.set)(item, ['settings', 'alarm_threshold', 'value', capability_1.AlarmThreshold.UNHEALTHY], Number(min) + 1);
                }
                const max = (0, lodash_2.get)(params, [thresholdKey, 'max'], null);
                if (max !== null) {
                    (0, lodash_1.set)(item, ['settings', 'alarm_threshold', 'value', capability_1.AlarmThreshold.EXCELLENT], Number(max));
                }
            }
            else if (item.capability === capability_1.Capability.ALARM) {
                const voiceAlarm = (0, lodash_2.get)(params, ['voiceAlarm'], null);
                if (voiceAlarm !== null) {
                    (0, lodash_1.set)(item, ['settings', 'enable', 'value'], voiceAlarm);
                }
                return item;
            }
            return item;
        });
        return {
            category,
            capabilities
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        return coolkitStateToCUBEState_1.default.airQualityMonitor(coolkitState, this.deviceInfo.productModel || '');
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        /** 指示灯状态 */
        const sensorLight = (0, lodash_2.get)(CUBEState, [capability_1.Capability.INDICATOR_LED, 'state'], null);
        if (sensorLight !== null) {
            (0, lodash_1.assign)(coolkitState, {
                sensorLight: sensorLight === 'on' ? true : false
            });
        }
        const countdown = (0, lodash_2.get)(CUBEState, [capability_1.Capability.IDENTIFY, 'countdown'], null);
        if (countdown !== null) {
            (0, lodash_1.assign)(coolkitState, {
                uiActive: countdown
            });
        }
        return coolkitState;
    }
    _CUBECapabilitiesToCoolkitState(capabilities) {
        const currentCoolkitState = this.deviceInfo.params;
        return CUBECapabilitiesToCoolkitState_1.default.airQualityMonitor(capabilities, currentCoolkitState);
    }
}
Uiid266.uiid = uiid_1.Uiid.uiid_266;
exports.default = Uiid266;
//# sourceMappingURL=index.js.map