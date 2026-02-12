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
const tools_1 = require("../common/utils/tools");
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
/** UIID：32-功率检测插座过载告警 (32-Power detection socket overload alarm)*/
class Uiid32 extends BaseOperate_1.default {
    get channelProtocolType() {
        return this.device.model === 'SN-BL602-S40-01' ? device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL : device_1.ChannelProtocol.SINGLE_PROTOCOL;
    }
    constructor(device) {
        super(device);
        this._channelProtocolType = this.channelProtocolType;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SWITCH,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.NETWORK_LED, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.ELECTRIC_POWER, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.VOLTAGE, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED },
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
                {
                    capability: capability_1.Capability.IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const unitValueOptions = {
            powerUnitValue: 100,
            voltageUnitValue: 100,
            currentUnitValue: 100
        };
        const power = (0, lodash_1.get)(coolkitState, 'power', null); // 功率 (power)
        if (power !== null) {
            const powerNumber = (0, lodash_1.toNumber)(power);
            (0, lodash_1.assign)(CUBEState, {
                'electric-power': {
                    'electric-power': (0, tools_1.toIntNumber)(powerNumber * (unitValueOptions?.powerUnitValue ?? 1))
                }
            });
        }
        const voltage = (0, lodash_1.get)(coolkitState, 'voltage', null); // 电压 (Voltage)
        if (voltage !== null) {
            const voltageNumber = (0, lodash_1.toNumber)(voltage);
            (0, lodash_1.assign)(CUBEState, {
                voltage: {
                    voltage: (0, tools_1.toIntNumber)(voltageNumber * (unitValueOptions?.voltageUnitValue ?? 1))
                }
            });
        }
        const current = (0, lodash_1.get)(coolkitState, 'current', null); // 电量
        if (current !== null) {
            const currentNumber = (0, lodash_1.toNumber)(current);
            (0, lodash_1.assign)(CUBEState, {
                'electric-current': {
                    'electric-current': (0, tools_1.toIntNumber)(currentNumber * (unitValueOptions?.currentUnitValue ?? 1))
                }
            });
        }
        const sledOnline = (0, lodash_1.get)(coolkitState, 'sledOnline', null);
        if (sledOnline !== null) {
            (0, lodash_1.assign)(CUBEState, { 'network-led': { powerState: sledOnline } });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = {};
        const voltage = (0, lodash_1.get)(CUBEState, [capability_1.Capability.VOLTAGE, 'voltage'], null);
        if (voltage !== null) {
            (0, lodash_1.merge)(coolkitState, {
                voltage
            });
        }
        const power = (0, lodash_1.get)(CUBEState, [capability_1.Capability.ELECTRIC_POWER, 'electric-power'], null);
        if (power !== null) {
            (0, lodash_1.merge)(coolkitState, {
                power
            });
        }
        const current = (0, lodash_1.get)(CUBEState, [capability_1.Capability.ELECTRIC_CURRENT, 'electric-current'], null);
        if (current !== null) {
            (0, lodash_1.merge)(coolkitState, {
                current
            });
        }
        const sledOnline = (0, lodash_1.get)(CUBEState, [capability_1.Capability.NETWORK_LED, 'powerState'], null);
        if (sledOnline !== null) {
            (0, lodash_1.merge)(coolkitState, {
                sledOnline
            });
        }
        const identity = (0, lodash_1.get)(CUBEState, [capability_1.Capability.IDENTIFY, 'identify'], null);
        if (identity) {
            (0, lodash_1.merge)(coolkitState, (0, lib_1.controlDevice)(this.device, 'refreshPowerInfo'));
        }
        return coolkitState;
    }
}
Uiid32.uiid = uiid_1.Uiid.uiid_32;
exports.default = Uiid32;
//# sourceMappingURL=index.js.map