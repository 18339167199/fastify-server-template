"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
var ProductModel7016;
(function (ProductModel7016) {
    ProductModel7016["SONOFF"] = "SNZB-06P";
    ProductModel7016["EWELINK"] = "CK-BL702-MWS-01(7016)";
})(ProductModel7016 || (ProductModel7016 = {}));
/**人体存在传感器 (human presence sensor)*/
class Uiid7016 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState) {
        const { productModel } = this.device;
        const defaultCategoryAndCapabilities = {
            remark: '生产型号为松诺时，拥有人体移动监测和明亮度等级两个能力，型号为易微联时仅拥有人体移动监测 (When the production model is SONOFF, it has both human body movement monitoring and brightness level capabilities. When the production model is eWeLink, it only has human body movement monitoring.)',
            [ProductModel7016.EWELINK]: {
                category: category_1.Category.MOTION_SENSOR,
                capabilities: [{ capability: capability_1.Capability.MOTION, permission: capability_1.Permission.UPDATED }]
            },
            [ProductModel7016.SONOFF]: {
                category: category_1.Category.MOTION_SENSOR,
                capabilities: [
                    { capability: capability_1.Capability.MOTION, permission: capability_1.Permission.UPDATED },
                    {
                        capability: capability_1.Capability.ILLUMINATION_LEVEL,
                        permission: capability_1.Permission.UPDATED
                    }
                ]
            }
        };
        return (0, lodash_1.get)(defaultCategoryAndCapabilities, productModel);
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = {};
        const HUMAN_MAP = {
            0: false,
            1: true
        };
        const human = (0, lodash_1.get)(coolkitState, 'human', null);
        if (human !== null) {
            (0, lodash_1.set)(iHostState, [capability_1.Capability.MOTION, capability_1.Capability.MOTION], HUMAN_MAP[human]);
        }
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
Uiid7016.uiid = uiid_1.Uiid.uiid_7016;
exports.default = Uiid7016;
//# sourceMappingURL=index.js.map