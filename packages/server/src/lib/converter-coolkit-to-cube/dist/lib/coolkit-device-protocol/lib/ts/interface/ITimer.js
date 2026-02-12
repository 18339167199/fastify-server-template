'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.CoolkitTimers = void 0;
var CoolkitTimers;
(function (CoolkitTimers) {
    let ETimerType;
    (function (ETimerType) {
        ETimerType['ONCE_TIMER'] = 'onceTimer';
        ETimerType['REPEAT_TIMER'] = 'repeatTimer';
        ETimerType['DELAY_TIMER'] = 'delayTimer';
        ETimerType['DURATION_REPEAT_TIMER'] = 'durationRepeatTimer';
        ETimerType['DURATION_ALTERNATE_TIMER'] = 'durationAlternateTimer';
    })((ETimerType = CoolkitTimers.ETimerType || (CoolkitTimers.ETimerType = {})));
})(CoolkitTimers || (exports.CoolkitTimers = CoolkitTimers = {}));
