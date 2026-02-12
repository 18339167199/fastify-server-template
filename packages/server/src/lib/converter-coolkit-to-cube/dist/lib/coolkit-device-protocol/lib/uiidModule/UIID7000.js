'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7000_PROTOCOL = void 0;
exports.UIID7000_PROTOCOL = {
    uiid: 7000,
    attribute: {
        zigbeeSupportOta: true,
        supportTriggerSourceForNSPRO: true,
        supportTriggerSourceForZBU: true
    },
    initParams: (device) => {
        const { battery = 100, key, trigTime, subOtaInfo, otaInfo } = device.itemData.params;
        return { battery, key, trigTime, subOtaInfo, otaInfo };
    },
    controlItem: {}
};
