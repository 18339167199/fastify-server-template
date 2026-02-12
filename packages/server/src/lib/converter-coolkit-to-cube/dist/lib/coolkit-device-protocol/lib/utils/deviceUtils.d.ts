import { IDeviceAttribute } from '../ts/interface/IDeviceProtocol';
declare const getZigbeeDeviceSupportOta: () => number[];
declare const getDeviceAttrByKey: (key: keyof IDeviceAttribute) => number[];
declare function meaningful(val: any): boolean;
export { getZigbeeDeviceSupportOta, getDeviceAttrByKey, meaningful };
