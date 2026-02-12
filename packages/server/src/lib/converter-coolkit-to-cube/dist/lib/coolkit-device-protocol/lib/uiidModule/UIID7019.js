'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7019_PROTOCOL = void 0;
exports.UIID7019_PROTOCOL = {
    uiid: 7019,
    attribute: {
        zigbeeSupportOta: true,
        supportTriggerSourceForNSPRO: true,
        supportTriggerSourceForZBU: true
    },
    initParams: (device) => {
        const { battery = 100, water = 0, trigTime, otaInfo } = device.itemData.params;
        return { battery, water, trigTime, otaInfo };
    },
    controlItem: {}
};
