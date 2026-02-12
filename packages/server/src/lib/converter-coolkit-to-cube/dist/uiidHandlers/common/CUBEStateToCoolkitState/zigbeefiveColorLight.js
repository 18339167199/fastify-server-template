"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zigbeeFiveColorLamp = zigbeeFiveColorLamp;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const color_1 = require("../../../utils/color");
const lib_1 = require("../../../lib/coolkit-device-protocol/lib");
const tools_1 = require("../utils/tools");
function zigbeeFiveColorLamp(CUBEState, device) {
    let deviceState = {};
    if (!device || (0, lodash_1.isEmpty)(CUBEState))
        return {};
    const powerStateObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER);
    const brightnessObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.BRIGHTNESS);
    const colorTempObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_TEMPERATURE);
    const colorRgbObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_RGB);
    const modeObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.MODE);
    let powerState;
    let brightness;
    let colorTemp;
    let hue;
    let colorMode;
    let saturation;
    if (powerStateObj) {
        powerState = powerStateObj.powerState;
        const proxy = (0, lib_1.controlDevice)(device, 'toggle', { switch: powerState });
        (0, lodash_1.assign)(deviceState, proxy);
    }
    if (brightnessObj) {
        brightness = brightnessObj.brightness;
        const proxy = (0, lib_1.controlDevice)(device, 'setBrightness', { brightness });
        (0, lodash_1.assign)(deviceState, proxy);
    }
    if (colorTempObj) {
        colorTemp = colorTempObj.colorTemperature;
        colorTemp = (0, tools_1.toIntNumber)(((colorTemp - 2700) / (6500 - 2700)) * 100);
        //解决zigbee五色灯设置色温时没有亮度字段问题
        //Solve the problem that there is no brightness field when setting the color temperature of the zigbee five-color lamp
        const modeProxy = (0, lib_1.controlDevice)(device, 'setLightMode', { colorMode: 'cct' });
        const proxy = (0, lib_1.controlDevice)(device, 'setColorTemperature', { colorTemp });
        (0, lodash_1.assign)(deviceState, modeProxy, proxy);
    }
    if (colorRgbObj) {
        const arr = (0, color_1.rgbToHsv)(colorRgbObj.red, colorRgbObj.green, colorRgbObj.blue);
        hue = arr[0];
        saturation = arr[1];
        //解决zigbee五色灯设置颜色时没有亮度字段问题
        //Solve the problem that there is no brightness field when setting the color of zigbee five-color lamp
        const modeProxy = (0, lib_1.controlDevice)(device, 'setLightMode', { colorMode: 'rgb' });
        const proxy = (0, lib_1.controlDevice)(device, 'setColor', { hue, saturation });
        (0, lodash_1.assign)(deviceState, modeProxy, proxy);
    }
    if (modeObj) {
        const modeMapObj = {
            colorTemperature: 'cct',
            color: 'rgb',
            whiteLight: 'white'
        };
        const modeValue = (0, lodash_1.get)(modeObj, ['lightMode', 'modeValue']);
        colorMode = modeMapObj[modeValue];
        const proxy = (0, lib_1.controlDevice)(device, 'setLightMode', { colorMode });
        (0, lodash_1.assign)(deviceState, proxy);
    }
    if (Object.keys(CUBEState).length === 2 && brightnessObj && modeObj) {
        const proxy = (0, lib_1.controlDevice)(device, 'setBrightness', { brightness: brightnessObj.brightness, mode: colorMode });
        (0, lodash_1.assign)(deviceState, proxy);
        return deviceState;
    }
    if ((brightnessObj && colorTempObj) || (brightnessObj && colorRgbObj)) {
        const proxy = (0, lib_1.controlDevice)(device, 'setMultiLightControl', { brightness, colorTemp, hue, mode: colorMode, saturation });
        deviceState = proxy;
    }
    return deviceState;
}
//# sourceMappingURL=zigbeefiveColorLight.js.map