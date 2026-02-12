import { IControlDeviceParams } from '../ts/interface/IControlDevice';
import { IDevice } from '../ts/interface/IDevice';
import {
    TSingleCapability,
    TMultiCapability,
    TWifiLight,
    TSledOnline,
    TSingleInching,
    TMultiInching,
    TSingleStartup,
    TMultiStartup,
    TLock,
    TBackLight,
    TLightSceneMode,
    THistoryPower,
    TCurtain,
    TRfGateway,
    TActivePower,
    TTempUnit,
    TTargetTemp,
    TWorkMode,
    TChildLock,
    TStopMode,
    TZled,
    TSecurityType,
    TMediaTotal,
    TSlowly,
    TLightScene22,
    TAutoControlEnabled,
    TAutoControl,
    TOperateHistory,
    TBrightAdjust,
    TColorTempAdjust,
    TSensitivity,
    TDetectedDuration,
    TStatisticsPower,
    TWindowSwitch,
    TempCorrection,
    TEcoTargetTemp,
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
} from '../ts/type/TControlType';
import { IGroup } from '../ts/interface/IGroup';
export type TInvokeData = IDevice | IGroup;
declare function controlDevice(
    device: TInvokeData,
    type: 'toggle',
    params?: Partial<Pick<IControlDeviceParams, 'outlet' | 'switch'>>
): TSingleCapability | TMultiCapability | TMultiGarageDoorCapability;
declare function controlDevice(
    device: TInvokeData,
    type: 'toggleMulti',
    params: Pick<IControlDeviceParams, 'outlet' | 'switch'>
): TMultiCapability | TMultiGarageDoorCapability;
declare function controlDevice(device: TInvokeData, type: 'setSledOnline'): TSledOnline;
declare function controlDevice(device: TInvokeData, type: 'setZled'): TZled;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSingleInchingMode',
    params: Pick<IControlDeviceParams, 'pulse' | 'width' | 'switch'>
): TSingleInching;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMultiInchingMode',
    params: Pick<IControlDeviceParams, 'pulses'>
): TMultiInching;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSingleStartup',
    params: Pick<IControlDeviceParams, 'startup'>
): TSingleStartup;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMultiStartup',
    params: Pick<IControlDeviceParams, 'configure'>
): TMultiStartup;
declare function controlDevice(device: TInvokeData, type: 'setLock', params: Pick<IControlDeviceParams, 'lock'>): TLock;
declare function controlDevice(device: TInvokeData, type: 'setMultiLock', params: Pick<IControlDeviceParams, 'lock'>): any;
declare function controlDevice(device: TInvokeData, type: 'setTempUnit'): TTempUnit;
declare function controlDevice(
    device: TInvokeData,
    type: 'setTargetTemp',
    params: Partial<Pick<IControlDeviceParams, 'targetTemp' | 'targetTempF'>>
): TTargetTemp;
declare function controlDevice(device: TInvokeData, type: 'setWorkMode', params: Pick<IControlDeviceParams, 'workMode'>): TWorkMode;
declare function controlDevice(device: TInvokeData, type: 'setStopMode', params: Pick<IControlDeviceParams, 'stopMode'>): TStopMode;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSecurityType',
    params: Pick<IControlDeviceParams, 'securityType'>
): TSecurityType;
declare function controlDevice(
    device: TInvokeData,
    type: 'setAlarmBeeps',
    params: Pick<IControlDeviceParams, 'fileName' | 'volume' | 'duration' | 'test'>
): any;
declare function controlDevice(device: TInvokeData, type: 'setChildLock', params: Pick<IControlDeviceParams, 'childLock'>): TChildLock;
declare function controlDevice(device: TInvokeData, type: 'toggleFan'): TMultiCapability;
declare function controlDevice(
    device: TInvokeData,
    type: 'setFanLightMode',
    params: Pick<IControlDeviceParams, 'fanMode'>
): TMultiCapability;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMediaAirCondition',
    params:
        | Pick<IControlDeviceParams, 'wind_speed'>
        | Pick<IControlDeviceParams, 'wind_swing_ud'>
        | Pick<IControlDeviceParams, 'wind_swing_lr'>
        | Pick<IControlDeviceParams, 'mediaMode'>
): TMediaTotal;
declare function controlDevice(
    device: TInvokeData,
    type: 'setBrightness',
    params: Pick<IControlDeviceParams, 'brightness'> & Partial<Pick<IControlDeviceParams, 'mode'>>
): TWifiLight;
declare function controlDevice(
    device: TInvokeData,
    type: 'setColorTemperature',
    params: Pick<IControlDeviceParams, 'colorTemp'>
): TWifiLight;
declare function controlDevice(
    device: TInvokeData,
    type: 'setColor',
    params: Pick<IControlDeviceParams, 'hue'> & Partial<Pick<IControlDeviceParams, 'saturation'>>
): TWifiLight;
declare function controlDevice(device: TInvokeData, type: 'setLightMode', params: Pick<IControlDeviceParams, 'colorMode'>): any;
declare function controlDevice(
    device: TInvokeData,
    type: 'setLightScene',
    params: Pick<IControlDeviceParams, 'sceneType'>
): TLightSceneMode | TLightScene22;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSlowly',
    params: Pick<IControlDeviceParams, 'slowlyLit'> | Pick<IControlDeviceParams, 'slowlyDimmed'>
): TSlowly;
declare function controlDevice(
    device: TInvokeData,
    type: 'setToggle',
    params: Pick<IControlDeviceParams, 'dimming' | 'quickSwitch'>
): TSlowly;
declare function controlDevice(
    device: TInvokeData,
    type: 'setBrightAdjust',
    params: Pick<IControlDeviceParams, 'brightAdjust'>
): TBrightAdjust;
declare function controlDevice(
    device: TInvokeData,
    type: 'setColorTempAdjust',
    params: Pick<IControlDeviceParams, 'ColourTempAdjust'>
): TColorTempAdjust;
declare function controlDevice(
    device: TInvokeData,
    type: 'controlCurtain',
    params: Pick<IControlDeviceParams, 'switch'> | Pick<IControlDeviceParams, 'setclose'>
): TCurtain;
declare function controlDevice(device: TInvokeData, type: 'setBackLight'): TBackLight;
declare function controlDevice(
    device: TInvokeData,
    type: 'controlRfGatewayDevice',
    params: Pick<IControlDeviceParams, 'rfChl'>
): TRfGateway;
declare function controlDevice(device: TInvokeData, type: 'getOncePower', params?: Pick<IControlDeviceParams, 'outlet'>): THistoryPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'getHistoryPower',
    params?:
        | Pick<IControlDeviceParams, 'outlet'>
        | Pick<IControlDeviceParams, 'start' | 'end'>
        | Pick<IControlDeviceParams, 'page'>
        | Pick<IControlDeviceParams, 'getHistory'>
): THistoryPower;
declare function controlDevice(device: TInvokeData, type: 'refreshPowerInfo', params?: Pick<IControlDeviceParams, 'outlet'>): TActivePower;
declare function controlDevice(
    device: TInvokeData,
    type: 'setLowFreqUpdate',
    params?: Pick<IControlDeviceParams, 'lowFreqUpdateFlag'>
): TActivePower;
declare function controlDevice(device: TInvokeData, type: 'statisticsPower'): TStatisticsPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'statisticsPower',
    params: {
        oneKwh: 'start';
        startTime: string;
    }
): TStatisticsPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'statisticsPower',
    params: {
        oneKwh: 'end';
        startTime: string;
        endTime: string;
    }
): TStatisticsPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'statisticsPower',
    params: Pick<IControlDeviceParams, 'startTime' | 'outlet'>
): TStatisticsPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'statisticsPower',
    params: Pick<IControlDeviceParams, 'startTime' | 'endTime' | 'outlet'>
): TStatisticsPower;
declare function controlDevice(
    device: TInvokeData,
    type: 'setAutoControlEnabled',
    params: Pick<IControlDeviceParams, 'enabled'>
): TAutoControlEnabled;
declare function controlDevice(
    device: TInvokeData,
    type: 'setAutoControl',
    params: Pick<IControlDeviceParams, 'autoControl'>
): TAutoControl;
declare function controlDevice(
    device: TInvokeData,
    type: 'getOperateHistory',
    params?: Pick<IControlDeviceParams, 'rangeStart' | 'rangeEnd'>
): TOperateHistory;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSensitivity',
    params?: Pick<IControlDeviceParams, 'sensitivity'>
): TSensitivity;
declare function controlDevice(
    device: TInvokeData,
    type: 'setDetectedDuration',
    params?: Pick<IControlDeviceParams, 'duration'>
): TDetectedDuration;
declare function controlDevice(
    device: TInvokeData,
    type: 'setWindowSwitch',
    params: Pick<IControlDeviceParams, 'windowSwitch'>
): TWindowSwitch;
declare function controlDevice(
    device: TInvokeData,
    type: 'setTempCorrection',
    params: Partial<Pick<IControlDeviceParams, 'tempCorrection' | 'humCorrection'>>
): TempCorrection;
declare function controlDevice(
    device: TInvokeData,
    type: 'setEcoTargetTemperature',
    params: Pick<IControlDeviceParams, 'targetTemp'>
): TEcoTargetTemp;
declare function controlDevice(device: TInvokeData, type: 'setSchedule', params: Pick<IControlDeviceParams, 'scheduleParams'>): any;
declare function controlDevice(device: TInvokeData, type: 'setTurbo', params: Pick<IControlDeviceParams, 'turbo'>): TTurbo;
declare function controlDevice(
    device: TInvokeData,
    type: 'setLightSwitch',
    params: Pick<IControlDeviceParams, 'lightSwitch'>
): TLightSwitch;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMotorReverse',
    params: Pick<IControlDeviceParams, 'motorReverse'>
): TMotorReverse;
declare function controlDevice(device: TInvokeData, type: 'control433Button', params: Pick<IControlDeviceParams, 'key'>): TControl433Button;
declare function controlDevice(
    device: TInvokeData,
    type: 'controlWaterValve',
    params: Pick<IControlDeviceParams, 'switch' | 'controlMode' | 'autoAction'>
): TControlWaterValve;
declare function controlDevice(device: TInvokeData, type: 'setAlarm', params: Pick<IControlDeviceParams, 'alarm'>): TAlarm;
declare function controlDevice(
    device: TInvokeData,
    type: 'getWaterValveHistory',
    params: Pick<IControlDeviceParams, 'getHistory'>
): TWaterValveHistory;
declare function controlDevice(
    device: TInvokeData,
    type: 'changeInfraredMode',
    params: Pick<IControlDeviceParams, 'infraredSetting'>
): TInfraredMode;
declare function controlDevice(
    device: TInvokeData,
    type: 'setPositionMillis',
    params: Pick<IControlDeviceParams, 'positionMillis'>
): TPositionMillis;
declare function controlDevice(device: TInvokeData, type: 'setVolume', params: Pick<IControlDeviceParams, 'volume'>): TVolume;
declare function controlDevice(
    device: TInvokeData,
    type: 'controlLoudSpeakerBox',
    params: Pick<IControlDeviceParams, 'playAction'>
): TPlayAction;
declare function controlDevice(
    device: TInvokeData,
    type: 'changePlayMode',
    params: Partial<Pick<IControlDeviceParams, 'shuffle' | 'repeat' | 'repeatOne'>>
): TPlayMode;
declare function controlDevice(
    device: TInvokeData,
    type: 'saveSecuritySet',
    params: Partial<Pick<IControlDeviceParams, 'securitySetting1' | 'securitySetting2' | 'securitySetting3'>>
): TSecuritySet;
declare function controlDevice(
    device: TInvokeData,
    type: 'previewBuzzerAlarm',
    params: Pick<IControlDeviceParams, 'buzzerAlarm'>
): TBuzzerAlarm;
declare function controlDevice(
    device: TInvokeData,
    type: 'setRelaySeparations',
    params: Pick<IControlDeviceParams, 'relaySeparations'>
): TRelaySeparations;
declare function controlDevice(
    device: TInvokeData,
    type: 'updateFabricList',
    params: Pick<IControlDeviceParams, 'updateFabricList'>
): TUpdateFabricList;
declare function controlDevice(
    device: TInvokeData,
    type: 'removeFabrics',
    params: Pick<IControlDeviceParams, 'removeFabrics'>
): TRemoveFabrics;
declare function controlDevice(device: TInvokeData, type: 'pairingMode', params: Pick<IControlDeviceParams, 'pairingMode'>): TRemoveFabrics;
declare function controlDevice(device: TInvokeData, type: 'setATCDevice', params: Pick<IControlDeviceParams, 'ATCDevice'>): TATCDevice;
declare function controlDevice(device: TInvokeData, type: 'setATCEnable', params: Pick<IControlDeviceParams, 'enabled'>): TATCEnable;
declare function controlDevice(device: TInvokeData, type: 'setCameraPower', params: Pick<IControlDeviceParams, 'power'>): TSetCameraPower;
declare function controlDevice(device: TInvokeData, type: 'setMicrophoneVolume', params: Pick<IControlDeviceParams, 'volume'>): TVolume;
declare function controlDevice(device: TInvokeData, type: 'setRTSP', params: Pick<IControlDeviceParams, 'enableRTSP'>): TEnableRTSP;
declare function controlDevice(
    device: TInvokeData,
    type: 'setWatermark',
    params: Pick<IControlDeviceParams, 'watermarkDisplay'>
): TWatermark;
declare function controlDevice(
    device: TInvokeData,
    type: 'setEnableAlarm',
    params: Pick<IControlDeviceParams, 'enableAlarm'>
): TEnableAlarm;
declare function controlDevice(
    device: TInvokeData,
    type: 'setAlarmConfig',
    params: Partial<Pick<IControlDeviceParams, 'alarmSetting' | 'effective' | 'moveAlarmType' | 'humanoidAlarmType'>>
): TAlarmConfig;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMoveDetection',
    params: Pick<IControlDeviceParams, 'moveDetection'>
): TMoveDetection;
declare function controlDevice(
    device: TInvokeData,
    type: 'setPrivacyArea',
    params: Pick<IControlDeviceParams, 'privacyAreaEnable' | 'topLeftPoint' | 'bottomRightPoint'>
): TPrivacyArea;
declare function controlDevice(device: TInvokeData, type: 'setSpecialLocks', params: Pick<IControlDeviceParams, 'locks'>): TLocks;
declare function controlDevice(
    device: TInvokeData,
    type: 'setSwitchModes',
    params: Pick<IControlDeviceParams, 'switchModes'>
): TSwitchModes;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMeasurementMode',
    params: Pick<IControlDeviceParams, 'detectionMode'>
): TMeasurementMode;
declare function controlDevice(
    device: TInvokeData,
    type: 'setVirtualKeyAction',
    params: Pick<IControlDeviceParams, 'key' | 'trigTime'>
): TVirtualKeyAction;
declare function controlDevice(device: TInvokeData, type: 'setCurtainType', params: Pick<IControlDeviceParams, 'type'>): TVCurtainType;
declare function controlDevice(
    device: TInvokeData,
    type: 'ptzControl',
    params: Partial<Pick<IControlDeviceParams, 'ptzControl' | 'ptzReset'>>
): TPtzControl;
declare function controlDevice(
    device: TInvokeData,
    type: 'setNightVision',
    params: Partial<Pick<IControlDeviceParams, 'nightVision' | 'lightStrength'>>
): TNightVision;
declare function controlDevice(device: TInvokeData, type: 'setResolution', params: Pick<IControlDeviceParams, 'resolution'>): TResolution;
declare function controlDevice(device: TInvokeData, type: 'setPreferList', params: Pick<IControlDeviceParams, 'preferList'>): TPreferList;
declare function controlDevice(
    device: TInvokeData,
    type: 'setPreferIndex',
    params: Pick<IControlDeviceParams, 'preferIndex'>
): TPreferIndex;
declare function controlDevice(
    device: TInvokeData,
    type: 'setThermostatTimer',
    params: Pick<IControlDeviceParams, 'thermostatTimer'>
): TThermostatTimer;
declare function controlDevice(
    device: TInvokeData,
    type: 'setMultiLightControl',
    params: Partial<Pick<IControlDeviceParams, 'brightness' | 'colorTemp' | 'hue' | 'mode' | 'saturation'>>
): any;
export { controlDevice };
