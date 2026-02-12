"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const lodash_1 = require("lodash");
const tools_1 = require("../common/utils/tools");
const device_1 = require("../../types/coolkit/device");
/** 双色灯 (bicolor lamp) */
class Uiid1258 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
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
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        const CUBEState = {};
        const brightness = (0, lodash_1.get)(coolkitState, 'brightness', null) ?? (0, lodash_1.get)(coolkitState, 'cctBrightness', null);
        if (brightness !== null) {
            (0, lodash_1.merge)(CUBEState, {
                brightness: {
                    brightness
                }
            });
        }
        let colorTemp = (0, lodash_1.get)(coolkitState, 'colorTemp', null);
        if (colorTemp !== null && colorTemp >= 0 && colorTemp <= 100) {
            // 转成开尔文值
            colorTemp = (0, tools_1.toIntNumber)((colorTemp / 100) * (6500 - 2000) + 2000);
            (0, lodash_1.merge)(CUBEState, {
                [capability_1.Capability.COLOR_TEMPERATURE]: {
                    colorTemperature: colorTemp
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        // 控制亮度需要将 switch: 'on' 参数同时下发 (To control the brightness, you need to send the switch: 'on' parameter at the same time.)
        const brightness = (0, lodash_1.get)(CUBEState, [capability_1.Capability.BRIGHTNESS, 'brightness'], null);
        if (brightness !== null) {
            (0, lodash_1.merge)(coolkitState, {
                brightness,
                switch: 'on'
            });
        }
        // 控制色温需要将 switch: 'on' 参数同时下发 (To control color temperature, you need to send the switch: 'on' parameter at the same time.)
        let colorTemp = (0, lodash_1.get)(CUBEState, [capability_1.Capability.COLOR_TEMPERATURE, 'colorTemperature'], null);
        if (colorTemp !== null) {
            colorTemp = (0, tools_1.toIntNumber)(((colorTemp - 2000) / (6500 - 2000)) * 100);
            (0, lodash_1.merge)(coolkitState, {
                colorTemp,
                switch: 'on'
            });
        }
        return coolkitState;
    }
}
Uiid1258.uiid = uiid_1.Uiid.uiid_1258;
exports.default = Uiid1258;
//# sourceMappingURL=index.js.map