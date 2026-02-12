"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByTRV;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
const capability_1 = require("../../../types/cube/capability");
function isTargetInRange(min, max, target, shouldDivideByTen = true) {
    const targetValue = shouldDivideByTen ? target / 10 : target;
    return min <= targetValue && targetValue <= max;
}
function deviceStateToIHostStateByTRV(deviceState, eWeLinkDeviceData) {
    const CUBEState = {};
    const workModeMap = {
        '0': capability_1.TrvWorkMode.MANUAL,
        '1': capability_1.TrvWorkMode.ECO,
        '2': capability_1.TrvWorkMode.AUTO
    };
    const workStateMap = {
        '0': capability_1.TrvWorkState.INACTIVE,
        '1': capability_1.TrvWorkState.HEATING
    };
    const workMode = (0, lodash_1.get)(deviceState, 'workMode', null);
    if (workMode !== null && typeof workMode === 'string' && ['0', '1', '2'].includes(workMode)) {
        (0, lodash_1.merge)(CUBEState, {
            thermostat: {
                'thermostat-mode': {
                    thermostatMode: workModeMap[workMode]
                }
            }
        });
    }
    const workState = (0, lodash_1.get)(deviceState, 'workState', null);
    if (workState !== null && typeof workState === 'string' && ['0', '1'].includes(workState)) {
        (0, lodash_1.merge)(CUBEState, {
            thermostat: {
                'adaptive-recovery-status': {
                    adaptiveRecoveryStatus: workStateMap[workState]
                }
            }
        });
    }
    const curTargetTemp = (0, lodash_1.get)(deviceState, 'curTargetTemp', null);
    const realWorkMode = workMode ?? (0, lodash_1.get)(eWeLinkDeviceData, 'params.workMode', null);
    if (curTargetTemp !== null && typeof curTargetTemp === 'number' && isTargetInRange(4, 35, curTargetTemp) && realWorkMode !== null) {
        const modes = ['manual-mode', 'eco-mode', 'auto-mode'];
        const targetSetpointValue = curTargetTemp / 10;
        modes.forEach((mode) => {
            (0, lodash_1.merge)(CUBEState, { 'thermostat-target-setpoint': { [mode]: { targetSetpoint: targetSetpointValue } } });
        });
    }
    const manTargetTemp = (0, lodash_1.get)(deviceState, 'manTargetTemp', null);
    if (manTargetTemp !== null && isTargetInRange(4, 35, manTargetTemp)) {
        (0, lodash_1.merge)(CUBEState, { 'thermostat-target-setpoint': { 'manual-mode': { targetSetpoint: manTargetTemp / 10 } } });
    }
    const ecoTargetTemp = (0, lodash_1.get)(deviceState, 'ecoTargetTemp', null);
    if (ecoTargetTemp !== null && isTargetInRange(4, 35, ecoTargetTemp)) {
        (0, lodash_1.merge)(CUBEState, { 'thermostat-target-setpoint': { 'eco-mode': { targetSetpoint: ecoTargetTemp / 10 } } });
    }
    const autoTargetTemp = (0, lodash_1.get)(deviceState, 'autoTargetTemp', null);
    if (autoTargetTemp !== null && isTargetInRange(4, 35, autoTargetTemp)) {
        (0, lodash_1.merge)(CUBEState, { 'thermostat-target-setpoint': { 'auto-mode': { targetSetpoint: autoTargetTemp / 10 } } });
    }
    const temperature = (0, lodash_1.get)(deviceState, 'temperature', null);
    if (temperature !== null && typeof temperature === 'number') {
        (0, lodash_1.merge)(CUBEState, {
            temperature: { temperature: temperature / 10 }
        });
    }
    const battery = (0, lodash_1.get)(deviceState, 'battery', null);
    if (battery !== null && isTargetInRange(1, 100, battery, false)) {
        (0, lodash_1.merge)(CUBEState, {
            battery: {
                battery: (0, tools_1.toIntNumber)(battery)
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=trv.js.map