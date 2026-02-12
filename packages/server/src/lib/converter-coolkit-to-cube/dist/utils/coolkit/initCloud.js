"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDeviceItem = isDeviceItem;
exports.isGroupItem = isGroupItem;
const coolkit_1 = require("../../constants/coolkit");
const deviceTypeSet = new Set(coolkit_1.deviceType);
const groupTypeSet = new Set(coolkit_1.groupType);
/**
 * @description 类型守卫，判断是否为设备数据
 * @export
 * @param {CloudItem} item
 * @returns {*}  {item is ICoolkitCloudDeviceData}
 */
function isDeviceItem(item) {
    return deviceTypeSet.has(item.itemType);
}
/**
 * @description 类型守卫，判断是否为群组数据
 * @export
 * @param {CloudItem} item
 * @returns {*}  {item is ICoolkitCloudGroupData}
 */
function isGroupItem(item) {
    return groupTypeSet.has(item.itemType);
}
//# sourceMappingURL=initCloud.js.map