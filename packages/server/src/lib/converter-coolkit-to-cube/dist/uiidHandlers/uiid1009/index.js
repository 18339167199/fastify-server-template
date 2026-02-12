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
/** 单通道插座 (single channel socket)*/
class Uiid1009 extends zigbee_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [{ capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED }]
        };
    }
}
Uiid1009.uiid = uiid_1.Uiid.uiid_1009;
exports.default = Uiid1009;
//# sourceMappingURL=index.js.map