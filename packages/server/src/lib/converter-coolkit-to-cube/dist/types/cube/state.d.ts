import { Capability } from './capability';
type CapabilityStateMap = {
    [Capability.POWER]: {
        powerState: 'on' | 'off';
    };
    [Capability.TOGGLE]: {
        [key: number]: {
            toggleState: 'on' | 'off';
        };
    };
    [Capability.TOGGLE_IDENTIFY]: {
        [key: number]: {
            received: boolean;
            countdown: number;
            reason?: string;
        };
    };
    [Capability.BRIGHTNESS]: {
        brightness: number;
    };
    [Capability.COLOR_TEMPERATURE]: {
        colorTemperature: number;
    };
    [Capability.COLOR_RGB]: {
        blue: number;
        green: number;
        red: number;
    };
    [Capability.MOTOR_CONTROL]: {
        motorControl: 'open' | 'stop' | 'close';
    };
    [Capability.MOTOR_CLB]: {
        motorClb: 'calibrate' | 'calibrated' | 'auto-calibrate' | 'auto-calibrated';
    };
    [Capability.MOTOR_REVERSE]: {
        motorReverse: boolean;
    };
    [Capability.PERCENTAGE]: {
        percentage: number;
    };
    [Capability.PRESS]: {
        press: string;
    };
    [Capability.MODE]: {
        [key: string]: {
            modeValue: string;
        };
    };
    [Capability.RSSI]: {
        rssi: number;
    };
    [Capability.IRRIGATION]: {
        'auto-controller': AutoController;
        'work-mode': WorkMode;
        'work-status': WorkStatus;
    };
    [Capability.TOGGLE_RELAY_SEPARATE]: {
        relaySeparations: Array<{
            enable: boolean;
            outlet: number;
        }>;
    };
    [Capability.STARTUP]: {
        startup: StartupMode;
    };
    [Capability.TOGGLE_STARTUP]: {
        [key: number]: {
            startup: StartupMode;
        };
    };
    [Capability.POWER_CONSUMPTION]: {
        powerConsumption: {
            rlSummarize: boolean;
            timeRange: TimeRange;
        };
    };
    [Capability.SWITCH_MODE]: {
        switchMode: 'EDGE' | 'PULSE';
        switchReverse: boolean;
    };
    [Capability.NETWORK_LED]: {
        powerState: 'on' | 'off';
    };
    [Capability.BACKLIGHT_LED]: {
        powerState: 'on' | 'off';
    };
    [Capability.MULTI_PRESS]: {
        [key: string]: {
            press: string;
            updateTime?: string | number;
        };
    };
    [Capability.IDENTIFY]: {
        received: boolean;
        countdown: number;
        reason?: string;
    };
};
export type CUBEState = Partial<CapabilityStateMap & Record<PropertyKey, object>>;
/** 上电后电源状态，String类型，必选。 可选参数，“on”（上电开电源），“stay”（上电电源保持），“off” （上电关电源），“toggle” （上电电源开关状态反转） */
type StartupMode = 'on' | 'stay' | 'off' | 'toggle';
/** 灌溉工作模式，可选 手动、单次定时、循环定时、单次定量、循环定量 */
type WorkMode = 'MANUAL' | 'TIMER' | 'CYCLE-TIMER' | 'VOLUME' | 'CYCLE-VOLUME';
interface AutoController {
    /**
     * 表示自动控制方式，必填，String 类型。可以是 "time" 或 "volume"。
     * volume 表示定量，time 表示定时。
     */
    type: 'time' | 'volume';
    /**
     * 自动控制动作的详细参数，必填。
     */
    action: Action;
}
/**
 * 时间范围参数
 */
interface TimeRange {
    start: string;
    end: string;
}
/**
 * 自动控制动作的相关参数
 */
interface Action {
    /**
     * 表示自动循环时长，必填，number 类型。
     */
    perDuration: number;
    /**
     * 表示自动循环间隔时间，必填，number 类型。
     */
    intervalDuration: number;
    /**
     * 表示自动循环次数，必填，number 类型。
     */
    count: number;
}
/**
 * 设备工作状态
 */
interface WorkStatus {
    /**
     * 实时的体积，必填，number 类型。单位：L（升）。
     */
    realTimeVolume: number;
    /**
     * 灌溉起始时间, date类型，可选。 eg: 2020-07-05T08:00:00Z
     */
    start: string;
    /**
     * 灌溉结束时间，date类型，可选。eg: 2020-07-05T08:00:00Z
     */
    end: string;
    /**
     * 每日累积的体积，必填，number 类型。单位：L（升）。
     */
    dailyVolume: number;
}
export {};
//# sourceMappingURL=state.d.ts.map