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
/** Zigbee电量统计插座-单通道协议 (Zigbee power statistics socket - single channel protocol)*/
class Uiid7020 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [{ capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED }]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.getSingleProtocolIHostState(coolkitState, (powerState) => (powerState ? 'on' : 'off'));
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        return CUBEStateToCoolkitState_1.default.getSingleProtocolDeviceState(CUBEState, (powerState) => powerState === 'on');
    }
}
Uiid7020.uiid = uiid_1.Uiid.uiid_7020;
exports.default = Uiid7020;
//# sourceMappingURL=index.js.map