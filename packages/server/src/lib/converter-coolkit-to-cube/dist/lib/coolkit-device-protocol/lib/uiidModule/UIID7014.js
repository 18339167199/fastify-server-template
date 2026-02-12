'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7014_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID7014_PROTOCOL = {
    uiid: 7014,
    attribute: {
        zigbeeSupportOta: true
    },
    initParams(device) {
        const {
            battery = 100,
            humidity = '',
            temperature = '',
            tempUnit = 0,
            trigTime,
            tempComfortLower = '1900',
            tempComfortUpper = '2700',
            humiComfortLower = '4000',
            humiComfortUpper = '6000',
            subOtaInfo,
            otaInfo,
            tempThresholdRange = '0.2',
            tempIntervalMin = 5,
            tempIntervalMax = 3600,
            humiThresholdRange = '1',
            humiIntervalMin = 5,
            humiIntervalMax = 3600
        } = device.itemData.params;
        return {
            battery,
            humidity,
            temperature,
            tempUnit,
            trigTime,
            tempComfortLower,
            tempComfortUpper,
            humiComfortLower,
            humiComfortUpper,
            subOtaInfo,
            otaInfo,
            tempThresholdRange,
            tempIntervalMin,
            tempIntervalMax,
            humiThresholdRange,
            humiIntervalMin,
            humiIntervalMax
        };
    },
    controlItem: {
        setTempUnit: protocol_1.commonTempUnit
    }
};
