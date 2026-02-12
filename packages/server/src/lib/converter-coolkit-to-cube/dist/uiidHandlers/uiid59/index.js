"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.effectList = void 0;
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const UIID59_1 = require("../../lib/coolkit-device-protocol/lib/uiidModule/UIID59");
const lodash_1 = require("lodash");
const percentTranslateToHundred_1 = __importDefault(require("../common/utils/percentTranslateToHundred"));
const percentTranslateFromHundred_1 = __importDefault(require("../common/utils/percentTranslateFromHundred"));
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const color_1 = require("../../utils/color");
const tools_1 = require("../common/utils/tools");
/** 灯带模式映射: number --> string */
exports.effectList = [
    'Colorful',
    'Colorful Gradient',
    'Colorful Breath',
    'DIY Gradient',
    'DIY Pulse',
    'DIY Breath',
    'DIY Strobe',
    'RGB Gradient',
    'RGB Pulse',
    'RGB Breath',
    'RGB Strobe',
    'Music Visualizer'
];
/** 律动灯带 (Rhythm light strip) */
class Uiid59 extends BaseOperate_1.default {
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
                            min: 2700,
                            max: 6500,
                            precision: 1
                        }
                    }
                },
                { capability: capability_1.Capability.COLOR_RGB, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.MODE,
                    name: 'lightMode',
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: exports.effectList
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const brightness = (0, lodash_1.get)(coolkitState, 'bright', null);
        if (brightness !== null) {
            (0, lodash_1.merge)(CUBEState, {
                brightness: {
                    brightness
                }
            });
        }
        const redValue = (0, lodash_1.get)(coolkitState, 'colorR', null);
        const greenValue = (0, lodash_1.get)(coolkitState, 'colorG', null);
        const blueValue = (0, lodash_1.get)(coolkitState, 'colorB', null);
        const lightType = (0, lodash_1.get)(coolkitState, 'light_type', null);
        const mode = (0, lodash_1.get)(coolkitState, 'mode', null);
        if (redValue !== null && greenValue !== null && blueValue !== null) {
            // HA中彩光模式才能设置RGB值, 否则会和色温相互覆盖
            // TODO: 待确认以后对ihost的smart-home是否有影响
            if (lightType === 1) {
                (0, lodash_1.merge)(CUBEState, {
                    'color-rgb': {
                        red: redValue,
                        green: greenValue,
                        blue: blueValue
                    }
                });
            }
            let index = UIID59_1.fakeTempList.findIndex((v) => v === `${redValue},${greenValue},${blueValue}`);
            index = index > -1 ? index : 0;
            let colorTemperature = 100 - (0, percentTranslateToHundred_1.default)(index, [0, 142], false);
            colorTemperature = (0, tools_1.toIntNumber)((colorTemperature / 100) * (6500 - 2700) + 2700);
            // HA中白光模式才能设置色温值, 否则会和RGB相互覆盖
            // TODO: 待确认以后对ihost的smart-home是否有影响
            if (lightType === 2) {
                (0, lodash_1.merge)(CUBEState, {
                    'color-temperature': {
                        colorTemperature
                    }
                });
            }
        }
        if (mode !== null) {
            const modeEffect = exports.effectList[Number(mode) - 1] || null;
            if (modeEffect !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    mode: {
                        lightMode: {
                            modeValue: modeEffect
                        }
                    }
                });
            }
        }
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
            colorTemp = (0, tools_1.toIntNumber)(((colorTemp - 2700) / (6500 - 2700)) * 100);
            colorTemp = (0, percentTranslateFromHundred_1.default)(colorTemp, [0, 142]);
            colorTemp = 142 - colorTemp;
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
        if (brightnessObj || colorTempObj || colorRgbObj) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'setMultiLightControl', { brightness, colorTemp, hue, mode: colorMode, saturation });
            coolkitState = proxy;
        }
        if (modeObj) {
            const mode = exports.effectList.findIndex((item) => item === modeObj.lightMode.modeValue) + 1;
            mode > 0 && (0, lodash_1.assign)(coolkitState, { mode });
        }
        return coolkitState;
    }
}
Uiid59.uiid = uiid_1.Uiid.uiid_59;
exports.default = Uiid59;
//# sourceMappingURL=index.js.map