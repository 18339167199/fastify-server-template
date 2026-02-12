'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID1775_PROTOCOL = void 0;
exports.UIID1775_PROTOCOL = {
    uiid: 1775,
    initParams(device) {
        const { battery, humidity = '', temperature = '', voc, pm2 } = device.itemData.params;
        return { battery, humidity, temperature, voc, pm2 };
    },
    controlItem: {}
};
