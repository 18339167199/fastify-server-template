"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const lodash_1 = require("lodash");
const zigbee_1 = __importDefault(require("../zigbee"));
const defaultCategoryAndCapabilities = {
    category: [category_1.Category.TEMPERATURE_AND_HUMIDITY_SENSOR, category_1.Category.TEMPERATURE_SENSOR],
    capabilities: {
        [category_1.Category.TEMPERATURE_AND_HUMIDITY_SENSOR]: [
            { capability: capability_1.Capability.BATTERY, permission: capability_1.Permission.UPDATED },
            {
                capability: capability_1.Capability.TEMPERATURE,
                permission: capability_1.Permission.UPDATED_CONFIGURE,
                settings: {
                    reportSetting: {
                        permission: '11',
                        type: 'object',
                        value: {
                            maxInterval: 3600,
                            minInterval: 5,
                            threshold: 0.5
                        }
                    },
                    temperatureCalibration: {
                        permission: '11',
                        step: 0.1,
                        type: 'numeric',
                        value: 0,
                        min: -100,
                        max: 100
                    },
                    temperatureRange: {
                        max: 60,
                        min: -20,
                        permission: '01',
                        type: 'numeric'
                    },
                    temperatureUnit: {
                        permission: '11',
                        type: 'enum',
                        value: 'c',
                        values: ['c', 'f']
                    }
                }
            },
            {
                capability: capability_1.Capability.HUMIDITY,
                permission: capability_1.Permission.UPDATED_CONFIGURE,
                settings: {
                    humidityRange: {
                        type: 'numeric',
                        permission: '01',
                        min: 0,
                        max: 100
                    },
                    reportSetting: {
                        // 上报设置
                        type: 'object',
                        permission: '11',
                        value: {
                            maxInterval: 3600, // 最大上报周期，没超过上报阈值时固定上报时间，单位：秒, 可选
                            minInterval: 5, // 最小上报周期，达到上报阈值后最快上报时间，单位：秒, 可选
                            threshold: 3 // 上报阈值，100代表变化为正负%1时上报, 可选
                        }
                    },
                    humidityCalibration: {
                        // 湿度校准，可选
                        type: 'numeric',
                        permission: '11',
                        min: -100, // 最小值 可选
                        max: 100, // 最大值 可选
                        step: 0.1, // 湿度调节步长
                        value: 0 // 表示当前湿度校准值，Number类型，必选。
                    }
                }
            },
            { capability: capability_1.Capability.IDENTIFY, permission: capability_1.Permission.UPDATED },
            { capability: capability_1.Capability.LQI, permission: capability_1.Permission.UPDATED },
            { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
        ],
        [category_1.Category.TEMPERATURE_SENSOR]: [
            { capability: capability_1.Capability.BATTERY, permission: capability_1.Permission.UPDATED },
            {
                capability: capability_1.Capability.TEMPERATURE,
                permission: capability_1.Permission.UPDATED_CONFIGURE,
                settings: {
                    reportSetting: {
                        permission: '11',
                        type: 'object',
                        value: {
                            maxInterval: 3600,
                            minInterval: 5,
                            threshold: 0.5
                        }
                    },
                    temperatureCalibration: {
                        permission: '11',
                        step: 0.1,
                        type: 'numeric',
                        value: 0,
                        min: -100,
                        max: 100
                    },
                    temperatureRange: {
                        max: 60,
                        min: -20,
                        permission: '01',
                        type: 'numeric'
                    },
                    temperatureUnit: {
                        permission: '11',
                        type: 'enum',
                        value: 'c',
                        values: ['c', 'f']
                    }
                }
            },
            { capability: capability_1.Capability.IDENTIFY, permission: capability_1.Permission.UPDATED },
            { capability: capability_1.Capability.LQI, permission: capability_1.Permission.UPDATED },
            { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
        ]
    }
};
/** SNZB 防水 温度/温湿度传感器 (SNZB waterproof temperature/temperature and humidity sensor)*/
class Uiid7033 extends zigbee_1.default {
    constructor(device) {
        super(device);
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState) {
        const productModel = (0, lodash_1.get)(this.device, 'productModel', null);
        const { capabilities } = defaultCategoryAndCapabilities;
        const category = productModel === 'SNZB-02LD' ? category_1.Category.TEMPERATURE_SENSOR : category_1.Category.TEMPERATURE_AND_HUMIDITY_SENSOR;
        let currentCap = capabilities[category];
        currentCap = currentCap.map((item) => {
            if (item.capability === capability_1.Capability.TEMPERATURE) {
                const tempUnit = (0, lodash_1.get)(coolkitState, 'tempUnit', null);
                if (tempUnit !== null) {
                    (0, lodash_1.set)(item, ['settings', 'temperatureUnit', 'value'], tempUnit === 0 ? 'c' : 'f');
                    const temperatureRange = (0, lodash_1.get)(item, ['settings', 'temperatureRange']);
                    (0, lodash_1.merge)(temperatureRange, {
                        max: tempUnit === 0 ? 60 : 140,
                        min: tempUnit === 0 ? -20 : -4
                    });
                }
                const tempCorrection = (0, lodash_1.get)(coolkitState, 'tempCorrection', null);
                if (tempCorrection !== null) {
                    (0, lodash_1.set)(item, ['settings', 'temperatureCalibration', 'value'], Number(tempCorrection));
                }
                const tempThresholdRange = (0, lodash_1.get)(coolkitState, 'tempThresholdRange', null);
                const tempIntervalMin = (0, lodash_1.get)(coolkitState, 'tempIntervalMin', null);
                const tempIntervalMax = (0, lodash_1.get)(coolkitState, 'tempIntervalMax', null);
                if (tempThresholdRange !== null && tempIntervalMin !== null && tempIntervalMax !== null) {
                    (0, lodash_1.set)(item, ['settings', 'reportSetting', 'value'], {
                        maxInterval: tempIntervalMax,
                        minInterval: tempIntervalMin,
                        threshold: Number(tempThresholdRange) * 100
                    });
                }
                return item;
            }
            if (item.capability === capability_1.Capability.HUMIDITY) {
                const humCorrection = (0, lodash_1.get)(coolkitState, 'humCorrection', null);
                if (humCorrection) {
                    (0, lodash_1.set)(item, ['settings', 'humidityCalibration', 'value'], Number(humCorrection));
                }
                const humiThresholdRange = (0, lodash_1.get)(coolkitState, 'humiThresholdRange', null);
                const humiIntervalMin = (0, lodash_1.get)(coolkitState, 'humiIntervalMin', null);
                const humiIntervalMax = (0, lodash_1.get)(coolkitState, 'humiIntervalMax', null);
                if (humiThresholdRange !== null && humiIntervalMin !== null && humiIntervalMax !== null) {
                    (0, lodash_1.set)(item, ['settings', 'reportSetting', 'value'], {
                        maxInterval: humiIntervalMax,
                        minInterval: humiIntervalMin,
                        threshold: Number(humiThresholdRange) * 100
                    });
                }
                return item;
            }
            return item;
        });
        return {
            category,
            capabilities: currentCap
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const tempUnit = (0, lodash_1.get)(coolkitState, 'tempUnit', null);
        const temperature = (0, lodash_1.get)(coolkitState, 'temperature', null);
        if (tempUnit !== null && temperature !== null) {
            (0, lodash_1.assign)(CUBEState, {
                temperature: {
                    temperature: Number(temperature)
                }
            });
        }
        const humidity = (0, lodash_1.get)(coolkitState, 'humidity', null);
        if (humidity !== null) {
            (0, lodash_1.assign)(CUBEState, {
                humidity: {
                    humidity: Number(humidity)
                }
            });
        }
        const battery = (0, lodash_1.get)(coolkitState, 'battery', null);
        if (battery !== null) {
            (0, lodash_1.assign)(CUBEState, {
                battery: { battery }
            });
        }
        const lqi = (0, lodash_1.get)(coolkitState, 'lqi', null);
        if (lqi !== null) {
            (0, lodash_1.assign)(CUBEState, { lqi: { lqi } });
        }
        const rssi = (0, lodash_1.get)(coolkitState, 'rssi', null);
        if (rssi !== null) {
            (0, lodash_1.assign)(CUBEState, { rssi: { rssi } });
        }
        const key = (0, lodash_1.get)(coolkitState, 'key', null);
        if (key !== null) {
            (0, lodash_1.assign)(CUBEState, { identify: { identify: key === 0 } });
        }
        return CUBEState;
    }
    _CUBECapabilitiesToCoolkitState(capabilities) {
        const params = {};
        capabilities.forEach((item) => {
            if (item.capability === 'temperature') {
                const tempUnit = (0, lodash_1.get)(item, ['settings', 'temperatureUnit', 'value'], null);
                if (tempUnit) {
                    (0, lodash_1.assign)(params, {
                        tempUnit: tempUnit === 'c' ? 0 : 1
                    });
                }
                const tempCorrection = (0, lodash_1.get)(item, ['settings', 'temperatureCalibration', 'value'], null);
                if (tempCorrection !== null) {
                    (0, lodash_1.assign)(params, { tempCorrection: String(tempCorrection) });
                }
                const reportSetting = (0, lodash_1.get)(item, ['settings', 'reportSetting'], null);
                if (reportSetting) {
                    (0, lodash_1.assign)(params, {
                        tempThresholdRange: String(reportSetting.value.threshold / 100),
                        tempIntervalMin: reportSetting.value.minInterval,
                        tempIntervalMax: reportSetting.value.maxInterval
                    });
                }
            }
            if (item.capability === 'humidity') {
                const humCorrection = (0, lodash_1.get)(item, ['settings', 'humidityCalibration', 'value'], null);
                if (humCorrection !== null) {
                    (0, lodash_1.assign)(params, { humCorrection: String(humCorrection) });
                }
                const reportSetting = (0, lodash_1.get)(item, ['settings', 'reportSetting'], null);
                if (reportSetting) {
                    (0, lodash_1.assign)(params, {
                        humiThresholdRange: String(reportSetting.value.threshold / 100),
                        humiIntervalMin: reportSetting.value.minInterval,
                        humiIntervalMax: reportSetting.value.maxInterval
                    });
                }
            }
        });
        return params;
    }
}
Uiid7033.uiid = uiid_1.Uiid.uiid_7033;
exports.default = Uiid7033;
//# sourceMappingURL=index.js.map