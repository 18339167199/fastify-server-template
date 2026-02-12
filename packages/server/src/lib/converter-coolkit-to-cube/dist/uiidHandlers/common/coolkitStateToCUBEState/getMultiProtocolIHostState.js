"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getMultiProtocolIHostState;
const lodash_1 = require("lodash");
/**公共逻辑：通过设备通道数量初始化多通道协议的 CUBEState 中的 toggle 能力状态 */
function getMultiProtocolIHostState(deviceState, toggleLength) {
    let CUBEState = null;
    const toggle = {};
    const switches = (0, lodash_1.get)(deviceState, 'switches');
    switches &&
        switches.forEach((item, index) => {
            // 去除掉多余的通道 (Remove unnecessary channels)
            if (index < toggleLength) {
                toggle[item.outlet + 1] = {
                    toggleState: item.switch
                };
            }
        });
    CUBEState = {
        toggle
    };
    return CUBEState;
}
//# sourceMappingURL=getMultiProtocolIHostState.js.map