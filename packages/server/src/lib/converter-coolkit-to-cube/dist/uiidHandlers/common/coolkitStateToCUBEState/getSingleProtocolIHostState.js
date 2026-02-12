"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getSingleProtocolIHostState;
const lodash_1 = require("lodash");
/** 单通道协议 */
function getSingleProtocolIHostState(deviceState, getPowerState = (powerState) => powerState) {
    let CUBEState = {};
    const powerState = (0, lodash_1.get)(deviceState, 'switch', null);
    if (powerState !== null) {
        CUBEState = {
            power: {
                powerState: getPowerState(powerState)
            }
        };
    }
    return CUBEState;
}
//# sourceMappingURL=getSingleProtocolIHostState.js.map