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
const lodash_1 = require("lodash");
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
const CUBEStateToCoolkitState_1 = __importDefault(require("../common/CUBEStateToCoolkitState"));
/** 五色灯 (five color lamp)*/
class Uiid3258 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.COLOR_TEMPERATURE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        colorTemperatureKelvin: {
                            permission: '01',
                            type: 'numeric',
                            min: 2700,
                            max: 6500,
                            precision: 1
                        }
                    }
                },
                { capability: capability_1.Capability.COLOR_RGB, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'lightMode',
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: ['colorTemperature', 'color']
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        if (this.device) {
            (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.fiveColorLamp(coolkitState, this.device));
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        return CUBEStateToCoolkitState_1.default.zigbeeFiveColorLamp(CUBEState, this.device);
    }
}
Uiid3258.uiid = uiid_1.Uiid.uiid_3258;
exports.default = Uiid3258;
//# sourceMappingURL=index.js.map