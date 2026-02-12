"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const zigbee_1 = __importDefault(require("../zigbee"));
/** 温湿度传感器 (Temperature and humidity sensor)*/
class Uiid7014 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.TEMPERATURE_AND_HUMIDITY_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.TEMPERATURE, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.HUMIDITY, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.temAndHum(coolkitState);
    }
}
Uiid7014.uiid = uiid_1.Uiid.uiid_7014;
exports.default = Uiid7014;
//# sourceMappingURL=index.js.map