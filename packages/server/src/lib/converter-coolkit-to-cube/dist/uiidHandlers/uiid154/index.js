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
const lodash_1 = require("lodash");
const tools_1 = require("../common/utils/tools");
/** 新版WIFI门磁（New version of wifi door sensor） */
class Uiid154 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CONTACT_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.CONTACT, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.BATTERY, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.DETECT_HOLD,
                    permission: capability_1.Permission.UPDATED
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const switchState = (0, lodash_1.get)(coolkitState, 'switch', null);
        const type = (0, lodash_1.get)(coolkitState, 'type', null);
        if (switchState !== null) {
            (0, lodash_1.merge)(CUBEState, [capability_1.Capability.CONTACT, capability_1.Capability.CONTACT], switchState === 'on');
        }
        if (switchState !== null && type !== null) {
            //type string | number
            //type 2 open
            //type 3 close
            //type 7 设备状态保持提醒 Device status reminder
            if (switchState === 'on' && type == 2) {
                (0, lodash_1.merge)(CUBEState, [capability_1.Capability.CONTACT, capability_1.Capability.CONTACT], true);
                (0, lodash_1.merge)(CUBEState, {
                    'detect-hold': {
                        detectHold: 'off'
                    }
                });
            }
            if (switchState === 'off' && type == 3) {
                (0, lodash_1.merge)(CUBEState, [capability_1.Capability.CONTACT, capability_1.Capability.CONTACT], false);
            }
            if (type == 7) {
                (0, lodash_1.merge)(CUBEState, {
                    'detect-hold': {
                        detectHold: switchState
                    }
                });
            }
        }
        const battery = (0, lodash_1.get)(coolkitState, 'battery', null);
        if (battery !== null) {
            (0, lodash_1.merge)(CUBEState, {
                battery: {
                    battery: (0, tools_1.toIntNumber)(battery)
                }
            });
        }
        return CUBEState;
    }
}
Uiid154.uiid = uiid_1.Uiid.uiid_15;
exports.default = Uiid154;
//# sourceMappingURL=index.js.map