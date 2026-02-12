import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBECapabilityGraphParams } from '../../types/cube/graph';
import { CUBEState } from '../../types/cube/state';
import ZigbeeDeviceOperate from '../zigbee';
/** 智能水阀 (Smart water valve)*/
export default class Uiid7027 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            name?: undefined;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                volumeUnit: {
                    permission: string;
                    type: string;
                    value: string;
                    values: string[];
                };
                supportedModes?: undefined;
                cycleCountRange?: undefined;
                timeRange?: undefined;
                volumeRange?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                supportedModes: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                volumeUnit?: undefined;
                cycleCountRange?: undefined;
                timeRange?: undefined;
                volumeRange?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                cycleCountRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    step: number;
                    value: number;
                };
                timeRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    unit: string;
                    value: number;
                };
                volumeRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    unit: string;
                    value: number;
                };
                volumeUnit?: undefined;
                supportedModes?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCubeGraphParamsToCoolkitGraphParams(params: CUBECapabilityGraphParams): Record<string, unknown>;
}
//# sourceMappingURL=index.d.ts.map