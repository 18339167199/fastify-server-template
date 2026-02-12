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
/** 水浸 (water immersion sensor)*/
class Uiid7019 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.WATER_LEAK_DETECTOR,
            capabilities: [
                { capability: capability_1.Capability.WATER_LEAK, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.BATTERY, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.waterSensor(coolkitState);
    }
}
Uiid7019.uiid = uiid_1.Uiid.uiid_7019;
exports.default = Uiid7019;
//# sourceMappingURL=index.js.map