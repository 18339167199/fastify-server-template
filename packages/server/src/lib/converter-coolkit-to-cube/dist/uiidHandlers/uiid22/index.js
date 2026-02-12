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
const percentTranslateToHundred_1 = __importDefault(require("../common/utils/percentTranslateToHundred"));
const percentTranslateFromHundred_1 = __importDefault(require("../common/utils/percentTranslateFromHundred"));
const color_1 = require("../../utils/color");
/** RGB五色球泡灯 (RGB five-color bulb) */
class Uiid22 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.effectList = new Map([
            ['White', 1],
            ['Color', 2],
            ['Sleep', 3],
            ['Reading', 4],
            ['Party', 5],
            ['Relax', 6]
        ]);
        /** 亮度档位 (Brightness level) */
        this.brightMap = [
            '25',
            '38',
            '40',
            '61',
            '85',
            '103',
            '117',
            '130',
            '141',
            '150',
            '159',
            '167',
            '174',
            '180',
            '186',
            '192',
            '197',
            '202',
            '207',
            '211',
            '255'
        ];
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.LIGHT,
            capabilities: [
                { capability: capability_1.Capability.POWER, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.BRIGHTNESS, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.COLOR_TEMPERATURE, permission: capability_1.Permission.UPDATE_UPDATED },
                { capability: capability_1.Capability.COLOR_RGB, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'lightMode',
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: Array.from(this.effectList.keys())
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const powerState = (0, lodash_1.get)(coolkitState, 'state', null);
        if (powerState !== null) {
            (0, lodash_1.merge)(CUBEState, {
                power: {
                    powerState
                }
            });
        }
        const channel0 = (0, lodash_1.get)(coolkitState, 'channel0', null);
        const channel1 = (0, lodash_1.get)(coolkitState, 'channel1', null);
        if (channel0 !== null && channel1 !== null) {
            const originBright = Math.max(Number(channel0), Number(channel1));
            let index = this.brightMap.findIndex((v) => Number(v) === originBright);
            index = index > -1 ? index + 1 : 11;
            const brightness = (0, percentTranslateToHundred_1.default)(index, [1, 21]);
            if (brightness) {
                (0, lodash_1.assign)(CUBEState, {
                    brightness: {
                        brightness
                    }
                });
            }
            let compare = Number(channel0) - Number(channel1);
            if (compare > 0) {
                compare = 100;
            }
            else if (compare === 0) {
                compare = 50;
            }
            else {
                compare = 0;
            }
            (0, lodash_1.merge)(CUBEState, {
                'color-temperature': {
                    colorTemperature: compare
                }
            });
        }
        const redValue = (0, lodash_1.get)(coolkitState, 'channel2', null);
        const greenValue = (0, lodash_1.get)(coolkitState, 'channel3', null);
        const blueValue = (0, lodash_1.get)(coolkitState, 'channel4', null);
        if (redValue !== null && greenValue !== null && blueValue !== null) {
            (0, lodash_1.merge)(CUBEState, {
                'color-rgb': {
                    red: Number(redValue),
                    green: Number(greenValue),
                    blue: Number(blueValue)
                }
            });
        }
        const zyx_mode = (0, lodash_1.get)(coolkitState, 'zyx_mode', null);
        const lightModeValue = Array.from(this.effectList.entries()).find(([_, val]) => val === zyx_mode)?.[0];
        if (lightModeValue) {
            (0, lodash_1.merge)(CUBEState, {
                [capability_1.Capability.MODE]: {
                    lightMode: {
                        modeValue: lightModeValue
                    }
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
        const colorTempObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_TEMPERATURE);
        const colorRgbObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_RGB);
        const modeObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.MODE);
        let powerState;
        let brightness;
        let colorTemp;
        let hue;
        let saturation;
        let zyx_mode;
        const modeValue = (0, lodash_1.get)(modeObj, ['lightMode', 'modeValue'], null);
        /** 切换模式时给默认值 */
        if (modeValue) {
            zyx_mode = this.effectList.get(modeValue);
            if (modeValue === 'White') {
                // 白光模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '159',
                    channel1: '159',
                    channel2: '0',
                    channel3: '0',
                    channel4: '0'
                });
            }
            else if (modeValue === 'Color') {
                // 彩光模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '0',
                    channel1: '0',
                    channel2: '255',
                    channel3: '0',
                    channel4: '0'
                });
            }
            else if (modeValue === 'Sleep') {
                // 睡眠模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '0',
                    channel1: '0',
                    channel2: '189',
                    channel3: '118',
                    channel4: '0'
                });
            }
            else if (modeValue === 'Reading') {
                // 阅读模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '0',
                    channel1: '0',
                    channel2: '255',
                    channel3: '255',
                    channel4: '255'
                });
            }
            else if (modeValue === 'Party') {
                // 聚会模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '0',
                    channel1: '0',
                    channel2: '207',
                    channel3: '56',
                    channel4: '3'
                });
            }
            else if (modeValue === 'Relax') {
                // 放松模式
                (0, lodash_1.assign)(coolkitState, {
                    type: 'middle',
                    channel0: '0',
                    channel1: '0',
                    channel2: '56',
                    channel3: '85',
                    channel4: '179'
                });
            }
            (0, lodash_1.assign)(coolkitState, { zyx_mode });
        }
        if (powerStateObj) {
            powerState = powerStateObj.powerState;
            const proxy = (0, lib_1.controlDevice)(this.device, 'toggle', { switch: powerState });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        /** 此设备必须亮度和色温一起下发，因为云端协议共用了字段 */
        if (brightnessObj && colorTempObj && (modeValue === 'White' || !modeValue)) {
            brightness = brightnessObj.brightness;
            brightness = (0, percentTranslateFromHundred_1.default)(brightness, [1, 21]);
            colorTemp = colorTempObj.colorTemperature;
            let proxy;
            //群组可能传非0、50、100的数值，做兼容（群The group may pass value other than 0, 50, and 100 for compatibility.）
            if (colorTemp >= 0 && colorTemp <= 33) {
                colorTemp = 0;
            }
            else if (colorTemp > 33 && colorTemp <= 66) {
                colorTemp = 50;
            }
            else {
                colorTemp = 100;
            }
            proxy = (0, lib_1.controlDevice)(this.device, 'setMultiLightControl', { brightness, colorTemp });
            (0, lodash_1.assign)(coolkitState, { ...proxy, zyx_mode: 1 });
        }
        else if (colorRgbObj && (modeValue === 'Color' || !modeValue)) {
            // 设置颜色时，需将模式改为彩光模式
            const arr = (0, color_1.rgbToHsv)(colorRgbObj.red, colorRgbObj.green, colorRgbObj.blue);
            hue = arr[0];
            saturation = arr[1];
            const proxy = (0, lib_1.controlDevice)(this.device, 'setColor', { hue, saturation });
            (0, lodash_1.assign)(coolkitState, { ...proxy, zyx_mode: 2 });
        }
        return coolkitState;
    }
}
Uiid22.uiid = uiid_1.Uiid.uiid_22;
exports.default = Uiid22;
//# sourceMappingURL=index.js.map