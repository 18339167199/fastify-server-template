'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID265_PROTOCOL = void 0;
exports.UIID265_PROTOCOL = {
    uiid: 265,
    initParams: (device) => {
        const { key, trigTime } = device.itemData.params;
        return { key, trigTime };
    },
    controlItem: {
        setVirtualKeyAction(controlItem) {
            const { key = 0, trigTime = '' } = controlItem;
            return {
                key,
                trigTime
            };
        }
    }
};
