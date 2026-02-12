'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID260_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID260_PROTOCOL = {
    uiid: 260,
    initParams: (device) => {
        const {
            power,
            manualAlarmState = 0,
            moveAlarmState = 0,
            humanoidAlarmState = 0,
            enableRTSP = 0,
            sledOnline = 'on',
            moveDetection,
            privacyAreaEnable = 0,
            topLeftPoint,
            bottomRightPoint,
            alarmSetting,
            effective,
            moveAlarmType = 0,
            humanoidAlarmType = 0,
            infraredSetting = 0,
            speakerVolume = 50,
            microphoneVolume = 50,
            enableAlarm = 0,
            watermarkDisplay = 1,
            nightVision = 1,
            lightStrength = 2,
            feature = {
                ptzControlModel: 0
            },
            resolution = ''
        } = device.itemData.params;
        return {
            power,
            manualAlarmState,
            moveAlarmState,
            humanoidAlarmState,
            enableRTSP,
            sledOnline,
            moveDetection,
            privacyAreaEnable,
            topLeftPoint,
            bottomRightPoint,
            alarmSetting,
            effective,
            moveAlarmType,
            humanoidAlarmType,
            infraredSetting,
            speakerVolume,
            microphoneVolume,
            enableAlarm,
            watermarkDisplay,
            nightVision,
            lightStrength,
            feature,
            resolution
        };
    },
    controlItem: {
        changeInfraredMode: (controlItem) => {
            const { infraredSetting = 0 } = controlItem;
            return { infraredSetting };
        },
        setAlarm: (controlItem) => {
            const { alarm } = controlItem;
            return { manualAlarm: alarm ? 1 : 0 };
        },
        setCameraPower: (controlItem) => {
            const { power = 'on' } = controlItem;
            return { power };
        },
        setVolume: (controlItem) => {
            const { volume = 0 } = controlItem;
            return { speakerVolume: volume };
        },
        setMicrophoneVolume: (controlItem) => {
            const { volume = 0 } = controlItem;
            return { microphoneVolume: volume };
        },
        setRTSP: (controlItem) => {
            const { enableRTSP = 0 } = controlItem;
            return { enableRTSP };
        },
        setWatermark: (controlItem) => {
            const { watermarkDisplay = 1 } = controlItem;
            return { watermarkDisplay };
        },
        setEnableAlarm: (controlItem) => {
            const { enableAlarm = 0 } = controlItem;
            return { enableAlarm };
        },
        setAlarmConfig: (controlItem) => {
            const { alarmSetting, effective, moveAlarmType, humanoidAlarmType } = controlItem;
            return JSON.parse(JSON.stringify({ alarmSetting, effective, moveAlarmType, humanoidAlarmType }));
        },
        setMoveDetection: (controlItem) => {
            const { moveDetection } = controlItem;
            return { moveDetection };
        },
        setPrivacyArea: (controlItem) => {
            const { privacyAreaEnable = 0, topLeftPoint = [], bottomRightPoint = [] } = controlItem;
            return { privacyAreaEnable, topLeftPoint, bottomRightPoint };
        },
        ptzControl: (controlItem) => {
            const { ptzControl = 'up', ptzReset } = controlItem;
            if (ptzReset) return { ptzReset };
            return { ptzControl, NO_SAVE_DB: true };
        },
        setNightVision: (controlItem) => {
            const { nightVision, lightStrength } = controlItem;
            if (lightStrength) {
                return {
                    nightVision,
                    lightStrength
                };
            }
            return {
                nightVision
            };
        },
        setResolution: (controlItem) => {
            const { resolution = 'SD' } = controlItem;
            return { resolution };
        },
        setSledOnline: protocol_1.commonSledOnline
    }
};
