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
const graphDataFormat_1 = require("./utils/graphDataFormat");
/** 功率检测插座过载告警 -- 多通道协议 (Power detection socket overload alarm --multi-channel protocol)*/
class Uiid182 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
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
                            value: 3600 * 24
                        },
                        timeZoneOffset: {
                            permission: '01',
                            type: 'numeric',
                            min: -12,
                            max: 14,
                            value: 0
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
        return coolkitStateToCUBEState_1.default.power(coolkitState, {
            powerUnitValue: 100,
            voltageUnitValue: 100,
            currentUnitValue: 100
        });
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
    convertCoolkitGraphResultToCUBEGraphResult(data, options) {
        const { h186DaysKwhData } = data ?? {};
        const { start, end } = options ?? {};
        if (!h186DaysKwhData || !start || !end) {
            return null;
        }
        const electricityIntervals = (0, graphDataFormat_1.filterHistoryDataByTime)((0, graphDataFormat_1.changeKwhDataFormat)(h186DaysKwhData, start, end), start, end);
        return {
            [capability_1.Capability.POWER_CONSUMPTION]: {
                electricityIntervals
            }
        };
    }
}
Uiid182.uiid = uiid_1.Uiid.uiid_182;
exports.default = Uiid182;
//# sourceMappingURL=index.js.map