"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const lodash_1 = require("lodash");
/** 双色灯 (bicolor lamp)*/
class Uiid1257 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const brightness = (0, lodash_1.get)(coolkitState, 'brightness', null);
        if (brightness !== null) {
            (0, lodash_1.merge)(CUBEState, {
                [capability_1.Capability.BRIGHTNESS]: {
                    brightness
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = {};
        const brightness = (0, lodash_1.get)(CUBEState, [capability_1.Capability.BRIGHTNESS, 'brightness'], null);
        if (brightness !== null) {
            (0, lodash_1.merge)(coolkitState, {
                brightness,
                switch: 'on'
            });
        }
        return coolkitState;
    }
}
Uiid1257.uiid = uiid_1.Uiid.uiid_1257;
exports.default = Uiid1257;
//# sourceMappingURL=index.js.map