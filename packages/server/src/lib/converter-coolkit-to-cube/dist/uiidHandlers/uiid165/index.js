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
const categoryAndCapabilities_1 = __importDefault(require("../common/categoryAndCapabilities"));
/** dual r3 lite 多功能双通道开关_支持电机模式 (Multifunctional dual-channel switch supports motor mode) */
class Uiid165 extends BaseOperate_1.default {
    /** 通道数 */
    get _toggleLength() {
        return 2;
    }
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState) {
        const defaultCategoryAndCapabilities = {
            remark: '设备类别取决于设备工作模式，workMode 为 1 时，设备为开关类别，为 2 时为窗帘类别 (The device category depends on the device working mode. When workMode is 1, the device is a switch category, and when it is 2, it is a curtain category.)',
            category: [category_1.Category.CURTAIN, category_1.Category.SWITCH],
            capabilities: {
                [category_1.Category.CURTAIN]: [
                    {
                        capability: capability_1.Capability.MOTOR_CLB,
                        permission: capability_1.Permission.UPDATED
                    },
                    { capability: capability_1.Capability.MOTOR_CONTROL, permission: capability_1.Permission.UPDATE_UPDATED },
                    { capability: capability_1.Capability.PERCENTAGE, permission: capability_1.Permission.UPDATE_UPDATED },
                    { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
                ],
                [category_1.Category.SWITCH]: [
                    { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                    { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                    { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                    { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
                ]
            }
        };
        const { display_category: category, capabilities } = categoryAndCapabilities_1.default.getCategoryAndCapabilitiesBy126And165(coolkitState, this.device, defaultCategoryAndCapabilities);
        return {
            category,
            capabilities
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = {};
        return (0, lodash_1.assign)(iHostState, coolkitStateToCUBEState_1.default.uiid126And165(this.device, coolkitState, this._toggleLength));
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const deviceState = {};
        return (0, lodash_1.assign)(deviceState, CUBEStateToCoolkitState_1.default.uiid126And165(CUBEState, this.device, !options?.isInLan));
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false, lanState } = options ?? {};
        if (!state)
            return [];
        if (!isInLan) {
            const coolkitState = this._CUBEStateToCoolkitState(state);
            return [{ state: coolkitState }];
        }
        const result = [];
        let path = device_1.ControlPath.SWITCHES;
        /** --------- 模式判断（Mode judgment）---------- */
        const { workMode } = lanState ?? {};
        if ((workMode && typeof workMode === 'number' && workMode === 3) || typeof workMode === 'string') {
            return [];
        }
        const toggleCUBEState = (0, lodash_1.get)(state, capability_1.Capability.TOGGLE);
        const motorControlCUBEState = (0, lodash_1.get)(state, capability_1.Capability.MOTOR_CONTROL);
        const percentageCUBEState = (0, lodash_1.get)(state, capability_1.Capability.PERCENTAGE);
        const networkLedCUBEState = (0, lodash_1.get)(state, capability_1.Capability.NETWORK_LED);
        if (toggleCUBEState && workMode === 2) {
            return [];
        }
        if ((motorControlCUBEState || percentageCUBEState) && workMode === 1) {
            return [];
        }
        /** --------- 模式判断（Mode judgment）---------- */
        /** --------- 电机控制 (Motor control)---------- */
        if (!state)
            return [];
        let coolkitState = this._CUBEStateToCoolkitState(state, options);
        const sledBright = (0, lodash_1.get)(coolkitState, 'sledBright');
        if (networkLedCUBEState) {
            result.push({
                path: device_1.ControlPath.SLED_BRIGHT,
                state: {
                    sledBright
                }
            });
        }
        if ((0, lodash_1.get)(coolkitState, 'motorTurn', null)) {
            coolkitState = (0, lodash_1.pick)(coolkitState, ['motorTurn']);
            path = device_1.ControlPath.MOTOR_TURN;
        }
        if ((0, lodash_1.get)(coolkitState, 'location', null)) {
            coolkitState = (0, lodash_1.pick)(coolkitState, ['location']);
            path = device_1.ControlPath.LOCATION;
        }
        /** --------- 电机控制 (Motor control)---------- */
        result.push({
            path,
            state: coolkitState
        });
        return result;
    }
}
Uiid165.uiid = uiid_1.Uiid.uiid_165;
exports.default = Uiid165;
//# sourceMappingURL=index.js.map