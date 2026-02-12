'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID30006_PROTOCOL = void 0;
exports.UIID30006_PROTOCOL = {
    uiid: 30006,
    initParams(device) {
        const { stateValue = true, trigTime = '' } = device.itemData.params;
        return { stateValue, trigTime };
    },
    controlItem: {}
};
