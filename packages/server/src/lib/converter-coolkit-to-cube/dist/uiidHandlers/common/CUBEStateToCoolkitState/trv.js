"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = iHostStateToDeviceStateTRV;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
function iHostStateToDeviceStateTRV(CUBEState) {
    const deviceState = {};
    const targetSetpoint = (0, lodash_1.get)(CUBEState, ['thermostat-target-setpoint', 'manual-mode', 'targetSetpoint'], null);
    if (targetSetpoint !== null) {
        (0, lodash_1.merge)(deviceState, {
            manTargetTemp: targetSetpoint * 10
        });
    }
    const workModeMap = {
        [capability_1.TrvWorkMode.MANUAL]: '0',
        [capability_1.TrvWorkMode.ECO]: '1',
        [capability_1.TrvWorkMode.AUTO]: '2'
    };
    const workMode = (0, lodash_1.get)(CUBEState, ['thermostat', 'thermostat-mode', 'thermostatMode'], null);
    if (workMode !== null && [capability_1.TrvWorkMode.MANUAL, capability_1.TrvWorkMode.ECO, capability_1.TrvWorkMode.AUTO].includes(workMode)) {
        (0, lodash_1.merge)(deviceState, {
            workMode: workModeMap[workMode]
        });
    }
    return deviceState;
}
//# sourceMappingURL=trv.js.map