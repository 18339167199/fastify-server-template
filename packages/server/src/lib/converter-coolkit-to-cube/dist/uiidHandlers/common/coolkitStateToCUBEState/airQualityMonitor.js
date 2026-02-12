"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = coolkitStateToCUBEStateByAirQualityMonitor;
const capability_1 = require("../../../types/cube/capability");
const lodash_1 = require("lodash");
function coolkitStateToCUBEStateByAirQualityMonitor(deviceState, productModel) {
    const CUBEState = {};
    const co2 = (0, lodash_1.get)(deviceState, 'co2', null);
    if (co2 !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.CO2]: {
                co2: co2
            }
        });
    }
    const pm2_5 = (0, lodash_1.get)(deviceState, 'pm2_5', null);
    if (pm2_5 !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.PM25]: {
                pm25: pm2_5
            }
        });
    }
    const pm10 = (0, lodash_1.get)(deviceState, 'pm10', null);
    if (pm10 !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.PM10]: {
                pm10: pm10
            }
        });
    }
    const temperature = (0, lodash_1.get)(deviceState, 'temperature', null);
    if (temperature !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.TEMPERATURE]: {
                temperature: Number(temperature)
            }
        });
    }
    const humidity = (0, lodash_1.get)(deviceState, 'humidity', null);
    if (humidity !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.HUMIDITY]: {
                humidity: Number(humidity)
            }
        });
    }
    /** 报警状态 */
    const alarmVal = getAlarmVal(deviceState, productModel);
    (0, lodash_1.merge)(CUBEState, {
        [capability_1.Capability.ALARM]: {
            alarm: alarmVal
        }
    });
    const sensorLight = (0, lodash_1.get)(deviceState, 'sensorLight', null);
    if (sensorLight !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.INDICATOR_LED]: {
                state: sensorLight ? 'on' : 'off'
            }
        });
    }
    const uiActive = (0, lodash_1.get)(deviceState, 'uiActive', null);
    if (uiActive !== null) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.IDENTIFY]: {
                countdown: uiActive
            }
        });
    }
    return CUBEState;
}
/** 根据当前值与阈值判断设备是否处于异常状态（报警） */
function getAlarmVal(deviceState, productModel) {
    const temperature = (0, lodash_1.get)(deviceState, 'temperature', null);
    const temperatureF = (0, lodash_1.get)(deviceState, 'temperatureF', null);
    const tempMax = (0, lodash_1.get)(deviceState, 'tempThreshold.max', null);
    const tempMin = (0, lodash_1.get)(deviceState, 'tempThreshold.min', null);
    const tempMaxF = (0, lodash_1.get)(deviceState, 'tempThreshold.maxF', null);
    const tempMinF = (0, lodash_1.get)(deviceState, 'tempThreshold.minF', null);
    const tempUnit = (0, lodash_1.get)(deviceState, 'tempUnit', null);
    let tempAlarm = false;
    if (temperature !== null && tempMax !== null && tempMin !== null && tempUnit !== null) {
        if (tempUnit === 0) {
            if (Number(temperature) >= Number(tempMax) || Number(temperature) <= Number(tempMin)) {
                tempAlarm = true;
            }
        }
        else {
            if (Number(temperatureF) >= Number(tempMaxF) || Number(temperatureF) <= Number(tempMinF)) {
                tempAlarm = true;
            }
        }
    }
    const humidity = (0, lodash_1.get)(deviceState, 'humidity', null);
    const humidityMax = (0, lodash_1.get)(deviceState, 'humiThreshold.max', null);
    const humidityMin = (0, lodash_1.get)(deviceState, 'humiThreshold.min', null);
    let humidityAlarm = false;
    if (humidity !== null && humidityMax !== null && humidityMin !== null) {
        if (Number(humidity) >= Number(humidityMax) || Number(humidity) <= Number(humidityMin)) {
            humidityAlarm = true;
        }
    }
    let co2Alarm = false;
    let pm2_5Alarm = false;
    if (productModel === 'SAWF-08P') {
        const co2 = (0, lodash_1.get)(deviceState, 'co2', null);
        const co2Max = (0, lodash_1.get)(deviceState, 'co2Threshold.max', null);
        if (co2 !== null && co2Max !== null) {
            if (Number(co2) >= Number(co2Max)) {
                co2Alarm = true;
            }
        }
    }
    else {
        const pm2_5 = (0, lodash_1.get)(deviceState, 'pm2_5', null);
        const pm2_5Max = (0, lodash_1.get)(deviceState, 'pm2Threshold.max', null);
        if (pm2_5 !== null && pm2_5Max !== null) {
            if (Number(pm2_5) > Number(pm2_5Max)) {
                pm2_5Alarm = true;
            }
        }
    }
    const isSupportPm10Threshold = (0, lodash_1.get)(deviceState, 'isSupportPm10Threshold', null);
    let pm10Alarm = false;
    if (isSupportPm10Threshold) {
        const pm10 = (0, lodash_1.get)(deviceState, 'pm10', null);
        const pm10Max = (0, lodash_1.get)(deviceState, 'pm10Threshold.max', null);
        if (pm10 !== null && pm10Max !== null) {
            if (Number(pm10) >= Number(pm10Max)) {
                pm10Alarm = true;
            }
        }
    }
    return tempAlarm || humidityAlarm || co2Alarm || pm2_5Alarm || pm10Alarm;
}
//# sourceMappingURL=airQualityMonitor.js.map