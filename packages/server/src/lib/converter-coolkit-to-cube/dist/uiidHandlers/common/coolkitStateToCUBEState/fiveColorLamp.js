"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateByFiveColorLamp;
const lodash_1 = require("lodash");
const color_1 = require("../../../utils/color");
const tools_1 = require("../utils/tools");
const capability_1 = require("../../../types/cube/capability");
function deviceStateToIHostStateByFiveColorLamp(deviceState, eWeLinkDeviceData, supportMode = true) {
    /**
     * zigbee-p 网关固件版本：1.7.1
     * 五色灯切换彩光模式时，需要将 hue 和 saturation 转换成 rgb，
     * zigbee-p gateway firmware version: 1.7.1
     * When the five-color lamp switches modes, no colorMode field sse is reported.
     * Obtain the current colorMode from cloud data when controlling the brightness of five-color lights,
     */
    const CUBEState = {};
    const switchState = (0, lodash_1.get)(deviceState, 'switch', null);
    if (switchState !== null) {
        (0, lodash_1.merge)(CUBEState, {
            power: {
                powerState: switchState
            }
        });
    }
    const setBrightness = (brightness) => {
        !!brightness && (0, lodash_1.merge)(CUBEState, { brightness: { brightness } });
    };
    // 如果五色灯在 zigbee-p 网关中无色温数据时会获取到 colorTemp: 65535 (If the five-color lamp has no color temperature data in the zigbee-p gateway, colorTemp: 65535 will be obtained.)
    let colorTemp = (0, lodash_1.get)(deviceState, 'colorTemp', null);
    if (colorTemp !== null && colorTemp >= 0 && colorTemp <= 100) {
        colorTemp = (0, tools_1.toIntNumber)((colorTemp / 100) * (6500 - 2700) + 2700);
        (0, lodash_1.merge)(CUBEState, {
            'color-temperature': {
                colorTemperature: colorTemp
            }
        });
    }
    // 因为局域网只单独上报了saturation和hue,所以需要从拿云端数据补齐 (Because the LAN only reports saturation and hue separately, it needs to be supplemented with data from the cloud.)
    // 五色灯同步 saturation 取值范围 [0, 100] (Five-color light synchronization saturation value range [0, 100])
    const saturation = (0, lodash_1.get)(deviceState, 'saturation', null);
    if (saturation !== null && saturation >= 0 && saturation <= 100) {
        const hue = (0, lodash_1.get)(eWeLinkDeviceData, ['params', 'hue'], null);
        if (hue !== null && hue >= 0 && hue <= 359) {
            const [red, green, blue] = (0, color_1.hsvToRgb)(hue, saturation);
            (0, lodash_1.merge)(CUBEState, {
                'color-rgb': { red, green, blue }
            });
        }
    }
    // 五色灯同步 hue 取值范围 [0, 359] (Five-color lamp hue value range [0, 359])
    const hue = (0, lodash_1.get)(deviceState, 'hue', null);
    if (hue !== null && hue >= 0 && hue <= 359) {
        const saturation = (0, lodash_1.get)(eWeLinkDeviceData, ['params', 'saturation'], null);
        const [red, green, blue] = (0, color_1.hsvToRgb)(hue, saturation ?? 100);
        (0, lodash_1.merge)(CUBEState, {
            'color-rgb': { red, green, blue }
        });
    }
    // 取当前模式下的亮度 （Get the brightness in the current mode）
    const colorMode = (0, lodash_1.get)(deviceState, 'colorMode', null);
    const modeMapObj = {
        cct: 'colorTemperature',
        rgb: 'color',
        white: 'whiteLight'
    };
    if (typeof colorMode === 'string' && ['cct', 'rgb', 'white'].includes(colorMode) && supportMode) {
        (0, lodash_1.merge)(CUBEState, {
            [capability_1.Capability.MODE]: {
                lightMode: {
                    modeValue: modeMapObj[colorMode]
                }
            }
        });
    }
    const cctBrightness = (0, lodash_1.get)(deviceState, 'cctBrightness', null);
    if (cctBrightness !== null && (colorMode === 'cct' || colorMode === null)) {
        setBrightness(cctBrightness);
    }
    const rgbBrightness = (0, lodash_1.get)(deviceState, 'rgbBrightness', null);
    if (rgbBrightness !== null && (colorMode === 'rgb' || colorMode === null)) {
        setBrightness(rgbBrightness);
    }
    return CUBEState;
}
//# sourceMappingURL=fiveColorLamp.js.map