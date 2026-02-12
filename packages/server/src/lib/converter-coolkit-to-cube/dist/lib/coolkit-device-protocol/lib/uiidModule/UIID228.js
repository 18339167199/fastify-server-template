'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID228_PROTOCOL = void 0;
exports.UIID228_PROTOCOL = {
    uiid: 228,
    initParams(device) {
        const {
            buzzerAlarm,
            sysVersion = '',
            zigbeeVersion = '',
            securityType,
            securitySetting1,
            securitySetting2,
            securitySetting3,
            subDevices = []
        } = device.itemData.params;
        return { buzzerAlarm, sysVersion, zigbeeVersion, securityType, securitySetting1, securitySetting2, securitySetting3, subDevices };
    },
    controlItem: {
        setSecurityType(controlItem) {
            const { securityType = 0 } = controlItem;
            return { securityType };
        },
        setAlarmBeeps(controlItem) {
            const { fileName, volume, duration, test } = controlItem;
            return {
                buzzerAlarm: { duration, fileName, test, volume }
            };
        },
        saveSecuritySet(controlItem) {
            const { securitySetting1, securitySetting2, securitySetting3 } = controlItem;
            if (securitySetting1) return { securitySetting1 };
            if (securitySetting2) return { securitySetting2 };
            if (securitySetting3) return { securitySetting3 };
            return {};
        },
        previewBuzzerAlarm(controlItem) {
            const { buzzerAlarm = {} } = controlItem;
            return {
                buzzerAlarm
            };
        }
    }
};
