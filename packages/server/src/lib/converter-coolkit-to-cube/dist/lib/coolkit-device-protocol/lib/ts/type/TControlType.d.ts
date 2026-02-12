import { TSchedule } from '../interface/IControlDevice';
import { IDeviceParams } from '../interface/IDeviceParams';
import { IDeviceProtocol } from '../interface/IDeviceProtocol';
export type TControlType = keyof IDeviceProtocol;
export type TSingleCapability = TSingleSwitchCapalibity | TSingleStateCapability | TMediaSwitch | TYeeLight | TSmartThingsCapability;
export type TSingleSwitchCapalibity = Pick<IDeviceParams, 'switch'>;
export type TSingleStateCapability = Pick<IDeviceParams, 'state'>;
export type TMediaSwitch = Pick<IDeviceParams, 'power'>;
export type TSmartThingsCapability = Pick<IDeviceParams, 'commands'>;
export type TMultiCapability = Pick<IDeviceParams, 'switches'>;
export type TMultiGarageDoorCapability = Pick<IDeviceParams, 'switches' | 'ASYN_RESP' | 'NO_SAVE_DB' | 'source'>;
export type TSledOnline = Pick<IDeviceParams, 'sledOnline'> | Pick<IDeviceParams, 'sledBright'>;
export type TZled = Pick<IDeviceParams, 'zled'>;
export type TSingleInching = Pick<IDeviceParams, 'pulse' | 'pulseWidth'> | Pick<IDeviceParams, 'pulseConfig'>;
export type TMultiInching = Pick<IDeviceParams, 'pulses'>;
export type TSingleStartup = Pick<IDeviceParams, 'startup'>;
export type TMultiStartup = Pick<IDeviceParams, 'configure'>;
export type TLock = Pick<IDeviceParams, 'lock'>;
export type TTempUnit = Pick<IDeviceParams, 'tempUnit'> | Pick<IDeviceParams, 'tempScale'>;
export type TTargetTemp =
    | Pick<IDeviceParams, 'targetTemp'>
    | Pick<IDeviceParams, 'curTargetTemp' | 'curTargetTempF'>
    | Pick<IDeviceParams, 'temperature' | 'small_temperature'>
    | Pick<IDeviceParams, 'manTargetTemp'>
    | Pick<IDeviceParams, 'ATCMode' | 'ATCExpect0'>;
export type TChildLock = Pick<IDeviceParams, 'childLock'>;
export type TWorkMode = Pick<IDeviceParams, 'workMode'> | Pick<IDeviceParams, 'ATCMode'>;
export type TStopMode = Pick<IDeviceParams, 'stopMode'> | Pick<IDeviceParams, 'set'>;
export type TSecurityType = Pick<IDeviceParams, 'securityType'>;
export type TAlarmBeeps = Pick<IDeviceParams, 'buzzerAlarm'>;
export type TMediaTotal = Partial<Pick<IDeviceParams, 'wind_speed' | 'wind_swing_lr' | 'wind_swing_ud' | 'mode'>>;
export type TWifiLightWhite = Pick<IDeviceParams, 'ltype' | 'white'>;
export type TWifiLightColor = Pick<IDeviceParams, 'ltype' | 'color'>;
export type TWifiLight22 = Pick<IDeviceParams, 'channel0'>;
export type TZigbeeLightBr = Pick<IDeviceParams, 'switch'> & Partial<Pick<IDeviceParams, 'brightness' | 'cctBrightness' | 'rgbBrightness'>>;
export type TZigbeeLightColorTemperature = Pick<IDeviceParams, 'switch' | 'colorTemp'>;
export type TMatterLightColorTemperature = Pick<
    IDeviceParams,
    'colorTemperatureMireds' | 'colorTempPhysicalMinMireds' | 'colorTempPhysicalMaxMireds'
>;
export type TLightship59 = Pick<IDeviceParams, 'colorR' | 'colorG' | 'colorB' | 'light_type'>;
export type TLightshipTemperature = Pick<IDeviceParams, 'colorTemp'>;
export type TLightshipColor = Pick<IDeviceParams, 'colorR' | 'colorG' | 'colorB'>;
export type TZigbeeLightMode = Pick<IDeviceParams, 'switch' | 'colorMode'>;
export type TLightBr36 = Pick<IDeviceParams, 'bright'>;
export type TLightBr44 = Pick<IDeviceParams, 'brightness' | 'mode'>;
export type TYeeLight = Pick<IDeviceParams, 'capability' | 'execParams'>;
export type TLight22 = Pick<IDeviceParams, 'type' | 'channel0' | 'channel1'>;
export type TLightColor22 = Pick<IDeviceParams, 'type' | 'channel0' | 'channel1' | 'channel2' | 'channel3' | 'channel4'>;
export type TLight = Pick<IDeviceParams, 'channel1'>;
export type TLightColorTemperature =
    | TWifiLightWhite
    | TZigbeeLightColorTemperature
    | TLightship59
    | TLightshipTemperature
    | TYeeLight
    | TLight22
    | TLight
    | TMatterLightColorTemperature;
