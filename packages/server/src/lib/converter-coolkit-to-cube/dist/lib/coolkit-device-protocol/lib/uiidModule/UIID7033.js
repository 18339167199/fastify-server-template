'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7033_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID7033_PROTOCOL = {
    uiid: 7033,
    initParams(device) {
        const {
            battery = 100,
            humidity = '',
            temperature = '',
            tempUnit = 0,
            tempCorrection = '0',
            humCorrection = '0',
            tempThresholdRange = '0.5',
            tempIntervalMin = 5,
            tempIntervalMax = 3600,
            humiThresholdRange = '3',
            humiIntervalMin = 5,
            humiIntervalMax = 3600
        } = device.itemData.params;
        return {
            battery,
            humidity,
            temperature,
            tempUnit,
            tempCorrection,
            humCorrection,
            tempThresholdRange,
            tempIntervalMin,
            tempIntervalMax,
            humiThresholdRange,
            humiIntervalMin,
            humiIntervalMax
        };
    },
    controlItem: {
        setTempUnit: protocol_1.commonTempUnit,
        setTempCorrection(controlItem) {
            const { tempCorrection = 0, humCorrection = 0 } = controlItem;
            return { tempCorrection: `${tempCorrection}`, humCorrection: `${humCorrection}` };
        }
    }
};
