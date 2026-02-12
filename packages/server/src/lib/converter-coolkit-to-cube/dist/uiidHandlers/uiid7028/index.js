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
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
const zigbee_1 = __importDefault(require("../zigbee"));
/** 单零火 Zigbee 墙面开关单通道 (Single Zero Fire Zigbee Wall Switch Single Channel)*/
class Uiid7028 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [
                { capability: capability_1.Capability.TOGGLE_RELAY_SEPARATE, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.TOGGLE_EXTERNAL,
                    permission: capability_1.Permission.UPDATED,
                    name: '1',
                    settings: {
                        supportedCapabilities: {
                            type: 'enum',
                            permission: '01',
                            values: [
                                'press' // 按压
                            ]
                        }
                    }
                },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE_STARTUP, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.uiid7028And7029And7030(coolkitState, this._toggleLength);
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        return CUBEStateToCoolkitState_1.default.uiid7028And7029And7030(CUBEState);
    }
}
Uiid7028.uiid = uiid_1.Uiid.uiid_7028;
exports.default = Uiid7028;
//# sourceMappingURL=index.js.map