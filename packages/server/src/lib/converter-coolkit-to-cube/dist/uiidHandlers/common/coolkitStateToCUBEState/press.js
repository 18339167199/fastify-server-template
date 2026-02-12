"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByPress;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
/** zigbee 设备 1000, 7000, 1001 无线按键生成 iHost 能力状态  */
function deviceStateToIHostStateByPress(deviceState) {
    const CUBEState = {};
    // 无线按键：0单击，1双击，2长按
    // Wireless buttons: 0 click, 1 double click, 2 long press
    const BUTTON_PRESS_MAP = {
        0: 'singlePress',
        1: 'doublePress',
        2: 'longPress'
    };
    const pressKey = (0, lodash_1.get)(deviceState, 'key', null);
    if (pressKey !== null) {
        (0, lodash_1.merge)(CUBEState, {
            press: {
                press: BUTTON_PRESS_MAP[pressKey]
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
//# sourceMappingURL=press.js.map