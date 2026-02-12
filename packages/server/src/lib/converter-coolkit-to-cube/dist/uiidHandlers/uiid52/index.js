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
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const lodash_1 = require("lodash");
const percentTranslateToHundred_1 = __importDefault(require("../common/utils/percentTranslateToHundred"));
const percentTranslateFromHundred_1 = __importDefault(require("../common/utils/percentTranslateFromHundred"));
/** 调光调色温吸顶灯 (Dimming color temperature ceiling light) */
class Uiid52 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.BRIGHTNESS,
                    permission: capability_1.Permission.UPDATE_UPDATED
                },
                { capability: capability_1.Capability.COLOR_TEMPERATURE, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const powerState = (0, lodash_1.get)(coolkitState, 'state', null);
        if (powerState !== null) {
            (0, lodash_1.merge)(CUBEState, {
                power: {
                    powerState
                }
            });
        }
        const channel0 = (0, lodash_1.get)(coolkitState, 'channel0', null);
        if (channel0 !== null) {
            (0, lodash_1.merge)(CUBEState, {
                brightness: {
                    brightness: (0, percentTranslateToHundred_1.default)(Number(channel0), [25, 255])
                }
            });
        }
        const channel1 = (0, lodash_1.get)(coolkitState, 'channel1', null);
        if (channel1 !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'color-temperature': {
                    colorTemperature: 100 - (0, percentTranslateToHundred_1.default)(Number(channel1), [25, 255], false)
                }
            });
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
        let powerState;
        let brightness;
        let colorTemp;
        if (powerStateObj) {
            powerState = powerStateObj.powerState;
            const proxy = (0, lib_1.controlDevice)(this.device, 'toggle', { switch: powerState });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (brightnessObj) {
            brightness = brightnessObj.brightness;
            brightness = (0, percentTranslateFromHundred_1.default)(brightness, [25, 255]);
            const proxy = (0, lib_1.controlDevice)(this.device, 'setBrightness', { brightness });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (colorTempObj) {
            colorTemp = colorTempObj.colorTemperature;
            colorTemp = (0, percentTranslateFromHundred_1.default)(100 - colorTemp, [25, 255]);
            const proxy = (0, lib_1.controlDevice)(this.device, 'setColorTemperature', { colorTemp });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (Object.keys(CUBEState).length >= 2) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'setMultiLightControl', { brightness, colorTemp });
            coolkitState = proxy;
        }
        return coolkitState;
    }
}
Uiid52.uiid = uiid_1.Uiid.uiid_52;
exports.default = Uiid52;
//# sourceMappingURL=index.js.map