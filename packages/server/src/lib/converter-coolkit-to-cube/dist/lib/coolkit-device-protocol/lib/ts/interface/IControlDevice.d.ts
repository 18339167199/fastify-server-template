import { IDeviceParams, IEffective, TLightSceneLType } from './IDeviceParams';
interface TBuzzerAlarm {
    test: boolean;
    fileName?: string;
    volume?: number;
    duration?: number;
    mode?: string;
}
export interface IControlDeviceParams {
    outlet: number | 'all';
    switch: 'on' | 'off' | 'pause';
    pulse: string;
    pulseState: string;
    width: number;
    startup: string;
    lock: boolean;
    configure: Array<{
        startup: string;
        outlet: number;
        enableDelay?: number;
        width?: number;
    }>;
    pulses: Array<{
        pulse: string;
        width: number;
        outlet: number;
        switch?: string;
    }>;
    targetTemp: number;
    targetTempF: number;
    workMode: number | string;
    childLock: 'on' | 'off';
    stopMode: number;
    securityType: number;
    wind_speed: number;
    wind_swing_ud: 'on' | 'off';
    wind_swing_lr: 'on' | 'off';
    mediaMode: 'heat' | 'cool' | 'auto' | 'dry' | 'fan';
    start: number;
    end: number;
    brightness: number;
    colorTemp: number;
    hue: number;
    saturation: number;
    colorMode: 'cct' | 'rgb' | 'white' | number;
    backlight: string;
    slowlyLit: number;
    slowlyDimmed: number;
    dimming: number;
    quickSwitch: number;
    brightAdjust: '+' | '-';
    ColourTempAdjust: '+' | '-';
    sceneType: TLightSceneLType;
    setclose: number;
    fanMode: 'low' | 'mid' | 'high';
    rfChl: number;
    rangeStart: number;
    rangeEnd: number;
    sensitivity: number;
    duration: number;
    oneKwh: 'start' | 'end' | 'get';
    startTime: string;
    endTime: string;
    mode: 'rgb' | 'cct' | 'white' | number;
    fileName: string;
    volume: number;
    test: boolean;
    windowSwitch: boolean;
    tempCorrection: number;
    humCorrection: number;
    scheduleParams: Partial<Record<TSchedule, string>>;
    turbo: boolean;
    lightSwitch: string;
    motorReverse: boolean;
    key: number;
    controlMode: string;
    autoAction: {
        option: string;
        time: {
            type: string;
            total: string;
            times?: number;
            intervals?: string;
        };
        volume: {
            type: string;
            value?: number;
            valueGal?: number;
            times?: number;
            intervals?: string;
        };
    };
    alarm: boolean;
    getHistory: string;
    infraredSetting: number;
    positionMillis: number;
    playAction: string;
    shuffle: boolean;
    repeat: boolean;
    repeatOne: boolean;
    buzzerAlarm:
        | TBuzzerAlarm
        | {
              test: boolean;
              sound: string;
              volume?: number;
              countdown?: number;
          };
    securitySetting1: {
        name: string;
        triggers: string[];
        operation: {
            buzzerAlarm: TBuzzerAlarm;
        };
    };
    securitySetting2: {
        name: string;
        triggers: string[];
        operation: {
            buzzerAlarm: TBuzzerAlarm;
        };
    };
    securitySetting3: {
        name: string;
        triggers: string[];
        operation: {
            buzzerAlarm: TBuzzerAlarm;
        };
    };
    relaySeparations:
        | {
              outlet: number;
              enable: number;
          }[]
        | {
              outlet: number;
              enable: boolean;
              externalSwitch: boolean;
              localKey: boolean;
              afterState: string;
          }[];
    updateFabricList: boolean;
    removeFabrics: string[];
    pairingMode: boolean;
    enabled: boolean;
    autoControl: any[];
    ATCDevice: Partial<IDeviceParams['HMI_ATCDevice']>;
    lowFreqUpdateFlag: number;
    manualAlarm: number;
    power: string;
    speakerVolume: number;
    microphoneVolume: number;
    enableRTSP: number;
    watermarkDisplay: number;
    enableAlarm: number;
    alarmSetting: {
        duration: number;
        soundId: string;
    };
    effective: IEffective;
    moveAlarmType: number;
    humanoidAlarmType: number;
    moveDetection: {
        enable: number;
        type: {
            all: number;
            humanoid: number;
        };
        sensitivity: number;
        effective: IEffective;
        topLeftPoint: number[];
        bottomRightPoint: number[];
        areaDetectEnabled: number;
    };
    privacyAreaEnable: number;
    topLeftPoint: number[];
    bottomRightPoint: number[];
    locks: {
        enabled: number;
        outlets: number[];
    }[];
    switchModes: {
        outlet: number;
        swMode: number;
        swCtrlReverse: string;
        sensitivity?: number;
    }[];
    detectionMode: number;
    page: number;
    openPercent: number;
    curtainAction: 'open' | 'pause' | 'close';
    trigTime: string;
    type: number;
    ptzControl: 'up' | 'down' | 'left' | 'right';
    ptzReset: number;
    nightVision: number;
    lightStrength: number;
    resolution: string;
    preferList: IDeviceParams['preferList'];
    preferIndex: number;
    thermostatTimer: IDeviceParams['thermostatTimer'];
}
export type TSchedule = 'sun' | 'mon' | 'tues' | 'wed' | 'thur' | 'fri' | 'sat';
export {};
