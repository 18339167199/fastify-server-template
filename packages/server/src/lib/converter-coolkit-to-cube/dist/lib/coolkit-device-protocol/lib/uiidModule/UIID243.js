'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID243_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID243_PROTOCOL = {
    uiid: 243,
    initParams: (device) => {
        const { sledOnline = 'on', subDevices = [], supportMatterSubDevices = [], fabricList = [], network = [] } = device.itemData.params;
        return { sledOnline, subDevices, supportMatterSubDevices, fabricList, network };
    },
    controlItem: {
        setSledOnline: protocol_1.commonSledOnline,
        updateFabricList: (controlItem) => {
            const { updateFabricList = true } = controlItem;
            return { updateFabricList, NO_SAVE_DB: true };
        },
        removeFabrics: (controlItem) => {
            const { removeFabrics = [] } = controlItem;
            return { removeFabrics, NO_SAVE_DB: true };
        },
        pairingMode: (controlItem) => {
            const { pairingMode } = controlItem;
            return { pairingMode, NO_SAVE_DB: true };
        },
        previewBuzzerAlarm(controlItem) {
            const { buzzerAlarm = {} } = controlItem;
            return {
                buzzerAlarm
            };
        }
    }
};