export type TWifiLight =
    | TWifiLightWhite
    | TWifiLightColor
    | TZigbeeLightBr
    | TLightBr36
    | TLightBr44
    | TLightshipColor
    | TLightship59
    | TWifiLight22
    | TYeeLight
    | TLightColor22;
export type TLightSceneMode = Pick<IDeviceParams, 'ltype'> &
    Partial<Pick<IDeviceParams, 'bright' | 'goodNight' | 'read' | 'nightLight' | 'party' | 'leisure' | 'soft' | 'colorful'>>;
export type TLightScene22 = TLightColor22 & Pick<IDeviceParams, 'zyx_mode'>;
export type TSlowly = Pick<IDeviceParams, 'slowlyLit'> | Pick<IDeviceParams, 'slowlyDimmed'>;
export type TToggle = Pick<IDeviceParams, 'dimming' | 'quickSwitch'>;
export type TBrightAdjust = Pick<IDeviceParams, 'brightAdjust'>;
export type TColorTempAdjust = Pick<IDeviceParams, 'ColourTempAdjust'>;
export type TCurtainPercent = Pick<IDeviceParams, 'setclose'>;
export type TActivePower = Pick<IDeviceParams, 'uiActive'> | Pick<IDeviceParams, 'lowFreqUpdateFlag'>;
export type THistoryPower = Partial<Pick<IDeviceParams, 'getKwh_00' | 'getKwh_01' | 'getHoursKwh' | 'hundredDaysKwh' | 'getHistory'>>;
export type TStatisticsPower = Partial<Pick<IDeviceParams, 'oneKwh' | 'startTime' | 'endTime'>>;
export type TBackLight = Pick<IDeviceParams, 'backlight'>;
export type TCurtain = Partial<
    Pick<
        IDeviceParams,
        | 'switch'
        | 'setclose'
        | 'op'
        | 'per'
        | 'motorTurn'
        | 'location'
        | 'percentageControl'
        | 'electromotor'
        | 'curtainAction'
        | 'openPercent'
    >
