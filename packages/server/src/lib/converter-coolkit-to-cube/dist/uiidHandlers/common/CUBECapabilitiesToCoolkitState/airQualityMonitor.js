"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CUBECapabilitiesToCoolkitStateByAirQualityMonitor;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const tools_1 = require("../utils/tools");
function CUBECapabilitiesToCoolkitStateByAirQualityMonitor(capabilities, currentCoolkitState) {
    const coolkitState = {};
    capabilities.map((item) => {
        const { capability } = item;
        if (capability === capability_1.Capability.TEMPERATURE) {
            (0, lodash_1.assign)(coolkitState, getTemperatureParams(item, currentCoolkitState));
        }
        else if (capability === capability_1.Capability.HUMIDITY) {
            (0, lodash_1.assign)(coolkitState, getHumidityVal(item, currentCoolkitState));
        }
        else if ([capability_1.Capability.PM10, capability_1.Capability.PM25, capability_1.Capability.CO2].includes(capability)) {
            (0, lodash_1.assign)(coolkitState, getPM10OrPM2OrCO2Val(item, currentCoolkitState));
        }
        else if (capability === capability_1.Capability.ALARM) {
            (0, lodash_1.assign)(coolkitState, getAlarmVal(item, currentCoolkitState));
        }
    });
    return coolkitState;
}
function getTemperatureParams(capabilityBody, currentCoolkitState) {
    const coolkitState = {};
    const tempUnit = (0, lodash_1.get)(capabilityBody, ['settings', 'temperatureUnit', 'value'], null);
    const _currentTempUnit = currentCoolkitState ? currentCoolkitState['tempUnit'] : null;
    const currentTempUnit = _currentTempUnit === 0 ? 'c' : 'f';
    if (tempUnit && currentTempUnit !== null && currentTempUnit !== tempUnit) {
        (0, lodash_1.assign)(coolkitState, {
            tempUnit: tempUnit === 'c' ? 0 : 1
        });
    }
    const tempCorrection = (0, lodash_1.get)(capabilityBody, ['settings', 'temperatureCalibration', 'value'], null);
    const _tempCorrection = currentCoolkitState ? currentCoolkitState['tempCorrection'] : null;
    if (tempCorrection !== null && _tempCorrection !== null && _tempCorrection != tempCorrection) {
        (0, lodash_1.assign)(coolkitState, { tempCorrection: String(tempCorrection) });
    }
    const alarmThresholdMax = (0, lodash_1.get)(capabilityBody, ['settings', 'alarmThreshold', 'value', 'thresholdMax'], null);
    const alarmThresholdMin = (0, lodash_1.get)(capabilityBody, ['settings', 'alarmThreshold', 'value', 'thresholdMin'], null);
    if (alarmThresholdMax !== null && alarmThresholdMin !== null) {
        (0, lodash_1.assign)(coolkitState, {
            tempThreshold: {
                max: String(alarmThresholdMax),
                min: String(alarmThresholdMin),
                minF: String((0, tools_1.getFahrenheitByCelsius)(alarmThresholdMin)),
                maxF: String((0, tools_1.getFahrenheitByCelsius)(alarmThresholdMax))
            }
        });
    }
    return coolkitState;
}
function getAlarmVal(capabilityBody, currentCoolkitState) {
    const coolkitState = {};
    const voiceAlarm = (0, lodash_1.get)(capabilityBody, ['settings', 'enable', 'value'], null);
    if (voiceAlarm !== null) {
        (0, lodash_1.assign)(coolkitState, {
            voiceAlarm
        });
    }
    return coolkitState;
}
function getHumidityVal(capabilityBody, currentCoolkitState) {
    const coolkitState = {};
    const humCorrection = (0, lodash_1.get)(capabilityBody, ['settings', 'humidityCalibration', 'value'], null);
    const _humCorrection = currentCoolkitState ? currentCoolkitState['humCorrection'] : null;
    if (humCorrection !== null && _humCorrection !== null && _humCorrection != humCorrection) {
        (0, lodash_1.assign)(coolkitState, { humCorrection: String(humCorrection) });
    }
    const reportSetting = (0, lodash_1.get)(capabilityBody, ['settings', 'reportSetting'], null);
    if (reportSetting) {
        (0, lodash_1.assign)(coolkitState, {
            humiThresholdRange: String(reportSetting.value.threshold / 100),
            humiIntervalMin: reportSetting.value.minInterval,
            humiIntervalMax: reportSetting.value.maxInterval
        });
    }
    const alarmThresholdMax = (0, lodash_1.get)(capabilityBody, ['settings', 'alarmThreshold', 'value', 'thresholdMax'], null);
    const alarmThresholdMin = (0, lodash_1.get)(capabilityBody, ['settings', 'alarmThreshold', 'value', 'thresholdMin'], null);
    if (alarmThresholdMax !== null && alarmThresholdMin !== null) {
        (0, lodash_1.assign)(coolkitState, {
            humiThreshold: {
                max: String(alarmThresholdMax),
                min: String(alarmThresholdMin)
            }
        });
    }
    return coolkitState;
}
function getPM10OrPM2OrCO2Val(capabilityBody, currentCoolkitState) {
    const coolkitState = {};
    const alarmThresholdMax = (0, lodash_1.get)(capabilityBody, ['settings', 'alarm_threshold', 'value', capability_1.AlarmThreshold.EXCELLENT], null);
    const alarmThresholdMin = (0, lodash_1.get)(capabilityBody, ['settings', 'alarm_threshold', 'value', capability_1.AlarmThreshold.GOOD], null);
    if (alarmThresholdMax !== null && alarmThresholdMin !== null) {
        (0, lodash_1.assign)(coolkitState, {
            pm2Threshold: {
                max: String(alarmThresholdMax),
                min: String(alarmThresholdMin)
            }
        });
    }
    return coolkitState;
}
//# sourceMappingURL=airQualityMonitor.js.map