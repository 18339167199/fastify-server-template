"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByTemAndHum;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
function deviceStateToIHostStateByTemAndHum(deviceState) {
    const CUBEState = {};
    const temperature = (0, lodash_1.get)(deviceState, 'temperature', null);
    if (temperature !== null) {
        (0, lodash_1.merge)(CUBEState, {
            temperature: {
                temperature: Number(temperature) / 100
            }
        });
    }
    const humidity = (0, lodash_1.get)(deviceState, 'humidity', null);
    if (humidity !== null) {
        (0, lodash_1.merge)(CUBEState, {
            humidity: {
                humidity: (0, tools_1.toIntNumber)(Number(humidity) / 100)
            }
        });
    }
    const battery = (0, lodash_1.get)(deviceState, 'battery', null);
    if (battery !== null) {
        (0, lodash_1.merge)(CUBEState, {
            battery: {
                battery: (0, tools_1.toIntNumber)(battery)
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=temAndHum.js.map