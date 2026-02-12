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
/** 运动传感器 (motion sensor)*/
/** zigbee 设备 */
class Uiid7002 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.MOTION_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.MOTION, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.ILLUMINATION_LEVEL, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = coolkitStateToCUBEState_1.default.motionSensor(coolkitState);
        // uiid 7002 移动传感器需要同步光照等级数据 (uiid 7002 motion sensor need to sync illumination-level data)
        const brState = (0, lodash_1.get)(coolkitState, 'brState', null);
        if (brState !== null) {
            (0, lodash_1.merge)(iHostState, {
                'illumination-level': {
                    level: brState
                }
            });
        }
        return iHostState;
    }
}
Uiid7002.uiid = uiid_1.Uiid.uiid_7002;
exports.default = Uiid7002;
//# sourceMappingURL=index.js.map