"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.modeDefaultCoolkitStateMap = void 0;
exports.default = iHostStateToDeviceStateLight;
const lodash_1 = require("lodash");
const getSingleProtocolDeviceState_1 = __importDefault(require("./getSingleProtocolDeviceState"));
const capability_1 = require("../../../types/cube/capability");
/** wifi 灯情景模式对应的云端协议*/
exports.modeDefaultCoolkitStateMap = {
    //	明亮
    bright: {
        br: 100,
        r: 255,
        g: 255,
        b: 255
    },
    //	晚安
    goodNight: {
        br: 25,
        r: 255,
        g: 254,
        b: 127
    },
    //	阅读
    read: {
        br: 60,
        r: 255,
        g: 255,
        b: 255
    },
    //	夜灯
    nightLight: {
        br: 5,
        r: 255,
        g: 242,
        b: 226
    },
    //	聚会
    party: {
        br: 45,
        r: 254,
        g: 132,
        b: 0,
        tf: 1,
        sp: 1
    },
    //	休闲
    leisure: {
        br: 55,
        r: 0,
        g: 40,
        b: 254,
        tf: 1,
        sp: 1
    },
    //	柔光
    soft: {
        br: 20,
        r: 38,
        g: 254,
        b: 0,
        tf: 1,
        sp: 1
    },
    //	缤纷
    colorful: {
        br: 100,
        r: 255,
        g: 0,
        b: 0,
        tf: 1,
        sp: 1
    }
};
function iHostStateToDeviceStateLight({ CUBEState, lanState, isInLan, coolkitState, ct }) {
    const brightnessObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.BRIGHTNESS, null);
    const colorTemperatureObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_TEMPERATURE, null);
    const colorRgbObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.COLOR_RGB, null);
    const lightMode = (0, lodash_1.get)(CUBEState, [capability_1.Capability.MODE, 'lightMode', 'modeValue'], null);
    let deviceState = {};
    if (brightnessObj || colorTemperatureObj || colorRgbObj) {
        // 从外部传入当前的设备数据
        deviceState = getDeviceState({
            coolkitState,
            lanState,
            isInLan: !!isInLan
        });
    }
    else {
        // 控制亮度色温颜色的时候，不带开关参数（When controlling the brightness color temperature, no switching parameters are included）
        (0, lodash_1.assign)(deviceState, (0, getSingleProtocolDeviceState_1.default)(CUBEState));
    }
    const ltype = lightMode ?? (0, lodash_1.get)(deviceState, 'ltype', 'white');
    const br = (0, lodash_1.get)(deviceState, [ltype, 'br'], 0);
    if (lightMode) {
        const newDeviceState = {
            ltype: lightMode,
            [lightMode]: exports.modeDefaultCoolkitStateMap?.[lightMode] ?? (0, lodash_1.get)(deviceState, [lightMode]) ?? {}
        };
        (0, lodash_1.merge)(deviceState, newDeviceState);
    }
    if (brightnessObj) {
        let newDeviceState = {};
        // 第一次拿到的局域网设备信息，没有灯模式字段
        // The LAN device information obtained for the first time does not have a light mode field.
        if (ltype === 'white' && !(0, lodash_1.get)(deviceState, 'ltype', null)) {
            newDeviceState = {
                ltype,
                white: {
                    br: brightnessObj.brightness,
                    ct: 100
                }
            };
        }
        else {
            newDeviceState[ltype] = {
                br: brightnessObj.brightness
            };
        }
        (0, lodash_1.merge)(deviceState, newDeviceState);
    }
    if (colorTemperatureObj) {
        const newDeviceState = {
            ltype: 'white'
        };
        newDeviceState['white'] = {
            // 防止一起亮度喝色温一起控制时，亮度不生效
            // Prevent the brightness from not taking effect when the brightness and color temperature are controlled together.
            br: brightnessObj?.brightness ?? br,
            ct: ct
        };
        (0, lodash_1.merge)(deviceState, newDeviceState);
    }
    if (colorRgbObj) {
        const newDeviceState = {
            ltype: 'color'
        };
        newDeviceState['color'] = {
            br: brightnessObj?.brightness ?? br,
            r: colorRgbObj.red,
            g: colorRgbObj.green,
            b: colorRgbObj.blue
        };
        (0, lodash_1.merge)(deviceState, newDeviceState);
    }
    if (deviceState && 'ltype' in deviceState) {
        deviceState?.ltype === 'white' && delete deviceState.color;
        deviceState?.ltype === 'color' && delete deviceState.white;
    }
    return deviceState;
}
function getDeviceState({ coolkitState, lanState, isInLan }) {
    let deviceState = {};
    if (isInLan && lanState) {
        (0, lodash_1.assign)(deviceState, lanState);
        delete deviceState._subDeviceId;
    }
    else {
        (0, lodash_1.assign)(deviceState, coolkitState);
        deviceState = (0, lodash_1.isEmpty)(coolkitState) ? {} : (0, lodash_1.pick)(coolkitState, ['ltype', 'white', 'color']);
    }
    delete deviceState.switch;
    delete deviceState.fwVersion;
    return deviceState;
}
//# sourceMappingURL=light.js.map