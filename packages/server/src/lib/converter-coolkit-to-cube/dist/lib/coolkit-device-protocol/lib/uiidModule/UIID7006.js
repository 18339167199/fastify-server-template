'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7006_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID7006_PROTOCOL = {
    uiid: 7006,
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
        setSledOnline: protocol_1.commonSledOnline,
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
        }
    }
};
