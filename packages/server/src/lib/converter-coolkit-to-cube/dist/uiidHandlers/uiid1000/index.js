"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const zigbee_1 = __importDefault(require("../zigbee"));
/** 无线按键 (wireless button) */
/** zigbee 设备 */
class Uiid1000 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.BUTTON,
            capabilities: [
                {
                    capability: capability_1.Capability.PRESS,
                    permission: capability_1.Permission.UPDATED,
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.press(coolkitState);
    }
}
Uiid1000.uiid = uiid_1.Uiid.uiid_1000;
exports.default = Uiid1000;
//# sourceMappingURL=index.js.map