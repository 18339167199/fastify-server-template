import { ICoolkitCloudDeviceData, ICoolkitCloudGroupData } from './ICoolkitDevice';
import { IDevice } from './IDevice';
import { IControlDeviceParams } from './IControlDevice';
import { IDeviceParams } from './IDeviceParams';
import {
    TMultiCapability,
    TSingleCapability,
    TSledOnline,
    TSingleInching,
    TMultiInching,
    TSingleStartup,
    TMultiStartup,
    TLock,
    TCurtainPercent,
    TActivePower,
    THistoryPower,
    TStatisticsPower,
    TLightColorTemperature,
    TBackLight,
    TLightSceneMode,
    TCurtain,
    TRfGateway,
    TTempUnit,
    TTargetTemp,
    TChildLock,
    TWorkMode,
    TStopMode,
    TZled,
    TSecurityType,
    TAlarmBeeps,
    TMediaTotal,
    TSlowly,
    TToggle,
    TLightScene22,
    TAutoControlEnabled,
    TAutoControl,
    TOperateHistory,
    TBrightAdjust,
    TColorTempAdjust,
    TSensitivity,
    TDetectedDuration,
    TWindowSwitch,
    TempCorrection,
    TEcoTargetTemp,
    TScheduleData,
    TTurbo,
    TLightSwitch,
    TMotorReverse,
    TControl433Button,
    TMultiGarageDoorCapability,
    TControlWaterValve,
    TAlarm,
    TWaterValveHistory,
    TInfraredMode,
    TPositionMillis,
    TVolume,
    TPlayAction,
    TPlayMode,
    TSecuritySet,
    TBuzzerAlarm,
    TRelaySeparations,
    TUpdateFabricList,
    TRemoveFabrics,
    TPairingMode,
    TATCDevice,
    TATCEnable,
    TSetCameraPower,
    TEnableRTSP,
    TWatermark,
    TEnableAlarm,
    TAlarmConfig,
    TMoveDetection,
    TPrivacyArea,
    TLocks,
    TSwitchModes,
    TMeasurementMode,
    TVirtualKeyAction,
    TVCurtainType,
    TPtzControl,
    TNightVision,
    TResolution,
    TPreferList,
    TPreferIndex,
    TThermostatTimer
} from '../type/TControlType';
import { IGroup } from './IGroup';
export interface IDeviceProtocol {
    toggle: (controlItem: IControlItemParams) => TSingleCapability | TMultiCapability | TMultiGarageDoorCapability;
    toggleMulti: (controlItem: IControlItemParams) => TMultiCapability;
    toggleFan: (controlItem: IControlItemParams) => TMultiCapability;
    setSledOnline: (controlItem: IControlItemParams) => TSledOnline;
    setZled: (controlItem: IControlItemParams) => TZled;
    setSingleInchingMode: (controlItem: IControlItemParams) => TSingleInching;
    setMultiInchingMode: (controlItem: IControlItemParams) => TMultiInching;
    setSingleStartup: (controlItem: IControlItemParams) => TSingleStartup;
    setMultiStartup: (controlItem: IControlItemParams) => TMultiStartup;
    setLock: (controlItem: IControlItemParams) => TLock;
    setMultiLock: (controlItem: IControlItemParams) => any;
    setTempUnit: (controlItem: IControlItemParams) => TTempUnit;
    setTargetTemp: (controlItem: IControlItemParams) => TTargetTemp;
    setChildLock: (controlItem: IControlItemParams) => TChildLock;
    setWorkMode: (controlItem: IControlItemParams) => TWorkMode;
    setStopMode: (controlItem: IControlItemParams) => TStopMode;
    setSecurityType: (controlItem: IControlItemParams) => TSecurityType;
    setAlarmBeeps: (controlItem: IControlItemParams) => TAlarmBeeps;
    setMediaAirCondition: (controlItem: IControlItemParams) => TMediaTotal;
    setBrightness: (controlItem: IControlItemParams) => any;
    setColorTemperature: (controlItem: IControlItemParams) => TLightColorTemperature;
    setColor: (controlItem: IControlItemParams) => any;
    setLightScene: (controlItem: IControlItemParams) => TLightSceneMode | TLightScene22;
    setLightMode: (controlItem: IControlItemParams) => any;
    setSlowly: (controlItem: IControlItemParams) => TSlowly;
    setToggle: (controlItem: IControlItemParams) => TToggle;
    setBrightAdjust: (controlItem: IControlItemParams) => TBrightAdjust;
    setColorTempAdjust: (controlItem: IControlItemParams) => TColorTempAdjust;
    setCurtainPercent: (controlItem: IControlItemParams) => TCurtainPercent;
    setCurtainAction: (controlItem: IControlItemParams) => TSingleCapability;
    refreshPowerInfo: (controlItem: IControlItemParams) => TActivePower;
    setLowFreqUpdate: (controlItem: IControlItemParams) => TActivePower;
    getOncePower: (controlItem: IControlItemParams) => THistoryPower;
    getHistoryPower: (controlItem: IControlItemParams) => THistoryPower;
    statisticsPower: (controlItem: IControlItemParams) => TStatisticsPower;
    controlCurtain: (controlItem: IControlItemParams) => TCurtain;
    setBackLight: (controlItem: IControlItemParams) => TBackLight;
    setFanLightMode: (controlItem: IControlItemParams) => TMultiCapability;
    controlRfGatewayDevice: (controlItem: IControlItemParams) => TRfGateway;
    setAutoControlEnabled: (controlItem: IControlItemParams) => TAutoControlEnabled;
    setAutoControl: (controlItem: IControlItemParams) => TAutoControl;
    getOperateHistory: (controlItem: IControlItemParams) => TOperateHistory;
    setSensitivity: (controlItem: IControlItemParams) => TSensitivity;
    setDetectedDuration: (controlItem: IControlItemParams) => TDetectedDuration;
    setMultiLightControl: (controlItem: IControlItemParams) => any;
    setWindowSwitch: (controlItem: IControlItemParams) => TWindowSwitch;
    setTempCorrection: (controlItem: IControlItemParams) => TempCorrection;
    setEcoTargetTemperature: (controlItem: IControlItemParams) => TEcoTargetTemp;
    setSchedule: (controlItem: IControlItemParams) => TScheduleData;
    setTurbo: (controlItem: IControlItemParams) => TTurbo;
    setLightSwitch: (controlItem: IControlItemParams) => TLightSwitch;
    setMotorReverse: (controlItem: IControlItemParams) => TMotorReverse;
    control433Button: (controlItem: IControlItemParams) => TControl433Button;
    controlWaterValve: (controlItem: IControlItemParams) => TControlWaterValve;
    setAlarm: (controlItem: IControlItemParams) => TAlarm;
    getWaterValveHistory: (controlItem: IControlItemParams) => TWaterValveHistory;
    changeInfraredMode: (controlItem: IControlItemParams) => TInfraredMode;
    setPositionMillis: (controlItem: IControlItemParams) => TPositionMillis;
    setVolume: (controlItem: IControlItemParams) => TVolume;
    controlLoudSpeakerBox: (controlItem: IControlItemParams) => TPlayAction;
    changePlayMode: (controlItem: IControlItemParams) => TPlayMode;
    saveSecuritySet: (controlItem: IControlItemParams) => TSecuritySet;
    previewBuzzerAlarm: (controlItem: IControlItemParams) => TBuzzerAlarm;
    setRelaySeparations: (controlItem: IControlItemParams) => TRelaySeparations;
    updateFabricList: (controlItem: IControlItemParams) => TUpdateFabricList;
    removeFabrics: (controlItem: IControlItemParams) => TRemoveFabrics;
    pairingMode: (controlItem: IControlItemParams) => TPairingMode;
    setATCDevice: (controlItem: IControlItemParams) => TATCDevice;
    setATCEnable: (controlItem: IControlItemParams) => TATCEnable;
    setCameraPower: (controlItem: IControlItemParams) => TSetCameraPower;
    setMicrophoneVolume: (controlItem: IControlItemParams) => TVolume;
    setRTSP: (controlItem: IControlItemParams) => TEnableRTSP;
    setWatermark: (controlItem: IControlItemParams) => TWatermark;
    setEnableAlarm: (controlItem: IControlItemParams) => TEnableAlarm;
    setAlarmConfig: (controlItem: IControlItemParams) => TAlarmConfig;
    setMoveDetection: (controlItem: IControlItemParams) => TMoveDetection;
    setPrivacyArea: (controlItem: IControlItemParams) => TPrivacyArea;
    setSpecialLocks: (controlItem: IControlItemParams) => TLocks;
    setSwitchModes: (controlItem: IControlItemParams) => TSwitchModes;
    setMeasurementMode: (controlItem: IControlItemParams) => TMeasurementMode;
    setVirtualKeyAction: (controlItem: IControlItemParams) => TVirtualKeyAction;
    setCurtainType: (controlItem: IControlItemParams) => TVCurtainType;
    ptzControl: (controlItem: IControlItemParams) => TPtzControl;
    setNightVision: (controlItem: IControlItemParams) => TNightVision;
    setResolution: (controlItem: IControlItemParams) => TResolution;
    setPreferList: (controlItem: IControlItemParams) => TPreferList;
    setPreferIndex: (controlItem: IControlItemParams) => TPreferIndex;
    setThermostatTimer: (controlItem: IControlItemParams) => TThermostatTimer;
}
export interface IControlItemParams extends Partial<IControlDeviceParams> {
    device: IDevice | IGroup;
}
export interface IDeviceAttribute {
    zigbeeSupportOta: boolean;
    supportTriggerSourceForNSPRO: boolean;
    supportTriggerSourceForZBU: boolean;
}
export interface IDeviceProtocolManager {
    uiid: number;
    attribute?: Partial<IDeviceAttribute>;
    initParams: (device: ICoolkitCloudDeviceData | ICoolkitCloudGroupData) => Partial<IDeviceParams>;
    controlItem: Partial<IDeviceProtocol>;
}
