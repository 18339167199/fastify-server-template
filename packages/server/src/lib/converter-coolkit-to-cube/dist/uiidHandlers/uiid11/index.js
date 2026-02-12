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
const lib_1 = require("../../lib/coolkit-device-protocol/lib");
const lodash_1 = require("lodash");
/** 电动窗帘 */
class Uiid11 extends BaseOperate_1.default {
    constructor(device) {
        super(device);
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.CURTAIN,
            capabilities: [
                {
                    capability: capability_1.Capability.MOTOR_CLB,
                    permission: capability_1.Permission.UPDATED
                },
                { capability: capability_1.Capability.MOTOR_CONTROL, permission: capability_1.Permission.UPDATE_UPDATED },
                {
                    capability: capability_1.Capability.PERCENTAGE,
                    permission: capability_1.Permission.UPDATE_UPDATED,
                    settings: {
                        percentageRange: {
                            permission: '01',
                            type: 'numeric',
                            min: 0,
                            max: 100,
                            step: 1
                        }
                    }
                },
                {
                    capability: capability_1.Capability.NETWORK_LED,
                    permission: capability_1.Permission.UPDATE_UPDATED
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        const CUBEState = {};
        const percentage = (0, lodash_1.get)(coolkitState, 'setclose', null);
        if (percentage !== null) {
            (0, lodash_1.merge)(CUBEState, {
                percentage: {
                    percentage
                }
            });
        }
        const motorTurn = (0, lodash_1.get)(coolkitState, 'switch', null); //0-电机停止；1-电机正传；2-电机反转 (0:Motor stops; 1:Motor forwards; 2:Motor reverses)
        const motorTurnObj = {
            pause: 'stop',
            on: 'open',
            off: 'close'
        };
        if (motorTurn !== null && typeof motorTurn === 'string') {
            (0, lodash_1.assign)(CUBEState, {
                'motor-control': {
                    motorControl: motorTurnObj[motorTurn]
                }
            });
        }
        (0, lodash_1.assign)(CUBEState, {
            //normal 表示正常模式（已校准），calibration 表示正在校准。默认校准
            //normal Indicates normal mode (calibrated），calibration Indicates calibration is in progress。Default calibration
            'motor-clb': {
                motorClb: 'normal'
            }
        });
        return CUBEState;
    }
    _CUBEStateToCoolkitStateMiddleware(CUBEState) {
        const coolkitState = {};
        if (!this.device) {
            return {};
        }
        if ((0, lodash_1.isEmpty)(CUBEState)) {
            return {};
        }
        const motorControlObj = (0, lodash_1.get)(CUBEState, capability_1.Capability.MOTOR_CONTROL);
        const percentageObj = (0, lodash_1.get)(CUBEState, ['percentage']);
        if (motorControlObj) {
            const motorControlMapObj = {
                open: 'on',
                stop: 'pause',
                close: 'off'
            };
            const proxy = (0, lib_1.controlDevice)(this.device, 'controlCurtain', {
                switch: motorControlMapObj[motorControlObj.motorControl]
            });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        if (percentageObj) {
            const proxy = (0, lib_1.controlDevice)(this.device, 'controlCurtain', { setclose: percentageObj.percentage });
            (0, lodash_1.assign)(coolkitState, proxy);
        }
        return coolkitState;
    }
}
Uiid11.uiid = uiid_1.Uiid.uiid_11;
exports.default = Uiid11;
//# sourceMappingURL=index.js.map