"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSensorState = getSensorState;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
/** TODO: 待删除，此方法主要是为了兼容 V1 旧数据做的处理
 * 1. V1 版本同步过去的传感器设备，拥有能力 detected
 * 2. V2 版本设备上报时，不能够上报最新版本的传感器状态
 */
/**
 * 给定传感器的检测能力状态 (The detection capability status of a given sensor)
 * @param CUBECapabilities 同步到 iHost 的设备信息 (Device information synchronized to iHost)
 * @param value 设备能力状态的具体值 (Specific value of device capability status)
 * @param stateKeys 能力状态的 state 值 key 数组 (Ability state value key array)
 * @returns
 */
function getSensorState(value, stateKeys, CUBECapabilities) {
    // 判断设备能力中是否包括 detect
    const isSensorDetectIncluded = CUBECapabilities?.find((capability) => capability.capability === capability_1.Capability.DETECT);
    if (isSensorDetectIncluded) {
        return {
            detect: {
                detected: value
            }
        };
    }
    return (0, lodash_1.set)({}, stateKeys, value);
}
//# sourceMappingURL=sensor.js.map