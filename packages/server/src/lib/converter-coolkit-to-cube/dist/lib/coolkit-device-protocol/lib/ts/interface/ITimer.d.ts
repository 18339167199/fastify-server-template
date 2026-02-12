export declare namespace CoolkitTimers {
    enum ETimerType {
        ONCE_TIMER = 'onceTimer',
        REPEAT_TIMER = 'repeatTimer',
        DELAY_TIMER = 'delayTimer',
        DURATION_REPEAT_TIMER = 'durationRepeatTimer',
        DURATION_ALTERNATE_TIMER = 'durationAlternateTimer'
    }
    interface IServerTimer {
        mId: string;
        at: string;
        localAt?: string;
        atLocal?: string;
        enabled: number;
        type: string;
        coolkit_timer_type: string;
        period?: string;
        do?: any;
        startDo?: any;
        endDo?: any;
    }
    interface IServerTimerV2Item {
        i: number;
        enabled: boolean;
        type: 'once' | 'repeat' | 'delay' | 'duration';
        at: string;
        period?: string;
        do?: any;
        startDo?: any;
        endDo?: any;
    }
    interface IServerTimerV2 {
        max: number;
        enable: number;
        batch: number;
        revision: string;
        timers: IServerTimerV2Item[];
    }
    interface ITimer {
        mId: string;
        at: string;
        localAt?: string;
        atLocal?: string;
        enabled: number;
        timerType: ETimerType;
        period?: string;
        do?: any;
        startDo?: any;
        endDo?: any;
    }
}
