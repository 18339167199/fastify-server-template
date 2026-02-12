import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitControlCommands, CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, CapabilityBody, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
/** 单通道插座 (single channel socket)*/
export default class Uiid190 extends BaseDeviceOperate {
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
                resolution: {
                    permission: string;
                    type: string;
                    value: number;
                };
                timeZoneOffset: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    value: number;
                };
                supportReportTypes: {
                    permission: string;
                    type: string;
                    values: string[];
                };
                actions?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                actions: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                resolution?: undefined;
                timeZoneOffset?: undefined;
                supportReportTypes?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map