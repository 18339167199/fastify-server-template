import { CloudItem } from '../../types/coolkit/cloudDevice';
import { ICoolkitCloudDeviceData, ICoolkitCloudGroupData } from '../../lib/coolkit-device-protocol/lib';
/**
 * @description 类型守卫，判断是否为设备数据
 * @export
 * @param {CloudItem} item
 * @returns {*}  {item is ICoolkitCloudDeviceData}
 */
export declare function isDeviceItem(item: CloudItem): item is ICoolkitCloudDeviceData;
/**
 * @description 类型守卫，判断是否为群组数据
 * @export
 * @param {CloudItem} item
 * @returns {*}  {item is ICoolkitCloudGroupData}
 */
export declare function isGroupItem(item: CloudItem): item is ICoolkitCloudGroupData;
//# sourceMappingURL=initCloud.d.ts.map