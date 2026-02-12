import { CoolkitTimers } from '../ts/interface/ITimer';
export declare function initServerTimers(
    timers: CoolkitTimers.IServerTimer[],
    tags: any,
    deviceid?: string,
    timerV2?: CoolkitTimers.IServerTimerV2
): CoolkitTimers.ITimer[];
