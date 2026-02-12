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
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const dataFormat_1 = require("./utils/dataFormat");
/** 功率检测单通道插座 (Power detection single channel socket) */
class Uiid5 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.PLUG,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED
                },
                {
                    capability: capability_1.Capability.POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    settings: {
                        resolution: {
                            permission: '01',
                            type: 'numeric',
                            value: 86400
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
                {
                    capability: capability_1.Capability.IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED
                }
            ]
        };
    }
    convertCubeGraphParamsToCoolkitGraphParams(params) {
        const type = (0, lodash_1.get)(params, [capability_1.Capability.POWER_CONSUMPTION, 'type'], '');
        if (type === 'summarize') {
            return (0, lib_1.controlDevice)(this.device, 'getHistoryPower');
        }
        else if (type === 'rlSummarize') {
            return (0, lib_1.controlDevice)(this.device, 'statisticsPower');
        }
        return null;
    }
    convertCoolkitGraphResultToCUBEGraphResult(data, options) {
        const { hundredDaysKwhData } = data;
        const { start, end } = options ?? {};
        if (!(hundredDaysKwhData && start && end)) {
            return null;
        }
        const electricityIntervals = (0, dataFormat_1.filterHistoryDataByTime)((0, dataFormat_1.changeKwhDataFormat)(hundredDaysKwhData, start, end), start, end);
        return {
            [capability_1.Capability.POWER_CONSUMPTION]: {
                electricityIntervals
            }
        };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware() {
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = capabilities.map((item) => {
            if (item.capability === capability_1.Capability.POWER_CONSUMPTION) {
                (0, lodash_1.set)(item, ['settings', 'timeZoneOffset', 'value'], this.device.params?.timeZone ?? 0);
            }
            return item;
        });
        return {
            capabilities,
            category: this.defaultCategoryAndCapabilities.category
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.power(coolkitState, { powerUnitValue: 100 }));
        const startTime = (0, lodash_1.get)(coolkitState, 'startTime', null);
        const endTime = (0, lodash_1.get)(coolkitState, 'endTime', '');
        const oneKwh = (0, lodash_1.get)(coolkitState, 'oneKwh', null);
        if (startTime !== null && oneKwh !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'power-consumption': {
                    powerConsumption: {
                        rlSummarize: endTime === '',
                        timeRange: {
                            start: startTime,
                            end: endTime
                        }
                    }
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const rlSummarize = (0, lodash_1.get)(CUBEState, [capability_1.Capability.POWER_CONSUMPTION, 'powerConsumption', 'rlSummarize'], null);
        const startTime = (0, lodash_1.get)(CUBEState, [capability_1.Capability.POWER_CONSUMPTION, 'powerConsumption', 'timeRange', 'start'], '');
        const endTime = (0, lodash_1.get)(CUBEState, [capability_1.Capability.POWER_CONSUMPTION, 'powerConsumption', 'timeRange', 'end'], '');
        let proxy;
        if (rlSummarize) {
            proxy = (0, lib_1.controlDevice)(this.device, 'statisticsPower', {
                oneKwh: 'start',
                startTime
            });
        }
        else {
            proxy = (0, lib_1.controlDevice)(this.device, 'statisticsPower', {
                oneKwh: 'end',
                startTime,
                endTime
            });
        }
        const identify = (0, lodash_1.get)(CUBEState, [capability_1.Capability.IDENTIFY, 'identify']);
        if (identify) {
            proxy = (0, lib_1.controlDevice)(this.device, 'refreshPowerInfo');
        }
        return proxy;
    }
}
Uiid5.uiid = uiid_1.Uiid.uiid_5;
exports.default = Uiid5;
//# sourceMappingURL=index.js.map