>;
export type TRfGateway = Pick<IDeviceParams, 'cmd' | 'rfChl'>;
export type TAutoControlEnabled = Pick<IDeviceParams, 'autoControlEnabled'>;
export type TAutoControl = Pick<IDeviceParams, 'autoControl'>;
export type TOperateHistory = Pick<IDeviceParams, 'rangeStart' | 'rangeEnd'>;
export type TSensitivity = Pick<IDeviceParams, 'sensitivity'>;
export type TDetectedDuration = Pick<IDeviceParams, 'judgeTime'> | Pick<IDeviceParams, 'detectInterval'>;
export type TWindowSwitch = Pick<IDeviceParams, 'windowSwitch'>;
export type TempCorrection = Pick<IDeviceParams, 'tempCorrection'>;
export type TEcoTargetTemp = Pick<IDeviceParams, 'ecoTargetTemp'>;
export type TScheduleData = Record<TSchedule, string>;
export type TTurbo = Pick<IDeviceParams, 'wallPenetration'>;
export type TLightSwitch = Pick<IDeviceParams, 'lightSwitch'>;
export type TMotorReverse = Pick<IDeviceParams, 'motorReversal'>;
export type TControl433Button = Pick<IDeviceParams, 'key'>;
export type TControlWaterValve = Partial<Pick<IDeviceParams, 'switch' | 'controlMode' | 'autoAction'>>;
export type TAlarm = Pick<IDeviceParams, 'alarm'> | Pick<IDeviceParams, 'manualAlarm'>;
export type TWaterValveHistory = Pick<IDeviceParams, 'getHistory' | 'NO_SAVE_DB'>;
export type TInfraredMode = Pick<IDeviceParams, 'infraredSetting'>;
export type TPositionMillis = Pick<IDeviceParams, 'positionMillis'>;
export type TVolume = Pick<IDeviceParams, 'volume'> | Pick<IDeviceParams, 'speakerVolume'> | Pick<IDeviceParams, 'microphoneVolume'>;
export type TPlayAction = Pick<IDeviceParams, 'playAction'>;
export type TPlayMode = Partial<Pick<IDeviceParams, 'shuffle' | 'repeat' | 'repeatOne'>>;
export type TSecuritySet = Partial<Pick<IDeviceParams, 'securitySetting1' | 'securitySetting2' | 'securitySetting3'>>;
export type TBuzzerAlarm = Pick<IDeviceParams, 'buzzerAlarm'>;
export type TRelaySeparations = Pick<IDeviceParams, 'relaySeparations'>;
export type TUpdateFabricList = Pick<IDeviceParams, 'updateFabricList' | 'NO_SAVE_DB'>;
export type TRemoveFabrics = Pick<IDeviceParams, 'removeFabrics' | 'NO_SAVE_DB'>;
export type TPairingMode = Partial<Pick<IDeviceParams, 'pairingMode' | 'NO_SAVE_DB' | 'pairingModeTimeout'>>;
export type TATCDevice = Pick<IDeviceParams, 'HMI_ATCDevice'>;
export type TATCEnable = Pick<IDeviceParams, 'ATCEnable'>;
export type TSetCameraPower = Pick<IDeviceParams, 'power'>;
export type TEnableRTSP = Pick<IDeviceParams, 'enableRTSP'>;
export type TWatermark = Pick<IDeviceParams, 'watermarkDisplay'>;
export type TEnableAlarm = Pick<IDeviceParams, 'enableAlarm'>;
export type TAlarmConfig = Partial<Pick<IDeviceParams, 'alarmSetting' | 'effective' | 'moveAlarmType' | 'humanoidAlarmType'>>;
export type TMoveDetection = Pick<IDeviceParams, 'moveDetection'>;
export type TPrivacyArea = Pick<IDeviceParams, 'privacyAreaEnable' | 'topLeftPoint' | 'bottomRightPoint'>;
export type TLocks = Pick<IDeviceParams, 'locks'>;
export type TSwitchModes = Pick<IDeviceParams, 'switchModes'>;
export type TMeasurementMode = Pick<IDeviceParams, 'detectionMode'>;
export type TVirtualKeyAction = Pick<IDeviceParams, 'key' | 'trigTime'>;
export type TVCurtainType = Pick<IDeviceParams, 'type'>;
export type TPtzControl = Partial<Pick<IDeviceParams, 'ptzControl' | 'ptzReset'>>;
export type TNightVision = Partial<Pick<IDeviceParams, 'nightVision' | 'lightStrength'>>;
export type TResolution = Pick<IDeviceParams, 'resolution'>;
export type TPreferList = Pick<IDeviceParams, 'preferList'>;
export type TPreferIndex = {
    preferIndex: number;
};
export type TThermostatTimer = Pick<IDeviceParams, 'thermostatTimer'>;
export type TControlResponse =
    | TSingleCapability
    | TSingleStateCapability
    | TMultiCapability
    | TWifiLight
    | TSledOnline
    | TZled
    | TSingleInching
    | TMultiInching
    | TSingleStartup
    | TMultiStartup
    | TLock
    | TCurtainPercent
    | TActivePower
    | THistoryPower
    | TStatisticsPower
    | TZigbeeLightColorTemperature
    | TBackLight
    | TLightSceneMode
    | TCurtain
    | TRfGateway
    | TTempUnit
    | TTargetTemp
    | TChildLock
    | TWorkMode
    | TStopMode
    | TSecurityType
    | TAlarmBeeps
    | TMediaTotal
    | TSlowly
    | TToggle
    | TLightScene22
    | TAutoControlEnabled
    | TAutoControl
    | TOperateHistory
    | TBrightAdjust
    | TColorTempAdjust
    | TSensitivity
    | TDetectedDuration
    | TWindowSwitch
    | TempCorrection
    | TEcoTargetTemp
    | TScheduleData
    | TTurbo
    | TLightSwitch
    | TMotorReverse
    | TControl433Button
    | TControlWaterValve
    | TAlarm
    | TWaterValveHistory
    | TInfraredMode
    | TPositionMillis
    | TVolume
    | TPlayAction
    | TPlayMode
    | TSecuritySet
    | TBuzzerAlarm
    | TRelaySeparations
    | TUpdateFabricList
    | TRemoveFabrics
    | TATCDevice
    | TATCEnable
    | TSetCameraPower
    | TEnableRTSP
    | TWatermark
    | TEnableAlarm
    | TAlarmConfig
    | TMoveDetection
    | TPrivacyArea
    | TLocks
    | TSwitchModes
    | TMeasurementMode
    | TVirtualKeyAction
    | TVCurtainType
    | TPtzControl
    | TNightVision
    | TResolution
    | TPreferList
    | TPreferIndex
    | TThermostatTimer;
