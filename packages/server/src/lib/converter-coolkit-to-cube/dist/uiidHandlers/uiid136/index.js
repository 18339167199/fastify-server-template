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
/** 双色冷暖灯_支持2.4G轻智能 (Dual-color heating and cooling lamp supports 2.4g light intelligence)*/
class Uiid136 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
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
                    permission: capability_1.Permission.UPDATE_UPDATED
                },
                { capability: capability_1.Capability.COLOR_RGB, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const ltype = (0, lodash_1.get)(coolkitState, 'ltype', null);
        const ctValue = ltype !== null ? (0, lodash_1.get)(coolkitState, [ltype, 'ct'], null) : null;
        return (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.light(coolkitState, ctValue, false));
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        const ct = CUBEState['color-temperature']?.colorTemperature;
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
        const { isInLan = false } = options ?? {};
        if (!isInLan)
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        const powerState = (0, lodash_1.get)(state, capability_1.Capability.POWER, null);
        const brightness = (0, lodash_1.get)(state, capability_1.Capability.BRIGHTNESS, null);
        if (state && powerState && brightness && state) {
            const result = [];
            const powerCUBEState = (0, lodash_1.pick)(state, capability_1.Capability.POWER);
            const powerCoolkitState = this._CUBEStateToCoolkitState(powerCUBEState, options);
            if (!(0, lodash_1.isEmpty)(powerCoolkitState))
                result.push({ path: device_1.ControlPath.SWITCH, state: powerCoolkitState });
            const lightCUBEState = (0, lodash_1.omit)(state, capability_1.Capability.POWER);
            const lightCoolkitState = this._CUBEStateToCoolkitState(lightCUBEState, options);
            if (!(0, lodash_1.isEmpty)(lightCoolkitState))
                result.push({ path: device_1.ControlPath.DIMMABLE, state: lightCoolkitState });
            return result;
        }
        return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
    }
}
Uiid136.uiid = uiid_1.Uiid.uiid_136;
exports.default = Uiid136;
//# sourceMappingURL=index.js.map