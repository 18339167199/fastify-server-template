'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.initServerTimers = initServerTimers;
const ITimer_1 = require('../ts/interface/ITimer');
function initServerTimers(timers, tags, deviceid, timerV2) {
    var _a;
    const formatTimerList = [];
    if (deviceid && timerV2) {
        const { timers: list = [] } = timerV2;
        for (const timer of list) {
            const { i, enabled, type, at, period, do: _do, startDo, endDo } = timer;
            const mId = `${deviceid}_${i}`;
            if (type === 'once') {
                formatTimerList.push({
                    mId,
                    timerType: ITimer_1.CoolkitTimers.ETimerType.ONCE_TIMER,
                    at,
                    atLocal: at,
                    enabled: enabled ? 1 : 0,
                    do: _do
                });
            } else if (type === 'repeat') {
                formatTimerList.push({
                    mId,
                    timerType: ITimer_1.CoolkitTimers.ETimerType.REPEAT_TIMER,
                    at,
                    atLocal: at,
                    enabled: enabled ? 1 : 0,
                    do: _do
                });
            } else if (type === 'delay') {
                formatTimerList.push({
                    mId,
                    timerType: ITimer_1.CoolkitTimers.ETimerType.DELAY_TIMER,
                    at,
                    atLocal: at,
                    enabled: enabled ? 1 : 0,
                    do: _do,
                    period
                });
            } else if (type === 'duration') {
                const timerType = startDo
                    ? ITimer_1.CoolkitTimers.ETimerType.DURATION_ALTERNATE_TIMER
                    : ITimer_1.CoolkitTimers.ETimerType.DURATION_REPEAT_TIMER;
                formatTimerList.push({
                    mId,
                    timerType,
                    at,
                    enabled: enabled ? 1 : 0,
                    do: _do,
                    startDo,
                    endDo
                });
            }
        }
        return formatTimerList;
    }
    const timerList = [];
    const { disable_timers = [] } = (_a = tags) !== null && _a !== void 0 ? _a : {};
    timers.concat(disable_timers).forEach((item) => {
        if (timerList.find((v) => v.mId === item.mId)) return;
        timerList.push(item);
    });
    for (let timer of timerList) {
        const { mId, type, coolkit_timer_type, at, atLocal, enabled, startDo, endDo, period } =
            timer !== null && timer !== void 0 ? timer : {};
        if (type === 'once' && coolkit_timer_type === 'once') {
            formatTimerList.push({
                mId,
                timerType: ITimer_1.CoolkitTimers.ETimerType.ONCE_TIMER,
                at,
                atLocal,
                enabled,
                do: timer.do
            });
        } else if (type === 'repeat' && coolkit_timer_type === 'repeat') {
            formatTimerList.push({
                mId,
                timerType: ITimer_1.CoolkitTimers.ETimerType.REPEAT_TIMER,
                at,
                atLocal,
                enabled,
                do: timer.do
            });
        } else if (type === 'once' && coolkit_timer_type === 'delay') {
            formatTimerList.push({
                mId,
                timerType: ITimer_1.CoolkitTimers.ETimerType.DELAY_TIMER,
                at,
                atLocal,
                enabled,
                do: timer.do,
                period
            });
        } else if (type === 'duration' && coolkit_timer_type === 'duration') {
            if (startDo && endDo) {
                formatTimerList.push({
                    mId,
                    timerType: ITimer_1.CoolkitTimers.ETimerType.DURATION_ALTERNATE_TIMER,
                    at,
                    atLocal,
                    enabled,
                    startDo: timer.startDo,
                    endDo: timer.endDo
                });
            } else {
                formatTimerList.push({
                    mId,
                    timerType: ITimer_1.CoolkitTimers.ETimerType.DURATION_REPEAT_TIMER,
                    at,
                    atLocal,
                    enabled,
                    do: timer.do
                });
            }
        }
    }
    return formatTimerList;
}
