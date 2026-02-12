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
const lodash_1 = require("lodash");
/** 门磁 (Door magnet) */
/** zigbee 设备 */
class Uiid7003 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CONTACT_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.CONTACT, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.TAMPER_ALERT, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = coolkitStateToCUBEState_1.default.contactSensor(coolkitState);
        // 在zigbee-P上，局域网sse和 websocket 都上报了 “被装上” 和 “被拆下” (On zigbee-P, both LAN SSE and websocket reported "mounted" and "removed")
        // 在zigbee-U上，websocket只上报了 “被拆下”(On zigbee-U, websocket only reports "removed")
        // 检测到拆除，split 字段存在时值只能为1 (When demolition is detected, the value of split field can only be 1 when it exists.)
        const split = (0, lodash_1.get)(coolkitState, 'split', null);
        if (split !== null) {
            (0, lodash_1.merge)(iHostState, {
                'tamper-alert': {
                    tamper: split === 1 ? 'detected' : 'clear'
                }
            });
        }
        return iHostState;
    }
}
Uiid7003.uiid = uiid_1.Uiid.uiid_7003;
exports.default = Uiid7003;
//# sourceMappingURL=index.js.map