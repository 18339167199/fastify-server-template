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
const lodash_1 = require("lodash");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
/** 单通道插座 (single channel socket)*/
class Uiid190 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED
                },
                { capability: capability_1.Capability.VOLTAGE, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.ELECTRIC_CURRENT,
                    permission: capability_1.Permission.UPDATED
                },
                {
                    capability: capability_1.Capability.POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATED_QUERY,
                    settings: {
                        resolution: {
                            permission: '01',
                            type: 'numeric',
                            value: 3600
                        },
                        timeZoneOffset: {
                            permission: '01',
                            type: 'numeric',
                            min: -12,
                            max: 14,
                            value: 0
                        },
                        supportReportTypes: {
                            permission: '01',
                            type: 'enum',
                            values: ['today', 'current_month']
                        }
                    }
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
                { capability: capability_1.Capability.NETWORK_LED, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.IDENTIFY, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = capabilities.map((item) => {
            if (item.capability === capability_1.Capability.POWER_CONSUMPTION) {
                (0, lodash_1.set)(item, ['settings', 'timeZoneOffset', 'value'], this.device.params?.timeZone);
            }
            return item;
        });
        return {
            capabilities,
            category: this.defaultCategoryAndCapabilities.category
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        return coolkitStateToCUBEState_1.default.power(coolkitState, { powerConsumptionUnitValue: 100 });
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        const powerState = (0, lodash_1.get)(CUBEState, [capability_1.Capability.POWER, 'powerState'], null);
        const startup = (0, lodash_1.get)(CUBEState, [capability_1.Capability.STARTUP, 'startup'], null);
        const identify = (0, lodash_1.get)(CUBEState, [capability_1.Capability.IDENTIFY], null);
        if (powerState) {
            (0, lodash_1.assign)(coolkitState, {
                switches: [
                    {
                        outlet: 0,
                        switch: powerState
                    }
                ],
                operSide: 1
            });
        }
        if (startup) {
            (0, lodash_1.assign)(coolkitState, {
                configure: [
                    {
                        outlet: 0,
                        startup
                    }
                ]
            });
        }
        if (identify) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'refreshPowerInfo');
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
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
                path: device_1.ControlPath.SLED_ONLINE2,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'sledOnline')
                }
            });
        }
        if (coolkitState.switches) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.SWITCHES,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'switches', 'operSide')
                }
            });
        }
        if (coolkitState.configure) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.STARTUPS,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'configure')
                }
            });
        }
        return coolkitCommandsInLan;
    }
}
Uiid190.uiid = uiid_1.Uiid.uiid_190;
exports.default = Uiid190;
//# sourceMappingURL=index.js.map