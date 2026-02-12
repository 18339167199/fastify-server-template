import { IDevice } from '../../lib/coolkit-device-protocol/lib';
/** Rf 子设备按键 */
export interface RfPress {
    /** 按键索引 */
    rfChl: number;
    /** 按键值（唯一标识） */
    rfVal: string;
}
export interface RfSubDeviceInfo {
    /** 按键列表 */
    buttonName: {
        [rfChl: number]: string;
    }[];
    name: string;
    remote_type: RemoteDeviceType;
    smartHomeAddonRemoteId: string;
}
/** Rf 网关子设备类型 */
export declare enum RemoteDeviceType {
    /** 单通道按键 */
    SINGLE_CHANNEL_BUTTON = "1",
    /** 双通道按键 */
    DOUBLE_CHANNEL_BUTTON = "2",
    /** 三通道按键 */
    THREE_CHANNEL_BUTTON = "3",
    /** 四通道按键 */
    FOURTH_CHANNEL_BUTTON = "4",
    /** 窗帘 */
    CURTAIN = "5",
    /** 报警器 */
    ALARM = "6"
}
export interface RemoteDeviceButtonInfo {
    rfChl: string;
    rfVal: string;
    name: string;
}
/** 数据结构转换后的 Rf 网关子设备 */
export interface RemoteDevice {
    /** 设备名称 */
    name: string;
    type: RemoteDeviceType;
    buttonInfoList: RemoteDeviceButtonInfo[];
    smartHomeAddonRemoteId: string;
}
/** 获取 Rf 网关下的子设备 */
export declare function getAllRemoteDevicesByRf(device: IDevice): RemoteDevice[];
//# sourceMappingURL=rfUtils.d.ts.map