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
const tools_1 = require("../common/utils/tools");
const lib_2 = require("../../lib/coolkit-device-protocol/lib");
const graphDataFormat_1 = require("./utils/graphDataFormat");
/** 堆叠式电表四通道开关子设备 (Stacked meter four-channel switch sub-equipment) */
class Uiid30 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        // 需要通电反应
        this._channelProtocolType = device_1.ChannelProtocol.MULTI_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            remark: "toggle-power-consumption 能力中的 settings 中的时区偏移量为动态取值，取决于其网关设备（UIID128 堆叠式电表）的时区偏移量，取值路径为 'itemData.params.timeZone' (The time zone offset in the settings in the toggle-power-consumption capability is a dynamic value, which depends on the time zone offset of its gateway device (UIID128 stacked electricity meter). The value path is 'itemData.params.timeZone')",
            category: category_1.Category.SWITCH,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '3' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: '4' },
                { capability: capability_1.Capability.TOGGLE_VOLTAGE, permission: capability_1.Permission.UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE_VOLTAGE, permission: capability_1.Permission.UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE_VOLTAGE, permission: capability_1.Permission.UPDATED, name: '3' },
                { capability: capability_1.Capability.TOGGLE_VOLTAGE, permission: capability_1.Permission.UPDATED, name: '4' },
                { capability: capability_1.Capability.TOGGLE_ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED, name: '1' },
                { capability: capability_1.Capability.TOGGLE_ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED, name: '2' },
                { capability: capability_1.Capability.TOGGLE_ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED, name: '3' },
                { capability: capability_1.Capability.TOGGLE_ELECTRIC_CURRENT, permission: capability_1.Permission.UPDATED, name: '4' },
                {
                    capability: capability_1.Capability.TOGGLE_ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED,
                    name: '1',
                    settings: {
                        supportReportTypes: {
                            permission: '01',
                            type: 'enum',
                            values: ['electricPower', 'reactivePower', 'apparentPower']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED,
                    name: '2',
                    settings: {
                        supportReportTypes: {
                            permission: '01',
                            type: 'enum',
                            values: ['electricPower', 'reactivePower', 'apparentPower']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED,
                    name: '3',
                    settings: {
                        supportReportTypes: {
                            permission: '01',
                            type: 'enum',
                            values: ['electricPower', 'reactivePower', 'apparentPower']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_ELECTRIC_POWER,
                    permission: capability_1.Permission.UPDATED,
                    name: '4',
                    settings: {
                        supportReportTypes: {
                            permission: '01',
                            type: 'enum',
                            values: ['electricPower', 'reactivePower', 'apparentPower']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    name: '1',
                    settings: {
                        resolution: {
                            type: 'numeric',
                            permission: '01',
                            value: 86400
                        },
                        timeZoneOffset: {
                            type: 'numeric',
                            permission: '01',
                            min: -12,
                            max: 14,
                            value: 0
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    name: '2',
                    settings: {
                        resolution: {
                            type: 'numeric',
                            permission: '01',
                            value: 86400
                        },
                        timeZoneOffset: {
                            type: 'numeric',
                            permission: '01',
                            min: -12,
                            max: 14,
                            value: 0
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    name: '3',
                    settings: {
                        resolution: {
                            type: 'numeric',
                            permission: '01',
                            value: 86400
                        },
                        timeZoneOffset: {
                            type: 'numeric',
                            permission: '01',
                            min: -12,
                            max: 14,
                            value: 0
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_POWER_CONSUMPTION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    name: '4',
                    settings: {
                        resolution: {
                            type: 'numeric',
                            permission: '01',
                            value: 86400
                        },
                        timeZoneOffset: {
                            type: 'numeric',
                            permission: '01',
                            min: -12,
                            max: 14,
                            value: 0
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '1'
                },
                {
                    capability: capability_1.Capability.TOGGLE_IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '2'
                },
                {
                    capability: capability_1.Capability.TOGGLE_IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '3'
                },
                {
                    capability: capability_1.Capability.TOGGLE_IDENTIFY,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '4'
                },
                {
                    capability: capability_1.Capability.TOGGLE_STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '1',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['on', 'stay', 'off']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '2',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['on', 'stay', 'off']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '3',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['on', 'stay', 'off']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TOGGLE_STARTUP,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: '4',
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
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        const { parentDevice: parentEWelinkDeviceData } = options ?? {};
        if (!parentEWelinkDeviceData) {
            return this.defaultCategoryAndCapabilities;
        }
        let { capabilities } = this.defaultCategoryAndCapabilities;
        capabilities = capabilities.map((item) => {
            if (item.capability === capability_1.Capability.TOGGLE_POWER_CONSUMPTION) {
                const parentDevice = (0, lib_1.initDeviceList)([parentEWelinkDeviceData]).devices[0];
                const timeZone = (0, lodash_1.get)(parentDevice, ['params', 'timeZone'], null);
                (0, lodash_1.set)(item, ['settings', 'timeZoneOffset', 'value'], timeZone);
            }
            return item;
        });
        return {
            capabilities,
            category: this.defaultCategoryAndCapabilities.category
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        const CUBEState = {};
        const unitValue = 1;
        const channelList = [0, 1, 2, 3];
        channelList.forEach((channel) => {
            const name = channel + 1;
            const current = (0, lodash_1.get)(coolkitState, `current_0${channel}`, null);
            if (current !== null) {
                (0, lodash_1.assign)(CUBEState, {
                    'toggle-electric-current': {
                        [name]: {
                            electricCurrent: (0, tools_1.toIntNumber)(current * unitValue)
                        }
                    }
                });
            }
            const voltage = (0, lodash_1.get)(coolkitState, `voltage_0${channel}`, null);
            if (voltage !== null) {
                (0, lodash_1.assign)(CUBEState, {
                    'toggle-voltage': {
                        [name]: {
                            voltage: (0, tools_1.toIntNumber)(voltage * unitValue)
                        }
                    }
                });
            }
            const actPow = (0, lodash_1.get)(coolkitState, `actPow_0${channel}`, null);
            if (actPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            electricPower: (0, tools_1.toIntNumber)(actPow * unitValue)
                        }
                    }
                });
            }
            const apparentPow = (0, lodash_1.get)(coolkitState, `apparentPow_0${channel}`, null);
            if (apparentPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            apparentPower: (0, tools_1.toIntNumber)(apparentPow * unitValue)
                        }
                    }
                });
            }
            const reactPow = (0, lodash_1.get)(coolkitState, `reactPow_0${channel}`, null);
            if (reactPow !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-electric-power': {
                        [name]: {
                            reactivePower: (0, tools_1.toIntNumber)(reactPow * unitValue)
                        }
                    }
                });
            }
            const startTime = (0, lodash_1.get)(coolkitState, `startTime_0${channel}`, null);
            const endTime = (0, lodash_1.get)(coolkitState, `endTime_0${channel}`, '');
            if (startTime !== null) {
                (0, lodash_1.merge)(CUBEState, {
                    'toggle-power-consumption': {
                        [name]: {
                            rlSummarize: endTime === '',
                            timeRange: {
                                start: startTime,
                                end: endTime
                            }
                        }
                    }
                });
            }
        });
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const { isInLan } = options ?? {};
        const togglePowerConsumptionCUBEState = (0, lodash_1.get)(CUBEState, capability_1.Capability.TOGGLE_POWER_CONSUMPTION);
        if (!isInLan && togglePowerConsumptionCUBEState) {
            const name = Object.keys((0, lodash_1.get)(CUBEState, capability_1.Capability.TOGGLE_POWER_CONSUMPTION, {}))[0];
            const channelIndex = Number(name) - 1;
            const rlSummarize = (0, lodash_1.get)(CUBEState, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'rlSummarize'], null);
            const startTime = (0, lodash_1.get)(CUBEState, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'timeRange', 'start'], '');
            const endTime = (0, lodash_1.get)(CUBEState, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'timeRange', 'end'], '');
            if (!this.device) {
                return {};
            }
            let proxy;
            if (rlSummarize === true) {
                proxy = (0, lib_2.controlDevice)(this.device, 'statisticsPower', {
                    startTime,
                    outlet: channelIndex
                });
            }
            else {
                proxy = (0, lib_2.controlDevice)(this.device, 'statisticsPower', {
                    startTime,
                    endTime,
                    outlet: channelIndex
                });
            }
            return proxy;
        }
        const coolkitState = {};
        if ((0, lodash_1.isEmpty)(CUBEState)) {
            return {};
        }
        const toggleIdentifyObj = (0, lodash_1.get)(CUBEState, ['toggle-identify']);
        if (toggleIdentifyObj) {
            //通道索引（Channel index）
            const name = Object.keys((0, lodash_1.get)(CUBEState, ['toggle-identify'], {}))[0];
            const channelIndex = Number(name) - 1;
            const proxy = (0, lib_2.controlDevice)(this.device, 'refreshPowerInfo', { outlet: channelIndex });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        return coolkitState;
    }
    convertCubeGraphParamsToCoolkitGraphParams(params, options) {
        const { startOrEnd } = options ?? {};
        const name = Object.keys((0, lodash_1.get)(params, capability_1.Capability.TOGGLE_POWER_CONSUMPTION, {}))[0];
        const channelIndex = Number(name) - 1;
        const rlSummarize = (0, lodash_1.get)(params, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'rlSummarize'], null);
        const startTime = (0, lodash_1.get)(params, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'timeRange', 'start'], '');
        const endTime = (0, lodash_1.get)(params, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name, 'timeRange', 'end'], '');
        /** 如果是开始结束接口用到的参数转化 */
        if (startOrEnd) {
            if (rlSummarize) {
                return (0, lib_2.controlDevice)(this.device, 'statisticsPower', {
                    startTime,
                    outlet: channelIndex
                });
            }
            else {
                return (0, lib_2.controlDevice)(this.device, 'statisticsPower', {
                    startTime,
                    endTime,
                    outlet: channelIndex
                });
            }
        }
        const togglePowerConsumption = (0, lodash_1.get)(params, capability_1.Capability.TOGGLE_POWER_CONSUMPTION, null);
        if (JSON.stringify(togglePowerConsumption).indexOf('rlSummarize') > -1) {
            return (0, lib_2.controlDevice)(this.device, 'getOncePower', { outlet: channelIndex });
        }
        else {
            //summarize
            return (0, lib_2.controlDevice)(this.device, 'getHistoryPower', { outlet: channelIndex });
        }
    }
    convertCoolkitGraphResultToCUBEGraphResult(data, options) {
        const { channelIndex, start, end } = options ?? {};
        if (!channelIndex || !start || !end) {
            return null;
        }
        const name = String(channelIndex + 1);
        const CUBEGraphResult = {
            [capability_1.Capability.TOGGLE_POWER_CONSUMPTION]: {
                [name]: {}
            }
        };
        if (JSON.stringify(data).indexOf('oneKwhData') > -1) {
            (0, lodash_1.set)(CUBEGraphResult, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name], {
                rlSummarize: Number((0, lodash_1.get)(data, `oneKwhData_0${channelIndex}`, 0))
            });
        }
        else {
            const kwhHistoriesString = `kwhHistories_0${channelIndex}`;
            const kwhHistories = (0, lodash_1.get)(data, [kwhHistoriesString], null);
            const electricityIntervals = (0, graphDataFormat_1.filterHistoryDataByTime)((0, graphDataFormat_1.changeKwhDataFormat)(kwhHistories, start, end), start, end);
            //summarize
            (0, lodash_1.set)(CUBEGraphResult, [capability_1.Capability.TOGGLE_POWER_CONSUMPTION, name], {
                electricityIntervals
            });
        }
        return CUBEGraphResult;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false } = options ?? {};
        if ((0, lodash_1.isEmpty)(state))
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        const togglePowerConsumptionCUBEState = (0, lodash_1.get)(state, capability_1.Capability.TOGGLE_POWER_CONSUMPTION);
        const coolkitState = this._CUBEStateToCoolkitState(state, options);
        if (!isInLan) {
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        }
        if (togglePowerConsumptionCUBEState) {
            return [];
        }
        let path;
        const toggleIdentifyCUBEState = (0, lodash_1.get)(state, capability_1.Capability.TOGGLE_IDENTIFY);
        toggleIdentifyCUBEState ? (path = device_1.ControlPath.UI_ACTIVE) : (path = device_1.ControlPath.SWITCHES);
        return [
            {
                path,
                state: coolkitState
            }
        ];
    }
}
Uiid30.uiid = uiid_1.Uiid.uiid_130;
exports.default = Uiid30;
//# sourceMappingURL=index.js.map