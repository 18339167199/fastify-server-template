import { Capability } from './capability';
interface TimeRange {
    start: string;
    end: string;
}
export interface ELectricityInterval {
    usage: number;
    start: any;
    end: any;
}
interface IIrrigationData {
    duration: number;
    volume: number;
    start: string;
    end: string;
}
export type CUBECapabilityGraphParams = Partial<{
    [Capability.POWER_CONSUMPTION]: {
        type?: string;
        timeRange: TimeRange;
    };
    [Capability.TOGGLE_POWER_CONSUMPTION]: {
        [name: string]: {
            rlSummarize?: boolean;
            timeRange: TimeRange;
        };
    };
    [Capability.IRRIGATION]: {
        'work-status': {
            type?: string;
        };
    };
}>;
export type CUBECapabilityGraphData = Partial<{
    [Capability.POWER_CONSUMPTION]: {
        rlSummarize?: number;
        type?: string;
        timeRange?: TimeRange;
        electricityIntervals?: ELectricityInterval[];
    };
    [Capability.TOGGLE_POWER_CONSUMPTION]: {
        [name: string]: {
            rlSummarize?: number;
            electricityIntervals?: ELectricityInterval[];
        };
    };
    [Capability.IRRIGATION]: {
        'work-status': {
            type?: string;
            irrigationIntervals?: IIrrigationData[];
        };
    };
}> | null;
export {};
//# sourceMappingURL=graph.d.ts.map