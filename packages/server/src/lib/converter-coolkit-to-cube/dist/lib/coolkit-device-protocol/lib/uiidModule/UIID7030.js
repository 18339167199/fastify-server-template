'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID7030_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
const constant_1 = require('../constant');
exports.UIID7030_PROTOCOL = {
    uiid: 7030,
    initParams(device) {
        const {
            hasException = false,
            exceptionReport = [],
            state = 'L',
            sledOnline = 'off',
            configure = (0, constant_1.getDefaultStartup)(3, 'off').configure,
            switches = (0, constant_1.getDefaultSwitches)(3, 'off').switches,
            relaySeparations = (0, constant_1.getDefaultRelaySeparation)(3, 0).relaySeparations
        } = device.itemData.params;
        return { hasException, exceptionReport, state, sledOnline, configure, switches, relaySeparations };
    },
    controlItem: {
        toggle: (controlItem) => (0, protocol_1.commonMultiToggle)(controlItem, 3),
        setSledOnline: protocol_1.commonSledOnline,
        setMultiStartup: protocol_1.commonMultiStartup,
        setRelaySeparations: (controlItem) => {
            const {
                relaySeparations = [],
                device: {
                    params: { relaySeparations: _relaySeparations = (0, constant_1.getDefaultRelaySeparation)(4, 0).relaySeparations }
                }
            } = controlItem;
            relaySeparations.push(..._relaySeparations.slice(relaySeparations.length));
            return { relaySeparations };
        }
    }
};
