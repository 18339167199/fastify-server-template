import { ELectricityInterval } from '../../../types/cube/graph';
/** ====== 入口函数（挑一种结构转换） (Entry function (pick a structure conversion))  ======
 * which: "last168Hours" | "last180Days" | "last6Months"
 * cfg: 来自返回体里的 config 对象 (config object from return body)
 */
export declare function convertPowerHistory(cfg: any, which: 'last168Hours' | 'last180Days' | 'last6Months'): {
    type: string;
    timeRange: {
        start: string;
        end: string;
    };
    electricityIntervals: ELectricityInterval[];
} | null;
//# sourceMappingURL=powerHistoryFormat.d.ts.map