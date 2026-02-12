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
/** 单通道开关 (single channel switch)*/
class Uiid7010 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [{ capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED }]
        };
    }
}
Uiid7010.uiid = uiid_1.Uiid.uiid_7010;
exports.default = Uiid7010;
//# sourceMappingURL=index.js.map