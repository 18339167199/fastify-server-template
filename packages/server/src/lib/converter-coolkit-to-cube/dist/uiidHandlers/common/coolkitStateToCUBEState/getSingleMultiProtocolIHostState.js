"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getSingleMultiProtocolIHostState;
const lodash_1 = require("lodash");
// 单通道用多通道协议 (Single channel uses multi-channel protocol)
function getSingleMultiProtocolIHostState(deviceState) {
    let CUBEState = {};
    const switches = (0, lodash_1.get)(deviceState, 'switches');
    if (switches) {
        CUBEState = {
            power: {
                powerState: switches[0].switch
            }
        };
    }
    return CUBEState;
}
//# sourceMappingURL=getSingleMultiProtocolIHostState.js.map