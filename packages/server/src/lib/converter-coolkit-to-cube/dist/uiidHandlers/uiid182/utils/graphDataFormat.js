"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterHistoryDataByTime = filterHistoryDataByTime;
exports.changeKwhDataFormat = changeKwhDataFormat;
const dayjs_1 = __importDefault(require("dayjs"));
// 截取某段时间的电量历史数据
// Intercept the power history data of a certain period of time
function filterHistoryDataByTime(historyDataList, start, end) {
    const startTime = (0, dayjs_1.default)(start).valueOf();
    const endTime = (0, dayjs_1.default)(end).valueOf();
    const newHistoryDataList = historyDataList.filter((item) => {
        return (0, dayjs_1.default)(item.start).valueOf() >= startTime && (0, dayjs_1.default)(item.end).valueOf() <= endTime;
    });
    return newHistoryDataList;
}
/** h186DaysKwhData ： String 类型，表示最近 186 天的历史用电量，单位位 KWH ，必选。其数据格式为：每一天的电量数据占 6 个字节，
 其中整数部分占 2 个字节且为十六进制形式，而小数部分占 4 个字节且为十进制（如 0101表示十进制下的11（即0.11），
0301表示十进制下的31（即0.31）），186 天的历史用电量数据总共占 1116 个字节 */
/** h186DaysKwhData ： String type, representing the historical electricity consumption in the last 186 days, in KWH, required. The data format is: each day's power data occupies 6 bytes,
 The integer part occupies 2 bytes and is in hexadecimal form, while the decimal part occupies 4 bytes and is in decimal form (For example, 0101 represents 11 in decimal system (that is, 0.11），
0301 represents 31 in decimal (i.e. 0.31)), and the historical power consumption data for 186 days occupies a total of 1116 bytes */
function changeKwhDataFormat(h186DaysKwhDataString, startTime, endTime) {
    const strArr = [];
    //6为要切割的每组的长度
    for (let i = 0; i < h186DaysKwhDataString.length; i += 6) {
        const oneDayKwhString = h186DaysKwhDataString.slice(i, i + 6);
        const num = getPowerConsumptionBySixStr(oneDayKwhString);
        strArr.push(num);
    }
    const h186DaysKwhDataArr = strArr.map((item, index) => {
        const end = (0, dayjs_1.default)(endTime).subtract(index, 'day').toISOString();
        const start = (0, dayjs_1.default)(end).subtract(1, 'day').toISOString();
        return {
            usage: Number((item * 100).toFixed()),
            start,
            end
        };
    });
    return h186DaysKwhDataArr.reverse();
}
const getPowerConsumptionBySixStr = (str) => {
    const intVal = parseInt(`0x${str.slice(0, 2)}`);
    return parseFloat(`${intVal}.${parseInt(str.slice(2, 4))}${parseInt(str.slice(4))}`);
};
//# sourceMappingURL=graphDataFormat.js.map