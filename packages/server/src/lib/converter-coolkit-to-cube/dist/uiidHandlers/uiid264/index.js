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
/** 虚拟单通道开关  (Virtual single channel switch)*/
/** 单通道使用多通道协议 */
class Uiid264 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [{ capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED }]
        };
    }
}
Uiid264.uiid = uiid_1.Uiid.uiid_264;
exports.default = Uiid264;
//# sourceMappingURL=index.js.map