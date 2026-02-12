"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const lodash_1 = require("lodash");
const tools_1 = require("../common/utils/tools");
/** WiFi门磁(Wi fi gate) */
class Uiid102 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CONTACT_SENSOR,
            capabilities: [
                { capability: capability_1.Capability.CONTACT, permission: capability_1.Permission.UPDATED },
                { capability: capability_1.Capability.TAMPER_ALERT, permission: capability_1.Permission.UPDATED }
            ]
        };
    }
    /**
     * 把电压 0-3v 转换成电量百分比 0-100%
     * voltage 为浮点数
     * batteryPercentage 为整数
     * Convert voltage 0-3v into battery percentage 0-100%
     * voltage is a floating point number
     * batteryPercentage is an integer
     */
    changeVoltageToBattery(voltage) {
        const maxVoltage = 3;
        const maxBatteryPercentage = 100;
        // 设备低电量电压值（Device low battery voltage value）
        const lowVolAlarm = (0, lodash_1.get)(this.device, 'devConfig.lowVolAlarm', 2.6);
        // 转换后的电量百分比（Converted battery percentage）
        let batteryPercentage = 100;
        // ihost电量区间 0-19 低 ，20-69 中，70-100高（ihost power range 0-19 low, 20-69 medium, 70-100 high）
        const iHostLowVolAlarm = 20;
        // 如果大于 3v，将其设为满电量 (If it is greater than 3v, set it to full power)
        if (voltage > maxVoltage) {
            return maxBatteryPercentage;
        }
        if (voltage >= lowVolAlarm) {
            batteryPercentage =
                iHostLowVolAlarm + ((voltage - lowVolAlarm) / (maxVoltage - lowVolAlarm)) * (maxBatteryPercentage - iHostLowVolAlarm);
        }
        else {
            batteryPercentage = iHostLowVolAlarm - ((lowVolAlarm - voltage) / (lowVolAlarm - 0)) * (iHostLowVolAlarm - 0);
        }
        return this.convertToRange((0, tools_1.toIntNumber)(batteryPercentage));
    }
    /**
     * 取电量值，防止电压变化导致电量忽高忽低
     * 输入数字范围	返回值
     * Get the power value to prevent voltage changes from causing the power to go up and down.
     * Input numeric range return value
     * 0  - 20	 10
     * 21 - 40	 30
     * 41 - 60	 50
     * 61 - 80	 70
     * 81 - 100  90
     */
    convertToRange(num) {
        if (num === 0) {
            return 10;
        }
        // Calculate the range
        return Math.ceil(num / 20) * 20 - 10;
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const iHostState = {};
        const switchState = (0, lodash_1.get)(coolkitState, 'switch', null);
        if (switchState !== null) {
            (0, lodash_1.set)(iHostState, [capability_1.Capability.CONTACT, capability_1.Capability.CONTACT], switchState === 'on');
        }
        const battery = (0, lodash_1.get)(coolkitState, 'battery', null);
        if (battery !== null) {
            const batteryPercentage = this.changeVoltageToBattery(battery);
            (0, lodash_1.merge)(iHostState, {
                battery: {
                    battery: (0, tools_1.toIntNumber)(batteryPercentage)
                }
            });
        }
        return iHostState;
    }
}
Uiid102.uiid = uiid_1.Uiid.uiid_102;
exports.default = Uiid102;
//# sourceMappingURL=index.js.map