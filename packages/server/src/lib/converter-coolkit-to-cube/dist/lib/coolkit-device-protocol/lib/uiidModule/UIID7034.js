'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7034_PROTOCOL = void 0;
exports.UIID7034_PROTOCOL = {
    uiid: 7034,
    initParams: (device) => {
        const {
            calibState = 0,
            switch: s = 'off',
            setclose = 50,
            alarmReportError1 = false,
            alarmReportError2 = false,
            alarmReportError3 = false
        } = device.itemData.params;
        return { calibState, switch: s, setclose, alarmReportError1, alarmReportError2, alarmReportError3 };
    },
    controlItem: {
        controlCurtain(controlItem) {
            const { switch: curtainSwitch, setclose } = controlItem;
            if (typeof setclose === 'number') {
                return {
                    setclose
                };
            } else {
                return {
                    switch: curtainSwitch
                };
            }
        }
    }
};
