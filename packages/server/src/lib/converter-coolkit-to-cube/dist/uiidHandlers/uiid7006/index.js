"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
const lodash_1 = require("lodash");
/** 窗帘 (curtain)*/
class Uiid7006 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CURTAIN,
            capabilities: [
                {
                    capability: capability_1.Capability.MOTOR_CLB,
                    permission: capability_1.Permission.UPDATED
                },
                { capability: capability_1.Capability.MOTOR_CONTROL, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.PERCENTAGE,
                    permission: capability_1.Permission.UPDATE_UPDATED
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = coolkitStateToCUBEState_1.default.curtain(coolkitState);
        const motorClb = (0, lodash_1.get)(coolkitState, 'motorClb', null);
        const battery = (0, lodash_1.get)(coolkitState, 'battery', null);
        if (motorClb !== null) {
            (0, lodash_1.merge)(iHostState, {
                'motor-clb': {
                    motorClb
                }
            });
        }
        if (battery !== null) {
            (0, lodash_1.merge)(iHostState, {
                battery: {
                    battery
                }
            });
        }
        return iHostState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        return CUBEStateToCoolkitState_1.default.curtain(CUBEState);
    }
}
Uiid7006.uiid = uiid_1.Uiid.uiid_7006;
exports.default = Uiid7006;
//# sourceMappingURL=index.js.map