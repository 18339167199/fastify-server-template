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
/** 四通道开关 (Four channel switch) */
class Uiid7013 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '3' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '4' }
            ]
        };
    }
}
Uiid7013.uiid = uiid_1.Uiid.uiid_7013;
exports.default = Uiid7013;
//# sourceMappingURL=index.js.map