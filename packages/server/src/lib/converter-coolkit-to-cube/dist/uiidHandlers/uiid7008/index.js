"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const lodash_1 = require("lodash");
const zigbee_1 = __importDefault(require("../zigbee"));
/** 双色灯 (bicolor lamp)*/
class Uiid7008 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.COLOR_TEMPERATURE, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        /**
         * uiid 7008 同步时获取到的亮度字段为：cctBrightness (uiid 7008 The brightness field obtained during synchronization is: cctBrightness)
         * sse 同步亮度消息时字段为：brightness (When sse synchronizes brightness messages, the field is: brightness)
         */
        const brightness = (0, lodash_1.get)(coolkitState, 'brightness', null) ?? (0, lodash_1.get)(coolkitState, 'cctBrightness', null);
        if (brightness !== null) {
            (0, lodash_1.merge)(CUBEState, {
                brightness: {
                    brightness
                }
            });
        }
        const colorTemp = (0, lodash_1.get)(coolkitState, 'colorTemp', null);
        if (colorTemp !== null && colorTemp >= 0 && colorTemp <= 100) {
            (0, lodash_1.merge)(CUBEState, {
                'color-temperature': {
                    colorTemperature: colorTemp
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = {};
        // 控制亮度需要将 switch: 'on' 参数同时下发 (To control the brightness, you need to send the switch: 'on' parameter at the same time.)
        const brightness = (0, lodash_1.get)(CUBEState, ['brightness', 'brightness'], null);
        if (brightness !== null) {
            (0, lodash_1.merge)(coolkitState, {
                brightness,
                switch: 'on'
            });
        }
        // 控制色温需要将 switch: 'on' 参数同时下发 (To control color temperature, you need to send the switch: 'on' parameter at the same time.)
        const colorTemp = (0, lodash_1.get)(CUBEState, ['color-temperature', 'colorTemperature'], null);
        if (colorTemp !== null) {
            (0, lodash_1.merge)(coolkitState, {
                colorTemp,
                switch: 'on'
            });
        }
        return coolkitState;
    }
}
Uiid7008.uiid = uiid_1.Uiid.uiid_7008;
exports.default = Uiid7008;
//# sourceMappingURL=index.js.map