"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const percentTranslateToHundred_1 = __importDefault(require("../common/utils/percentTranslateToHundred"));
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const lodash_1 = require("lodash");
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
/** 单路调光开关(single dimmer switch) */
class Uiid36 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.SINGLE_PROTOCOL;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const brightness = (0, lodash_1.get)(coolkitState, 'bright', null);
        if (brightness !== null && typeof brightness === 'number') {
            // 将10-100的值转换成1-100 Convert the value of 10 100 to 1 100
            const brightValue = (0, percentTranslateToHundred_1.default)(brightness, [10, 100]);
            (0, lodash_1.merge)(CUBEState, {
                brightness: {
                    brightness: brightValue
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        let coolkitState = {};
        if (!this.device) {
            return {};
        }
        if ((0, lodash_1.isEmpty)(CUBEState)) {
            return {};
        }
        const powerStateObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER);
        const brightnessObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.BRIGHTNESS);
        let powerState;
        let brightness;
        if (powerStateObj) {
            powerState = powerStateObj.powerState;
            const proxy = (0, lib_1.controlDevice)(this.device, 'toggle', { switch: powerState });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (brightnessObj) {
            brightness = brightnessObj.brightness;
            const proxy = (0, lib_1.controlDevice)(this.device, 'setBrightness', { brightness });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (powerStateObj && brightnessObj) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'setMultiLightControl', { brightness });
            coolkitState = proxy;
        }
        return coolkitState;
    }
}
Uiid36.uiid = uiid_1.Uiid.uiid_36;
exports.default = Uiid36;
//# sourceMappingURL=index.js.map