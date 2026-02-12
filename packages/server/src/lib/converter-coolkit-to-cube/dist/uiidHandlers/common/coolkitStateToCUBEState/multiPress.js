"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByMultiPress;
const lodash_1 = require("lodash");
function deviceStateToIHostStateByMultiPress(deviceState) {
    const CUBEState = {};
    // 无线按键：0单击，1双击，2长按
    // Wireless buttons: 0 click, 1 double click, 2 long press
    const BUTTON_PRESS_MAP = {
        0: 'singlePress',
        1: 'doublePress',
        2: 'longPress'
    };
    const outlet = (0, lodash_1.get)(deviceState, 'outlet', null);
    const pressKey = (0, lodash_1.get)(deviceState, 'key', null);
    if (pressKey !== null && outlet !== null) {
        (0, lodash_1.merge)(CUBEState, {
            'multi-press': {
                [outlet + 1]: {
                    press: BUTTON_PRESS_MAP[pressKey]
                }
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=multiPress.js.map