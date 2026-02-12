'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID268_PROTOCOL = void 0;
const constant_1 = require('../constant');
const protocol_1 = require('../protocol');
exports.UIID268_PROTOCOL = {
    uiid: 268,
    initParams: (device) => {
        const {
            backlight = 'on',
            sledOnline = 'on',
            configure = (0, constant_1.getDefaultStartup)(4, 'off').configure,
            pulses = (0, constant_1.getDefaultInching)(4, 'off').pulses,
            switches = (0, constant_1.getDefaultSwitches)(4, 'off').switches,
            fabricList = []
        } = device.itemData.params;
        return { backlight, sledOnline, configure, pulses, switches, fabricList };
    },
    controlItem: {
        toggle: protocol_1.commonMultiToggle,
        setSledOnline: protocol_1.commonSledOnline,
        setMultiInchingMode: protocol_1.commonMultiInching,
        setMultiStartup: protocol_1.commonMultiStartup,
        removeFabrics: (controlItem) => {
            const { removeFabrics = [] } = controlItem;
            return { removeFabrics, NO_SAVE_DB: true };
        },
        pairingMode: (controlItem) => {
            const { pairingMode } = controlItem;
            if (pairingMode) return { pairingMode, pairingModeTimeout: 600 };
            return { pairingMode };
        }
    }
};
