import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitControlCommands, CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, CapabilityBody, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
/** 窗帘 (curtain)*/
export default class Uiid258 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                allOpenTimeOffset: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    value: number;
                    step: number;
                };
                percentageRange?: undefined;
                supportedModes?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                percentageRange: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    step: number;
                };
                allOpenTimeOffset?: undefined;
                supportedModes?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                supportedModes: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                allOpenTimeOffset?: undefined;
                percentageRange?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    protected _CUBECapabilitiesToCoolkitState(capabilities: CapabilityBody[]): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map