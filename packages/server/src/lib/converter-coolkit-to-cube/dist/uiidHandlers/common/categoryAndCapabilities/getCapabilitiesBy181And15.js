"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getCapabilitiesBy181And15;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const cube_1 = require("../../../constants/cube");
/** 181 和 15 通过易位联数据和默认能力协议配置获取设备的能力协议配置和设备类别 */
function getCapabilitiesBy181And15(capabilities, eWeLinkDeviceData) {
    const sensorType = eWeLinkDeviceData.params?.sensorType;
    return capabilities.map((item) => {
        if (item.capability === capability_1.Capability.HUMIDITY) {
            const range = (0, lodash_1.get)(cube_1.sensorTypeObj, [sensorType, 'humRange'], null);
            if (range) {
                const humidityRange = {
                    type: 'numeric',
                    permission: '01'
                };
                const { min, max } = range;
                (0, lodash_1.set)(humidityRange, ['min'], min);
                (0, lodash_1.set)(humidityRange, ['max'], max);
                (0, lodash_1.set)(item, ['settings', 'humidityRange'], humidityRange);
            }
        }
        if (item.capability === capability_1.Capability.TEMPERATURE) {
            const range = (0, lodash_1.get)(cube_1.sensorTypeObj, [sensorType, 'temRange'], null);
            if (range) {
                const temperatureRange = {
                    type: 'numeric',
                    permission: '01'
                };
                const { min, max } = range;
                (0, lodash_1.set)(temperatureRange, ['min'], min);
                (0, lodash_1.set)(temperatureRange, ['max'], max);
                (0, lodash_1.set)(item, ['settings', 'temperatureRange'], temperatureRange);
            }
        }
        return item;
    });
}
//# sourceMappingURL=getCapabilitiesBy181And15.js.map