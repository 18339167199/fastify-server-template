import { ELectricityInterval } from '../../../types/cube/graph';
export declare function filterHistoryDataByTime(historyDataList: ELectricityInterval[], start: string, end: string): ELectricityInterval[];
/** h186DaysKwhData ： String 类型，表示最近 186 天的历史用电量，单位位 KWH ，必选。其数据格式为：每一天的电量数据占 6 个字节，
 其中整数部分占 2 个字节且为十六进制形式，而小数部分占 4 个字节且为十进制（如 0101表示十进制下的11（即0.11），
0301表示十进制下的31（即0.31）），186 天的历史用电量数据总共占 1116 个字节 */
/** h186DaysKwhData ： String type, representing the historical electricity consumption in the last 186 days, in KWH, required. The data format is: each day's power data occupies 6 bytes,
 The integer part occupies 2 bytes and is in hexadecimal form, while the decimal part occupies 4 bytes and is in decimal form (For example, 0101 represents 11 in decimal system (that is, 0.11），
0301 represents 31 in decimal (i.e. 0.31)), and the historical power consumption data for 186 days occupies a total of 1116 bytes */
export declare function changeKwhDataFormat(h186DaysKwhDataString: string, startTime: string, endTime: string): {
    usage: number;
    start: string;
    end: string;
}[];
//# sourceMappingURL=graphDataFormat.d.ts.map