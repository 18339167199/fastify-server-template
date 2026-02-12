"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
class ZigbeeDeviceOperate extends BaseOperate_1.default {
    /**
     * zigbee 设备局域网控制不需要 path，通过 zigbee pro 网关进行控制
     * @param param CUBE 指令
     * @returns 控制指令数组
     */
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const coolkitState = {};
        if (state) {
            (0, lodash_1.assign)(coolkitState, this._CUBEStateToCoolkitState(state, options));
        }
        if (capabilities) {
            (0, lodash_1.assign)(coolkitState, this._CUBECapabilitiesToCoolkitState?.(capabilities));
        }
        return [{ state: coolkitState }];
    }
}
exports.default = ZigbeeDeviceOperate;
//# sourceMappingURL=index.js.map