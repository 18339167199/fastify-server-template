import { ELectricityInterval } from '../../../types/cube/graph';
export declare function filterHistoryDataByTime(historyDataList: ELectricityInterval[], start: string, end: string): ELectricityInterval[];
export declare function changeKwhDataFormat(h186DaysKwhDataString: string, startTime: string, endTime: string): {
    usage: number;
    start: string;
    end: string;
}[];
//# sourceMappingURL=graphDataFormat.d.ts.map