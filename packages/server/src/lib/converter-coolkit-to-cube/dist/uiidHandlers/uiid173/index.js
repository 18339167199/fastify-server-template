"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const lodash_1 = require("lodash");
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const color_1 = require("../../utils/color");
const tools_1 = require("../common/utils/tools");
const uiid173And137_1 = require("../common/coolkitStateToCUBEState/uiid173And137");
/** 律动灯带-蓝牙版(rhythm Light strip Bluetooth version) */
class Uiid173 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT_STRIP,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.COLOR_TEMPERATURE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        colorTemperatureKelvin: {
                            permission: '01',
                            type: 'numeric',
                            min: 2600,
                            max: 6700,
                            precision: 1
                        }
                    }
                },
                { capability: capability_1.Capability.COLOR_RGB, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'lightMode',
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: [...uiid173And137_1.uiid173ModeKeyList, ...uiid173And137_1.uiid173EffectKeyList]
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.uiid173And137(coolkitState, 173));
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        let coolkitState = {};
        if (!this.device) {
            return {};
        }
        if ((0, lodash_1.isEmpty)(CUBEState)) {
            return {};
        }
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
            const proxy = (0, lib_1.controlDevice)(this.device, 'toggle', { switch: powerState });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (brightnessObj) {
            brightness = brightnessObj.brightness;
            const proxy = (0, lib_1.controlDevice)(this.device, 'setBrightness', { brightness });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (colorTempObj) {
            colorTemp = colorTempObj.colorTemperature;
            colorTemp = (0, tools_1.toIntNumber)(((colorTemp - 2600) / (6700 - 2600)) * 100);
            colorTemp = 100 - colorTemp;
            const proxy = (0, lib_1.controlDevice)(this.device, 'setColorTemperature', { colorTemp });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (colorRgbObj) {
            const arr = (0, color_1.rgbToHsv)(colorRgbObj.red, colorRgbObj.green, colorRgbObj.blue);
            hue = arr[0];
            saturation = arr[1];
            const proxy = (0, lib_1.controlDevice)(this.device, 'setColor', { hue, saturation });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (Object.keys(CUBEState).length === 2 && brightnessObj && modeObj) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'setBrightness', { brightness: brightnessObj.brightness, mode: colorMode });
            (0, lodash_1.assign)(coolkitState, proxy);
            return coolkitState;
        }
        if (Object.keys(CUBEState).length >= 2) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'setMultiLightControl', { brightness, colorTemp, hue, mode: colorMode, saturation });
            coolkitState = proxy;
        }
        if (modeObj) {
            const modeValue = (0, lodash_1.get)(modeObj, ['lightMode', 'modeValue']);
            if (uiid173And137_1.uiid173EffectKeyList.includes(modeValue)) {
                let modeEffect = uiid173And137_1.uiid173EffectList.get(modeValue);
                (0, lodash_1.assign)(coolkitState, { mode: modeEffect });
            }
            else {
                colorMode = uiid173And137_1.uiid173ModeList.get(modeValue);
                if (colorMode) {
                    const params = {
                        colorMode
                    };
                    if (colorRgbObj) {
                        (0, lodash_1.assign)(params, {
                            device: {
                                params: {
                                    bright: brightness,
                                    colorR: colorRgbObj.red,
                                    colorG: colorRgbObj.green,
                                    colorB: colorRgbObj.blue
                                }
                            }
                        });
                    }
                    else if (colorTempObj) {
                        (0, lodash_1.assign)(params, {
                            device: {
                                params: {
                                    bright: brightness,
                                    colorTemp
                                }
                            }
                        });
                    }
                    const proxy = (0, lib_1.controlDevice)(this.device, 'setLightMode', params);
                    (0, lodash_1.assign)(coolkitState, proxy);
                }
            }
        }
        return coolkitState;
    }
}
Uiid173.uiid = uiid_1.Uiid.uiid_173;
exports.default = Uiid173;
//# sourceMappingURL=index.js.map