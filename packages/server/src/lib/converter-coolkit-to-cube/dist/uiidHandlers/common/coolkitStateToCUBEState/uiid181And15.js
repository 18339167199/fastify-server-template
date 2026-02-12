"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostState181And15;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
function deviceStateToIHostState181And15(deviceState) {
    const CUBEState = {};
    const currentHumidity = (0, lodash_1.get)(deviceState, 'currentHumidity', null);
    if (currentHumidity !== null && currentHumidity !== 'unavailable') {
        (0, lodash_1.assign)(CUBEState, {
            humidity: {
                humidity: (0, tools_1.toIntNumber)(currentHumidity)
            }
        });
    }
    const currentTemperature = (0, lodash_1.get)(deviceState, 'currentTemperature', null);
    if (currentTemperature !== null && currentTemperature !== 'unavailable') {
        (0, lodash_1.assign)(CUBEState, {
            temperature: {
                temperature: (0, tools_1.toIntNumber)(currentTemperature, 1)
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=uiid181And15.js.map