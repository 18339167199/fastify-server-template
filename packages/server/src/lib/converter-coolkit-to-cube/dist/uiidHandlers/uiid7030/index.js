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
/** 单零火 Zigbee 墙面开关多通道 (Single Zero Fire Zigbee Wall Switch Multi-Channel)*/
class Uiid7030 extends zigbee_1.default {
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
                {
                    capability: capability_1.Capability.TOGGLE_EXTERNAL,
                    permission: capability_1.Permission.UPDATED,
                    name: '2',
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
                {
                    capability: capability_1.Capability.TOGGLE_EXTERNAL,
                    permission: capability_1.Permission.UPDATED,
                    name: '3',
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
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '3' },
                { capability: capability_1.Capability.TOGGLE_STARTUP, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE_STARTUP, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE_STARTUP, permission: capability_1.Permission.UPDATE_UPDATED, name: '3' }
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
Uiid7030.uiid = uiid_1.Uiid.uiid_7030;
exports.default = Uiid7030;
//# sourceMappingURL=index.js.map