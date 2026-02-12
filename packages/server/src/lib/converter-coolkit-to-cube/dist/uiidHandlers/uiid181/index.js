"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const categoryAndCapabilities_1 = __importDefault(require("../common/categoryAndCapabilities"));
const lodash_1 = require("lodash");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
/** 恒温恒湿改装件 (Constant temperature and humidity modification parts)*/
class Uiid181 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.TEMPERATURE,
                    permission: capability_1.Permission.UPDATED
                },
                {
                    capability: capability_1.Capability.HUMIDITY,
                    permission: capability_1.Permission.UPDATED
                },
                {
                    capability: capability_1.Capability.MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'thermostatMode',
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: ['auto', 'manual'] // 自定义模式值，如果配置则全部覆盖
                        }
                    }
                },
                {
                    capability: capability_1.Capability.NETWORK_LED,
                    permission: capability_1.Permission.UPDATE_UPDATED
                },
                {
                    capability: capability_1.Capability.STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['on', 'stay', 'off']
                        }
                    }
                },
                { capability: capability_1.Capability.IDENTIFY, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware() {
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = categoryAndCapabilities_1.default.getCapabilitiesBy181And15(capabilities, this.device);
        return {
            capabilities,
            category: this.defaultCategoryAndCapabilities.category
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.uiid181And15(coolkitState));
        const autoControlEnabled = (0, lodash_1.get)(coolkitState, 'autoControlEnabled', null);
        if (autoControlEnabled !== null) {
            (0, lodash_1.assign)(CUBEState, {
                // deviceType模式 --- temperature温度控制，humidity湿度控制，normal正常，即手动控制开关状态
                // deviceType mode ---temperature temperature control, humidity control, normal, that is, manual control switch status
                mode: {
                    thermostatMode: {
                        modeValue: autoControlEnabled === 0 ? 'manual' : 'auto'
                    }
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        const identify = (0, lodash_1.get)(CUBEState, [capability_1.Capability.IDENTIFY], null);
        if (identify) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'refreshPowerInfo');
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan } = options ?? {};
        if (!isInLan)
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        const result = super.convertCUBEDataToCoolkitState({ state: (0, lodash_1.omit)(state, capability_1.Capability.NETWORK_LED), capabilities, options });
        const sledOnline = (0, lodash_1.get)(state, [capability_1.Capability.NETWORK_LED, 'powerState']);
        if (sledOnline) {
            result.push({
                path: device_1.ControlPath.SLED_ONLINE2,
                state: {
                    sledOnline
                }
            });
        }
        return result;
    }
}
Uiid181.uiid = uiid_1.Uiid.uiid_181;
exports.default = Uiid181;
//# sourceMappingURL=index.js.map