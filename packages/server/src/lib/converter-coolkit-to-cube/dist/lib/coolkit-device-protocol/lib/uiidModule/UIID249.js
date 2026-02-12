'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID249_PROTOCOL = void 0;
const constant_1 = require('../constant');
const protocol_1 = require('../protocol');
exports.UIID249_PROTOCOL = {
    uiid: 249,
    initParams(device) {
        const {
            backlight = 'on',
            locks = [],
            sledOnline = 'on',
            configure = (0, constant_1.getDefaultStartup)(4, 'off').configure,
            pulses = (0, constant_1.getDefaultInching)(4, 'off').pulses,
            switches = (0, constant_1.getDefaultSwitches)(4, 'off').switches,
            relaySeparations,
            switchModes,
            partnerDevice
        } = device.itemData.params;
        return { backlight, locks, sledOnline, configure, pulses, switches, relaySeparations, switchModes, partnerDevice };
    },
    controlItem: {
        toggle: protocol_1.commonSpecialMultiToggle,
        setSpecialLocks: protocol_1.commonSpecialLocks,
        setMultiInchingMode: protocol_1.commonMultiInching,
        setMultiStartup: protocol_1.commonSpecialMultiStartup,
        setSledOnline: protocol_1.commonSledOnline,
        setBackLight: protocol_1.commonBackLight,
        setRelaySeparations: (controlItem) => {
            const { relaySeparations = [] } = controlItem;
            return { relaySeparations };
        },
        setSwitchModes: (controlItem) => {
            const { switchModes = [] } = controlItem;
            return { switchModes };
        }
    }
};
