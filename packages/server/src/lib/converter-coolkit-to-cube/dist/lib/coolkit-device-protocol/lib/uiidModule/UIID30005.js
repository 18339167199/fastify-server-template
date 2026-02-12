'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID30005_PROTOCOL = void 0;
exports.UIID30005_PROTOCOL = {
    uiid: 30005,
    initParams(device) {
        const {
            switches = [],
            tempMeasuredValue,
            tempMinMeasuredValue = -27315,
            tempMaxMeasuredValue = 32767,
            humMeasuredValue,
            humMinMeasuredValue = 0,
            humMaxMeasuredValue = 10000
        } = device.itemData.params;
        return {
            switches,
            tempMeasuredValue,
            tempMinMeasuredValue,
            tempMaxMeasuredValue,
            humMeasuredValue,
            humMinMeasuredValue,
            humMaxMeasuredValue
        };
    },
    controlItem: {
        toggle: (controlItem) => {
            const { outlet = 0, switch: state = 'off' } = controlItem;
            return {
                switches: [{ outlet: outlet, switch: state }]
            };
        }
    }
};
