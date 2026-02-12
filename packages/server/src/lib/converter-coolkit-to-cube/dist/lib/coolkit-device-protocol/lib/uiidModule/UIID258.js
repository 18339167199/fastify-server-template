'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID258_PROTOCOL = void 0;
exports.UIID258_PROTOCOL = {
    uiid: 258,
    initParams: (device) => {
        const { calibState = 0, sledOnline = 'on', switch: s = 'off', setclose = 50 } = device.itemData.params;
        return { calibState, sledOnline, switch: s, setclose };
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
        },
        pairingMode: (controlItem) => {
            const { pairingMode } = controlItem;
            if (pairingMode) {
                return { pairingMode, pairingModeTimeout: 600 };
            }
            return { pairingMode };
        }
    }
};
