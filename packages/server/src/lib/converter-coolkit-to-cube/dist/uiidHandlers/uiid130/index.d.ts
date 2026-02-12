import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitControlCommands, CoolkitGraphToCUBEGraphOptions, CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, CapabilityBody, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import { CUBECapabilityGraphData, CUBECapabilityGraphParams } from '../../types/cube/graph';
import { CUBEGraphToCoolkitGraphOptions } from '../../types/converter';
import { CoolkitDeviceConfig } from '../../types/coolkit/deviceGraph';
/** 堆叠式电表四通道开关子设备 (Stacked meter four-channel switch sub-equipment) */
export default class Uiid30 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        remark: string;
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
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                supportReportTypes: {
                    permission: string;
                    type: string;
                    values: string[];
                };
                resolution?: undefined;
                timeZoneOffset?: undefined;
                actions?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                resolution: {
                    type: string;
                    permission: string;
                    value: number;
                };
                timeZoneOffset: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    value: number;
                };
                supportReportTypes?: undefined;
                actions?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                actions: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                supportReportTypes?: undefined;
                resolution?: undefined;
                timeZoneOffset?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCubeGraphParamsToCoolkitGraphParams(params: CUBECapabilityGraphParams, options?: CUBEGraphToCoolkitGraphOptions): Record<string, unknown>;
    convertCoolkitGraphResultToCUBEGraphResult(data: CoolkitDeviceConfig, options?: CoolkitGraphToCUBEGraphOptions): CUBECapabilityGraphData;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map