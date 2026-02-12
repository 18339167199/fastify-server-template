"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uiid137ModeValueList = exports.uiid137ModeKeyList = exports.uiid137ModeList = exports.uiid137EffectValueList = exports.uiid137EffectKeyList = exports.uiid137EffectList = exports.uiid173ModeValueList = exports.uiid173ModeKeyList = exports.uiid173ModeList = exports.uiid173EffectValueList = exports.uiid173EffectKeyList = exports.uiid173EffectList = void 0;
exports.default = deviceStateToIHostStateBy173And137;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
exports.uiid173EffectList = new Map([
    ['Magic Forward', 7],
    ['Magic Back', 8],
    ['7 Color Wave', 35],
    ['7 Color Wave Back', 36],
    ['Rgb Wave', 37],
    ['Rgb Wave Back', 38],
    ['Ycp Wave', 39],
    ['Ycp Wave Back', 40],
    ['7 Color Race', 29],
    ['7 Color Race Back', 30],
    ['Rgb Race', 31],
    ['Rgb Race Back', 32],
    ['Ycp Race', 33],
    ['Ycp Race Back', 34],
    ['7 Color Flush', 41],
    ['7 Color Flush Back', 42],
    ['Rgb Flush', 43],
    ['Rgb Flush Back', 44],
    ['Ycp Flush', 45],
    ['Ycp Flush Back', 46],
    ['7 Color Flush Close', 47],
    ['7 Color Flush Open', 48],
    ['Rgb Flush Close', 49],
    ['Rgb Flush Open', 50],
    ['Ycp Flush Close', 51],
    ['Ycp flush Open', 52],
    ['Red Marquee', 22],
    ['Green Marquee', 23],
    ['Blue Marquee', 24],
    ['Yellow Marquee', 25],
    ['Cyan Marquee', 26],
    ['Purple Marquee', 27],
    ['White Marquee', 28],
    ['7 Color Jump', 10],
    ['Rgb Jump', 11],
    ['Ycp Jump', 12],
    ['7 Color Gradual', 16],
    ['RY Gradual', 17],
    ['RP Gradual', 18],
    ['GC Gradual', 19],
    ['GY Gradual', 20],
    ['BP Gradual', 21],
    ['7 Color Strobe', 13],
    ['Rgb Strobe', 14],
    ['Ycp Strobe', 15]
]);
exports.uiid173EffectKeyList = Array.from(exports.uiid173EffectList.keys());
exports.uiid173EffectValueList = Array.from(exports.uiid173EffectList.values());
exports.uiid173ModeList = new Map([
    ['colorTemperature', 'cct'],
    ['color', 'rgb'],
    ['whiteLight', 'white']
]);
exports.uiid173ModeKeyList = Array.from(exports.uiid173ModeList.keys());
exports.uiid173ModeValueList = Array.from(exports.uiid173ModeList.values());
exports.uiid137EffectList = new Map([
    ['Reading', 7],
    ['Work', 18],
    ['Creek', 20],
    ['Ocean', 19],
    ['Candle', 13],
    ['Moonlight', 25],
    ['Goodnight', 14],
    ['Vibrant', 6],
    ['Leisure', 8],
    ['Sunrise', 9],
    ['Sunshine', 10],
    ['Radiant', 11],
    ['Dreamy', 12],
    ['Sunny', 15],
    ['Festive', 16],
    ['Gorgeous', 17],
    ['Gentle', 21],
    ['Passion', 22],
    ['Joy', 23],
    ['Rainbow', 24],
    ['Sunset', 26]
]);
exports.uiid137EffectKeyList = Array.from(exports.uiid137EffectList.keys());
exports.uiid137EffectValueList = Array.from(exports.uiid137EffectList.values());
exports.uiid137ModeList = new Map([
    ['colorTemperature', 'cct'],
    ['color', 'rgb'],
    ['whiteLight', 'white']
]);
exports.uiid137ModeKeyList = Array.from(exports.uiid137ModeList.keys());
exports.uiid137ModeValueList = Array.from(exports.uiid137ModeList.values());
function deviceStateToIHostStateBy173And137(deviceState, uiid) {
    const CUBEState = {};
    const brightness = (0, lodash_1.get)(deviceState, 'bright', null);
    if (brightness !== null) {
        (0, lodash_1.merge)(CUBEState, {
            brightness: {
                brightness
            }
        });
    }
    let colorTemp = (0, lodash_1.get)(deviceState, 'colorTemp', null);
    if (colorTemp !== null) {
        colorTemp = 100 - colorTemp;
        colorTemp = (0, tools_1.toIntNumber)((colorTemp / 100) * (6700 - 2600) + 2600);
        (0, lodash_1.merge)(CUBEState, {
            'color-temperature': {
                colorTemperature: colorTemp
            }
        });
    }
    const redValue = (0, lodash_1.get)(deviceState, 'colorR', null);
    const greenValue = (0, lodash_1.get)(deviceState, 'colorG', null);
    const blueValue = (0, lodash_1.get)(deviceState, 'colorB', null);
    if (redValue !== null && greenValue !== null && blueValue !== null) {
        (0, lodash_1.merge)(CUBEState, {
            'color-rgb': {
                red: redValue,
                green: greenValue,
                blue: blueValue
            }
        });
    }
    const mode = (0, lodash_1.get)(deviceState, 'mode', null);
    if (mode !== null) {
        let modeValue = 'whiteLight';
        if (mode === 0 || mode === 1) {
            modeValue = 'color';
        }
        else if (mode === 2) {
            modeValue = 'colorTemperature';
        }
        else if (mode === 3) {
            modeValue = 'whiteLight';
        }
        else if (173 === uiid && exports.uiid173EffectValueList.includes(mode)) {
            // 根据 mode 值（数字）反向查找 uiid173EffectList 的 key
            const effectKey = Array.from(exports.uiid173EffectList.entries()).find(([_, val]) => val === mode)?.[0];
            if (effectKey) {
                modeValue = effectKey;
            }
        }
        else if (137 === uiid && exports.uiid137EffectValueList.includes(mode)) {
            // 根据 mode 值（数字）反向查找 uiid137EffectList 的 key
            const effectKey = Array.from(exports.uiid137EffectList.entries()).find(([_, val]) => val === mode)?.[0];
            if (effectKey) {
                modeValue = effectKey;
            }
        }
        (0, lodash_1.merge)(CUBEState, {
            mode: {
                lightMode: {
                    modeValue
                }
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=uiid173And137.js.map