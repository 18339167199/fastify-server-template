import { type IDevice } from '../lib/coolkit-device-protocol/lib';
import { CategoryAndCapabilitiesSnapshot } from '../uiidHandlers/BaseOperate';
import { CoolkitDeviceParams } from './coolkit/deviceParams';
import { CapabilityBody } from './cube/capability';
import { Category } from './cube/category';
import { CUBEState } from './cube/state';
import { CoolkitDeviceConfig } from './coolkit/deviceGraph';
import { CUBECapabilityGraphData, CUBECapabilityGraphParams } from './cube/graph';
import { ICoolkitCloudDeviceData } from '../lib/coolkit-device-protocol/lib';
import { type ControlPath } from './coolkit/device';
export interface CoolkitDeviceSnapshot {
    device: IDevice;
    CUBEState: CUBEState | null;
    categoryAndCapabilities: CategoryAndCapabilitiesSnapshot;
}
export type CoolkitControlCommands = {
    state: CoolkitDeviceParams | null;
    path?: ControlPath;
}[];
export interface CoolkitToCUBEOptions {
    /** 网关设备信息（130 用） */
    parentDevice?: ICoolkitCloudDeviceData;
    /** Rf 网关子设备 deviceId（28 用） */
    remoteDeviceId?: string;
    /** 是否是局域网上报 */
    isInLan?: boolean;
}
export type CoolkitGraphToCUBEGraphOptions = Partial<{
    start: string;
    end: string;
    historyType: string;
    channelIndex: number;
}>;
export type CUBEGraphToCoolkitGraphOptions = Partial<{
    startOrEnd: boolean;
}>;
export interface CUBEToCoolkitOptions {
    /** 设备是否处于局域网中 */
    isInLan?: boolean;
    /** 设备完整的局域网数据 */
    lanState?: CoolkitDeviceParams;
    /** 设备完整的云端数据 */
    coolkitState?: CoolkitDeviceParams;
    /** Rf 网关子设备 deviceId (28 用) */
    remoteDeviceId?: string;
}
export interface Envelope<T> {
    deviceId: string;
    data: T;
}
export interface CUBEParams extends Envelope<{
    state?: CUBEState;
    capabilities?: CapabilityBody[];
}> {
}
export interface CUBEResult extends Envelope<{
    state?: CUBEState | null;
    capabilities?: CapabilityBody[];
    category?: Category;
}> {
}
export interface CUBEGraphParams extends Envelope<CUBECapabilityGraphParams> {
}
export interface CoolkitGraphResult extends Envelope<Record<string, unknown> | null> {
}
export interface CoolkitGraphParams extends Envelope<CoolkitDeviceConfig> {
}
export interface CUBEGraphResult extends Envelope<CUBECapabilityGraphData> {
}
export interface CoolkitParams extends Envelope<{
    params: CoolkitDeviceParams;
}> {
}
export interface CoolkitResult extends Envelope<{
    params: CoolkitControlCommands;
}> {
}
//# sourceMappingURL=converter.d.ts.map