"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const lodash_1 = require("lodash");
const zigbee_1 = __importDefault(require("../zigbee"));
/** Zigbee电量统计插座-三通道协议 (Zigbee power statistics socket - three channel protocol)*/
class Uiid7022 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '3' }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const toggle = {};
        for (const key in coolkitState) {
            if (!key.startsWith('switch_'))
                continue;
            toggle[parseInt(key.split('_')[1]) + 1] = {
                toggleState: coolkitState[key] ? 'on' : 'off'
            };
        }
        return {
            toggle
        };
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const power = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER);
        const deviceState = {};
        if (power) {
            for (let i = 0; i < this._toggleLength; i++) {
                (0, lodash_1.set)(deviceState, `switch_0${i}`, power.powerState === 'on');
            }
        }
        else {
            const toggleObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.TOGGLE);
            if (toggleObj) {
                for (const toggleIndex in toggleObj) {
                    (0, lodash_1.set)(deviceState, `switch_0${parseInt(toggleIndex) - 1}`, toggleObj[toggleIndex].toggleState === 'on');
                }
            }
        }
        return deviceState;
    }
}
Uiid7022.uiid = uiid_1.Uiid.uiid_7022;
exports.default = Uiid7022;
//# sourceMappingURL=index.js.map