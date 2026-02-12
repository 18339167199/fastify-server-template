'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID272_PROTOCOL = void 0;
exports.UIID272_PROTOCOL = {
    uiid: 272,
    initParams: (device) => {
        const {
            curTargetTemp,
            curTargetTempF,
            temperature,
            temperatureF,
            workMode,
            workState,
            preferList,
            preferIndex,
            thermostatTimer,
            alarmReportError1
        } = device.itemData.params;
        return {
            curTargetTemp,
            curTargetTempF,
            temperature,
            temperatureF,
            workMode,
            workState,
            preferList,
            preferIndex,
            thermostatTimer,
            alarmReportError1
        };
    },
    controlItem: {
        setTargetTemp(controlItem) {
            const { targetTemp = 16, targetTempF = 60.8 } = controlItem;
            return { curTargetTemp: `${targetTemp}`, curTargetTempF: `${targetTempF}` };
        },
        setWorkMode(controlItem) {
            const { workMode = '1' } = controlItem;
            return { workMode };
        },
        setPreferList(controlItem) {
            const { preferList = [] } = controlItem;
            return { preferList };
        },
        setPreferIndex(controlItem) {
            const { preferIndex = -1 } = controlItem;
            return { preferIndex };
        },
        setThermostatTimer(controlItem) {
            const { thermostatTimer = {} } = controlItem;
            return { thermostatTimer };
        }
    }
};
