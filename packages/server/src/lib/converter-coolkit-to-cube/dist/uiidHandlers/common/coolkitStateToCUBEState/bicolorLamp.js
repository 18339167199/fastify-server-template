"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByBicolorLamp;
const lodash_1 = require("lodash");
function deviceStateToIHostStateByBicolorLamp(deviceState) {
    const CUBEState = {};
    const switchState = (0, lodash_1.get)(deviceState, 'switch', null);
    if (switchState !== null) {
        (0, lodash_1.merge)(CUBEState, {
            power: {
                powerState: switchState
            }
        });
    }
    /**
     * uiid 7008 同步时获取到的亮度字段为：cctBrightness (uiid 7008 The brightness field obtained during synchronization is: cctBrightness)
     * sse 同步亮度消息时字段为：brightness (When sse synchronizes brightness messages, the field is: brightness)
     */
    const brightness = (0, lodash_1.get)(deviceState, 'brightness', null) ?? (0, lodash_1.get)(deviceState, 'cctBrightness', null);
    if (brightness !== null) {
        (0, lodash_1.merge)(CUBEState, {
            brightness: {
                brightness
            }
        });
    }
    const colorTemp = (0, lodash_1.get)(deviceState, 'colorTemp', null);
    if (colorTemp !== null && colorTemp >= 0 && colorTemp <= 100) {
        (0, lodash_1.merge)(CUBEState, {
            'color-temperature': {
                colorTemperature: colorTemp
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=bicolorLamp.js.map