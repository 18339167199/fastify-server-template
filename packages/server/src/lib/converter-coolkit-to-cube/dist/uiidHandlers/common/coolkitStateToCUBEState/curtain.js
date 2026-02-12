"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByCurtain;
const lodash_1 = require("lodash");
/** 窗帘相关 zigbee 设备生成 CUBEState 的通用方法 */
function deviceStateToIHostStateByCurtain(deviceState) {
    const CUBEState = {};
    const curPercent = (0, lodash_1.get)(deviceState, 'curPercent', null);
    if (curPercent !== null) {
        (0, lodash_1.merge)(CUBEState, {
            percentage: {
                percentage: curPercent
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=curtain.js.map