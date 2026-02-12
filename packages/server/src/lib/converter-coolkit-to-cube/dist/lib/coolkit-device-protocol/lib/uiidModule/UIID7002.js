'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7002_PROTOCOL = void 0;
exports.UIID7002_PROTOCOL = {
    uiid: 7002,
    attribute: {
        zigbeeSupportOta: true,
        supportTriggerSourceForNSPRO: true,
        supportTriggerSourceForZBU: true
    },
    initParams: (device) => {
        const { battery = 100, motion = 0, trigTime, subOtaInfo, detectInterval, otaInfo } = device.itemData.params;
        return { battery, motion, trigTime, subOtaInfo, detectInterval, otaInfo };
    },
    controlItem: {
        setDetectedDuration: (controlItem) => {
            const { duration = 1 } = controlItem;
            return {
                detectInterval: duration
            };
        }
    }
};
