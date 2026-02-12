"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.toIntNumber = toIntNumber;
exports.formatTimeBySecondOrTime = formatTimeBySecondOrTime;
exports.getFahrenheitByCelsius = getFahrenheitByCelsius;
const dayjs_1 = __importDefault(require("dayjs"));
/**
 * @description 将字符串变成整数类型,num代表小数点几位
 * @export
 * @param {(string | number)} value
 * @param {number} [num=0]
 * @returns {number}
 */
function toIntNumber(value, num = 0) {
    return Number(Number(value).toFixed(num));
}
/**
 * @param ts 秒数 或 HH:mm:ss格式的时间字符串
 * @description 秒数与HH:mm:ss格式互相转换, 如：1200 <--> 00:20:00
 */
function formatTimeBySecondOrTime(ts) {
    // 传入秒数
    if (typeof ts === 'number')
        return (0, dayjs_1.default)().startOf('day').add(ts, 'second').format('HH:mm:ss');
    // 传入timeStr
    return (0, dayjs_1.default)(`1970-01-01 ${ts}`).diff((0, dayjs_1.default)('1970-01-01 00:00:00'), 'second');
}
/**
 * @description 根据摄氏度获取华氏度
 * @export
 * @param {number} Celsius
 * @param {number} [digit=2] 小数位，默认四舍五入两位
 * @returns {number}
 */
function getFahrenheitByCelsius(Celsius, digit = 2) {
    const transferTemp = Celsius * 1.8 + 32;
    return parseFloat(transferTemp.toFixed(digit));
}
//# sourceMappingURL=tools.js.map