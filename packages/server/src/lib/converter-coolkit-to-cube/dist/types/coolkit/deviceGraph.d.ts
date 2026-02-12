/** Coolkit 图表数据返回值 */
export type CoolkitDeviceConfig = Partial<{
    oneKwhData: string;
    kwhHistories_00: string;
    kwhHistories_01: string;
    kwhHistories_02: string;
    kwhHistories_03: string;
    oneKwhData_00: string;
    oneKwhData_01: string;
    oneKwhData_02: string;
    oneKwhData_03: string;
    h186DaysKwhData: string;
    hoursKwhData: string;
    hundredDaysKwhData: string;
    historyType: {
        volume: string;
        duration: string;
        end: number;
    };
    last168Hours: any;
    last180Days: any;
    last6Months: any;
}>;
//# sourceMappingURL=deviceGraph.d.ts.map