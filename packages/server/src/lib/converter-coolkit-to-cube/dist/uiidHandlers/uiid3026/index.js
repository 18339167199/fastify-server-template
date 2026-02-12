"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
/** 门磁 (Door magnet)*/
class Uiid3026 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CONTACT_SENSOR,
            capabilities: [{ capability: capability_1.Capability.CONTACT, permission: capability_1.Permission.UPDATED }]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        return coolkitStateToCUBEState_1.default.contactSensor(coolkitState);
    }
}
Uiid3026.uiid = uiid_1.Uiid.uiid_3026;
exports.default = Uiid3026;
//# sourceMappingURL=index.js.map