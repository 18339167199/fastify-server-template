"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hsvToRgb = hsvToRgb;
exports.rgbToHsv = rgbToHsv;
const color_convert_1 = __importDefault(require("color-convert"));
/**
 * 输入的h范围为[0, 360], s, l 为百分比形式的数值,范围是[0,100]
 * 输出 r, g, b 范围为[0, 255]
 * @param h
 * @param s
 * @param v
 * @returns [r, g, b]
 */
function hsvToRgb(h, s = 100, v = 100) {
    const hsv = [h, s, v];
    return color_convert_1.default.hsv.rgb(hsv);
}
/**
 * r,g,b范围为[0,255],转换成h范围为[0,360]
 * s,v为百分比形式，范围是[0,100],可根据需求做相应调整
 * @param r 0 ~ 255
 * @param g 0 ~ 255
 * @param b 0 ~ 255
 * @returns [h, s, v]
 */
function rgbToHsv(r, g, b) {
    const rgb = [r, g, b];
    return color_convert_1.default.rgb.hsv(rgb);
}
//# sourceMappingURL=color.js.map