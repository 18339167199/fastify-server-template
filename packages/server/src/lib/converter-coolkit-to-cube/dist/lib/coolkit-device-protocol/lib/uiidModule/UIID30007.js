'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID30007_PROTOCOL = void 0;
exports.UIID30007_PROTOCOL = {
    uiid: 30007,
    initParams(device) {
        const { occupancy = 0, trigTime = '', occupancySensorType } = device.itemData.params;
        return { occupancy, trigTime, occupancySensorType };
    },
    controlItem: {}
};
