"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
/** 温控阀 (thermostat) */
class Uiid1772 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.THERMOSTAT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.VOLTAGE, permission: capability_1.Permission.UPDATED },
                {
                    capability: capability_1.Capability.THERMOSTAT_TARGET_SETPOINT,
                    permission: capability_1.Permission.UPDATE_UPDATED_CONFIGURE,
                    name: 'manual-mode',
                    settings: {
                        temperatureUnit: {
                            type: 'enum',
                            permission: '11',
                            value: 'c',
                            values: ['c', 'f']
                        },
                        temperatureRange: {
                            type: 'numeric',
                            permission: '01',
                            min: 4,
                            max: 35,
                            step: 0.5
                        }
                    }
                },
                {
                    capability: capability_1.Capability.THERMOSTAT_TARGET_SETPOINT,
                    permission: capability_1.Permission.UPDATE_UPDATED_CONFIGURE,
                    name: 'eco-mode',
                    settings: {
                        temperatureUnit: {
                            type: 'enum',
                            permission: '11',
                            value: 'c',
                            values: ['c', 'f']
                        },
                        temperatureRange: {
                            type: 'numeric',
                            permission: '01',
                            min: 4,
                            max: 35,
                            step: 0.5
                        }
                    }
                },
                {
                    capability: capability_1.Capability.THERMOSTAT_TARGET_SETPOINT,
                    permission: capability_1.Permission.UPDATED_CONFIGURE,
                    name: 'auto-mode',
                    settings: {
                        temperatureUnit: {
                            type: 'enum',
                            permission: '01',
                            value: 'c',
                            values: ['c', 'f']
                        },
                        temperatureRange: {
                            type: 'numeric',
                            permission: '01',
                            min: 4,
                            max: 35,
                            step: 0.5
                        },
                        weeklySchedule: {
                            type: 'object',
                            permission: '11',
                            value: {
                                maxEntryPerDay: 6,
                                Sunday: [],
                                Monday: [],
                                Tuesday: [],
                                Wednesday: [],
                                Thursday: [],
                                Friday: [],
                                Saturday: []
                            }
                        }
                    }
                },
                { capability: capability_1.Capability.THERMOSTAT, permission: capability_1.Permission.UPDATED, name: 'adaptive-recovery-status' },
                {
                    capability: capability_1.Capability.THERMOSTAT,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'thermostat-mode',
                    settings: {
                        supportedModes: {
                            type: 'enum',
                            permission: '01',
                            values: ['MANUAL', 'AUTO', 'ECO']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.TEMPERATURE,
                    permission: capability_1.Permission.UPDATED_CONFIGURE,
                    settings: {
                        temperatureRange: {
                            type: 'numeric',
                            permission: '01',
                            min: -40,
                            max: 80
                        },
                        temperatureUnit: {
                            type: 'enum',
                            permission: '11',
                            value: 'c',
                            values: ['c', 'f']
                        },
                        temperatureCalibration: {
                            type: 'numeric',
                            permission: '11',
                            min: -7, // 最小值，可选
                            max: 7, // 最大值，可选
                            step: 0.2, // 温度调节步长，单位同temperatureUnit
                            value: 0 // 表示当前温度校准值，number类型，单位同temperatureUnit，必选。
                        }
                    }
                },
                { capability: capability_1.Capability.RSSI, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.trv(coolkitState, this.device);
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        return CUBEStateToCoolkitState_1.default.trv(CUBEState);
    }
}
Uiid1772.uiid = uiid_1.Uiid.uiid_1772;
exports.default = Uiid1772;
//# sourceMappingURL=index.js.map