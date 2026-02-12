'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7015_PROTOCOL = void 0;
exports.UIID7015_PROTOCOL = {
    uiid: 7015,
    initParams: (device) => {
        const {
            curtainAction = 'pause',
            openPercent = 50,
            curPercent = 50,
            upperLimitState = 'uncalibrated',
            lowerLimitState = 'uncalibrated',
            battery = 100,
            type = 1
        } = device.itemData.params;
        return { curtainAction, openPercent, curPercent, upperLimitState, lowerLimitState, type, battery };
    },
    controlItem: {
        controlCurtain(controlItem) {
            const { switch: s, setclose } = controlItem;
            if (typeof setclose === 'number') {
                return {
                    openPercent: setclose
                };
            } else {
                switch (s) {
                    case 'on':
                        return {
                            curtainAction: 'open'
                        };
                    case 'off':
                        return {
                            curtainAction: 'close'
                        };
                    default:
                        return {
                            curtainAction: 'pause'
                        };
                }
            }
        },
        setCurtainType(controlItem) {
            const { type = 1 } = controlItem;
            return {
                type
            };
        }
    }
};
