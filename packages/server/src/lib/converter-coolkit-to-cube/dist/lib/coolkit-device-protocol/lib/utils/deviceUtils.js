'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.getDeviceAttrByKey = exports.getZigbeeDeviceSupportOta = void 0;
exports.meaningful = meaningful;
const uiidModule_1 = require('../uiidModule');
const getZigbeeDeviceSupportOta = () => {
    const uiidList = [];
    uiidModule_1.uiidMap.forEach((manager, uiid) => {
        if (manager.attribute && manager.attribute.zigbeeSupportOta) {
            uiidList.push(uiid);
        }
    });
    return uiidList;
};
exports.getZigbeeDeviceSupportOta = getZigbeeDeviceSupportOta;
const getDeviceAttrByKey = (key) => {
    const uiidList = [];
    uiidModule_1.uiidMap.forEach((manager, uiid) => {
        if (manager.attribute && manager.attribute[key]) {
            uiidList.push(uiid);
        }
    });
    return uiidList;
};
exports.getDeviceAttrByKey = getDeviceAttrByKey;
function meaningful(val) {
    if (typeof val === 'number') {
        return !isNaN(val);
    }
    return val !== undefined && val !== null && val !== '';
}
