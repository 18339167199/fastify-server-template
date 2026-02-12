"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const lodash_1 = require("lodash");
const lodash_2 = require("lodash");
/** 虚拟无线按键 (Virtual wireless button) */
class Uiid265 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.BUTTON,
            capabilities: [
                {
                    capability: capability_1.Capability.PRESS,
                    permission: capability_1.Permission.UPDATE_UPDATED,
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
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const pressState = (0, lodash_2.get)(CUBEState, ['press', 'press'], null);
        const BUTTON_PRESS_MAP = {
            0: 'singlePress',
            1: 'doublePress',
            2: 'longPress'
        };
        const key = (0, lodash_1.toNumber)(Object.entries(BUTTON_PRESS_MAP).find(([k, v]) => v === pressState)?.[0]);
        return {
            key,
            trigTime: (0, lodash_1.toString)(Date.now())
        };
    }
}
Uiid265.uiid = uiid_1.Uiid.uiid_265;
exports.default = Uiid265;
//# sourceMappingURL=index.js.map