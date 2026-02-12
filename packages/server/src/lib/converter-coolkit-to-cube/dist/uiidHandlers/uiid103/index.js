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
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
const tools_1 = require("../common/utils/tools");
/** 双色冷暖灯 (双色冷暖灯)*/
class Uiid103 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.BRIGHTNESS,
                    permission: capability_1.Permission.UPDATE_UPDATED
                },
                {
                    capability: capability_1.Capability.COLOR_TEMPERATURE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        colorTemperatureKelvin: {
                            permission: '01',
                            type: 'numeric',
                            min: 2700,
                            max: 6500,
                            precision: 1
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const ltype = (0, lodash_1.get)(coolkitState, 'ltype', null);
        let ctValue = ltype !== null ? (0, lodash_1.get)(coolkitState, [ltype, 'ct'], null) : null;
        if ((0, lodash_1.isNumber)(ctValue)) {
            // 先从0到255的区间转回0到100的区间
            ctValue = (0, tools_1.toIntNumber)((ctValue / 255) * 100);
            // 之后转到开尔文值
            ctValue = (0, tools_1.toIntNumber)((ctValue / 100) * (6500 - 2700) + 2700);
        }
        (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.light(coolkitState, ctValue, false));
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        let ct = (0, lodash_1.get)(CUBEState, [capability_1.Capability.COLOR_TEMPERATURE, 'colorTemperature'], undefined);
        if ((0, lodash_1.isNumber)(ct)) {
            // 先从开尔文转回0到100的区间
            ct = (0, tools_1.toIntNumber)(((ct - 2700) / (6500 - 2700)) * 100);
            // 之后转回0到255的区间
            ct = (0, tools_1.toIntNumber)((ct / 100) * 255);
        }
        const { isInLan = false, lanState, coolkitState: currentCoolkitState } = options ?? {};
        (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.light({
            CUBEState,
            coolkitState: currentCoolkitState,
            isInLan,
            lanState,
            ct
        }));
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const powerState = (0, lodash_1.get)(state, capability_1.Capability.POWER, null);
        const brightness = (0, lodash_1.get)(state, capability_1.Capability.BRIGHTNESS, null);
        const colorTemperature = (0, lodash_1.get)(state, capability_1.Capability.COLOR_TEMPERATURE, null);
        const colorRGB = (0, lodash_1.get)(state, capability_1.Capability.COLOR_RGB, null);
        const result = [];
        const { isInLan = false } = options ?? {};
        if (powerState) {
            const powerCUBEState = (0, lodash_1.pick)(state, capability_1.Capability.POWER);
            const powerCoolkitState = this._CUBEStateToCoolkitState(powerCUBEState, options);
            result.push({ path: isInLan ? device_1.ControlPath.SWITCH : undefined, state: powerCoolkitState });
        }
        if (brightness || colorRGB || colorTemperature) {
            const lightCUBEState = (0, lodash_1.omit)(state, capability_1.Capability.POWER);
            const lightCoolkitState = this._CUBEStateToCoolkitState(lightCUBEState, options);
            result.push({ path: isInLan ? device_1.ControlPath.DIMMABLE : undefined, state: lightCoolkitState });
        }
        return result;
    }
}
Uiid103.uiid = uiid_1.Uiid.uiid_103;
exports.default = Uiid103;
//# sourceMappingURL=index.js.map