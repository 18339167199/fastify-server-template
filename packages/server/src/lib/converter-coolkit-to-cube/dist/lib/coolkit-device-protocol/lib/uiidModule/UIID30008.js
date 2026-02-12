'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID30008_PROTOCOL = void 0;
exports.UIID30008_PROTOCOL = {
    uiid: 30008,
    initParams(device) {
        const { position_0, position_1, position_2, position_3, position_4, position_5, position_6 } = device.itemData.params;
        return { position_0, position_1, position_2, position_3, position_4, position_5, position_6 };
    },
    controlItem: {}
};
