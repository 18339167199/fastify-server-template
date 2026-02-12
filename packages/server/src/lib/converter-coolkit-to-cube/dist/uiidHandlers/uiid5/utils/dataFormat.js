"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeKwhDataFormat = changeKwhDataFormat;
exports.filterHistoryDataByTime = filterHistoryDataByTime;
const dayjs_1 = __importDefault(require("dayjs"));
/**
 * 根据6位字符获取功耗值
 *  Get the power consumption value based on 6-digit characters
 */
const getPowerConsumptionBySixStr = (str) => {
    const intVal = parseInt(`0x${str.slice(0, 2)}`);
    return parseFloat(`${intVal}.${parseInt(str.slice(2, 4))}${parseInt(str.slice(4))}`);
};
/**
 * 将字符串 str 按 width 宽度分组，并转为十进制
 * Group the string str by width and convert it to decimal
 */
const chunkString = (str, width) => {
    const len = str.length;
    const result = [];
    let start = 0;
    let end = start + width;
    while (end <= len) {
        result.push(str.slice(start, end));
        start += width;
        end += width;
    }
    return result.map((v) => {
        const getPower = getPowerConsumptionBySixStr;
        return getPower ? getPower(v) : 0;
    });
};
function changeKwhDataFormat(h186DaysKwhDataString, startTime, endTime) {
    const chunkArr = chunkString(h186DaysKwhDataString, 6);
    const kwhDataArr = chunkArr.map((item, index) => {
        const end = (0, dayjs_1.default)(endTime).subtract(index, 'day').toISOString();
        const start = (0, dayjs_1.default)(end).subtract(1, 'day').toISOString();
        return {
            usage: Number((item * 100).toFixed()),
            start,
            end
        };
    });
    return kwhDataArr.reverse();
}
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
//# sourceMappingURL=dataFormat.js.map