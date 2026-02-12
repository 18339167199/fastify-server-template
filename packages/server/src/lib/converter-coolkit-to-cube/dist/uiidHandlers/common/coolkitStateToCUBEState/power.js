"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStatePowerDevice;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
const lodash_2 = require("lodash");
function deviceStateToIHostStatePowerDevice(deviceState, unitValueOptions) {
    const CUBEState = {};
    const power = (0, lodash_1.get)(deviceState, 'power', null); // 功率 (power)
    if (power !== null) {
        const powerNumber = (0, lodash_2.toNumber)(power);
        (0, lodash_1.assign)(CUBEState, {
            'electric-power': {
                'electric-power': (0, tools_1.toIntNumber)(powerNumber * (unitValueOptions?.powerUnitValue ?? 1))
            }
        });
    }
    const voltage = (0, lodash_1.get)(deviceState, 'voltage', null); // 电压 (Voltage)
    if (voltage !== null) {
        const voltageNumber = (0, lodash_2.toNumber)(voltage);
        (0, lodash_1.assign)(CUBEState, {
            voltage: {
                voltage: (0, tools_1.toIntNumber)(voltageNumber * (unitValueOptions?.voltageUnitValue ?? 1))
            }
        });
    }
    const current = (0, lodash_1.get)(deviceState, 'current', null); // 电量
    if (current !== null) {
        const currentNumber = (0, lodash_2.toNumber)(current);
        (0, lodash_1.assign)(CUBEState, {
            'electric-current': {
                'electric-current': (0, tools_1.toIntNumber)(currentNumber * (unitValueOptions?.currentUnitValue ?? 1))
            }
        });
    }
    const today = (0, lodash_1.get)(deviceState, 'dayKwh', null);
    const yesterday = (0, lodash_1.get)(deviceState, 'yesterdayKwh', null);
    const current_month = (0, lodash_1.get)(deviceState, 'monthKwh', null);
    if (today !== null) {
        const todayNumber = today / (unitValueOptions?.powerConsumptionUnitValue ?? 1);
        (0, lodash_1.merge)(CUBEState, { 'power-consumption': { today: todayNumber } });
    }
    if (yesterday !== null) {
        const yesterdayNumber = yesterday / (unitValueOptions?.powerConsumptionUnitValue ?? 1);
        (0, lodash_1.merge)(CUBEState, { 'power-consumption': { yesterday: yesterdayNumber } });
    }
    if (current_month !== null) {
        const currentMonthNumber = current_month / (unitValueOptions?.powerConsumptionUnitValue ?? 1);
        (0, lodash_1.merge)(CUBEState, { 'power-consumption': { current_month: currentMonthNumber } });
    }
    const configure = (0, lodash_1.get)(deviceState, 'configure', null);
    if (configure !== null) {
        (0, lodash_1.assign)(CUBEState, { startup: { startup: configure[0].startup } });
    }
    return CUBEState;
}
//# sourceMappingURL=power.js.map