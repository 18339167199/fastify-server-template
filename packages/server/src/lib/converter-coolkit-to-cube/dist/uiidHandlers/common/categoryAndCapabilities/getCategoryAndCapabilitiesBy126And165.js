"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getCategoryAndCapabilitiesBy126And165;
const lodash_1 = require("lodash");
const category_1 = require("../../../types/cube/category");
const capability_1 = require("../../../types/cube/capability");
/** 126 和 165 通过易位联数据和局域网数据获取设备的能力协议配置和设备类别 */
function getCategoryAndCapabilitiesBy126And165(deviceState, eWeLinkDeviceData, defaultCategoryAndCapabilities) {
    const lanWorkMode = (0, lodash_1.get)(deviceState, 'workMode', null);
    const eWeLinkWorkMode = (0, lodash_1.get)(eWeLinkDeviceData, ['params', 'workMode'], null);
    const workMode = lanWorkMode ?? eWeLinkWorkMode;
    //电表模式不支持 (Meter mode is not supported)
    if (!(workMode === 1 || workMode === 2)) {
        return { display_category: '', capabilities: [] };
    }
    const workModeConfigMap = {
        1: category_1.Category.SWITCH,
        2: category_1.Category.CURTAIN
    };
    const category = workModeConfigMap[workMode];
    const capabilities = defaultCategoryAndCapabilities.capabilities[category];
    capabilities.push({
        capability: capability_1.Capability.NETWORK_LED,
        permission: capability_1.Permission.UPDATE_UPDATED
    });
    return {
        display_category: category,
        capabilities
    };
}
//# sourceMappingURL=getCategoryAndCapabilitiesBy126And165.js.map