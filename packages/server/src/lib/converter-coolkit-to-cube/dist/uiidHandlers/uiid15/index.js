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
const categoryAndCapabilities_1 = __importDefault(require("../common/categoryAndCapabilities"));
const lodash_1 = require("lodash");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
/** 恒温恒湿改装件 (Constant temperature and humidity modification parts)*/
class Uiid15 extends BaseOperate_1.default {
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
                }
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
        const deviceType = (0, lodash_1.get)(coolkitState, 'deviceType', null);
        if (deviceType !== null) {
            (0, lodash_1.assign)(CUBEState, {
                // deviceType模式 --- temperature温度控制，humidity湿度控制，normal正常，即手动控制开关状态
                // deviceType mode ---temperature temperature control, humidity control, normal, that is, manual control switch status
                mode: {
                    thermostatMode: {
                        modeValue: deviceType === 'normal' ? 'manual' : 'auto'
                    }
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = CUBEStateToCoolkitState_1.default.getSingleProtocolDeviceState(CUBEState);
        const newCoolkitState = {
            mainSwitch: (0, lodash_1.get)(coolkitState, 'switch', 'on'),
            deviceType: 'normal'
        };
        return newCoolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false, lanState } = options ?? {};
        if (!isInLan || !lanState)
            return this.getCoolKitCommand({ state, capabilities, options });
        const deviceType = (0, lodash_1.get)(lanState, 'deviceType', null);
        const isWrongModeToControl = deviceType !== 'normal';
        if (isWrongModeToControl)
            return [];
        return this.getCoolKitCommand({ state, capabilities, options });
    }
    /** 控制指令格式较为特殊, 单独重写 */
    getCoolKitCommand({ state, capabilities, options }) {
        const coolkitState = {};
        const { isInLan = false } = options ?? {};
        if (state) {
            (0, lodash_1.assign)(coolkitState, this._CUBEStateToCoolkitState(state, options));
        }
        if (capabilities) {
            (0, lodash_1.assign)(coolkitState, this._CUBECapabilitiesToCoolkitState?.(capabilities));
        }
        if (!isInLan) {
            return [{ state: coolkitState }];
        }
        // 局域网需要返回设备请求路径
        const coolkitCommandsInLan = [];
        if (coolkitState.sledOnline) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.SLED_ONLINE1,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'sledOnline')
                }
            });
        }
        if (coolkitState.switch) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.SWITCH,
                state: {
                    ...coolkitState
                }
            });
        }
        if (coolkitState.startup) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.STARTUP,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'startup')
                }
            });
        }
        return coolkitCommandsInLan;
    }
}
Uiid15.uiid = uiid_1.Uiid.uiid_15;
exports.default = Uiid15;
//# sourceMappingURL=index.js.map