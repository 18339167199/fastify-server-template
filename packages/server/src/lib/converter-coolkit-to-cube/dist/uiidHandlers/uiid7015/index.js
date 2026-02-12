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
const lodash_1 = require("lodash");
const zigbee_1 = __importDefault(require("../zigbee"));
/** 窗帘 (curtain)*/
class Uiid7016 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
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
        const curPercent = (0, lodash_1.get)(coolkitState, 'curPercent', null);
        const eWeLinkUpperLimitState = (0, lodash_1.get)(this.device, ['params', 'upperLimitState'], null);
        const eWeLinkLowerLimitState = (0, lodash_1.get)(this.device, ['params', 'lowerLimitState'], null);
        const upperLimitState = (0, lodash_1.get)(coolkitState, 'upperLimitState', eWeLinkUpperLimitState);
        const lowerLimitState = (0, lodash_1.get)(coolkitState, 'lowerLimitState', eWeLinkLowerLimitState);
        // 上限位校准状态 String	"calibrated "：已校准"uncalibrated"：未校准 (Upper limit calibration status String "calibrated ": calibrated "uncalibrated": not calibrated)
        if (upperLimitState === 'calibrated' && lowerLimitState === 'calibrated') {
            (0, lodash_1.merge)(iHostState, {
                'motor-clb': {
                    motorClb: 'normal'
                }
            });
        }
        else {
            (0, lodash_1.merge)(iHostState, {
                'motor-clb': {
                    motorClb: 'calibration'
                }
            });
        }
        if (curPercent === 255) {
            (0, lodash_1.merge)(iHostState, {
                'motor-clb': {
                    motorClb: 'calibration'
                }
            });
        }
        return iHostState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        return CUBEStateToCoolkitState_1.default.curtain(CUBEState);
    }
}
Uiid7016.uiid = uiid_1.Uiid.uiid_7016;
exports.default = Uiid7016;
//# sourceMappingURL=index.js.map