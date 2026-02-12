'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7003_PROTOCOL = void 0;
exports.UIID7003_PROTOCOL = {
    uiid: 7003,
    attribute: {
        zigbeeSupportOta: true,
        supportTriggerSourceForNSPRO: true,
        supportTriggerSourceForZBU: true
    },
    initParams: (device) => {
        const { battery = 100, lock = 1, trigTime, subOtaInfo, otaInfo } = device.itemData.params;
        return { battery, lock, trigTime, subOtaInfo, otaInfo };
    },
    controlItem: {}
};
