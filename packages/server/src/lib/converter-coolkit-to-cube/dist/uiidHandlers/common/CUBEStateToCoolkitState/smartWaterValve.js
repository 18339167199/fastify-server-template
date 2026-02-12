"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = iHostStateToLanStateBySmartWaterValve;
const lodash_1 = require("lodash");
const tools_1 = require("../utils/tools");
const capability_1 = require("../../../types/cube/capability");
function iHostStateToLanStateBySmartWaterValve(CUBEState) {
    const lanState = {};
    console.log(JSON.stringify(CUBEState), 'CUBEState water');
    const power = (0, lodash_1.get)(CUBEState, capability_1.Capability.POWER, null);
    if (power) {
        const { powerState } = power;
        (0, lodash_1.assign)(lanState, {
            switch: powerState === 'on'
        });
    }
    const irrigation = (0, lodash_1.get)(CUBEState, capability_1.Capability.IRRIGATION, null);
    const autoController = (0, lodash_1.get)(irrigation, 'auto-controller', null);
    // 工作模式判断，由于手动模式启动时，iHostState不传递irrigation相关信息，故作此判断
    // irrigation存在则为auto模式
    (0, lodash_1.assign)(lanState, {
        controlMode: irrigation ? 'auto' : 'manual'
    });
    if (autoController === null)
        return lanState;
    const action = (0, lodash_1.get)(autoController, 'action');
    const autoAction = {};
    // 灌溉方式判断
    (0, lodash_1.assign)(autoAction, {
        option: autoController.type
    });
    // 定时灌溉处理
    if (autoController.type === 'time') {
        // 时间格式转换，秒数转为HH:mm:ss
        const total = (0, tools_1.formatTimeBySecondOrTime)(action.perDuration);
        // 1. 单次灌溉
        if (action.count === 1) {
            (0, lodash_1.assign)(autoAction, {
                time: {
                    total,
                    type: 'once'
                }
            });
        }
        // 2. 循环灌溉
        else {
            const intervals = (0, tools_1.formatTimeBySecondOrTime)(action.intervalDuration);
            (0, lodash_1.assign)(autoAction, {
                time: {
                    total,
                    intervals,
                    times: action.count,
                    type: 'duration'
                }
            });
        }
    }
    // 定量灌溉处理
    if (autoController.type === 'volume') {
        const value = (0, lodash_1.get)(action, 'perConsumedVolume');
        // 1. 单次灌溉
        if (action.count === 1) {
            (0, lodash_1.assign)(autoAction, {
                volume: {
                    value,
                    type: 'once'
                }
            });
        }
        // 2. 循环灌溉
        else {
            const intervals = (0, tools_1.formatTimeBySecondOrTime)(action.intervalDuration);
            (0, lodash_1.assign)(autoAction, {
                volume: {
                    value,
                    intervals,
                    times: action.count,
                    type: 'duration'
                }
            });
        }
    }
    (0, lodash_1.assign)(lanState, {
        switch: true,
        autoAction: autoAction
    });
    return lanState;
}
//# sourceMappingURL=smartWaterValve.js.map