'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID133_PROTOCOL = void 0;
const constant_1 = require('../constant');
const protocol_1 = require('../protocol');
exports.UIID133_PROTOCOL = {
    uiid: 133,
    initParams(device) {
        const {
            lock = 0,
            tempUnit = 0,
            tempCorrection = 0,
            temperature,
            humidity,
            sDeviceid,
            tempsource,
            ATCAutoStartDaily,
            ATCEnable,
            ATCMode,
            ATCExpect0 = 26,
            ATCExpect1,
            HMI_ATCDevice,
            configure = (0, constant_1.getDefaultStartup)(2, 'off').configure,
            pulses = (0, constant_1.getDefaultInching)(2, 'off', 1000).pulses,
            switches = (0, constant_1.getDefaultSwitches)(2, 'off').switches
        } = device.itemData.params;
        return {
            lock,
            tempUnit,
            tempCorrection,
            temperature,
            humidity,
            sDeviceid,
            tempsource,
            ATCAutoStartDaily,
            ATCEnable,
            ATCMode,
            ATCExpect0,
            ATCExpect1,
            HMI_ATCDevice,
            configure,
            pulses,
            switches
        };
    },
    controlItem: {
        toggle: protocol_1.commonMultiToggle,
        setMultiInchingMode: protocol_1.commonMultiInching,
        setMultiStartup: protocol_1.commonMultiStartup,
        setLock: protocol_1.commonLock,
        setTempUnit: protocol_1.commonTempUnit,
        setATCDevice(item) {
            const {
                ATCDevice = {},
                device: {
                    params: { HMI_ATCDevice }
                }
            } = item;
            const { ctype, id, outlet, etype, afterDisableDeviceState } =
                HMI_ATCDevice !== null && HMI_ATCDevice !== void 0 ? HMI_ATCDevice : {};
            return {
                HMI_ATCDevice: {
                    ctype: ATCDevice.ctype || ctype || 'device',
                    id: ATCDevice.id || id || '',
                    outlet: ATCDevice.outlet || outlet || 0,
                    etype: ATCDevice.etype || etype || 'hot',
                    afterDisableDeviceState: ATCDevice.afterDisableDeviceState || afterDisableDeviceState || 'keep'
                }
            };
        },
        setATCEnable(item) {
            const { enabled = false } = item;
            return { ATCEnable: enabled ? 1 : 0 };
        },
        setWorkMode(item) {
            const { workMode = 0 } = item;
            return { ATCMode: +workMode };
        },
        setTargetTemp(item) {
            const { targetTemp = 4 } = item;
            return { ATCMode: 0, ATCExpect0: targetTemp };
        }
    }
};
