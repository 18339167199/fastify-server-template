"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const lodash_1 = require("lodash");
/** iFan03智能风扇灯 (I fan03 smart fan light)*/
class Uiid34 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.FAN_LIGHT,
            capabilities: [
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: 'light' },
                { capability: capability_1.Capability.TOGGLE, permission: capability_1.Permission.UPDATE_UPDATED, name: 'fan' },
                {
                    capability: capability_1.Capability.MODE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    name: 'fanLevel',
                    settings: {
                        supportedValues: {
                            type: 'enum',
                            permission: '01',
                            values: ['low', 'medium', 'high']
                        }
                    }
                }
            ]
        };
    }
    /** 长连接上报数据处理 */
    handleWanDeviceStateToIHostState(switches) {
        const iHostState = {};
        if (switches !== null && switches[0]) {
            (0, lodash_1.merge)(iHostState, {
                toggle: {
                    light: { toggleState: switches[0].switch }
                }
            });
        }
        if (switches !== null && switches[1]) {
            (0, lodash_1.merge)(iHostState, {
                toggle: {
                    fan: { toggleState: switches[1].switch }
                }
            });
        }
        const speedList = ['low', 'medium', 'high'];
        if (switches !== null && switches.length >= 4) {
            let speed = null;
            if (switches[3].switch === 'on') {
                speed = speedList[2];
            }
            else if (switches[2].switch === 'on') {
                speed = speedList[1];
            }
            else {
                speed = speedList[0];
            }
            (0, lodash_1.merge)(iHostState, {
                mode: {
                    fanLevel: {
                        modeValue: speed
                    }
                }
            });
        }
        return iHostState;
    }
    getSwitches(deviceStateObj) {
        const oldSwitches = this.deviceInfo?.params.switches;
        const lightDeviceState = (0, lodash_1.pick)(deviceStateObj, ['light']);
        const fanDeviceState = (0, lodash_1.pick)(deviceStateObj, ['fan', 'speed']);
        const light = lightDeviceState.light;
        const fan = fanDeviceState.fan;
        const speed = fanDeviceState.speed;
        if (light && !fan && !speed) {
            oldSwitches[0].switch = light;
            return oldSwitches;
        }
        if (!light && fan && !speed) {
            oldSwitches[1].switch = fan;
            return oldSwitches;
        }
        if (!light && !fan && speed) {
            return [
                oldSwitches[0],
                { outlet: 1, switch: 'on' },
                { outlet: 2, switch: speed === 2 ? 'on' : 'off' },
                { outlet: 3, switch: speed === 3 ? 'on' : 'off' }
            ];
        }
        const lightStatus = {
            outlet: 0,
            switch: light ? light : oldSwitches[0].switch
        };
        const fanStatus = {
            outlet: 1,
            switch: fan ? fan : oldSwitches[1].switch
        };
        return [
            lightStatus,
            fanStatus,
            { outlet: 2, switch: speed === 2 ? 'on' : 'off' },
            { outlet: 3, switch: speed === 3 ? 'on' : 'off' }
        ];
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        // 长连接上报数据处理
        const switches = (0, lodash_1.get)(coolkitState, 'switches', null);
        if (switches !== null) {
            const res = this.handleWanDeviceStateToIHostState(switches);
            return res;
        }
        const CUBEState = {};
        //去除toggle (Remove toggle)
        const light = (0, lodash_1.get)(coolkitState, 'light', null);
        if (light !== null) {
            (0, lodash_1.merge)(CUBEState, {
                toggle: {
                    light: { toggleState: light }
                }
            });
        }
        const fan = (0, lodash_1.get)(coolkitState, 'fan', null);
        if (fan !== null) {
            (0, lodash_1.merge)(CUBEState, {
                toggle: {
                    fan: { toggleState: fan }
                }
            });
        }
        const speed = (0, lodash_1.get)(coolkitState, 'speed', null);
        const speedList = ['low', 'medium', 'high'];
        if (speed !== null) {
            (0, lodash_1.merge)(CUBEState, {
                mode: {
                    fanLevel: {
                        modeValue: speedList[speed - 1]
                    }
                }
            });
        }
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = {};
        const toggleState1 = (0, lodash_1.get)(CUBEState, ['toggle', 'light', 'toggleState']);
        const toggleState2 = (0, lodash_1.get)(CUBEState, ['toggle', 'fan', 'toggleState']);
        if (toggleState1) {
            (0, lodash_1.assign)(coolkitState, {
                light: toggleState1
            });
        }
        if (toggleState2) {
            (0, lodash_1.assign)(coolkitState, {
                fan: toggleState2
            });
        }
        const mode = (0, lodash_1.get)(CUBEState, ['mode', 'fanLevel', 'modeValue'], null);
        if (mode) {
            const speedObj = {
                low: 1,
                medium: 2,
                high: 3
            };
            (0, lodash_1.assign)(coolkitState, {
                speed: speedObj[mode],
                fan: 'on'
            });
        }
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false } = options ?? {};
        if (!isInLan) {
            let coolKitCommand = [];
            let deviceState = this._CUBEStateToCoolkitState(state);
            const isLightControl = (0, lodash_1.get)(deviceState, ['light'], null);
            const isFanControl = (0, lodash_1.get)(deviceState, 'fan', null) || (0, lodash_1.get)(deviceState, 'speed', null);
            if (isLightControl || isFanControl) {
                const switches = this.getSwitches(deviceState);
                coolKitCommand = [{ state: { switches } }];
            }
            return coolKitCommand;
        }
        if (!state)
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        const coolkitState = this._CUBEStateToCoolkitState(state, options);
        const isLightControl = !!(0, lodash_1.get)(coolkitState, ['light'], null);
        const isFanControl = !!((0, lodash_1.get)(coolkitState, 'fan', null) || (0, lodash_1.get)(coolkitState, 'speed', null));
        const isSceneControl = isLightControl && isFanControl;
        // 场景灯和风扇档位一起控制，分别转化指令
        if (isSceneControl) {
            const result = [];
            if (isLightControl) {
                const lightDeviceState = (0, lodash_1.pick)(coolkitState, ['light']);
                result.push({
                    path: device_1.ControlPath.LIGHT,
                    state: lightDeviceState
                });
            }
            if (isFanControl) {
                const fanDeviceState = (0, lodash_1.pick)(coolkitState, ['fan', 'speed']);
                result.push({
                    path: device_1.ControlPath.FAN,
                    state: fanDeviceState
                });
            }
            return result;
        }
        // 手动灯控制
        if (isLightControl) {
            const lightDeviceState = (0, lodash_1.pick)(coolkitState, ['light']);
            return [
                {
                    path: device_1.ControlPath.LIGHT,
                    state: lightDeviceState
                }
            ];
        }
        // 手动风扇和档位控制
        if (isFanControl) {
            const fanDeviceState = (0, lodash_1.pick)(coolkitState, ['fan', 'speed']);
            return [
                {
                    path: device_1.ControlPath.FAN,
                    state: fanDeviceState
                }
            ];
        }
        return [
            {
                path: device_1.ControlPath.SWITCHES,
                state: coolkitState
            }
        ];
    }
}
Uiid34.uiid = uiid_1.Uiid.uiid_34;
exports.default = Uiid34;
//# sourceMappingURL=index.js.map