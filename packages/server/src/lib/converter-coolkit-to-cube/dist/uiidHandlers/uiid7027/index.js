"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
const lodash_1 = require("lodash");
const zigbee_1 = __importDefault(require("../zigbee"));
/** 智能水阀 (Smart water valve)*/
class Uiid7027 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.SMART_WATER_VALVE,
            capabilities: [
                { capability: capability_1.Capability.BATTERY, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.IRRIGATION,
                    permission: capability_1.Permission.UPDATE_UPDATED_QUERY,
                    name: 'work-status',
                    settings: {
                        volumeUnit: {
                            permission: '01',
                            type: 'enum',
                            value: 'L',
                            values: ['L']
                        }
                    }
                },
                { capability: capability_1.Capability.FAULT, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.IRRIGATION,
                    permission: capability_1.Permission.UPDATED,
                    name: 'work-mode',
                    settings: {
                        supportedModes: {
                            type: 'enum',
                            permission: '01',
                            values: [
                                'MANUAL', // 手动
                                'TIMER', // 单次定时
                                'CYCLE-TIMER', // 循环定时
                                'VOLUME', // 单次定量
                                'CYCLE-VOLUME' // 循环定量
                            ]
                        }
                    }
                },
                {
                    capability: capability_1.Capability.IRRIGATION,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'auto-controller',
                    settings: {
                        cycleCountRange: {
                            type: 'numeric',
                            permission: '11',
                            min: 1,
                            max: 100,
                            step: 1,
                            value: 1
                        },
                        timeRange: {
                            type: 'numeric',
                            permission: '11',
                            min: 1,
                            max: 86400,
                            unit: 'second',
                            value: 1
                        },
                        volumeRange: {
                            type: 'numeric',
                            permission: '11',
                            min: 0,
                            max: 6500,
                            unit: 'L',
                            value: 0
                        }
                    }
                },
                { capability: capability_1.Capability.LQI, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.smartWaterValve(coolkitState);
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        return CUBEStateToCoolkitState_1.default.smartWaterValve(CUBEState);
    }
    convertCubeGraphParamsToCoolkitGraphParams(params) {
        const type = (0, lodash_1.get)(params, [capability_1.Capability.IRRIGATION, 'work-status', 'type'], '');
        const typeMap = {
            oneDay: 'last24Hours',
            '30Days': 'last30Days',
            '180Days': 'last6Months'
        };
        const getHisType = typeMap[type];
        return {
            getHistory: getHisType
        };
    }
}
Uiid7027.uiid = uiid_1.Uiid.uiid_7027;
exports.default = Uiid7027;
//# sourceMappingURL=index.js.map