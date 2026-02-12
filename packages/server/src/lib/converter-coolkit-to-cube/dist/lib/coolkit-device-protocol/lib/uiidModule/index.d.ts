import { ICoolkitCloudDeviceData, ICoolkitCloudGroupData } from '../ts/interface/ICoolkitDevice';
import { IDevice } from '../ts/interface/IDevice';
import { IGroup } from '../ts/interface/IGroup';
import { IDeviceProtocolManager } from '../ts/interface/IDeviceProtocol';
import { DeviceClass } from './DeviceClass';
import { GroupClass } from './GroupClass';
export declare const uiidMap: Map<number, IDeviceProtocolManager>;
export declare function initCloudDevice(data: ICoolkitCloudDeviceData): DeviceClass;
export declare function initCloudGroup(data: ICoolkitCloudGroupData): GroupClass;
export declare function getUiidCapability(
    device: IDevice | IGroup
): Partial<import('../ts/interface/IDeviceProtocol').IDeviceProtocol> | undefined;
export declare function initUiidParams(data: ICoolkitCloudDeviceData | ICoolkitCloudGroupData): Partial<import('..').IDeviceParams>;
