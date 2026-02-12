"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateLight;
const getSingleProtocolIHostState_1 = __importDefault(require("./getSingleProtocolIHostState"));
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
function deviceStateToIHostStateLight(deviceState, ctValue, supportMode = true) {
    const CUBEState = {};
    const ltype = (0, lodash_1.get)(deviceState, 'ltype', null); // 情景模式 (Scenario)
    // 是否支持模式能力？
    if (supportMode) {
        (0, lodash_1.assign)(CUBEState, {
            [capability_1.Capability.MODE]: {
                lightMode: {
                    modeValue: ltype
                }
            }
        });
    }
    if (ltype !== null) {
        const brValue = (0, lodash_1.get)(deviceState, [ltype, 'br'], null); // 亮度
        const redValue = (0, lodash_1.get)(deviceState, [ltype, 'r'], null); // 红色
        const greenValue = (0, lodash_1.get)(deviceState, [ltype, 'g'], null); // 绿色
        const blueValue = (0, lodash_1.get)(deviceState, [ltype, 'b'], null); // 蓝色
        if (brValue !== null) {
            (0, lodash_1.assign)(CUBEState, {
                brightness: {
                    brightness: brValue
                }
            });
        }
        if (ctValue !== null) {
            (0, lodash_1.assign)(CUBEState, {
                'color-temperature': {
                    colorTemperature: ctValue
                }
            });
        }
        if (redValue !== null && greenValue !== null && blueValue !== null) {
            (0, lodash_1.assign)(CUBEState, {
                'color-rgb': {
                    red: redValue,
                    green: greenValue,
                    blue: blueValue
                }
            });
        }
    }
    (0, lodash_1.assign)(CUBEState, (0, getSingleProtocolIHostState_1.default)(deviceState));
    return CUBEState;
}
//# sourceMappingURL=light.js.map