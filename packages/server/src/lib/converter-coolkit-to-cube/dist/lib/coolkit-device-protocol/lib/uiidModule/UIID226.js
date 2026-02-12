'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID226_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID226_PROTOCOL = {
    uiid: 226,
    initParams(device) {
        const {
            prepaidEnale,
            alarmReport,
            alarmList = [],
            phases_number_support = 1,
            totalPower = 0,
            availablePower = 0,
            phase_0_p = 0,
            phase_0_v = 0,
            phase_0_c = 0,
            phase_1_p = 0,
            phase_1_v = 0,
            phase_1_c = 0,
            phase_2_p = 0,
            phase_2_v = 0,
            phase_2_c = 0,
            pulse = 'off',
            pulseWidth = 500,
            sledOnline = 'on',
            startup = 'off',
            switch: s = 'off'
        } = device.itemData.params;
        return {
            prepaidEnale,
            alarmReport,
            alarmList,
            phases_number_support,
            totalPower,
            availablePower,
            phase_0_p,
            phase_0_v,
            phase_0_c,
            phase_1_p,
            phase_1_v,
            phase_1_c,
            phase_2_p,
            phase_2_v,
            phase_2_c,
            pulse,
            pulseWidth,
            sledOnline,
            startup,
            switch: s
        };
    },
    controlItem: {
        toggle(controlItem) {
            const {
                device: { params },
                switch: state
            } = controlItem;
            if (state) return { switch: state === 'on' ? true : false };
            return { switch: !params.switch };
        },
        setSledOnline: protocol_1.commonSledOnline,
        setSingleInchingMode: protocol_1.commonSingleInching,
        setSingleStartup: protocol_1.commonSingleStartup,
        refreshPowerInfo() {
            return { uiActive: 60 };
        },
        getHistoryPower() {
            return { hundredDaysKwh: 'get' };
        }
    }
};
