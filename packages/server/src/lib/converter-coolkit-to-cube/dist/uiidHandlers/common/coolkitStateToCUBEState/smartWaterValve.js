"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LanStateToIHostStateBySmartWaterValve;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
function LanStateToIHostStateBySmartWaterValve(lanState) {
    const CUBEState = {};
    /** 电量 */
    const battery = (0, lodash_1.get)(lanState, 'battery', null);
    if (battery !== null) {
        (0, lodash_1.assign)(CUBEState, {
            battery: {
                battery
            }
        });
    }
    /** 灌溉时长与容量 */
    const lastIrrigationTime = (0, lodash_1.get)(lanState, 'lastIrrigationTime', null);
    const endIrrigationTime = (0, lodash_1.get)(lanState, 'endIrrigationTime', null);
    const realIrrigationVolume = (0, lodash_1.get)(lanState, 'realIrrigationVolume', null);
    const todayWaterUsage = (0, lodash_1.get)(lanState, 'todayWaterUsage', null);
    const workStatus = {};
    if (lastIrrigationTime !== null) {
        (0, lodash_1.assign)(workStatus, {
            start: lastIrrigationTime === '' ? lastIrrigationTime : new Date(Number(lastIrrigationTime)).toISOString()
        });
    }
    if (endIrrigationTime !== null) {
        (0, lodash_1.assign)(workStatus, {
            end: endIrrigationTime === '' ? endIrrigationTime : new Date(Number(endIrrigationTime)).toISOString()
        });
    }
    if (realIrrigationVolume !== null) {
        (0, lodash_1.assign)(workStatus, {
            realTimeVolume: realIrrigationVolume
        });
    }
    if (todayWaterUsage !== null) {
        (0, lodash_1.assign)(workStatus, {
            dailyVolume: todayWaterUsage
        });
    }
    const rssi = (0, lodash_1.get)(lanState, 'rssi', null);
    if (rssi) {
        (0, lodash_1.assign)(CUBEState, { rssi: { rssi } });
    }
    const lqi = (0, lodash_1.get)(lanState, 'lqi', null);
    if (lqi) {
        (0, lodash_1.assign)(CUBEState, { lqi: { lqi } });
    }
    /** 开关状态 */
    const switchVal = (0, lodash_1.get)(lanState, 'switch', null);
    if (switchVal !== null) {
        (0, lodash_1.assign)(CUBEState, {
            power: {
                powerState: switchVal ? 'on' : 'off'
            }
        });
    }
    /** 启动状态 */
    const controlMode = (0, lodash_1.get)(lanState, 'controlMode', null);
    const autoAction = (0, lodash_1.get)(lanState, 'autoAction', null);
    const option = (0, lodash_1.get)(autoAction, 'option', null);
    const autoController = {};
    const workModeObj = {};
    // 手动模式
    if (autoAction === null) {
        (0, lodash_1.assign)(autoController, {
            type: 'volume',
            action: {
                perConsumedVolume: 0,
                intervalDuration: 0,
                count: 0
            }
        });
        (0, lodash_1.assign)(workModeObj, {
            workMode: 'MANUAL'
        });
    }
    // 自动模式
    if (autoAction !== null && option !== null) {
        (0, lodash_1.assign)(autoController, {
            type: option
        });
        // 定量
        if (option === 'volume') {
            // 循环定量 or 单次定量
            const isDuration = autoAction.volume?.type === 'duration';
            (0, lodash_1.assign)(workModeObj, {
                workMode: isDuration ? 'CYCLE-VOLUME' : 'VOLUME'
            });
            (0, lodash_1.assign)(autoController, {
                action: {
                    count: isDuration ? autoAction.volume?.times : 1,
                    perConsumedVolume: autoAction.volume?.value,
                    intervalDuration: isDuration ? (0, tools_1.formatTimeBySecondOrTime)(autoAction.volume.intervals) : 0
                }
            });
        }
        // 定时
        if (option === 'time') {
            // 循环定时 or 单次定时
            const isDuration = autoAction.time?.type === 'duration';
            (0, lodash_1.assign)(workModeObj, {
                workMode: isDuration ? 'CYCLE-TIMER' : 'TIMER'
            });
            (0, lodash_1.assign)(autoController, {
                action: {
                    count: isDuration ? autoAction.time?.times : 1,
                    perDuration: (0, tools_1.formatTimeBySecondOrTime)(autoAction.time.total),
                    intervalDuration: isDuration ? (0, tools_1.formatTimeBySecondOrTime)(autoAction.time.intervals) : 0
                }
            });
        }
    }
    (0, lodash_1.assign)(CUBEState, {
        irrigation: {
            'auto-controller': autoController,
            'work-mode': workModeObj
        }
    });
    if (!(0, lodash_1.isEmpty)(workStatus)) {
        (0, lodash_1.assign)(CUBEState, {
            irrigation: {
                'work-status': workStatus
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=smartWaterValve.js.map